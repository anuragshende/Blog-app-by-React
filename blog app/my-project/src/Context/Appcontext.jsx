import { createContext, useState } from "react";
import {baseUrl} from "../baseUrl";
  
 export const Appcontext = createContext()

 export function AppContextProvider({children}){
           const [loading , setloading] = useState(false);
           const[posts,setPosts] = useState([]);
           const[page,setPage] = useState(1);
           const[totalPages,seTotalPages] = useState(0)
             
            async function fetchBlogPosts(page=1){
                        
                 setloading(true)
                   let url =`${baseUrl}?page=${page}`
                 try{
                       const result = await fetch(url);
                       const data =  await result.json()
                       console.log(data)
                       setPage(data.page)
                       setPosts(data.posts)
                       seTotalPages(data.totalPages)
                 }
                 catch(error)
                 {
                    alert("something went wrong")
                    setPage(1)
                    setPosts([])
                    setPage(1)
                 }

                 setloading(false)
            }
            

              function handlePagechange(page){
                  setPage(page)
                  fetchBlogPosts(page)
              }
             
           const value = {
                loading,
                setloading,
                posts,
                setPosts,
                page,
                setPage,
                totalPages,
                seTotalPages,
                fetchBlogPosts,
                handlePagechange,
           }

           return <Appcontext.Provider value={value}>
             {children}
           </Appcontext.Provider>
        }