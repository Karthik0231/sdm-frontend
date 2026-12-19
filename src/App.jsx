// import 
// function
// export

import React from "react";
import Card from "./components/Card"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./components/Home";
import About from "./components/About";
import Products from "./components/Products";
import State from "./components/State";
import Form from "./components/Form";

export default function App(){
  // javascript
  return(
    //design html like code 
   <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/sdm" element={<About/>} /> 
      <Route path="/products" element={<Products/>} />
      <Route path="/state" element={<State/>} />
      <Route path="/form" element={<Form/>} />

    </Routes>
    </BrowserRouter>
   </>
  )
}



//products page
// card import same previous design 
// call that ptroduct in app.jsx