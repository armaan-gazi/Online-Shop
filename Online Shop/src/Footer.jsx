
export function Footer(){
    return <>
    <div  className="grid grid-cols-4  gap-5  mx-2 my-2  text-sans-serif max-md:grid-cols-1 ">
        <div  className="flex item-center justify-center">
     <ul  className="text-gray-600 ">
        <li   className="font-bold" >About-us</li>
        <li>Carrers</li>
        <li>Privacy  Policy</li>
        <li>Terms of Service</li>
        <li>Blog</li>
     </ul>
        </div>
        <div   className=" flex item-center justify-center  ">
          <ul   className="text-gray-600">
        <li  className="font-bold">Connect With Us</li>
        <li>Facebook</li>
        <li>Twitter</li>
        <li>instagram</li>
     </ul>

        </div>
    <div className=" flex item-center justify-center ">
         <ul   className="text-gray-600">
        <li   className="font-bold">Customer Service</li>
        <li>Contact Us</li>
        <li> Track Order </li>
        <li>Returns & Refund</li>
        <li>Shipping Info</li>
        <li>FAQs</li>
     </ul>

    </div>
        <div  className=" flex item-center justify-center ">
         <ul   className="text-gray-600">
            <li  className="font-bold">📞 Get in Touch</li>
            <li >📧 support@shopkart.com</li>
            <li >📱 +91  1800900000</li>
            <li >📍 Mumbai, India</li>

     </ul>

    </div>

    </div>
    </>
}