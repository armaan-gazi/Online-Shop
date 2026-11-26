import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { useNavigate } from "react-router-dom";
import { Usecart } from "./Usecart";
import { useContext } from "react";
import { cartcontext } from "./Usecart";
export function Products() {
    const [data, setdata] = useState([])
    const navigate = useNavigate()
    const params = useParams();
    const  Categoryname= params.Categoryname;
    const [loading,setloading]=useState(true);
const {items,addtocart,removeitem}=useContext(cartcontext)
    useEffect(() => {
        fetch(`https://dummyjson.com/products/category/${Categoryname}`).then((d) => {
            return d.json()
        }).then((data) => {
            setdata(data.products)
        }).finally(()=>{
           setloading(false)
        })
    }, [Categoryname])
    return <>
{loading?<div  className="flex items-center justify-center mt-40">
    <h1 className="font-bold">loading...</h1>
</div>:<div   className="grid grid-cols-4 gap-5  max-md:grid-cols-2   mx-2 my-2 ">
{data.map((item)=>{
return    <div  className="flex items-center justify-center mt-23   max-md:mt-15  mt-14  mx-auto ">
       <div  className="text-center font-bold w-57 max-[800px]:w-42  max-md:w-40 mx-auto my-auto  shadow-lg rounded-lg px-2 py-2">
        <img src={item.images[0]} onClick={()=>{
            navigate(`/products/${item.id}`)
        }}  className="w-55 max-md:w-40 " alt="" />
        <h2  className="text-red-900">{item.title}</h2>
        <h1> <span  className="mx-2 ">Price</span> : ${item.price}</h1>
        <div  className="flex items-center justify-center gap-5 mt-2">
            <button  className="bg-red-900 px-2 py-2  max-md:text-[8px]  max-[800px]:text-[9px]  rounded-lg  text-white  px-1  py-1  hover:bg-red-300">
                <span  className="mx-1">
                Buy
                </span>   
                <span>Now</span>
                </button>
            <button   className=" bg-red-900 px-2 py-2 rounded-lg max-md:text-[8px]   max-[800px]:text-[9px] text-white  px-1 py-1  hover:bg-red-300 " onClick={()=>{
                addtocart(item)
            alert('added Successfully !')
            }}>  <span  className="mx-1">Add</span>
            <span>
              Cart </span></button>
        </div>
               </div>
     </div>
})}
</div>
}
    </>
}