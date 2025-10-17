import { LogIn } from 'lucide-react'
import React from 'react'
import { useState } from 'react'
import { useForm } from './zustand/useForm'
import 'animate.css';

const App = () => {

  const { form, setForm } = useForm()
  const [formData, setformData] = useState(form)

  const handler = (e) => {
    const input = e.target
    const name = input.name
    const value = name === "rememberMe" ? input.checked : input.value
    setformData({ ...formData, [name]: value })
  }

  const formhandler = (e) => {
    e.preventDefault()
    if (formData.rememberMe) {
      setForm(formData)
    }
    else {
      setForm({
        Username: "",
        Password: "",
        rememberMe: false
      })
    }
    console.log(formData);
  }

  return (
    <div className='bg-gray-200 h-screen flex items-center justify-center overflow-hidden'>
      <div className='w-md bg-white p-8 rounded-lg shadow-md w-full max-w-md animate__animated animate__slideInUp'>
        <h1 className='text-3xl font-bold'> Log In</h1>
        <p className='text-grey-600 mb-4'>Enter your Email and password</p>


        <form className='flex flex-col gap-3' onSubmit={formhandler}>
          <div className='flex flex-col gap-2'>
            <label className='font-medium text-slate-600'>Email</label>
            <input type="email" placeholder='email@gmail.com' name='Username' value={formData.Username} onChange={handler} 
            className='w-full p-2 mb-4 border border-gray-300 rounded' />
          </div>

          <div className='flex flex-col gap-2'>
            <label className='font-medium text-slate-600'>Password</label>
            <input type="password" placeholder='password' name='Password' value={formData.Password} onChange={handler} 
            className='w-full p-2 mb-4 border border-gray-300 rounded' />
          </div>

          <div className='flex gap-2 items-center'>
            <input type="checkbox" name='rememberMe'
             checked={formData.rememberMe} onChange={handler} className='w-5 h-5 accent-blue-500 rounded-md border-grey-300 focus:ring-blue-600' />
             <label> Remember me</label>
          </div>
          
            <button className=' mt-3 p-3 rounded hover:bg-blue-600 active:scale-80 duration-300 text-white font-medium bg-blue-500 flex items-center justify-center' type='submit' >
            <LogIn className='w-4 h-4 mr-3'/>sing IN
            </button>          

      </form>
      </div>
    </div>

   
  )
}

export default App
