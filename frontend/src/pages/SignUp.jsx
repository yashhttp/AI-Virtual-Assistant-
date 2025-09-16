import React, { useContext, useState,  } from 'react'
import bg from '../assets/authBg.png'
import { IoMdEye } from "react-icons/io";
import { IoMdEyeOff } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
import { userDataContext } from '../context/userContext';
import axios from 'axios'
const SignUp = () => {
    const [showPassword, setshowPassword] = useState(false)
    const navigate = useNavigate()
    const {serverUrl} = useContext(userDataContext)
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleSignUp = async(e)=>{
      e.preventDefault()
      try {
         let result = await axios.post(`${serverUrl}/api/auth/signup`, {
          name, email, password
         }, {withCredentials:true})
         console.log(result)
      } catch (error) {
        console.log(error)
        
      }
    }
  return (
    <div className='w-full h-[100vh] bg-cover flex justify-center items-center' style={{backgroundImage:`url(${bg})`}}>
        <form className='w-[90%] h-[600px] max-w-[500px] bg-[#00000062] backdrop-blur shadow-lg  shadow-black flex flex-col items-center justify-center gap-[20px] px-[20px]' onSubmit={handleSignUp}>
            <h1 className='text-white text-[30px] font-semibold mb-[30px] '>Register to <span className='text-blue-400'>Virtual Assistant</span></h1>

            <input type="text " placeholder='Enter your Name' className="w-full h-[60px] outline-none border-2 border-white bg-transparent text-white placeholder-gray-300 px-[20px] py-[10px] rounded-full text-[18px]" required onChange={(e)=>setName(e.target.value)} value={name} />

            <input type="text " placeholder='Email ' className="w-full h-[60px] outline-none border-2 border-white bg-transparent text-white placeholder-gray-300 px-[20px] py-[10px] rounded-full text-[18px]" required onChange={(e)=>setEmail(e.target.value)} value={email} />

            <div className="w-full h-[60px] border-2 border-white bg-transparent text-white rounded-full text-[18px] relative">
                <input type={showPassword ? 'text':'password'} className='w-full h-full rounded-full outline-none  bg-transparent  placeholder-gray-300 px-[20px] py-[10px] ' required onChange={(e)=>setPassword(e.target.value)} value={password} />

                {!showPassword && <IoMdEye className="absolute top-[18px] right-[20px] w-[25px] h-[25px] text-white " onClick={()=>setshowPassword(true)} />}
                {showPassword && <IoMdEyeOff className="absolute top-[18px] right-[20px] w-[25px] h-[25px] text-white " onClick={()=>setshowPassword(false)} />}
            </div>

            <button className="min-w-[150px] h-[60px] mt-[30px] text-black font-semibold bg-white rounded-full text-[19px]">Sign Up</button>

            <p className="text-[white] text-[18px] " onClick={()=>navigate("/signin")}>Already have an account ? <span className='text-blue-400 cursor-pointer'>Sign In</span></p>

        </form>
      
    </div>
  )
}

export default SignUp
