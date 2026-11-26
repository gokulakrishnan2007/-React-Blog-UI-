
import blogs from '../assets/data/BlogData'
import BlogCard from './BlogCard'

const All = () => {
  return (
    <>
     <div className='Container'>
          {
      blogs.map((blog)=>(
         <BlogCard key={blog.id} blog={blog}/>
      ))
    }
     </div>
    </>
  )
}

export default All