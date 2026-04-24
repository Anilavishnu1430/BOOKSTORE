import React, { useEffect } from 'react'
import { Button } from "flowbite-react";
import { FaEye } from "react-icons/fa";
import Header from '../components/Header';
import Footer from '../../components/Footer'
import { Modal, ModalBody, ModalFooter, ModalHeader } from "flowbite-react";
import { useState } from "react";
import { Link, useParams } from 'react-router-dom';
import { getABookAPI } from "../../services/allAPIs";

function Viewbook() {

  const [token,setToken]=React.useState("")
  const {id} = useParams()
  console.log(id);
  
    const [book,setBook]=React.useState({})
    console.log(token);
    useEffect(()=>{
      setToken(sessionStorage.getItem("token"))
      getBook(id)
    },[token])
  
    const getBook = async(id)=>{
      try{
        const reqHeader = {
            Authorization : `Bearer ${token}`
          }
        const response = await getABookAPI(id,reqHeader)
        console.log(response);
        setBook(response.data.book)
      }
      catch(err){
        console.log(err)
      }
    }

  const [openModal, setOpenModal] = useState(false);
  return (
    <div>
      <Header />

      <div className='flex justify-evenly p-20'>
        <div>
          <img
            src={book.imageUrl}
            alt="Becoming Book Cover"
            className="w-64 h-80 rounded shadow-md"
          />
        </div>
        <div className='text-center ps-10'>
          <div>

            <p onClick={() => setOpenModal(true)}><span style={{ float: "right", marginRight: "10px" }}><FaEye /></span></p>
            <Modal size='5xl' dismissible show={openModal} onClose={() => setOpenModal(false)}>
              <ModalHeader>Real Image</ModalHeader>
              <ModalBody>
                <div className='flex justify-evenly'>
                  <img
            src="https://m.media-amazon.com/images/I/81KGjsBXQ7L._AC_UF1000,1000_QL80_.jpg"
            alt="Becoming Book Cover"
            className="w-50 h-auto rounded shadow-md"
          />
          <img
            src="https://m.media-amazon.com/images/I/81KGjsBXQ7L._AC_UF1000,1000_QL80_.jpg"
            alt="Becoming Book Cover"
            className="w-50 h-auto rounded shadow-md"
          />
          <img
            src="https://m.media-amazon.com/images/I/81KGjsBXQ7L._AC_UF1000,1000_QL80_.jpg"
            alt="Becoming Book Cover"
            className="w-50 h-auto rounded shadow-md"
          />
                </div>
              </ModalBody>
              <ModalFooter>
                <Button color="alternative" onClick={() => setOpenModal(false)}>
                  Close
                </Button>
              </ModalFooter>
            </Modal>
          </div>
          <h1 className='text-5xl'>{book.title}</h1>
          <h4 className='text-4xl my-3'>{book.author}</h4>
          <h4 className='text-4xl my-3'>Price : <strike> ${book.price}</strike> ${book.dprice}</h4>
          <p>{book.abstract}</p>
          <div className="flex justify-evenly gap-4 mt-6">
            <Link to={"/allbooks"}><Button className="bg-gray-900 hover:bg-yellow-500">Back</Button></Link>
            <Button className="bg-gray-900 hover:bg-yellow-500">Buy $46</Button>
          </div>
        </div>
      </div>
      <Footer />
    </div>

    
  )
}

export default Viewbook
