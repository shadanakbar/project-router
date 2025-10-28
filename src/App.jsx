import React from 'react'
import Home from './pages/home';

import './App.css'
import {useDispatch,useSelector} from "react-redux"
import { decrement, increment } from './slices/Slice';

















function App() {
 const count = useSelector((state)=>state.CounterSlice.value)
 const dispatch = useDispatch()
 console.log(count)

function handleClick(){

  console.log("working")
}


  return (
    <>
    <div className='mx-auto py-20 w-[40%] text-center text-5xl'>
      <h1>this is counter: {count}</h1>
      <button onClick={()=>dispatch(increment())} className='px-2 py-1 bg-amber-500 rounded-sm '>increment</button>


      <button onClick={()=>dispatch(decrement())} className='px-2 py-1 bg-blue-500 rounded-sm'>decrement</button>
      </div>
    </>
  )
}

export default App
