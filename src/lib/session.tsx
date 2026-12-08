'use client';
import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { request } from './api';

type User = {email:string, photoURL?:string, displayName?:string};
const Session = createContext<{
  user: User | null, isUserLoading: boolean,
  login: (email:string,password:string)=>Promise<void>, logout: ()=>Promise<void>
} | null>(null);

export function SessionProvider({children}:{children:ReactNode}) {
  const [user,setUser] = useState<User|null>(null);
  const [isUserLoading,setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    request<User|null>('session').then(value => {if(active) setUser(value)}).catch(()=>{}).finally(()=>{if(active) setLoading(false)});
    return ()=>{active=false};
  },[]);
  async function login(email:string,password:string) {
    setUser(await request<User>('session',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password})}));
  }
  async function logout() {
    await request('session',{method:'DELETE'});
    setUser(null);
  }
  return <Session.Provider value={{user,isUserLoading,login,logout}}>{children}</Session.Provider>;
}
export function useUser() {
  const session = useContext(Session);
  if (!session) throw new Error('SessionProvider required');
  return session;
}
