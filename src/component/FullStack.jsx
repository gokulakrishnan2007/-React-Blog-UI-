import React from 'react'
import blogs from '../assets/data/BlogData'
import BlogCard from './BlogCard'

const FullStack = () => {
  const FilteredBlogs = blogs.filter((blog) =>(blog.domain === "Full Stack Development"))
  return (
        <>
     <div className='Container'>
          {
      FilteredBlogs.map((blog)=>(
        <BlogCard key={blog.id} blog={blog}/>
      ))
    }
     </div>
    </>
  )
}

export default FullStack