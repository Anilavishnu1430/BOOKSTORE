import React from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'
import { Card } from "flowbite-react";
import { HiBookOpen, HiUserGroup, HiUserCircle } from "react-icons/hi";


function AdminHome() {
  return (
    <div>
      <AdminHeader />
      <div className='flex'>
        <div className='w-60 h-screen bg-yellow-500'>
          <AdminSidebar />
        </div>
        <div>
          <section className="flex">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 w-full max-w-5xl">
              <Card className="bg-blue-800 text-white shadow-lg rounded-lg">
                <div className="flex flex-col items-center">
                  <HiBookOpen className="h-12 w-12 mb-3" />
                  <h2 className="text-lg font-semibold">Total Number of Books</h2>
                  <p className="text-2xl font-bold mt-2">100+</p>
                </div>
              </Card>
              <Card className="bg-green-800 text-white shadow-lg rounded-lg">
                <div className="flex flex-col items-center">
                  <HiUserCircle className="h-12 w-12 mb-3 text-white" />
                  <h2 className="text-lg font-semibold">Total Number of Users</h2>
                  <p className="text-2xl font-bold mt-2">100+</p>
                </div>
              </Card>
              <Card className="bg-yellow-500 text-gray-900 shadow-lg rounded-lg">
                <div className="flex flex-col items-center">
                  <HiUserGroup className="h-12 w-12 mb-3 text-white" />
                  <h2 className="text-lg font-semibold">Total Number of Employees</h2>
                  <p className="text-2xl font-bold mt-2">100+</p>
                </div>
              </Card>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default AdminHome
