import React, { useContext } from 'react'
import { Appcontext } from '../Context/Appcontext'

const Pagestion = () => {

   const {page,handlePagechange,totalPages} = useContext(Appcontext);
  return (
    <div className='w-full flex justify-center items-center  shadow-md bg-white '>
         <div className='flex justify-between max-w-[580px] w-11/12 py-2'>
           { ( page > 1 &&
            <button 
             className='rounded-md   px-5 py-1 shadow-xl'
            onClick={()=>handlePagechange(page-1)} >
              Previous
            </button>)
           }
           { page < totalPages &&
             ( <button
              className='rounded-md   px-5 py-1 shadow-xl'
             onClick={()=>handlePagechange(page+1)}>
                Next
              </button>)
           }
           <p className='font-bold text-sm'>
             page {page} of {totalPages}
           </p>
         </div>
    </div>
  )
}

export default Pagestion
