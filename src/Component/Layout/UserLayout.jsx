import { useState,useEffect } from 'react'
import Login from '../Account/Login';
import { Outlet } from 'react-router-dom'
import Navbar from "../Navbar/Navbar"
import { useSelector } from 'react-redux';
export default function UserLayout() {
     const [authMode, setAuthMode] = useState("login");
     const user = useSelector((state) => state.auth?.user);

  useEffect(() => {
    if (user) {
      setAuthMode(null); 
    }
  }, [user]);
    return (
        <>
         <Navbar setAuthMode={setAuthMode} />
      {authMode && <Login mode={authMode} setAuthMode={setAuthMode}/>}
            <Outlet />
        </>
    )
}
