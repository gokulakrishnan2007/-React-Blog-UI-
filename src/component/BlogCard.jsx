import React from 'react'
import { useNavigate } from 'react-router-dom'

const BlogCard = ({blog}) => {
   const Navigate = useNavigate();
  return (
   <>
   <div onClick={() => (Navigate(`/blog/${blog.id}`))} className='Contain'>
       <p>{blog.title}</p>
   <img className="Style" src={blog.img} alt="" />

   </div>
   </>
  )
}

export default BlogCard