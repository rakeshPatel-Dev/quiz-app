import React from 'react'
import Home from './Home'
import { Toaster } from 'react-hot-toast'

const App = () => {
  return (
    <div className=' overflow-hidden '>
      <Toaster />
      <Home />
    </div>
  )
}

export default App
