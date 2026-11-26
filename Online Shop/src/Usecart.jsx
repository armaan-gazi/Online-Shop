import { useState } from "react"
import { createContext } from "react"
   export    const cartcontext= createContext();
export  function   Usecart({children}){
const [items,setitems]=useState(JSON.parse(localStorage.getItem('cartitems'))||[])
function addtocart(newitem){
const alreadyexist  =   items.find((item)=>{
return   item.id==newitem.id;
})
let updated;
if(alreadyexist){
updated=items.map((item)=>{
    if(item.id===newitem.id){
   return   {...item,quantity:(item.quantity +1)}
    }else{
    return  item;
    }
})
}else{
updated= [...items,{...newitem,quantity:1}]
}
setitems(updated);
localStorage.setItem('cartitems',JSON.stringify(updated))
}

function   removeitem(id){
const c=  items.map((item)=>{
if(item.id===id){
return   {...item,quantity:item.quantity-1}
}else{
return   item;
}
}).filter((item)=>{
  return   item.quantity>0;
})
setitems(c)
localStorage.setItem('cartitems',JSON.stringify(c))
}
  const totalprice=items.reduce((total,item)=>{
    return  total+(item.price*item.quantity)
  },0)
    const totalitems=items.reduce((total,item)=>{
    return  total+item.quantity;
  },0)

  function  deleteitem(id){
     const c=items.filter((item)=>{
        return   item.id!==id
     })
    setitems(c)
    localStorage.setItem('cartitems',JSON.stringify(c))
  }

return  <cartcontext.Provider value={{items,addtocart,deleteitem,removeitem,totalitems,totalprice}}>
  {children}
</cartcontext.Provider>
}