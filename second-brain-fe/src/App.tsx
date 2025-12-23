

import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { DashBoard } from './Pages/dashBoard'
import { Signup } from './Pages/Signup'
import { Signin } from './Pages/Signin'

function App() {

  return (
    <div>

  <BrowserRouter>
  <Routes>
    <Route path="/dashboard" element={<DashBoard/>}/>
    <Route path="/signup" element={<Signup />}/>
    <Route path="/signin" element={<Signin/>}/>
    <Route path="*" element={<Default/>}/>

  </Routes>

  </BrowserRouter>
  
    </div>
 
  )
  
}

function Default(){

  return (

    <div className='flex h-screen w-screen justify-center items-center text-2xl bg-gray-700 font-bold text-red-700'>
        <h1>Wrong path</h1>
    </div>
  
  )
}

export default App



