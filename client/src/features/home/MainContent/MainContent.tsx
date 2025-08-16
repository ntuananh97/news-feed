import React from 'react'
import NewPostBox from './NewPostBox'
import Timeline from './Timeline'

const MainContent = () => {
  return (
    <div className="h-full bg-white">
      {/* <div className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-gray-200 p-4 z-10">
        <h1 className="text-xl font-bold text-black">Home</h1>
      </div> */}
      
      <NewPostBox />
      
      <Timeline />
    </div>
  )
}

export default MainContent