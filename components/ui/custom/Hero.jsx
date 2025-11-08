"use client"
import React, { useContext } from 'react'
import { useState } from 'react'
import Lookup from '@/data/Lookup'
import { ArrowRight, Link } from 'lucide-react'
import Colors from '@/data/Colors'
import { MessagesContext } from '@/context/MessagesContext'
import { UserDetailsContext } from '@/context/UserDetailsContext'
import SignIn from '@/components/ui/custom/SIgnInDialog'
import SIgnInDialog from '@/components/ui/custom/SIgnInDialog'


const Hero = () => {
  const [userInput, setUserInput] = useState("");
  const {messages,setMessages} = useContext(MessagesContext);
  const {userDetails, setUserDetails} = useContext(UserDetailsContext); 
  const [openDialog, setOpenDialog] = useState(false);

  const onGenerate = (input) => {
    if(!userDetails?.name){
      setOpenDialog(true); 
      return
    }
    setMessages({
      role:'user',
      content:input,
    })
  }

  
  return (
    <div className='flex flex-col items-center justify-center text-center mt-36 xl:mt-52 gap-2 '> 
      <h2 className='font-bold text-4xl'> {Lookup.HERO_HEADING} </h2>
      <h2 className='text-gray-400 font-medium'> {Lookup.HERO_DESC} </h2>
      <div className='p-5 border rounded-xl max-w-2xl w-full mt-3 ' 
        style={{backgroundColor: Colors.BACKGROUND}}
        >
        <div className='flex gap-2 h-50'>
          <textarea type="text" placeholder={Lookup.INPUT_PLACEHOLDER} className='outline-none bg-transparent w-full h-max-56 resize-none '
          onChange={(e)=>setUserInput(e.target.value)}>
          </textarea>
          {userInput &&  <ArrowRight 
            onClick={()=> onGenerate(userInput)}
          className="bg-blue-500 w-8 h-8 p-2 rounded-md cursor-pointer" />}
        </div>
        <div>
          <Link/>
        </div>
      </div>
      <div className='flex flex-wrap justify-center max-w-2xl mt-4'>
        {Lookup.SUGGSTIONS.map((suggestion, index) => (
          <h2 key={index} 
            onClick={()=>onGenerate(suggestion)}
          className='border px-2 rounded-full text-gray-400 m-1 cursor-pointer hover:text-white'>
            {suggestion}
            </h2>
        ))}
      </div>
      <SIgnInDialog openDialog={openDialog} closeDialog={(v)=>{setOpenDialog(v)}}/>
    </div>
  )
}

export default Hero