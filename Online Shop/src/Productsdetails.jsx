import { useEffect ,useState} from "react"
import { useParams } from "react-router-dom"
import { useContext } from "react";
import   {cartcontext}  from './Usecart';
export  function  Productsdetails(){
const paramas= useParams()
const {id} =useParams();
const [data,setdata]=useState([])
const [imgindex,setimgindex]=useState(0)
const {items,addtocart,removeitem}=useContext(cartcontext);
useEffect(()=>{
fetch(`https://dummyjson.com/products/${id}`).then((d)=>{
    return d.json()
}).then((data)=>{
    setdata([data])
})
},[id])
return  <>
<div  className="flex items-center  justify-center  mx-2 my-8  mt-25  max-md:mt-11">
<div   className="grid grid-cols-2   w-180  max-md:grid-cols-1 mx-2 my-2 shadow-lg  px-2 py-2">
{data.map((item)=>{
    return  <div  className="mx-2  my-2 ">
        <img src={item.images[imgindex]}   className="w-59" alt="" srcset="" />
        <div  className="flex ">
            {item.images.map((img,i)=>{
          return    <div  onClick={()=>{
            setimgindex(i)
          }}  className="  mx-1 my-1  rounded-lg px-1 py-1 cursor-pointer ">
               <img src={img}  className="w-12 border-1   border-gray-500 hover:border-yellow-500  rounded-lg" alt="" srcset="" />
                 </div>
            })}
        </div>
    </div>
})}
<div  className=" mx-2 my-2  ">  
{data.map((item)=>{
return   <div>
<h1   className="font-bold   text-2xl   text-red-900">{item.title}</h1>
<div >
<h1  className="text-sans-serif  text-gray-500   mx-1 my-1">{item.description}</h1>
</div>
<h2>  <span   className="font-bold  text-red-900">  Category </span> -  <span  className="font-bold text-gray-700   text-md">  {item.category} </span></h2>
<h2 className="text-sm font-bold"> <span  className="text-red-900">Rating -</span>  ⭐{item.rating}</h2>
<h2  className="text-sm font-bold  text-red-900"> Stock - <span  className="text-xs  font-bold  text-black">  {item.stock} </span></h2>
  <div>
    <span  className="text-2xl font-bold text-green-900">${item.price}</span>
  </div>
  <div   className="flex   ">
    <button  className="font-bold   bg-red-900 px-2 py-2 rounded-lg text-white  cursor-pointer   my-2  hover:bg-red-300">Buy Now</button>
        <button  className="font-bold   bg-red-900 px-2 py-2 rounded-lg text-white  cursor-pointer   mx-2 my-2   hover:bg-red-300 "  onClick={()=>{
            addtocart(item)
            alert('added Successfully !')
        }}>Add to Cart</button>
  </div>
      </div>
})}
</div>

</div>
</div>
      </>
}
