import React from 'react'
import { Button, Label, TextInput, Card } from "flowbite-react";
import { Link } from 'react-router-dom';
import { registerAPI } from '../services/allAPIs';
import { loginAPI } from '../services/allAPIs';
import { googleLoginAPI } from '../services/allAPIs';
import { ToastContainer, toast , Bounce } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";

function Auth({ register }) {
  console.log(register);

  const navigate = useNavigate();

  //to hold userdetails from the form
  const [userDetails,setUserDetails]=React.useState({
    username:"",
    email:"",
    password:""
  })

  const handleRegister=async()=>{
    console.log(userDetails);
    if(userDetails.username && userDetails.email && userDetails.password){
      try{
      const response = await registerAPI(userDetails)
      console.log(response);
      if(response.status===201){
        toast.success(response.data.message, {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
        transition: Bounce,
        });
        setTimeout(()=>{
          navigate("/login")
        },4000)
        setUserDetails({
          username:"",
          email:"",
          password:"",
        })
      }
      else{
        console.log(response);
        
      }
    }
    catch(err){
      console.log(err);
      console.log(err.response.data);
      toast.error(err.response.data.message, {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
        transition: Bounce,
        });
    }
    }
    else{
      toast.warn('Please fill the form', {
      position: "top-center",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "colored",
      transition: Bounce,
      });
    }
  }

  const handleLogin=async()=>{
    console.log(userDetails);
    if(userDetails.email && userDetails.password){
      try{
      const response = await loginAPI(userDetails)
      console.log(response);
      if(response.status===200){
        sessionStorage.setItem('token', response.data.token);
        sessionStorage.setItem("existingUser",JSON.stringify(response.data.existingUser))
        toast.success(response.data.message, {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
        transition: Bounce,
        });
        if(response.data.existingUser.role=="user"){
          setTimeout(()=>{
          navigate("/")
        },4000)
        setUserDetails({
          email:"",
          password:"",
        })
        }
        else{
          setTimeout(()=>{
          navigate("/admin-home")
        },4000)
        setUserDetails({
          email:"",
          password:"",
        })
        }
      }
    }
    catch(err){
      console.log(err);
      console.log(err.response.data);
      toast.error(err.response.data.message, {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
        transition: Bounce,
        });
    }
    }
    else{
      toast.warn('Please fill the form', {
      position: "top-center",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "colored",
      transition: Bounce,
      });
    }
  }

  const handleGoogleLogin=async(credential)=>{
    console.log(credential);
    const decoded = jwtDecode(credential.credential);
    console.log(decoded);
    try{
      const response = await googleLoginAPI({
        email:decoded.email,
        password:"googlepswd",
        username:decoded.name,
        profile:decoded.picture,
      });
      console.log(response);
       if (response.status === 200) {
          sessionStorage.setItem("token",response.data.token)
          sessionStorage.setItem("existingUser",JSON.stringify(response.data.existingUser) )
        }
        else if(response.status === 201){
          sessionStorage.setItem("token",response.data.token)
          sessionStorage.setItem("existingUser",JSON.stringify(response.data.newUser) )
        }
        navigate('/')
    }
    catch(err){
      console.log(err); 
    }
  }
  
  return (
    <div>

      <section className="min-h-screen flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: "url('https://cdn.pixabay.com/photo/2016/10/26/10/05/book-1771073_1280.jpg')"}}>
        <Card className="w-full max-w-md bg-gray-900 text-gray-200 shadow-lg">
          <h1 className="text-yellow-600 text-2xl font-bold text-center mb-1">Book Store</h1>
          {
            register ?
              <h1 className="text-2xl font-bold text-center text-gray-200 mb-3">
                Register
              </h1>
              :
              <h1 className="text-2xl font-bold text-center text-gray-200 mb-6">
                Login
              </h1>
          }

          <form className="space-y-5">
            {
              register &&
              <div>
                <Label htmlFor="username" value="Username" className="mb-1 text-gray-200" />Username<Label />
                <TextInput onChange={e=>setUserDetails({...userDetails,username:e.target.value})}
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  required
                />
              </div>
            }

            <div>
              <Label htmlFor="email" className="mb-1 text-gray-200">Email ID</Label>
              <TextInput  onChange={e=>setUserDetails({...userDetails,email:e.target.value})}
                id="email"
                type="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div>
              <Label htmlFor="password" value="Password" className="mb-1 text-gray-200" />Password<Label />
              <TextInput onChange={e=>setUserDetails({...userDetails,password:e.target.value})}
                id="password"
                type="password"
                placeholder="Enter your password"
                required
              />
              <p className="text-xs text-gray-400 mt-1">
                *Never share your password with others.
              </p>
            </div>

            {
              register ?
                <Button onClick={handleRegister}
                  className="w-full bg-gray-600 text-white py-2 rounded-md font-semibold hover:bg-yellow-500 transition-colors"
                >
                  Register
                </Button>
                :
                <>
                <Button onClick={handleLogin}
                  className="w-full bg-gray-600 text-white py-2 rounded-md font-semibold hover:bg-yellow-500 transition-colors"
                >
                  Login
                </Button>

                <GoogleLogin
              onSuccess={credentialResponse => {
                console.log(credentialResponse);
                handleGoogleLogin(credentialResponse)
              }}
              onError={() => {
                console.log('Login Failed');
              }}
            />
            </>
            }
            
          </form>
            
          <ToastContainer position="top-center"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick={false}
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="colored"
            transition={Bounce}/>

          {register ?
            <p className="text-sm text-center mt-6">
              Already a user?
              <Link to="/login" className="text-indigo-400 hover:underline">
                Login
              </Link>

            </p>
            :
            <div className="flex justify-between items-center text-sm mt-6">
              <Link to="/forgot-password" className="text-indigo-400 hover:underline">
                Forgot Password?
              </Link>
              <Link to="/register" className="text-indigo-400 hover:underline">
                New User? Register
              </Link>
            </div>
          }
        </Card>
      </section>

    </div>
  )
}

export default Auth
