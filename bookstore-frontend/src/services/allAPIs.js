import commonAPI from "./commonAPI"
import { serverURL } from "./serverURL"

//Register API - POST(reqBody)
export const registerAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/register`,reqBody,"")
}

//Login API - POST(reqBody)
export const loginAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/login`,reqBody,"")
}

//GoogleLogin API - POST(reqBody)
export const googleLoginAPI = async(reqBody)=>{
    return await commonAPI('POST',`${serverURL}/api/googleLogin`,reqBody,"")
}

//addbook - /api/addbook
export const addBookAPI = async(reqBody,reqHeader)=>{
    return await commonAPI('POST',`${serverURL}/api/addBook`,reqBody,reqHeader)
}

//viewbook - /api/viewBooks
export const viewAllBooksAPI = async(searchKey,reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/viewBooks?search=${searchKey}`,"",reqHeader)
}

//homebook - /api/viewBooks
export const viewhomeBooksAPI = async()=>{
    return await commonAPI('GET',`${serverURL}/api/homeBooks`,"","")
}

//getABook - /api/getABook
export const getABookAPI = async(id,reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getABook/${id}`,"",reqHeader)
}

//USER PROFILE UPDATION - endpoints define
export const updateUserProfileAPI = async(id,reqBody,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/updateProfile/${id}`,reqBody,reqHeader)
}

//Get All books
export const getAllBookAPI = async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getAllBooks`,"",reqHeader)
}

//Get All Users
export const getAllUserAPI = async(reqHeader)=>{
    return await commonAPI('GET',`${serverURL}/api/getAllUsers`,"",reqHeader)
}

//deleteABook - /api/getABook
export const deleteABookAPI = async(id,reqHeader)=>{
    return await commonAPI('DELETE',`${serverURL}/api/deleteABook/${id}`,"",reqHeader)
}

//approveABook - /api/getABook
export const approveABookAPI = async(id,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/approveABook/${id}`,"",reqHeader)
}

//rejectABook - /api/getABook
export const rejectABookAPI = async(id,reqHeader)=>{
    return await commonAPI('PUT',`${serverURL}/api/rejectABook/${id}`,"",reqHeader)
}