import React, { useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { Card, Button } from "flowbite-react";
import { Link } from 'react-router-dom';
import { viewhomeBooksAPI } from "../../services/allAPIs";
import { FloatingLabel } from "flowbite-react";

function Home() {

  const [token,setToken]=React.useState("")
  const [allBooks,setAllBooks]=React.useState([])
    console.log(token);
    useEffect(()=>{
      setToken(sessionStorage.getItem("token"))
      viewhomeBooks()
    },[token])
  
    const viewhomeBooks = async()=>{
      try{
        // const reqHeader = {
        //   Authorization : `Bearer ${token}`
        // }
        const response = await viewhomeBooksAPI()
        console.log(response);
        setAllBooks(response.data.homeBook)
      }
      catch(err){
        console.log(err)
      }
    }

  return (
    <div>
      <Header/>
      <section className='w-ful h-screen bg-[url(https://cdn.pixabay.com/photo/2016/06/01/06/26/open-book-1428428_1280.jpg)] bg-cover bg-center bg-fixed flex items-center justify-center'>
        <div className="bg-opacity-50 p-10 rounded-lg text-center max-w-xl">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to Book Store
        </h1>
        <p className="text-gray-900 mb-6">
          Discover new arrivals, best sellers, and timeless classics.
        </p>
         <div className='mx-auto w-120 mt-5'>
            <FloatingLabel variant='outlined' placeholder='Search Books' style={{ backgroundColor: 'beige' }} />
            
          </div>
      </div>
      </section>

      <section className="bg-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">NEW ARRIVALS</h1>
        <p className="text-gray-600 mb-8">Explore Our Latest Collection</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
           {
              allBooks.length>0?
              allBooks.map(item=>(
                <Card className="hover:shadow-lg transition-shadow">
                <img
                  src={item.imageUrl}
                  alt="Dqe Book"
                  className="w-full h-64 object-cover rounded"
                />
                <h3 className="text-lg font-semibold text-gray-800 mt-4">{item.title}</h3>
                <p className="text-gray-600">$ {item.price}</p>
              </Card>
              ))
              :"no book found"
            }
        </div>

        <Link to={'/allBooks'}>
        <Button
          color="dark"
          className="mt-10 font-medium hover:bg-yellow-500 transition-colors mx-auto"
        >
          Explore More
        </Button>
        </Link>
      </div>
    </section>


    <section className="bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            FEATURED AUTHORS
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            Captivates with every word.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Our featured author has touched the hearts of readers worldwide with
            stories that blend imagination and emotion. Their works are known for
            vivid characters, compelling plots, and themes that resonate deeply
            with audiences of all ages.
          </p>
          <p className="text-gray-700 leading-relaxed">
            With multiple bestsellers and literary awards, they continue to inspire
            new generations of readers. Dive into their latest releases and
            experience storytelling that stays with you long after the last page.
          </p>
        </div>


        <div className="flex justify-center md:justify-end">
          <Card className="w-80 shadow-lg rounded-lg overflow-hidden">
            <img
              src="https://t4.ftcdn.net/jpg/02/32/16/11/360_F_232161181_HP9vaSVs2tk2G3o1jfVH5QG7BceWnlyu.jpg"
              alt="Featured Author"
              className="w-full h-96 object-cover"
            />
          </Card>
        </div>
      </div>
    </section>


    <section className="bg-gray-100 py-16">
      <div className="max-w-4xl mx-auto text-center px-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">TESTIMONIALS</h1>
        <p className="text-lg text-gray-600 mb-8">See What Others Are Saying</p>

        <div className="flex flex-col items-center mb-6">
          <img
            src="https://i.pinimg.com/originals/d7/37/94/d737946d153beb56555ed95ab0af1ee1.jpg"
            alt="Treesa Joseph"
            className="w-32 h-32 rounded-full shadow-lg object-cover mb-4"
          />
          <h3 className="text-xl font-semibold text-gray-800">Treesa Joseph</h3>
        </div>

        <p className="text-gray-700 leading-relaxed mb-4">
          “The Book Store has completely transformed my reading journey. Their
          collection is diverse, and I always find something inspiring every
          time I visit.”
        </p>
        <p className="text-gray-700 leading-relaxed">
          “The staff is friendly, and the recommendations are spot‑on. I’ve
          discovered authors I would never have come across otherwise. Truly a
          wonderful experience for any book lover.”
        </p>
      </div>
    </section>



<Footer/>

    </div>
  )
}

export default Home
