import React from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'
import { Button, Label, TextInput } from 'flowbite-react'


function AdminSettings() {
  return (
    <div>
      <AdminHeader />
      <div className='flex'>
        <div className='w-60 h-screen bg-yellow-500'>
          <AdminSidebar />
        </div>
        <div className="p-10">
          <h1 className="text-center mb-10 text-3xl">Settings</h1>
          <div className="flex justify-between items-center gap-10">
            <div className="w-1/2 text-gray-700">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis enim porro voluptas, laborum rem ipsa, sapiente cupiditate vero nam iste consequuntur ut veniam modi culpa praesentium ad eius, qui quidem.
            </div>
            <div className="w-1/2">
              <div className="flex flex-col items-center mb-6">
                <div className="relative">
                  <img
                    src="https://flowbite.com/docs/images/people/profile-picture-5.jpg"
                    alt="Profile"
                    className="w-24 h-24 rounded-full object-cover"
                  />
                  <label
                    htmlFor="file"
                    className="absolute bottom-0 right-0 cursor-pointer flex flex-col items-center"
                  >
                    <input id="file" type="file" className="hidden" />
                    <img
                      src="https://cdn-icons-png.flaticon.com/512/1159/1159633.png"
                      alt=""
                      className="w-5 h-5"
                    />
                  </label>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name" value="Name" />
                  <TextInput id="name" placeholder="Name" className="w-full" />
                </div>
                <div>
                  <Label htmlFor="password1" value="Password" />
                  <TextInput id="password1" type="password" placeholder="Password" className="w-full" />
                </div>
                <div>
                  <Label htmlFor="password2" value="Confirm Password" />
                  <TextInput id="password2" type="password" placeholder="Confirm Password" className="w-full" />
                </div>
                <div>
                  <Label htmlFor="store" value="Store User" />
                  <TextInput id="store" placeholder="Store user" className="w-full" />
                </div>
              </div>

              <div className="flex justify-end gap-4 mt-6">
                <Button className="bg-gray-900 hover:bg-yellow-500">Reset</Button>
                <Button className="bg-gray-900 hover:bg-yellow-500">Update</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminSettings
