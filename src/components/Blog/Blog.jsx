import React from 'react';
import { FaBookmark } from "react-icons/fa";

const Blog = ({blog,handleBookmark,handleMarkAsRead}) => {
    return (
        <div>
            <div className="card bg-base-100 w-96 shadow-sm">
  <figure>
    <img
      src={blog.coverPhoto}
      alt="Shoes" />
  </figure>
  <div className="card-body gap-4">
    <div className="author flex justify-around items-center">
        <h3>{blog.authorName}</h3>
       <button onClick={()=>handleBookmark(blog)}><FaBookmark  size={25}/></button> 
    </div>
    <h2 className="card-title">{blog.title}</h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
     <div className="hashtag flex p-4">
            {
                blog.hashtags.map(hash=><p>{hash}</p>)
            }
        </div>
    <div className="card-actions justify-end">
       
      <button onClick={()=>handleMarkAsRead(blog.readingTime,blog.id)} className="btn btn-primary">mark as read</button>
    </div>
  </div>
</div>
        </div>
    );
};

export default Blog;