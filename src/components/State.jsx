import React from 'react'
import { useState, useEffect } from 'react'

export default function State() {
    // const [ state, setState ] = useState(IV)
    const [text, setText] = useState("MERN")
    const [num, setNum] = useState(0)
    const [isDark, setIsDark] = useState(false)
    //setState(newvalue)

    const addNum = ()=>{
        setNum(num+1)
    }
     const subNum = ()=>{
        setNum(num-1)
    }

    //ternary operator 
    // condition ? true block : false block


    // useEffect(function, [dependency array])

    useEffect(()=>{
        console.log("hi this is useEffect")
    }, [num, isDark ])

  return (
    <div style={{
        backgroundColor: isDark ? "black" : "white"
    }}>
        <p>{text}</p>
        <button onClick={()=>setText("mongodb express react nodejs")}>change text</button>
<br />
        <button onClick={addNum}>+</button>
        <p>{num}</p>
        <button onClick={subNum}>-</button>

        <button onClick={()=>setIsDark(!isDark)}>toggle</button>
    </div>
  )
}
