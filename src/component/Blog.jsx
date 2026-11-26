import React from 'react'
import Header from './Header'
import f1 from "../assets/sp5.png"; 
import "../App.css";
import { useParams } from 'react-router-dom';
import blogs from '../assets/data/BlogData';
const Blog = () => {
   const{id} = useParams();
  const blog = blogs.find((blog)=>(blog.id === Number(id)));
  return (
    <>
      <Header />

      <div className="blog">
        <h1>{blog.title}</h1>

        <div className="blog-content">
          <img src={blog.img} alt="Full Stack Project" />

          <div>
            <p>{blog.domain}</p>

            <p>{blog.content}</p>

            <button className='button1'>READ MORE</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default Blog