import React from 'react'
import { FaInstagram, FaTwitter, FaPinterest, FaLinkedin } from "react-icons/fa";
import { Button, TextInput } from "flowbite-react";



function Footer() {
  return (
    <div>
      <footer className="bg-gray-900 text-gray-200 py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-10 ">
        <div className="flex-1 ">
          <h3 className="text-xl font-semibold mb-4">ABOUT US</h3>
          <p className="text-gray-400">
            At Book Store, we believe in the power of stories to inspire, educate,
            and entertain. Our mission is to connect readers with authors across
            genres, offering a curated collection that celebrates both timeless
            classics and modern masterpieces.
          </p>
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-semibold mb-4">NEWSLETTER</h3>
          <p className="text-gray-400 mb-4">Stay updated with our latest arrivals and offers</p>
          <form className="flex flex-col sm:flex-row gap-3">
            <TextInput
              type="email"
              placeholder="Enter your email"
              className="flex-1"
              required
            />
            <Button color="dark" className="hover:bg-yellow-500">
              Subscribe
            </Button>
          </form>
        </div>
        <div className="flex-1 flex flex-col items-center">
          <h3 className="text-xl font-semibold mb-4">FOLLOW US</h3>
          <p className="text-gray-400 mb-4">Let’s stay connected</p>
          <div className="flex space-x-4 text-2xl">
            <a href="#" className="hover:text-yellow-500"><FaInstagram /></a>
            <a href="#" className="hover:text-yellow-500"><FaTwitter /></a>
            <a href="#" className="hover:text-yellow-500"><FaPinterest /></a>
            <a href="#" className="hover:text-yellow-500"><FaLinkedin /></a>
          </div>
        </div>
      </div>
      <div className="mt-10 border-t border-gray-700 pt-6 text-center text-gray-400 text-sm">
        © 2026 Book Store. All rights reserved.
      </div>
    </footer>
    </div>
  )
}

export default Footer
