import  {createContext, useState ,useEffect} from 'react';

export  const  AuthContext=createContext();

export  function Auth({children}){
const [user,setuser]=useState(null);
async   function  login(username,password){
    const res=await  fetch(`https://dummyjson.com/auth/login`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:username,password:password})})
    const  data= await  res.json()
    console.log(data);
    if(res.ok){
    setuser(data)
    localStorage.setItem('user',JSON.stringify(data))
    }
      return   res;
}
const logout=()=>{
setuser(null)
localStorage.removeItem('user')
}

    return   <AuthContext.Provider  value={{login,logout,user}} >
               {children}
       </AuthContext.Provider>
}
