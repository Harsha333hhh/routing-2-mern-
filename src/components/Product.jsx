import React from 'react'
import { useLocation } from 'react-router'
function Product() {
    //read state sent by the useNavigate() hook
    const { state } = useLocation()
  return (
    <div className='flex flex-row sm:flex-row justify-between mt-14'>
        <div className='w-2/5'> 
        <img src={state?.products?.image} className="h-44 object-contain block mx-auto mb-10 cursor-pointer" />
        </div>
        <div className='w-3/5'>
        <p>{state?.products?.title}</p>
        <p>{state?.products?.price}</p>
        <p>{state?.products?.category}</p>
        <p>{state?.products?.description}</p>
         </div>
    </div>
  )
}

export default Product