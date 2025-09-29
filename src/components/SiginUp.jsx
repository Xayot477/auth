import React, { use, useState } from 'react'

const SiginUp = ({onSwitch}) => {
  
  const [form, setForm] = useState({
    username: "",
    useremail: "",
    password: "",
    confirmPassword: ""
  })
  
  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value})
  }
  
  const handleSignUp = async () => {
    await fetch("http://localhost:3000/users" , {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form)
    })
    alert("Ro'yxatdan o'tdingiz!")
    onSwitch()
    setForm({
      username: "",
      useremail: "",
      password: "",
      confirmPassword: ""
    })
  }
  
  
  return (
    <div>
    <h2 className='text-center font-bold text-4xl text-black'>Ro'yxatdan o'tish</h2>

    <input 
    type="text"
    name='username'
    placeholder='Login kiriting'
    className='w-full input input-accent my-3'
    value={form.username}
    onChange={handleChange}
    />
    <input 
    type="email"
    name='useremail'
    placeholder='Email kiriting'
    className='w-full input input-accent my-3'
    value={form.useremail}
    onChange={handleChange}
    />
    <input
    type="password"
    name='password'
    placeholder='Parol kiriting'
    className='w-full input input-accent my-3'
    value={form.password}
    onChange={handleChange}
    />
    <input
    type="password"
    name='confirmPassword'
    placeholder='Parolni tasdiqlang'
    className='w-full input input-accent my-3'
    value={form.confirmPassword}
    onChange={handleChange}
    
    />
    <button
    className='w-full btn btn-accent my-3'
    onClick={handleSignUp}
    >Ro'yxatdan o'tish</button>
    <p className='text-center text-black'>Akkountingiz bormi? <span className='text-blue-600 cursor-pointer' onClick={onSwitch}>Kirish</span></p>
    </div>
  )
}

export default SiginUp
