import React, { useContext, useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { Button, FloatingLabel, Radio, TextInput, Label, Card } from "flowbite-react";
import { data, Link } from 'react-router-dom';
import { viewAllBooksAPI } from "../../services/allAPIs";
import { searchContext } from '../../context/SearchContextShare';

function AllBooks() {

  const [token,setToken]=React.useState("")
  const [allBooks,setAllBooks]=React.useState([])
  const [dummyBooks,setDummyBooks]=React.useState([])
  const {searchKey,setSearchKey}=useContext(searchContext)
  console.log(searchKey);
  
  console.log(token);
  useEffect(()=>{
    setToken(sessionStorage.getItem("token"))
    viewAllBooks(searchKey)
  },[token,searchKey])

  const viewAllBooks = async(searchKey)=>{
    try{
      const reqHeader = {
          Authorization : `Bearer ${token}`
        }
      const response = await viewAllBooksAPI(searchKey,reqHeader)
      console.log(response);
      setAllBooks(response.data.viewBook)
      setDummyBooks(response.data.viewBook)
    }
    catch(err){
      console.log(err)
    }
  }

  const handleFilter=(fltr)=>{
    console.log(fltr);
    if(fltr=="All"){
      setAllBooks(dummyBooks)
    }
    else{
      setAllBooks(dummyBooks.filter(item=>(item.category).toLowerCase().trim()==fltr.toLowerCase().trim()))
    }
  }

  // const handleSearch=()=>{
  //   if (searchKey === "") {
  //     setAllBooks(dummyBooks)
  //   } 
  //   else {
  //     setAllBooks(dummyBooks.filter(item =>item.title?.toLowerCase().includes(searchKey.toLowerCase().trim()))
  //     )
  //   }
  // }

  return (
    <div>
      <Header />
      {
        token ?

        <div>
          <h1 className='text-center mt-6 text-2xl'>Collections</h1>
      <div className='mx-auto flex items-center gap-3 w-full max-w-3xl mt-5'>
        <FloatingLabel onChange={(e)=>setSearchKey(e.target.value)} variant='outlined' placeholder='Search Books' style={{ backgroundColor: 'beige' }} className="flex-1 w-full" />
        {/* <Button onClick={handleSearch} color="gray" className="hover:bg-yellow-500">Search</Button> */}
      </div>
      <div className='flex'>
        <div className='p-10'>
          <div className="flex max-w-md flex-col gap-4">
            <div className="flex items-center gap-2">
              <Radio onClick={()=>handleFilter("All")} id="All" name="countries" value="All" />
              <Label htmlFor="Philosophy">All Category</Label>
            </div>
            <div className="flex items-center gap-2">
              <Radio onClick={()=>handleFilter("Literary Fiction")} id="literary-fiction" name="countries" value="Literary Fiction" />
              <Label htmlFor="literary-fiction">Literary Fiction</Label>
            </div>
            <div className="flex items-center gap-2">
              <Radio onClick={()=>handleFilter("Philosophy")} id="Philosophy" name="countries" value="Philosophy" />
              <Label htmlFor="Philosophy">Philosophy</Label>
            </div>
            <div className="flex items-center gap-2">
              <Radio onClick={()=>handleFilter("Thriller")} id="thriller" name="countries" value="Thriller" />
              <Label htmlFor="thriller">Thriller</Label>
            </div>
            <div className="flex items-center gap-2">
              <Radio onClick={()=>handleFilter("Romance")} id="romance" name="countries" value="Romance" />
              <Label htmlFor="romance">Romance</Label>
            </div>
            <div className="flex items-center gap-2">
              <Radio onClick={()=>handleFilter("Horror")} id="Horror" name="countries" value="Horror" />
              <Label htmlFor="romance">Horror</Label>
            </div>
            <div className="flex items-center gap-2">
              <Radio onClick={()=>handleFilter("Auto Biography")} id="Auto Biography" name="countries" value="Auto Biography" />
              <Label htmlFor="romance">Auto Biography</Label>
            </div>
            <div className="flex items-center gap-2">
              <Radio onClick={()=>handleFilter("Self help")} id="Self help" name="countries" value="Self Help" />
              <Label htmlFor="romance">Self help</Label>
            </div>
            <div className="flex items-center gap-2">
              <Radio onClick={()=>handleFilter("Politics")} id="Politics" name="countries" value="Politics" />
              <Label htmlFor="romance">Politics</Label>
            </div>
          </div>
        </div>
        <div className='flex flex-wrap gap-6 m-5'>
          {
            allBooks.length>0?
            allBooks.map(item=>(
              
           <Card className='max-w-sm flex flex-col'>
            <div className="w-full h-64">
              <img
                src={item.imageUrl}
                alt="image alt"
                className="w-full h-full object-cover rounded"
              />
            </div>
            <h3 className="text-lg font-semibold">{item.title}</h3>
            <p className="text-sm text-gray-600">{item.author}</p>
            <Link to={`/viewbook/${item._id}`}>
              <Button color="gray" className="mt-3 w-full hover:bg-yellow-500">
                View Details
              </Button>
            </Link>
          </Card>
          
            ))
            :
            "No Books found"
          }
        </div>
      </div>
        </div>

        :

        <div className='h-screen bg-gray-200 text-center'>
          <h1 className='text-5xl text-center pt-60'>Please Login</h1>
          <Link to={'/login'}>
          <button className='bg-gray-900 text-white p-3 rounded-2xl mt-6 shadow-2xl hover:bg-yellow-500'>Login Now</button>
          </Link>
        </div>
      }

      <Footer />
    </div>
  )
}

export default AllBooks
