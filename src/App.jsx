
import { useState } from 'react'
import './App.css'
import Blogs from './components/Blogs/Blogs'
import Navbar from './components/Navbar/Navbar'

function App() {

  const [bookmarked,setBookmarked]=useState([]);
  const [readtime,setReadtime]=useState(0);

  const handleBookmark=(blog)=>{
    setBookmarked([...bookmarked,blog])
  }

  const handleMarkAsRead=(time,id)=>{
    const newTime=readtime+time;
    setReadtime(newTime)
    handleRemoveMark(id)

  }
  const handleRemoveMark=(id)=>{
    const remainBook=bookmarked.filter(mark=>mark.id!==id)
    setBookmarked(remainBook)
    
  }

  return (
    <>
      
      <Navbar></Navbar>


      <div className="mainContainer flex text-center">
        <div className="left-container w-[70%]">
          <Blogs handleBookmark={handleBookmark} handleMarkAsRead={handleMarkAsRead}></Blogs>
        </div>
        <div className="right-container w-[30%]">
          <h3>Reading Time:{readtime}</h3>
          <h3>Bookmarks no :{bookmarked.length}</h3>
          {
            bookmarked.map(marked=><p>{marked.title}</p>)
          }
        </div>
      </div>
      
    </>
  )
}

export default App
