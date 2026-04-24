import { Button, Navbar } from 'flowbite-react'
import React from 'react'
import { Link } from 'react-router-dom'


function AdminHeader() {


  return (
    <div>
      <Navbar fluid className="bg-gray-900" >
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
           <Link to={'/login'}>
            <Button
              type="submit"
              className="bg-yellow-500 hover:bg-gray-600 text-white font-medium px-6 py-2 rounded-md "
            >
              Logout
            </Button>
           </Link>
          </div>
        </div>
      </Navbar>
      <Navbar className="bg-gray-500">
        <marquee behavior="scroll" direction="left" className="text-white font-semibold">
          Welcome Admin! You're all set to manage and monitor the system
        </marquee>
      </Navbar>




    </div>
  )
}

export default AdminHeader
