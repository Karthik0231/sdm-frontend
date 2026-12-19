import React from 'react'
import Card from './Card'
import ScreenImg from '../assets/image.png'

export default function Products() {
  return (
    <div>
        <Card image={ScreenImg}/>
        <Card/>
        <Card/>
        <Card/>
    </div>
  )
}
