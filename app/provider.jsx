"use client"
import React from 'react'
import { ThemeProvider as NextThemesProvider } from "next-themes"
import Header from '@/components/ui/custom/Header'
import { UserDetailsContext } from '@/context/UserDetailsContext'
import { MessagesContext } from '@/context/MessagesContext'
import { GoogleOAuthProvider } from '@react-oauth/google';
import ConvexClientProvider from './ConvexClientProvider'


const Provider = ({children}) => {
  
  const [messages, setMessages] = React.useState();
  const [userDetails, setUserDetails] = React.useState();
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