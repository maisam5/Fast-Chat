// AuthContext.jsx

import { createContext, useEffect, useState } from "react";
import axios from 'axios';
import toast from "react-hot-toast";
import { io } from 'socket.io-client';

const backendUrl = import.meta.env.VITE_BACKEND_URL;
axios.defaults.baseURL = backendUrl;

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [token, setToken] = useState(localStorage.getItem("token"));
    const [authUser, setAuthUser] = useState(null);
    const [onlineUsers, setOnlineUsers] = useState([]);
    const [socket, setSocket] = useState(null);

    const checkAuth = async () => {
        try {
            const { data } = await axios.get("/api/auth/check");
            if (data.success) {
                setAuthUser(data.user);
                connectSocket(data.user);
            }
        } catch (error) {
            // This error is expected if the token is invalid or expired
            console.error("Check auth failed:", error.message);
            // Optionally, clear local storage if the token is invalid
            localStorage.removeItem("token");
            setToken(null);
            setAuthUser(null);
        }
    };

    const login = async (state, credentials) => {
        try {
            const { data } = await axios.post(`/api/auth/${state}`, credentials);
            if (data.success) {
                setAuthUser(data.userData);
                connectSocket(data.userData);
                
                // CORRECTED: Set the standard Authorization header
                axios.defaults.headers.common["Authorization"] = `Bearer ${data.token}`;
                
                setToken(data.token);
                localStorage.setItem("token", data.token);
                toast.success(data.message);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    };

    const logout = async () => {
        localStorage.removeItem("token");
        setToken(null);
        setAuthUser(null);
        setOnlineUsers([]);

        // CORRECTED: Delete the header instead of setting it to null
        delete axios.defaults.headers.common["Authorization"];
        
        toast.success("Logout successfully");
        
        // ADDED: Safety check for socket before disconnecting
        if (socket) {
            socket.disconnect();
        }
    };

    const updateProfile = async (body) => {
        try {
            // The token is already in axios defaults, but sending it explicitly like this is also fine and safer.
            const token = localStorage.getItem("token");
            const { data } = await axios.put("/api/auth/update-profile", body, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    // No need for "Content-Type" with multipart/form-data, axios handles it. If JSON, it's often default.
                },
            });

            if (data.success) {
                setAuthUser(data.user);
                toast.success("Updated successfully");
            }
        } catch (error) {
            const message = error?.response?.data?.message || error?.message || "Update failed";
            toast.error(message);
            console.error("updateProfile error:", error);
        }
    };

    const connectSocket = (userData) => {
        if (!userData || socket?.connected) return;
        const newSocket = io(backendUrl, {
            query: {
                userId: userData._id,
            }
        });
        newSocket.connect();
        setSocket(newSocket);

        newSocket.on("getOnlineUsers", (userIds) => {
            setOnlineUsers(userIds);
        });
    };

    useEffect(() => {
        if (token) {
            // CORRECTED: Set the Authorization header on initial app load
            axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
            checkAuth();
        }
    }, [token]); // Run effect if token changes

    const value = {
        axios,
        authUser,
        onlineUsers,
        socket,
        login,
        logout,
        updateProfile,
    };
    
    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};