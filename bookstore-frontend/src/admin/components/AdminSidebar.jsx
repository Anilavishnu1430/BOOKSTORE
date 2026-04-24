import React from 'react'
import { List, ListItem } from "flowbite-react";
import { HiHome, HiBookOpen, HiBriefcase, HiCog } from "react-icons/hi";
import { Link } from 'react-router-dom';


function AdminSidebar() {
  return (
    <div>
      <div className="flex justify-center mt-6">
        <img
          src="https://flowbite.com/docs/images/people/profile-picture-5.jpg"
          alt="Profile"
          className="w-24 h-24 rounded-full border-2 border-white"
        />
      </div>
      <div className="flex items-center justify-center gap-2 mt-5">
        <h2 className="text-xl font-semibold">Anila</h2>
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR24hy9dlk78YXM0cFFOHtKkihBPWKRDch0tQ&s"
          alt="Verified"
          className="w-5 h-5"
        />
      </div>
      <div className="flex justify-center items-center mt-10">
        <List className="w-56">
          <Link to="/admin-home">
            <ListItem icon={HiHome} active className="flex items-center justify-center gap-2 text-white hover:bg-gray-900 rounded-lg px-3 py-2">
              Home
            </ListItem>
          </Link>
          <Link to="/admin-books">
            <ListItem icon={HiBookOpen} className="flex items-center justify-center gap-2 text-white hover:bg-gray-900  rounded-lg px-3 py-2">
              All Books
            </ListItem>
          </Link>
          <Link to="/admin-careers">
            <ListItem icon={HiBriefcase} className="flex items-center justify-center gap-2 text-white hover:bg-gray-900 rounded-lg px-3 py-2">
              Careers
            </ListItem>
          </Link>
          <Link to="/admin-settings">
            <ListItem icon={HiCog} className="flex items-center justify-center gap-2 text-white hover:bg-gray-900 rounded-lg px-3 py-2">
              Settings
            </ListItem>
          </Link>
        </List>
      </div>
    </div>
  )
}

export default AdminSidebar
