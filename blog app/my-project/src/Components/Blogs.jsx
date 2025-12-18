import React, { useContext } from 'react'
import { Appcontext } from '../Context/Appcontext'
import Spinner from './Spinner'
const Blogs = () => {
    
        const{loading,posts} =useContext(Appcontext)
           
  return (
    <div className='-w-11/12 max-w-[530px] flex flex-col gap-y-7 mt-20 justify-center items-center'>
       {
        loading ? (<Spinner></Spinner>):
        (
          posts.length === 0?
           (<div>No post Found</div>):
           (posts.map((post)=>(
               <div>
                <p className='font-bold  text-sm'>{post.title}</p>
                <p className='text-[13px]'>
                   By <span className='italic '>{post.author}</span> on <span className='underline font-bold'>{post.category}</span>
                </p>
                <p className='text-[12px]'>POsted on{post.date}</p>
                <p className='text-[15px] mt-[10px]'>{post.content}</p>
                <div className='flex gap-x-2'>
                  {post.tags.map((tag)=>{
                      return <span className='text-blue-500 underline font-bold text-[12px]'>{`#${tag}`}</span>
                  })}
                </div>
                </div>
           )))
        )
       }
    </div>
  )
}

export default Blogs
