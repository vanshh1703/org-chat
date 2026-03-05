import { Server } from 'socket.io';
import jwt from 'jsonwebtoken';
import pool from '../database/db.js';
import { callAI } from './ai_helper.js';

const socketManager = (server) => {
    const io = new Server(server, {
        cors: {
            origin: "http://localhost:5173",
            methods: ["GET", "POST"]
        }
    });

    // Middleware to verify JWT
    io.use((socket, next) => {
        const token = socket.handshake.auth.token;
        if (!token) return next(new Error('Authentication error'));

        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
            socket.user = decoded.user;
            next();
        } catch (err) {
            next(new Error('Authentication error'));
        }
    });

    const onlineUsers = new Map(); // userId -> socketId

    io.on('connection', (socket) => {
        const userId = socket.user.id;
        onlineUsers.set(userId, socket.id);

        console.log(`User connected: ${userId} (${socket.id})`);

        // Broadcast online status
        io.emit('user_status', { userId, status: 'online' });

        // Get currently online users for the new connection
        socket.emit('online_users', Array.from(onlineUsers.keys()));

        // Join channel rooms
        socket.on('join_channel', (channelId) => {
            const roomName = `channel_${channelId}`;
            socket.join(roomName);
            console.log(`Socket ${socket.id} joined ${roomName}`);
        });

        // Handle messages (Private or Channel)
        socket.on('send_message', async (data) => {
            const { receiver_id, channel_id, message_content, file_url, file_type, file_name } = data;

            try {
                // AI Moderation check
                let is_flagged = false;
                let flag_reason = null;

                try {
                    const modResult = await callAI('/ai/moderate', { message_content });
                    is_flagged = modResult.is_flagged;
                    flag_reason = modResult.reason;
                } catch (aiErr) {
                    console.error('Moderation skip due to AI error');
                }

                // Save to database
                const res = await pool.query(
                    `INSERT INTO messages 
                     (sender_id, receiver_id, channel_id, message_content, file_url, file_type, file_name, is_flagged, flag_reason) 
                     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *`,
                    [userId, receiver_id || null, channel_id || null, message_content, file_url, file_type, file_name, is_flagged, flag_reason]
                );

                const savedMessage = { ...res.rows[0], sender_name: socket.user.username };

                // Handle mentions
                const mentions = message_content.match(/@(\w+)/g);
                if (mentions) {
                    for (const mention of mentions) {
                        const targetUsername = mention.substring(1);
                        const userRes = await pool.query('SELECT id FROM users WHERE username = $1', [targetUsername]);
                        if (userRes.rows.length > 0) {
                            const targetUserId = userRes.rows[0].id;
                            // Save Notification
                            await pool.query(
                                'INSERT INTO notifications (user_id, from_user_id, content, type, link) VALUES ($1, $2, $3, $4, $5)',
                                [targetUserId, userId, `Mentioned you: "${message_content.substring(0, 30)}..."`, 'mention', '/activities']
                            );
                            // Alert target if online
                            const targetSocketId = onlineUsers.get(targetUserId);
                            if (targetSocketId) {
                                io.to(targetSocketId).emit('new_notification', { type: 'mention', from: socket.user.username });
                            }
                        }
                    }
                }

                // Emit based on context
                if (channel_id) {
                    io.to(`channel_${channel_id}`).emit('new_message', savedMessage);
                } else if (receiver_id) {
                    const receiverSocketId = onlineUsers.get(Number(receiver_id));
                    if (receiverSocketId) {
                        io.to(receiverSocketId).emit('new_message', savedMessage);
                    }
                }

                // Confirm back to sender
                socket.emit('message_sent', savedMessage);
            } catch (err) {
                console.error('Socket send message error:', err);
                socket.emit('error', { msg: 'Failed to send message' });
            }
        });

        // Typing indicators
        socket.on('typing', (data) => {
            const { receiver_id, is_typing } = data;
            const receiverSocketId = onlineUsers.get(Number(receiver_id));
            if (receiverSocketId) {
                io.to(receiverSocketId).emit('user_typing', { sender_id: userId, is_typing });
            }
        });

        socket.on('disconnect', () => {
            console.log(`User disconnected: ${userId}`);
            onlineUsers.delete(userId);
            io.emit('user_status', { userId, status: 'offline' });
        });
    });

    return io;
};

export default socketManager;
