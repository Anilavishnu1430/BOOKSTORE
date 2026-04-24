import React, { useEffect } from 'react';
import { serverURL } from '../../services/serverURL';
import {
  Avatar,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarToggle,
} from "flowbite-react";
import { Link } from 'react-router-dom';



function Header() {
  const [token,setToken]=React.useState("")
  const [userDetails,setuserDetails]=React.useState({})

  useEffect(()=>{
    setToken(sessionStorage.getItem("token"))
    setuserDetails(JSON.parse(sessionStorage.getItem("existingUser")))
  },[token])


  return (
    <div>
      <Navbar fluid  className="bg-gray-900" >
  <div className="flex justify-between w-full items-center">
    
    <div className="flex items-center">
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmZBWXUFYSEz3ZFW7Fa7wtzKdtMgcPqNpWvQ&s"
        className="mr-3 h-6 sm:h-9 rounded-full"
        alt="Book Store Logo"
      />
    </div>

    <div className="flex justify-center flex-1">
      <h1 className="text-xl font-semibold text-yellow-600 " >
        Book Store
      </h1>
    </div>

    <div className="flex md:order-2">
      {
        token ?
        <Dropdown
        arrowIcon={false}
        inline
        label={
          <Avatar
            alt="User settings"
            img={`${serverURL}/uploads/${userDetails.profile}`}
            rounded
          />
        }
      >
        <DropdownHeader>
          <span className="block text-sm">{userDetails.username}</span>
          <span className="block truncate text-sm font-medium">{userDetails.email}</span>
        </DropdownHeader>
        <Link to={"/profile"}><DropdownItem>Profile</DropdownItem></Link>
        <DropdownItem>Settings</DropdownItem>
        <DropdownItem>Earnings</DropdownItem>
        <DropdownDivider />
        <Link to={"/login"}><DropdownItem>Sign out</DropdownItem></Link>
      </Dropdown>
      :
      <Dropdown
        arrowIcon={false}
        inline
        label={
          <Avatar
            alt="User settings"
            img="https://img.favpng.com/24/7/21/computer-icons-google-account-icon-design-login-png-favpng-jFjxPac6saRuDE3LiyqsYTEZM.jpg"
            rounded
          />
        }
      >
        
        <Link to={"/login"}><DropdownItem>Login</DropdownItem></Link>
        <Link to={"/register"}><DropdownItem>Register</DropdownItem></Link>
      </Dropdown>
      }
      <NavbarToggle />
    </div>
  </div>
</Navbar>

    <Navbar className="bg-gray-500">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-center">
          <div className="flex space-x-8">
            <Link
              to="/"
              className="text-white hover:text-yellow-400 font-medium transition-colors"
            >
              Home
            </Link>
            <Link
              to="/allbooks"
              className="text-white hover:text-yellow-400 font-medium transition-colors"
            >
              Books
            </Link>
            <Link to="/careers"
              className="text-white hover:text-yellow-400 font-medium transition-colors"
            >
              Careers
            </Link>
            <Link
              to="/contact"
              className="text-white hover:text-yellow-400 font-medium transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </Navbar>


    </div>
  )
}

export default Header
