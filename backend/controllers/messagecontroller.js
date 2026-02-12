import Messages from '../models/messagemodel.js'

import User from '../models/user.js'
import cloudinary from '../LIB/cloudinary.js';
import {io, userSocketMap} from '../server.js'

// get all users except loggin user

export const getUserForSidebar = async(req,res)=>{
    try {
        const userId = req.user._id;
        const filteredUsers = await User.find({_id:{$ne:userId}}).select("-password")

        const unseenMessages = {}
        const promises = filteredUsers.map(async(user)=>{
            const messages = await Messages.find({senderId:user._id,receiverId:userId, seen:false})
            if(messages.length > 0){
                unseenMessages[user._id]= messages.length;

            }
        })
        await promises.all(promises);
        res.json({success:true, users:filteredUsers, unseenMessages})
    } catch (error) {
        console.log(error.message)
        res.json({success:false, message:error.message})
    }
}
// get all messages for selected user

export const getMessages = async(req,res)=>{
    try {
        const {id= selectedUserId} = req.params;
        const myId = req.user._id;
        const messages = await Messages.find({
            $or:[
                {senderId:myId, receiverId:selectedUserId},
                {senderId:selectedUserId, receiverId:myId},
            ]
        })
        await Messages.updateMany({senderId:selectedUserId, receiverId:myId}, {seen:true});
        res.json({success:true, messages})
    } catch (error) {
        console.log(error)
    }
}

// marked messagew ass seen
export const markedMessage= async(req,res)=>{
    try {
        const {id} = req.params;
        await Messages.findByIdAndUpdate(id,{seen:true})
        res.json({success:true})
    } catch (error) {
        console.log(error)
    }
}
//send message to selected user

export const sendMessage = async(req,res)=>{
    try {
        const{text,image} = req.body;
        const receiverId = req.params.id;
        const senderId = req.user._id;

        let imageUrl;
        if(image){
         const uploadResponse = await cloudinary.uploader.upload(image)
         imageUrl = uploadResponse.secure_url;
        } 
        const newMessage = await Messages.create({
            senderId,
            receiverId,
            text,
            image: imageUrl
        })
        //emit new message to the receivers sockt
        const receiverSocketId = userSocketMap[receiverId];
        if(receiverSocketId){
            io.to(receiverSocketId).emit("newMessage", newMessage)
        }
        res.json({
            success:true,
            newMessage
        })
    } catch (error) {
        console.log(error)
    }
}