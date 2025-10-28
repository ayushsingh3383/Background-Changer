import { useState } from 'react'
function App() {
  const [color,setcolor]=useState('olive')
  return (
    <div className='w-full h-screen duration-200 'style={{backgroundColor:color}}>
      <div className='fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2'>
        <div className='flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 rounded-3xl'>
          <button className='outline-none px-4 py-1 rounded-full  shadow-lg text-shadow-indigo-50' onClick={()=>(setcolor("red"))} style={{backgroundColor:"red"}}>Red</button>{" "}
          <button className='outline-none px-4 py-1 rounded-full  shadow-lg text-shadow-indigo-50' onClick={()=>(setcolor("blue"))}style={{backgroundColor:"blue"}}>Blue</button>{" "}
          <button className='outline-none px-4 py-1 rounded-full  shadow-lg text-shadow-indigo-50'onClick={()=>(setcolor("yellow"))}style={{backgroundColor:"yellow"}}>Yellow</button>{" "}
        </div>
      </div>
    </div>
  )
}
export default App
