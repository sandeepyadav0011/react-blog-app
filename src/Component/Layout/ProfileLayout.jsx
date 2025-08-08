import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../Navbar/Navbar'
import Sidebar from '../Navbar/Sidebar'
import "./Layout.css"
const ProfileLayout = () => {
    const divStyle = {
  marginLeft: "300px",
  marginTop: "30px",
};

if (window.innerWidth <= 768) {
  divStyle.marginLeft = "0px";
}

    return (
        <>
            <Navbar />
            <div className="flex ">

                <div className="hidden sm:block">
                    <Sidebar />
                </div>
                <div  className="outlet flex  flex-col w-[800px] ">
                    <Outlet />
                </div>
            </div>




        </>
    )
}

export default ProfileLayout