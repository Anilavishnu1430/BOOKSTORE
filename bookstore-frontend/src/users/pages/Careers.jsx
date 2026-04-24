import React, { useState } from 'react'
import Header from '../components/Header'
import Footer from "../../components/Footer";
import { TextInput, Button, Card, Textarea, FileInput } from "flowbite-react";
import { HiOutlineExternalLink } from "react-icons/hi";
import { Modal, ModalBody, ModalFooter, ModalHeader } from "flowbite-react";


function Careers() {
  const [openModal, setOpenModal] = useState(false);

  return (
    <div>
      <Header />
      <section className=" py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Careers</h1>
          <p className="text-gray-600 mb-8">
            Be part of our journey! At Book Store, we’re building a team of
            passionate individuals who love literature, innovation, and
            collaboration. Explore opportunities to grow your career with us.
          </p>
          <div className="flex mb-10">
            <TextInput
              type="text"
              placeholder="Job Title"
              className="w-full rounded-l-md"
            />
            <Button color="dark" className="hover:bg-yellow-500 rounded-r-md">
              Search
            </Button>
          </div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">
            Current openings:
          </h3>
          <Card className="bg-white shadow-md rounded-lg p-6 mb-6">
            <div className="flex justify-between items-top">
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
                  <span className="font-semibold">Description:</span> Support HR
                  operations including recruitment, onboarding, and employee
                  engagement. Assist in maintaining records and ensuring smooth
                  communication across departments.
                </p>
              </div>
              <div>
                <Button onClick={() => setOpenModal(true)} color="dark" className="flex items-center gap-2 px-6 hover:bg-yellow-500">Apply <HiOutlineExternalLink className="text-lg" /></Button>
                <Modal size='xl' dismissible show={openModal} onClose={() => setOpenModal(false)}>
                  <ModalHeader>Application Form</ModalHeader>
                  <ModalBody>
                    <div className="flex flex-col md:flex-row justify-evenly gap-6">
                      <div className="flex-1">
                        <TextInput id="fullName" placeholder="Full Name" required className="mb-5" />
                        <TextInput id="email" type="email" placeholder="Email Id" required />
                      </div>
                      <div className="flex-1">
                        <TextInput id="qualification" placeholder="Qualification" required className="mb-5" />
                        <TextInput id="phone" type="tel" placeholder="Phone" required />
                      </div>
                    </div>
                    <Textarea id="coverLetter" placeholder="Cover Letter" required className="mt-5" rows={4} />
                    <div className="mt-5">
                      <FileInput id="resume" helpertext="Upload your resume" />
                    </div>
                  </ModalBody>
                  <ModalFooter>
                    <div className="flex justify-end gap-4 mt-6">
                      <Button className='bg-gray-900 hover:bg-yellow-500'>Reset</Button>
                      <Button className='bg-gray-900 hover:bg-yellow-500'>Submit</Button>
                    </div>
                  </ModalFooter>
                </Modal>
              </div>
            </div>
          </Card>

        </div>
      </section>
      <Footer />
    </div>
  )
}

export default Careers
