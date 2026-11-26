import { useContext, useEffect,useState,useRef } from "react"
import  {useNavigate}  from   'react-router-dom'
import { Usecart } from "./Usecart"
import { cartcontext } from "./Usecart"
export  function Home(){
const   [imgindex,setimgindex]=useState(0)
const    [data,setdata]=useState([])
const    [data1,setdata1]=useState([])
const   [data2,setdata2]=useState([])
const  inputref=useRef(null)
const  navigate = useNavigate()
const [loading,setloading]=useState(true);
const {items,addtocart,removeitem}=useContext(cartcontext);
const  images=['https://plus.unsplash.com/premium_photo-1725075088969-73798c9b422c?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    'https://img.magnific.com/free-vector/classic-women-men-shoes-realistic-light-wood-floor-background-with-red-high-heels-pink-pumps-illustration_1284-65187.jpg?semt=ais_hybrid&w=740&q=80',
    'https://png.pngtree.com/thumb_back/fh260/background/20230613/pngtree-ecommerce-website-with-shopping-cart-with-the-shopping-cart-on-a-image_2975658.jpg',
    'https://images.unsplash.com/photo-1542219550-76864b1bc385?q=80&w=725&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
]
useEffect(()=>{
fetch('https://dummyjson.com/products/category-list').then((res)=>{
  return   res.json()
}).then((d)=>{
d.slice(0,8).map((item)=>{
fetch(`https://dummyjson.com/products/category/${item}?limit=4`).then((res)=>{
  return res.json()
}).then((ds)=>{
setdata(ds.products)
}).finally(()=>{
  setloading(false)
})

})
d.slice(8,16).map((item)=>{
fetch(`https://dummyjson.com/products/category/${item}?limit=4`).then((res)=>{
  return res.json()
}).then((ds)=>{
setdata1(ds.products)
})

})
d.slice(16,24).map((item)=>{
fetch(`https://dummyjson.com/products/category/${item}?limit=4`).then((res)=>{
  return res.json()
}).then((ds)=>{
setdata2(ds.products)
})

})

})
},[])




useEffect(()=>{
  const timer =  setInterval(()=>{
setimgindex((prev)=>{
  if(prev===images.length-1){
    return 0
  }else{
    return prev+1
  }
})
},3000)

return  ()=>{
clearInterval(timer)
}

},[])
    return <>
    <div  className="absolute top-40 z-10 left-80 text-6xl font-bold  font-serif  max-md:left-7 max-md:text-4xl"> <h1  className="text-gray-100 ">Mega Discount Days   
        </h1>
        <span className="text-3xl text-yellow-500 ">Min 40% OFF </span>
        <button className="text-xl bg-red-800 text-white px-2 py-2 rounded-xl shadow-lg hover:bg-gray-100 hover:text-black cursor-pointer "onClick={()=>{
          inputref.current.scrollIntoView({ behavior: 'smooth' })
        }}>Shop Now  <span className="font-400"> ❯</span>  </button>
        </div>
    <div  className="w-full overflow-hidden"  >
    <div style={{backgroundImage:`url(${images[imgindex]})`,backgroundRepeat:'no-repeat',backgroundPosition:'center',backgroundSize:"cover"}}  className="h-120 max-md:h-98     brightness-40 mt-21   max-md:mt-16  bg-center  bg-cover  my-2       rounded-lg   "> 
    </div>
    <div   className="flex items-center justify-center   text-3xl" ref={inputref}>
    <span className={imgindex===0?'text-red-500':'text-black'}>.</span>
    <span  className={imgindex===1?'text-red-500':'text-black'}>.</span>
     <span className={imgindex===2?'text-red-500':'text-black'}>.</span>
    <span  className={imgindex===3?'text-red-500':'text-black'}>.</span>
    </div>
    {loading?<div  className="font-bold  flex items-center justify-center"> <h1>loading...</h1> </div>:<div   className="grid grid-cols-4  max-md:grid-cols-3 mx-2   gap-5  " >
  {data.map((item)=>{
return     <div  className="flex items-center justify-center mx-1 my-1">
  <div  className="text-center  font-bold  mx-2 my-2   shadow-xl  px-2 py-2 rounded-lg  ">
        <div   className="flex items-center justify-center">
          <img src={item.images[0]}  onClick={()=>{
            navigate(`/category/${item.category}`)
          }} className="w-40  max-md:w-25 mx-2 my-2  " alt="" />
    </div>
        <h2  className="text-red-900  font-bold  max-md:text-[9px]">{item.title}</h2>
        <h1   className=" max-md:text-xs" > <span  className="mx-2">Price</span> : ${item.price}</h1>
        <div  className="flex items-center justify-center gap-5 mt-2">
                 <button  className="bg-red-900 px-2 py-2  rounded-lg  text-white  px-1  py-1  hover:bg-red-300    max-md:text-[6px] max-lg:text-xs ">  <span  className="max-md:mx-[1.5px]  mx-1">Buy</span><span>Now </span></button>
                                  <button  className="bg-red-900 px-2 py-2  rounded-lg  text-white  px-1  py-1  hover:bg-red-300    max-md:text-[6px]  max-lg:text-xs " onClick={()=>{
                                    addtocart(item)
                                    alert('added Successfully !')
                                  }} >  <span  className="max-md:mx-[1.5px]  mx-1" >Add</span><span>Cart </span></button>
        </div>
          </div>

      </div>
  })}
</div>
}

{loading?<div>  <h1  className="flex items-center justify-center  font-bold">loading...</h1></div>:<div   className="grid grid-cols-4 max-md:grid-cols-3   gap-5 ">
  {data1.map((item)=>{
return     <div    className="flex items-center justify-center   mx-1 my-1">
    <div  className="text-center  font-bold  mx-4 my-2   shadow-xl  px-2 py-2 rounded-lg  ">
        <div   className="flex items-center justify-center">
          <img src={item.images[0]}   onClick={()=>{
            navigate(`/category/${item.category}`)
          }}  className="w-40  max-md:w-25 mx-2 my-2  " alt="" />
    </div>
        <h2  className="text-red-900  font-bold  max-md:text-[9px]">{item.title}</h2>
        <h1   className=" max-md:text-xs" > <span  className="mx-2">Price</span> : ${item.price}</h1>
        <div  className="flex items-center justify-center gap-5 mt-2">
                 <button  className="bg-red-900 px-2 py-2  rounded-lg  text-white  px-1  py-1  hover:bg-red-300        max-md:text-[6px] max-lg:text-xs ">  <span  className="max-md:mx-[1.5px]  mx-1">Buy</span><span>Now </span></button>
                                  <button  className="bg-red-900 px-2 py-2  rounded-lg  text-white  px-1  py-1  hover:bg-red-300    max-md:text-[6px] max-lg:text-xs"  onClick={()=>{
                                    addtocart(item)
                            alert('added Succesfully !')
                                  }} >  <span  className="max-md:mx-[1.5px]  mx-1">Add</span><span>Cart </span></button>
        </div>
          </div>

      </div>
  })}
</div>
}
  
{loading?<div  className="font-bold flex items-center justify-center">loading...</div>:<div   className="grid grid-cols-4  max-md:grid-cols-3   gap-5 ">
  {data2.map((item)=>{
return     <div    className="flex items-center justify-center   mx-2 my-1 ">
  <div  className="text-center  font-bold  mx-2 my-2   shadow-xl  px-2 py-2 rounded-lg  ">
        <div   className="flex items-center justify-center">
          <img src={item.images[0]} onClick={()=>{
  navigate(`/category/${item.category}`)
}}   className="w-40  max-md:w-25 mx-2 my-2  " alt="" />
    </div>
        <h2  className="text-red-900  font-bold  max-md:text-[9px]">{item.title}</h2>
        <h1   className=" max-md:text-xs" > <span  className="mx-2">Price</span> : ${item.price}</h1>
        <div  className="flex items-center justify-center gap-5 mt-2">
                 <button  className="bg-red-900 px-2 py-2  rounded-lg  text-white  px-1  py-1  hover:bg-red-300    max-md:text-[6px]  overflow-hidden max-lg:text-xs ">  <span  className="max-md:mx-[1.5px]  mx-1">Buy</span><span>Now </span></button>
                                  <button  className="bg-red-900 px-2 py-2  rounded-lg  text-white  px-1  py-1  hover:bg-red-300    max-md:text-[6px] max-lg:text-xs"  onClick={()=>{
                                    addtocart(item)
                                     alert('added Succesfully !')
                                  }} >  <span  className="max-md:mx-[1.5px]  mx-1"  >Add</span><span>Cart </span></button>

        </div>
          </div>

      </div>
  })}
</div>
}

    </div>
    </>
}