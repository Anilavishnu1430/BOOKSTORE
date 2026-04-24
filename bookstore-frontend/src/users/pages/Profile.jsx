import React from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { Button, Card } from "flowbite-react";
import { TabItem, Tabs } from "flowbite-react";
import { Label, TextInput, Textarea, FileInput } from "flowbite-react";
import Editprofile from '../components/Editprofile'
import { MdSell } from "react-icons/md";
import { FaBook } from "react-icons/fa";
import { FaBookOpen } from "react-icons/fa";
import { addBookAPI } from "../../services/allAPIs";


function Profile() {

  const [bookDetails,setBookDetails]=React.useState({
    title:"",
    author:"",
    noofpages:"",
    imageUrl:"",
    price:"",
    dprice:"",
    abstract:"",
    publisher:"",
    language:"",
    isbn:"",
    category:"",
    userMail:"",
    uploadedImages:[]
  })

  const [preview,setPreview] = React.useState("")

  const [previewList,setPreviewList] = React.useState([])

  const handleUpload=(e)=>{
    console.log(e.target.files[0]);
    let imgArray = bookDetails.uploadedImages
    if(imgArray.length<3){
      imgArray.push(e.target.files[0])
    }

    setBookDetails({...bookDetails,uploadedImages:imgArray})

    let imgUrl = URL.createObjectURL(e.target.files[0])
    console.log(imgUrl);
    setPreview(imgUrl)

    let imageListArray = previewList
   if(imageListArray.length<3){
     imageListArray.push(imgUrl)
   }
    setPreviewList(imageListArray)
    console.log(previewList);
  }

  const handleAddBook=async()=>{
    console.log(bookDetails);

    const {title,author,noofpages,imageUrl,price,dprice,abstract,publisher,language,isbn,category,uploadedImages} = bookDetails

    if(title && author && noofpages && imageUrl && price && dprice && abstract && publisher && language && isbn && category && uploadedImages){
      try{
        let token = sessionStorage.getItem("token")
        const reqHeader = {
          Authorization : `Bearer ${token}`
        }
        const reqBody = new FormData()
        for(let key in bookDetails){
          if(key!="uploadedImages"){
            reqBody.append(key,bookDetails[key])
          }
          else{
            bookDetails.uploadedImages.forEach(item=>(
              reqBody.append("uploadedImages",item)
            ))
          }
        }

        const response = await addBookAPI(reqBody,reqHeader)
        console.log(response);
        if(response.status===200){
          alert(response.data.message)
          setBookDetails({
            title:"",
            author:"",
            noofpages:"",
            imageUrl:"",
            price:"",
            dprice:"",
            abstract:"",
            publisher:"",
            language:"",
            isbn:"",
            category:"",
            userMail:"",
            uploadedImages:[]
          })
        }
      }
      catch(err){
        console.log(err);
        alert("Error while adding Book")
      }
    }
    else{
      alert("Please fill the form")
    }

  }

  return (
    <div>
      <Header />
      <div className="relative bg-gray-500 h-20 flex items-center justify-center">
        <img
          src="https://flowbite.com/docs/images/people/profile-picture-5.jpg"
          alt="Profile"
          className="w-24 h-24 rounded-full absolute top-10 left-35 border border-white "
        />
      </div>

      <div className="w-5xl mx-auto mt-10 mb-10">
        <div>
          <div className="flex flex-col items-center mb-6">

          </div>
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-semibold">Anila</h2>
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR24hy9dlk78YXM0cFFOHtKkihBPWKRDch0tQ&s"
                className='w-5 h-5' />
            </div>
            <Editprofile />

          </div>
        </div>
         <p className="text-gray-700">
            Lorem ipsum dolor sit amet consectetur adipiscing elit. Laborum
            dignissimos nam voluptas, architecto totam voluptatem qui consequatur
            explicabo asperiores illum dolorem non sequi ipsam vero! Dolore cum
            aliquid amet recusandae? Lorem ipsum dolor sit amet consectetur
            adipiscing elit. Esse culpa ratione a voluptates natus magni eius
            consequuntur velit sint commodi ipsum fuga nulla, dignissimos officiis
            aut cum quos dolore alias.
          </p>
      </div>
      <div className="overflow-x-auto mx-10">
        <Tabs aria-label="Full width tabs" variant="fullWidth">
          <TabItem active title="sell book" icon={MdSell}>
            <div className="max-w-3xl mx-auto mt-10 mb-10 bg-gray-200 shadow-md rounded-lg p-8">

              <form className="space-y-6">
                <h2 className="text-2xl font-bold mb-6">Book Details</h2>

                <div className="flex flex-col md:flex-row gap-10">
                  <div className="flex-1 space-y-6">
                    <TextInput onChange={e=>setBookDetails({...bookDetails,title:e.target.value})} id="title" type="text" placeholder="Enter book title" />
                    <TextInput onChange={e=>setBookDetails({...bookDetails,author:e.target.value})} id="author" type="text" placeholder="Enter author name" />
                    <TextInput onChange={e=>setBookDetails({...bookDetails,noofpages:e.target.value})} id="pages" type="number" placeholder="Enter number of pages" />
                    <TextInput onChange={e=>setBookDetails({...bookDetails,imageUrl:e.target.value})} id="imageUrl" type="text" placeholder="Enter image URL" />
                    <TextInput onChange={e=>setBookDetails({...bookDetails,price:e.target.value})} id="price" type="number" placeholder="Enter price" />
                    <TextInput onChange={e=>setBookDetails({...bookDetails,dprice:e.target.value})} id="discountPrice" type="number" placeholder="Enter discount price" />
                    <Textarea onChange={e=>setBookDetails({...bookDetails,abstract:e.target.value})} id="abstract" rows={8} placeholder="Enter abstract or description" />
                  </div>

                  <div className="flex-1 space-y-6">
                    <TextInput onChange={e=>setBookDetails({...bookDetails,publisher:e.target.value})} id="publisher" type="text" placeholder="Enter publisher name" />
                    <TextInput onChange={e=>setBookDetails({...bookDetails,language:e.target.value})} id="language" type="text" placeholder="Enter language" />
                    <TextInput onChange={e=>setBookDetails({...bookDetails,isbn:e.target.value})} id="isbn" type="text" placeholder="Enter ISBN number" />
                    <TextInput onChange={e=>setBookDetails({...bookDetails,category:e.target.value})} id="category" type="text" placeholder="Enter category" />

                    <label  className="cursor-pointer flex flex-col items-center">
                      <TextInput onChange={(e)=>handleUpload(e)} id="author" type="file"  className='mb-3' required shadow hidden />
         {
          preview ?
          <div className='flex justify-evenly items-center'> 
           {previewList.length <3 ?  <div className='flex justify-evenly items-center'>
            <img src={preview} className='h-50' alt="" width={'100px'}/> <img src="https://static.vecteezy.com/system/resources/previews/010/794/780/original/add-button-3d-icon-png.png" alt=""  width={'50px'}/>
           </div> : "" }
          
          </div>
          :  <img src="https://cdn-icons-png.flaticon.com/512/4791/4791767.png" className='h-50' alt="" />
         }

         {
          preview &&  previewList.length<=3 ? 
             <div className='flex justify-evenly items-center'>
             { previewList.map(item=> <img src={item} width={'100px'}/>)}
            </div>:""
           
         }

                    </label>
                  </div>
                </div>

                <div className="flex justify-end gap-4 mt-6">
                  <Button className="bg-gray-900 hover:bg-yellow-500" type="reset">
                    Reset
                  </Button>
                  <Button onClick={handleAddBook} className="bg-gray-900 hover:bg-yellow-500">
                    Add Book
                  </Button>
                </div>
              </form>
            </div>

          </TabItem>
          <TabItem title="Book Status" icon={FaBook}>
            <div className="max-w-md mx-auto mt-10 mb-10">
              <div className="bg-white shadow-md rounded-lg p-6 relative">
                <div className="flex gap-4 items-center">
                  <img
                    src="https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1327997342i/318431.jpg"
                    alt="Long Walk to Freedom"
                    className="w-24 h-32 object-cover rounded"
                  />
                  <div>
                    <h3 className="text-lg font-bold">Long Walk to Freedom</h3>
                    <p className="text-gray-600">Nelson Mandela</p>
                    <p className="text-gray-800 font-semibold mt-2">$200</p>
                    <p className="text-sm text-gray-500">kijiji</p>
                  </div>
                </div>
                <span className="absolute top-4 right-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                  SOLD
                </span>
                <div className="flex justify-end mt-6">
                  <Button className='bg-gray-900 hover:bg-yellow-500'>Delete</Button>
                </div>
              </div>
            </div>

          </TabItem>
          <TabItem title="Purchase History" icon={FaBookOpen}>
            <div className="max-w-md mx-auto mt-10">
              <Card>
                <img src="https://m.media-amazon.com/images/I/815WORuYMML.jpg" alt="" className="w-32 h-48 object-cover rounded"
                />
                <h3 className="text-xl font-bold">The Da Vinci Code</h3>
                <p className="text-gray-600">Dan Brown</p>
                <p className="text-gray-800 font-semibold mt-2">$20</p>
                <p className="mt-3 text-gray-700 text-sm leading-relaxed">
                  In The Da Vinci Code, Harvard symbologist Robert Langdon is summoned
                  to the Louvre Museum in Paris, where the curator has been found
                  murdered. The crime scene is marked with cryptic symbols, leading
                  Langdon and cryptologist Sophie Neveu on a trail of secrets hidden in
                  famous artworks...
                </p>

                <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 w-15 rounded-full">
                  SOLD
                </span>


              </Card>
            </div>

          </TabItem>

        </Tabs>
      </div>
      <Footer />
    </div>
  )
}

export default Profile
