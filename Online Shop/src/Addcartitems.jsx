import { useEffect, useState } from "react"
import { Usecart } from "./Usecart"
import { useNavigate } from "react-router-dom"
import { useContext } from "react"
import { cartcontext } from "./Usecart"
export   function Addcartitems(){
const  {items,addtocart,removeitem,totalprice,totalitems,deleteitem}=useContext(cartcontext)
const navigate =useNavigate()
    return <>
        {items.length===0 ?<div  className="m-30 ">
        <div   className="flex items-centre justify-center ">
<img src="https://cdn-icons-png.flaticon.com/512/11329/11329060.png"  className="w-50" alt="" />
        </div>
    </div>:    <div   className="grid grid-cols-2  mt-17  mx-2   gap-2">
    <div  >
    {items.map((item)=>{
  return     <div  className="text-center font-bold    px-2 py-2">
    <div  className="flex items-center justify-center ">
        <img src={item.images[0]} onClick={()=>{
            navigate(`/products/${item.id}`)
        }}    className="w-55   max-md:w-40 " alt="" />
    </div>
    <div>
        <h2  className="text-red-900">{item.title}</h2>
    </div>
        <h1> <span  className="mx-2 ">Price</span> : ${item.price}</h1>
        <h2   className="mx-2">  <span  className="text-red-900">Quantity :</span> {item.quantity}</h2>
        <div  className="flex items-center justify-center gap-5 mt-2   px-2 py-1 ">
            <button     onClick={()=>{
                removeitem(item.id)
            }}  disabled={item.quantity===1}    >⛔</button>
                     <button    onClick={()=>{
                            addtocart(item)
                        }}  >✚</button>
                         <button    onClick={()=>{
                            deleteitem(item.id)
                        }}  > 🗑 </button>


        </div>
                       </div>
    })}
    </div>
    

    <div  className={items.length===0?'hidden':'absolute  max-[800px]:left-83   max-[1100px]:left-109   max-[1100px]:mt-15  max-[800px]:w-90 max-[800px]:top-24  max-md:top-10   top-18 left-180 max-[400px]:left-50  max-[500px]:left-60   z-10  m-8  shadow-xl bg-green-200  w-120  max-md:w-40 max-md:mx-1  h-50 text-center rounded-lg pt-5 py-2'}>
        <h1>   <span  className="font-bold text-red-900  text-2xl   "> Subtotal ({totalitems} items)  :</span> <span   className="text-2xl text-green-900  font-bold  max-md:text-sm">${totalprice}</span> </h1>
                <button  className="bg-yellow-300   text-lg mt-5  px-2 py-2 rounded-lg   font-bold  border-1  max-md:text-xs">Proceed to buy</button>
    </div>
        </div>
}

   </>
}