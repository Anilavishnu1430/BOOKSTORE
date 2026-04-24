import React from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'
import { Button, TabItem, Tabs, TextInput } from "flowbite-react";
import { HiUserCircle } from "react-icons/hi";
import { HiBookOpen } from "react-icons/hi";
import { Card } from "flowbite-react";
import { HiTrash } from "react-icons/hi";
import { Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";



function AdminCareers() {
  return (
    <div>
      <AdminHeader />
      <div className='flex'>
        <div className='w-60 h-200 bg-yellow-500'>
          <AdminSidebar />
        </div>
        <div>
          <h1 className='text-center m-10 text-3xl'>Careers</h1>
          <div className=" w-full px-20">
            <div className="overflow-x-auto">
              <Tabs aria-label="Full width tabs" variant="fullWidth">
                <TabItem active title="Job Post" icon={HiBookOpen}>
                  <div className="p-6">

                    <div className="flex justify-between mb-10">

                      <div className="flex">
                        <TextInput
                          type="text"
                          placeholder="Job Title"
                          className="rounded-l-md"
                        />
                        <Button
                          color="dark"
                          className="hover:bg-yellow-500 rounded-r-md"
                        >
                          Search
                        </Button>
                      </div>
                      <Button
                        color="dark"
                        className="hover:bg-yellow-500 rounded-md"
                      >
                        Add Job +
                      </Button>
                    </div>
                    <h3 className="text-2xl font-semibold text-gray-800 mb-6">
                      Current openings:
                    </h3>
                    <Card className="bg-white shadow-md rounded-lg p-6 mb-6">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="text-xl font-bold text-gray-800 mb-2">
                            HR Assistant
                          </h4>
                          <p className="text-gray-600">
                            <span className="font-semibold">Location:</span> Kochi
                          </p>
                          <p className="text-gray-600">
                            <span className="font-semibold">Job Type:</span> Full-time
                          </p>
                          <p className="text-gray-600">
                            <span className="font-semibold">Salary:</span> ₹20,000–30,000/month
                          </p>
                          <p className="text-gray-600">
                            <span className="font-semibold">Qualification:</span> Bachelor’s degree in HR or related field
                          </p>
                          <p className="text-gray-600">
                            <span className="font-semibold">Experience:</span> 1–2 years
                          </p>
                          <p className="text-gray-600 mt-2">
                            <span className="font-semibold">Description:</span> Support HR operations including recruitment, onboarding, and employee engagement. Assist in maintaining records and ensuring smooth communication across departments.
                          </p>
                        </div>
                        <Button
                          color="failure"
                          className="flex items-center gap-2 px-6 text-white bg-red-700 hover:bg-yellow-500"
                        >
                          Delete <HiTrash className="text-lg" />
                        </Button>
                      </div>
                    </Card>
                  </div>

                </TabItem>
                <TabItem title="View Applicant" icon={HiUserCircle}>
                  <div className="overflow-x-auto">
                    <Table hoverable  className="border border-gray-300">
                      <TableHead style={{backgroundColor:"#000000"}}>
                        <TableRow>
                          <TableHeadCell>SI</TableHeadCell>
                          <TableHeadCell>Job Title</TableHeadCell>
                          <TableHeadCell>Name</TableHeadCell>
                          <TableHeadCell>Qualification</TableHeadCell>
                          <TableHeadCell>Email</TableHeadCell>
                          <TableHeadCell>Phone</TableHeadCell>
                          <TableHeadCell>Cover Letter</TableHeadCell>
                          <TableHeadCell>Resume</TableHeadCell>
                          <TableHeadCell>
                            <span className="sr-only">Edit</span>
                          </TableHeadCell>
                        </TableRow>
                      </TableHead>
                      <TableBody className="divide-y">
                        <TableRow className="bg-white">
                          <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
                            1
                          </TableCell>
                          <TableCell>Frontend Developer</TableCell>
                          <TableCell>Ken</TableCell>
                          <TableCell>BTech Cs</TableCell>
                          <TableCell>Ken@gmail.com</TableCell>
                          <TableCell>9087678904</TableCell>
                          <TableCell>Middleware....</TableCell>
                          <TableCell>Resume</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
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

export default AdminCareers
