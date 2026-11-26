
import { Auth } from "./Auth"
import { AuthContext } from "./Auth"
import { useContext, useState } from "react"
import { useNavigate } from "react-router-dom"
export  function Login(){
const [username,setusername]=useState('')
const [password,setpassword]=useState('')
const  {login,user}=useContext(AuthContext);
const [btntype,setbtntype]=useState(false)
const navigate=useNavigate()
async   function handle(e){
    e.preventDefault()
    const result= await  login(username,password);    
    console.log(result);        
        if(username.trim()===''|| password.trim()===''){
          alert('plz fill all fields')
            return
        }else  if(!result.ok){
        alert('Invalid credentials')
        return
        } else{
        alert('login Succesful !')
        navigate('/')
        }

}
    return <>
    <div  className="flex items-center justify-center mt-10 mr-70">
    <button  className="bg-yellow-500 rounded-lg font-bold px-2  pb-1 text-white text-sm cursor-pointer max-md:text-xs max-md:px-1 max-md:pb-1" onClick={()=>{
        navigate('/')
    }}>
   <span className="font-bold text-2xl"> ←</span> Back
    </button>
        </div>

    <form   onSubmit={handle}>
    <div   className="flex items-center justify-center">
<div  className="text-center   px-2 py-2   w-90 h-80 max-md:mt-15 max-md:w-80 max-md:h-80  mt-5  px-2 pt-8 rounded-lg   shadow-blue-500 shadow-lg">
            <h1  className="font-bold text-gray-500  text-xl  px-2 py-2 ">Online<span  className="text-orange-500">Shop</span></h1>

    <div   className="my-2 ">
    <input type="text"  value={username}  className="   px-2 py-2   mx-2 my-2  rounded-lg  border-b-3   border-b-yellow-500"  placeholder="Username"  onChange={(e)=>{
        setusername(e.target.value)
    }} />
    </div>
    <div >
        <div  className="flex items-center justify-center">
    <input  type={btntype?"text":'password'}  value={password}     className="  ml-10  px-2 py-2    mx-3 my-2  rounded-lg  border-b-3   border-b-yellow-500"  placeholder="password" name="" id=""   onChange={(e)=>{
   setpassword(e.target.value)
    }}   />
    <h2 onClick={()=>{
        setbtntype(!btntype)
    }}  className="font-bold text-yellow-500 cursor-pointer">{btntype?<img  className="w-6" src="https://static.thenounproject.com/png/1069530-200.png"/> :<img  className="w-7" src="https://img.icons8.com/win10/1200/hide.jpg" />}</h2>
        </div>
    </div>
    <button  className="bg-yellow-500   text-white font-bold  rounded-lg  px-2 py-1  mx-2 my-2"  type="submit" >
        Login
    </button>
</div>
    </div>
    </form>

    </>
}