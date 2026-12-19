import React from 'react'
import { useNavigate } from "react-router-dom"

export default function Home() {
    const nav = useNavigate();

    // const fnName = ()=>{}
  return (
    <div>this is my code
        <button onClick={()=>nav("/sdm")}>About</button>
        <button onClick={()=>nav("/products")}>Products</button>
        <button onClick={()=>nav("/state")}>State</button>
        <button onClick={()=>nav("/form")}>Form</button>
    </div>
  ) 
}
