"use client"
import { SessionProvider, signIn, signOut, useSession } from "next-auth/react";
import Image from "next/image";

export default function Home() {
  return <SessionProvider>
    <RealHome/>
  </SessionProvider>
    
}

function RealHome(){
  const session = useSession();
  return <div>
  {session.status === "authenticated" && <button className="cursor-pointer" onClick={()=> {signOut()}}>Logout</button>}
  {session.status === "unauthenticated" && <button onClick={()=> {signIn()}}>Sign in</button>}
  </div>
} 
