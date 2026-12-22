import React, { useState } from 'react'

const HomePage = () => {
    
    const[title, setTitle]= useState("");

  return (
    <div>
        <label htmlFor="title "> Enter Your Title: </label>
      <input 
      type="text"
      id='title'
      className='border hover:cursor-pointer p-2 m-6 rounded-2xl' 
      placeholder='Enter title here'
      value={title}
      onChange={(e)=>setTitle(e.target.value)}
      />
      
      
    </div>
  )
}

export default HomePage
