import React, { useContext, useEffect, useState } from 'react'
import assets from '../assets/assets'
import { ChatContext } from '../../context/ChatContext'
import { AuthContext } from '../../context/Authcontext';

const Rightsidebar = () => {
  const { selectedUser, messages } = useContext(ChatContext);
  const { logout, onlineUsers } = useContext(AuthContext);
  const [msgImages, setMsgImages] = useState([]);

  
  useEffect(() => {
    if (messages) {
      const images = messages
        .filter((msg) => msg.image)
        .map((msg) => msg.image);
      setMsgImages(images);
    }
  }, [messages]);

  
  if (!selectedUser) return null;

  return (
    <div className="bg-[#8185b2]/20 text-white w-full relative overflow-y-scroll max-md:hidden">
      <div className='flex flex-col items-center gap-2 text-xs font-light mx-auto pt-10'>
        <img 
          src={selectedUser?.profilePic || assets.avatar_icon} 
          alt="Profile" 
          className='w-20 aspect-square rounded-full object-cover' 
        />
        
        <h1 className='text-xl font-medium px-10 mx-auto flex items-center gap-2'>
          
          {onlineUsers.includes(selectedUser._id) && (
            <span className='rounded-full h-2 w-2 bg-green-500'></span>
          )}
          {selectedUser.fullName}
        </h1>
        
        <p className='px-10 opacity-80 text-center'>{selectedUser.bio || "No bio available"}</p>
      </div>

      <hr className='border-[#ffffff50] my-4' />

      <div className='px-5 text-xs'>
        <p className='font-semibold mb-2'>Media</p>
        <div className='max-h-[200px] overflow-y-auto grid grid-cols-2 gap-4 opacity-80'>
          {msgImages.length > 0 ? (
            msgImages.map((url, index) => (
              <div 
                key={index} 
                onClick={() => window.open(url)} 
                className='rounded cursor-pointer hover:scale-105 transition-transform'
              >
                <img src={url} alt="Shared media" className='rounded-md w-full h-24 object-cover' />
              </div>
            ))
          ) : (
            <p className="col-span-2 text-center py-4 opacity-50">No media shared</p>
          )}
        </div>
      </div>

      <button 
        onClick={() => logout()} 
        className='absolute bottom-5 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-purple-400 to-violet-600 text-white border-none text-sm font-light rounded-full cursor-pointer py-2 px-10 hover:opacity-90 transition-opacity'
      >
        Logout
      </button>
    </div>
  );
};

export default Rightsidebar;
