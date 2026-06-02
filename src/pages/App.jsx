import '../styles/App.css'
import Input from '../components/input.jsx'
import Button from '../components/button.jsx'
import { useState } from "react";

function App() {
  const [form, setForm] = useState({
    email: "",
    password: ""
  })

  const handleChange = (e) => {
    setForm({
      ...form, [e.target.name]: e.target.value
    })
  }

  const handleClick = (event) => {
    event.preventDefault()
    console.log(form)
    alert(`Halo user dengan email: ${form.email} dan password: ${form.password}`)
  }

  return (
    <>
      <div className="flex flex-col items-center justify-center w-screen h-screen bg-gray-200 text-gray-700">

        <h1 className="font-bold text-2xl">Welcome Back :)</h1>
        <form className="flex flex-col bg-white rounded shadow-lg p-12 mt-12" onSubmit={handleClick}>
          <Input
            label="Email"
            name='email'
            value={form.email}
            type="email"
            onChange={handleChange}
            placeholder="Masukkan email anda"
            className="font-semibold text-xs mt-3"
          />
          <Input
            label="Password"
            name='password'
            value={form.password}
            type="password"
            onChange={handleChange}
            placeholder="Masukkan password anda"
            className="font-semibold text-xs mt-3"
          />
          <Button type="submit" onSubmit={handleClick} >Login</Button>
          
          <div className="flex mt-6 justify-center text-xs">
            <a className="text-blue-400 hover:text-blue-500" href="#">Forgot Password</a>
            <span className="mx-2 text-gray-300">/</span>
            <a className="text-blue-400 hover:text-blue-500" href="#">Sign Up</a>
          </div>
        </form>

      </div>
    </>
  )
}

export default App
