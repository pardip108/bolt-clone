"use client"
import React, { useEffect } from 'react'
import { ThemeProvider as NextThemesProvider } from "next-themes"
import Header from '@/components/ui/custom/Header'
import { UserDetailsContext } from '@/context/UserDetailsContext'
import { MessagesContext } from '@/context/MessagesContext'
import { GoogleOAuthProvider } from '@react-oauth/google';
import ConvexClientProvider from './ConvexClientProvider'
import { useConvex } from 'convex/react'
import { api } from '@/convex/_generated/api'


function Provider({children}){
  
  const [messages, setMessages] = React.useState();
  const [userDetails, setUserDetails] = React.useState();
  const convex = useConvex();

  useEffect( () => {
    //console.log("i am from inside provide useEffect");
    if(convex)
    isAuthenticated();
  },[])

  const isAuthenticated = async()=>{
    if(typeof window !== 'undefined'){
      const user = JSON.parse(localStorage.getItem('user'));
      //console.log("user from localstorage", user);
      const result = await convex.query(api.users.GetUser, {email: user?.email});
      
      setUserDetails(result);
      console.log("result from isAuthenticated", result);

    }
  }


  return (
    <div> 
      <ConvexClientProvider>
      <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID_KEY}>
      <UserDetailsContext.Provider value={{userDetails, setUserDetails }}>
      <MessagesContext.Provider value={{messages, setMessages}}>
        <NextThemesProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
            <Header/>
          {children}
        </NextThemesProvider>
      </MessagesContext.Provider>
      </UserDetailsContext.Provider>
      </GoogleOAuthProvider>
      </ConvexClientProvider>
    </div>
  )
}

export default Provider