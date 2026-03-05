import React, { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { AuthContext } from './AuthContext';

export const SocketContext = createContext();

export const SocketProvider = ({ children }) => {
    const { token, user } = useContext(AuthContext);
    const [socket, setSocket] = useState(null);
    const [onlineUsers, setOnlineUsers] = useState([]);
    const [typingUsers, setTypingUsers] = useState({}); // userId -> boolean

    useEffect(() => {
        if (token && user) {
            const newSocket = io('http://localhost:5000', {
                auth: { token }
            });

            newSocket.on('connect', () => {
                console.log('Connected to socket server');
            });

            newSocket.on('online_users', (users) => {
                setOnlineUsers(users);
            });

            newSocket.on('user_status', ({ userId, status }) => {
                if (status === 'online') {
                    setOnlineUsers(prev => [...new Set([...prev, userId])]);
                } else {
                    setOnlineUsers(prev => prev.filter(id => id !== userId));
                }
            });

            newSocket.on('user_typing', ({ sender_id, is_typing }) => {
                setTypingUsers(prev => ({ ...prev, [sender_id]: is_typing }));
            });

            setSocket(newSocket);

            return () => newSocket.close();
        }
    }, [token, user]);

    const sendTypingStatus = (receiverId, isTyping) => {
        if (socket) {
            socket.emit('typing', { receiver_id: receiverId, is_typing: isTyping });
        }
    };

    return (
        <SocketContext.Provider value={{ socket, onlineUsers, typingUsers, sendTypingStatus }}>
            {children}
        </SocketContext.Provider>
    );
};
