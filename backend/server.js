import express from "express";
import "dotenv/config";
import cors from "cors";
import http from "http";
import { connectDB } from "./LIB/mongodb.js";
import userRouter from "./routes/userroutes.js";
import messageRouter from "./routes/messageroutes.js";
import { Server } from "socket.io";


// creating express app and http server
const app = express();
const server = http.createServer(app);

// setup socket server
export const io = new Server(server, {
    cors: {origin:"*"
    }
})
// store online users
export const userSocketMap = {}; //{userid, socketid}

// socket connection handler

io.on("connection", (socket)=>{
    const userId = socket.handshake.query.userId;
    console.log("user connected", userId)
    if(userId) userSocketMap[userId] = socket.id;
    // emit online users to all users
    io.emit("getOnlineUsers", Object.keys(userSocketMap));

    socket.on("disconnect", ()=>{
        console.log("user disconnect", userId);
        delete userSocketMap[userId];
        io.emit("getOnlineUsers", Object.keys(userSocketMap))
    })
})

//middleware setup
app.use(express.json({limit:"4mb"}));
app.use(cors());

app.use("/api/status",(req,res)=>res.send("server is alive"))

app.use("/api/auth", userRouter)
app.use("/api/messages" ,messageRouter)

// connect to mongodb
await connectDB();

if(process.env.NODE_ENV !== "production"){
const PORT = process.env.PORT || 5000;
server.listen(PORT, ()=>console.log("server is running on PORT:"+PORT));
}

export default server;
