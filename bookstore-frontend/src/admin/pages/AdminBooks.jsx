import React from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'
import { Button, TabItem, Tabs } from "flowbite-react";
import { HiUserCircle } from "react-icons/hi";
import { HiBookOpen } from "react-icons/hi";
import { Card } from "flowbite-react";
import { approveABookAPI, deleteABookAPI, getAllBookAPI , getAllUserAPI, rejectABookAPI } from '../../services/allAPIs';
import { useEffect } from 'react';
import { serverURL } from '../../services/serverURL';
import { MdDelete } from "react-icons/md";
import { TiTick } from "react-icons/ti";
import { IoCloseSharp } from "react-icons/io5";


function AdminBooks() {
  const [allBooks,setAllBooks]=React.useState([])
  const [allUsers,setAllUsers]=React.useState([])

  const getAllBooks = async()=>{
    const token = sessionStorage.getItem("token");
    const reqHeader = {
      Authorization : `Bearer ${token}`
    }
    console.log(token);
    try{
      
      const response = await getAllBookAPI(reqHeader)
      console.log(response);
      setAllBooks(response.data.allbook)
    }
    catch(err){
      console.log(err);
    }
  }

  const getAllUsers = async()=>{
    const token = sessionStorage.getItem("token");
    console.log(token);
    const reqHeader = {
      Authorization : `Bearer ${token}`
    }
    try{
      const response = await getAllUserAPI(reqHeader)
      console.log(response);
      setAllUsers(response.data.allusers)
    }
    catch(err){
      console.log(err);
    }
  }

  const handleDelete = async(id)=>{
    const token = sessionStorage.getItem("token");
    console.log(token);
    const reqHeader = {
      Authorization : `Bearer ${token}`
    }
    try{
      const response = await deleteABookAPI(id,reqHeader)
      console.log(response);
      getAllBooks()
    }
    catch(err){
      console.log(err);
    }
  }

  const handleApprove = async(id)=>{
    const token = sessionStorage.getItem("token");
    console.log(token);
    const reqHeader = {
      Authorization : `Bearer ${token}`
    }
    try{
      const response = await approveABookAPI(id,reqHeader)
      console.log(response);
      getAllBooks()
    }
    catch(err){
      console.log(err);
    }
  }

  const handleReject = async(id)=>{
    const token = sessionStorage.getItem("token");
    console.log(token);
    const reqHeader = {
      Authorization : `Bearer ${token}`
    }
    try{
      const response = await rejectABookAPI(id,reqHeader)
      console.log(response);
      getAllBooks()
    }
    catch(err){
      console.log(err);
    }
  }

  useEffect(()=>{  
    getAllBooks()
    getAllUsers()
  },[])

  return (
    <div>
      <AdminHeader />
      <div className='flex'>
        <div className='w-60 h-screen bg-yellow-500'>
          <AdminSidebar />
        </div>
        <div>
          <h1 className='text-center m-10 text-3xl'>All Books</h1>
          <div className=" w-full px-20">
            <div className="overflow-x-auto">
              <Tabs aria-label="Full width tabs" variant="fullWidth">
                <TabItem active title="Book List" icon={HiBookOpen}>
                  <div className="flex flex-wrap justify-center gap-6 p-6">
                    {
                      allBooks.length>0?
                      allBooks.map(item=>(
                        <div className="w-64 bg-white shadow-lg rounded-md overflow-hidden">
                          <MdDelete onClick={()=>handleDelete(item._id)} className='text-red-500 text-2xl float-end m-5'/>
                      <img
                        src={item.imageUrl}
                        alt="book image"
                        className="w-full object-cover"
                      />
                      <div className="p-3">
                        <h3 className="text-lg font-semibold">{item.author}</h3>
                        <p className="text-sm text-gray-600">{item.title}</p>
                        <p className="text-sm text-gray-600">$<del>{item.dprice}</del> ${item.price}</p>
                        {
                          item.status==="pending"?
                          <div className='flex justify-evenly mt-5'>
                          <Button onClick={()=>handleApprove(item._id)} className="bg-gray-900 hover:bg-yellow-500 mb-6 w-20">
                            <TiTick />
                          </Button>
                          <Button onClick={()=>handleReject(item._id)} className="bg-gray-900 hover:bg-yellow-500 mb-6 w-20">
                              <IoCloseSharp />
                          </Button>
                        </div>
                          :
                          item.status==="Approved"?
                          <Button onClick={()=>handleReject(item._id)} className="bg-gray-900 hover:bg-yellow-500 mb-6 mt-6 w-20">
                            Approved
                          </Button>
                          :
                          <Button onClick={()=>handleApprove(item._id)} className="bg-gray-900 hover:bg-yellow-500 mb-6 mt-6 w-20">
                            Rejected
                          </Button>
                        }
                      </div>
                      
                    </div>
                      ))
                      :"no book found"
                    }
                  </div>
                </TabItem>
                <TabItem title="Users" icon={HiUserCircle}>
                  <div className="flex flex-wrap justify-center gap-6 p-6">
                    {
                      allUsers.length>0?
                      allUsers.map(item=>(
                        <Card className="w-92 shadow-md p-4">
                      <p className="text-sm font-medium text-red-600 mb-3">
                       ID: {item._id}
                      </p>
                      <div className="flex items-center gap-4">
                        <img
                          src={`${serverURL}/uploads/${item.profile}`}
                          alt="Profile"
                          className="w-12 h-12 rounded-full border"
                        />
                        <div>
                          <h5 className="text-lg font-semibold text-blue-600">{item.username}</h5>
                          <p className="text-sm text-orange-500">{item.email}</p>
                        </div>
                      </div>
                    </Card>
                      ))
                      :"No user Find"
                    }
                  </div>

                </TabItem>
              </Tabs>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default AdminBooks
