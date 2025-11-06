import React from 'react'
import { Link } from 'react-router-dom'


export default function Nav() {
  return (
    <div>
       <Link to="/"> </Link> 
      <Link to="/quiz"><h1><button>Quiz</button></h1> </Link>
    </div>
  )
}