import { useContext, useEffect, useState } from 'react'
import './App.css'
import Header from './Components/Header'
import Blogs from './Components/Blogs'
import Pagestion from './Components/Pagestion'
import { Appcontext } from './Context/Appcontext'
function App() {
  
 
   const {fetchBlogPosts} = useContext(Appcontext)
      useEffect(()=>{
          fetchBlogPosts([]);
      },[]);
  return (
     
       <div className='w-full h-full flex flex-col gap-y-1 justify-center items-center'>
        <Header></Header>
        <Blogs></Blogs>
        <Pagestion></Pagestion>
       </div>
  )
}

export default App
