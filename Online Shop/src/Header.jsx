import { useContext, useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Link } from "react-router-dom"
import { AuthContext } from "./Auth"
import { Usecart } from "./Usecart"
import { cartcontext } from "./Usecart"
export function Header() {
    const [Categories, setCategories] = useState([])
    const [vcategory, setvcategory] = useState([])
    const [viewall, setviewall] = useState(false)
    const [query, setquery] = useState('')
    const [categorym, setcategorym] = useState([])
    const [cartegoym2, setcategorym2] = useState([])
    const [dropdown, setdropdown] = useState([])
    const [mobilebar, setmobilebar] = useState(false)
    const { user, logout } = useContext(AuthContext)
    const [navdrown, setnavdrown] = useState(false)
    const {items,addtocart,removeitem}=useContext(cartcontext)
    const login = JSON.parse(localStorage.getItem('user'))
    const navigate = useNavigate()
    useEffect(() => {
        fetch(`https://dummyjson.com/products/category-list`).then((d) => {
            return d.json()
        }).then((data) => {
            setCategories(data.slice(9, 24))
            setvcategory(data.slice(0, 9))
            setcategorym(data.slice(0, 4))
            setcategorym2(data.slice(4, 24))
        })
    }, [])

    useEffect(() => {
        fetch(`https://dummyjson.com/products/search?q=${query}&limit=4`).then((res) => {
            return res.json()
        }).then((d) => {
            setdropdown(d.products)
        })
    }, [query])

    return <>
        <div className='bg-white text-black fixed top-0    z-50  w-full    max-md:text-xs'>
            <button className="hidden max-md:block   text-white absolute left-3 top-2 " onClick={() => {
                setmobilebar(!mobilebar)
            }}>
                ⫶☰
            </button>
            <div className={mobilebar ? "max-md:block    fixed inset-0  z-50   " : "hidden "} onClick={() => {
                setmobilebar(!mobilebar)
            }}>
                <div className= " w-56 bg-white  h-full   py-2  text-sm">
                    <h1 className="mx-2   font-bold text-red-500">All Categories</h1>
                    {cartegoym2.map((item) => {
                        return <div className="mx-2 my-2 " onClick={() => {
                            navigate(`/category/${item}`)
                        }}>
                            {item}
                        </div>
                    })}
                </div>
            </div>
            <div className=" bg-red-800   w-full  border-b-2 border-yellow-600   py-1   ">
                <button  className={items.length===0?'hidden':'block bg-red-500 rounded-xl text-white px-2 font-bold absolute left-223 z-50 top-0 text-sm   max-[400px]:left-80  max-md:text-[10px]  max-[500px]:left-89 max-md:px-1   max-[800px]:left-143 max-[1100px]:left-193'}>
                    {items.length}
                  </button>
                <div>
                    <h1 className="font-bold font-serif  text-white absolute  left-22   top-2 max-[500px]:left-10   max-[800px]:left-10   max-md:text-sm text-2xl">Online <span className="text-orange-500 ">Shop</span></h1>
                </div>
                {login ? <div className="absolute left-90  max-md:hidden py-2  ">
                </div> : <Link to='/login' className="absolute max-[500px]:left-95   max-[400px]:left-83 max-md:text-[7px]  max-md:px-1  max-[1100px]:left-210 max-[800px]:left-159  max-lg:text-sm     font-semibold  bg-yellow-500 px-2  py-1 rounded-lg  top-2 text-white left-250">Login</Link>}

                {login ? <div className="absolute left-250  top-2  bg-blue-500   px-3 py-1  rounded-2xl  cursor-pointer max-[363px]:left-83  max-[377px]:left-84 max-[400px]:left-85 max-[500px]:left-95 max-[800px]:left-160 max-[1100px]:left-230 max-md:px-2 max-md:top-1.25"  onClick={()=>{
                    setnavdrown(!navdrown)
                }}>
                    <button className="text-gray-100    font-bold  max-md:font-xs   font-serif " >{login.firstName.split('').at([0])}</button>
                    {navdrown ?
                        <div className="fixed inset-0" onClick={() => {
                            setnavdrown(!navdrown)
                        }}>
                            <div className="absolute left-230 max-[500px]:left-58  max-[800px]:left-103  max-[1100px]:left-180   max-[400px]:left-47 max-md:w-40 max-md:text-[10px] max-md:top-7   bg-white z-30 top-10 rounded-lg px-2 py-2">
                                <h2>{login.email}</h2>
                                <button onClick={logout} className="text-red-500  cursor-pointer">logout</button>
                            </div>
                        </div>
                        : null}
                </div>
                    : null}
                <input type="search" onChange={(e) => {
                    setquery(e.target.value)
                }} value={query} className="flex items-center justify-center max-[500px]:ml-40 max-[400px]:ml-35  mt-0.5   max-[500px]:w-35  max-md:h-6  border-2 border-blue-300   px-1 py-1 w-80   rounded-lg bg-gray-200  mx-auto" placeholder="Search Products   " id="" />
                {query? 
                <div  className="fixed inset-0"  onClick={()=>{
                    setquery('')
                }}>
                <div className= " absolute top-8 left-120  max-[800px]:left-50 max-[1100px]:left-83 max-[970px]:left-70  font-bold  z-50 bg-white  w-96  rounded-lg    max-md:left-0   max-md:w-full" >
                    {dropdown.map((item) => {
                        return <div className="hover:bg-red-300" onClick={() => {
                            navigate(`/products/${item.id}`)
                            setquery('')
                        }}>
                            <img src={item.images[0]} className="w-15" alt="" srcset="" />
                            <h2>{item.title}</h2>
                        </div>
                    })}
                </div>
                </div>

                 : null}
                <Link className="absolute left-220 max-[500px]:left-85 max-[400px]:left-75  max-[800px]:left-140  max-[1100px]:left-190   max-md:top-0.25   text-xl top-2    " to='/products/cartitem'>🛒</Link>
                <div className="flex items-center justify-center font-semibold   gap-8   mt-3     mx-2 my-2">
    
                    <Link to='/' className="cursor-pointer   hover:bg-white  hover:rounded-lg hover:px-1 hover:text-red-900  max-lg:font-bold text-white max-md:text-[10px]  max-lg:text-[10px]">Home</Link>
                    {vcategory.map((item) => {
                        return <div onClick={() => {
                            navigate(`/category/${item}`)
                        }} className="cursor-pointer text-white max-lg:font-bold  max-lg:text-[10px]  max-md:hidden   hover:bg-white hover:rounded-lg hover:px-1 hover:text-red-900 ">
                            {item}
                        </div>
                    })}

                    {categorym.map((item) => {
                        return <div className=" hidden max-md:block text-white  max-md:text-[10px]" onClick={() => {
                            navigate(`/category/${item}`)
                        }}>
                            {item}
                        </div>
                    })}


                    <button onClick={() => {
                        setviewall(!viewall)
                    }} className="font-bold  cursor-pointer   text-yellow-300  max-md:hidden  hover:bg-white  hover:rounded-lg hover:px-1 hover:text-red-900 ">
                        {viewall ? 'view-less' : "view-all"}
                    </button>
                    {viewall ?
                        <div className="fixed inset-0  " onClick={() => {
                            setviewall(!viewall)
                        }}>
                            <div className= " absolute max-[1100px]:left-200 rounded-lg  top-5  max-md:left-115   max-[800px]:left-150  left-255  px-2 py-2 z-50 bg-white">
                                {Categories.map((item) => {
                                    return <div onClick={() => {
                                        navigate(`/category/${item}`)
                                        setviewall(!viewall)
                                    }} className="text-sans-serif n cursor-pointer hover:bg-red-800    hover:text-white">
                                        {item}
                                    </div>
                                })}
                            </div>
                        </div>
                        : null}
                </div>
            </div>
        </div>

    </>
}