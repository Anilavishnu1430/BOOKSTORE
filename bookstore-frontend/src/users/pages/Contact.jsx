import React from 'react'
import Header from '../components/Header'
import Footer from "../../components/Footer";
import { TextInput, Textarea, Button } from "flowbite-react";
import { Link } from "react-router-dom";

function Contact() {
  return (
    <div>
      <Header />
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Contact Us</h1>
          <p className="text-gray-600 mb-10">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt fuga
            nostrum illum distinctio eum quidem recusandae soluta aliquam.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

            <div className="bg-gray-100 shadow-md rounded-lg p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                Send me Message
              </h3>
              <form className="space-y-4">
                <TextInput type="text" placeholder="Name" required />
                <TextInput type="email" placeholder="Email Id" required />
                <Textarea placeholder="Message" rows={4} required />
                <Button
                  type="submit"
                  className="bg-gray-900 hover:bg-yellow-500 text-white font-medium px-6 py-2 rounded-md "
                >
                  Send
                </Button>

              </form>
            </div>


            <div>
              <div className="mb-6 space-y-2">
                <p className="text-gray-700">
                  <span className="font-semibold">Address:</span> 123 Main Street,
                  Apt 4B, Anytown, CA 91234
                </p>
                <p className="text-gray-700">
                  <span className="font-semibold">Phone:</span> +91 9876541230
                </p>
                <p className="text-gray-700">
                  <span className="font-semibold">Email: </span>
                  Bookstore@gmail.com
                </p>
              </div>
              <iframe
                title="map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15720.123456789!2d76.357!3d10.015!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d123456789%3A0xabcdef!2sKakkanad%2C%20Kerala!5e0!3m2!1sen!2sin!4v123456789"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                className="rounded-lg shadow-md"
              ></iframe>
            </div>
          </div>
        </div>
      </section>


      <Footer />
    </div>
  )
}

export default Contact
