import React, { useState } from "react"
// React kutubxonasini import qilyapmiz va state saqlash uchun useState hook'ini olib kelayapmiz

import { Eye, EyeOff } from "lucide-react"
// "lucide-react" ikonalar kutubxonasidan Eye (ko‘rsatish) va EyeOff (yashirish) ikonalarini olib kelayapmiz

import { ToastContainer, toast, Bounce } from "react-toastify"
// react-toastify dan ToastContainer (xabar oynasi) va toast (xabar chiqarish funksiyasi) import qilayapmiz
import "react-toastify/dist/ReactToastify.css"
// react-toastify css faylini import qilish shart

const Login = ({ onLoginSuccess }) => {
  // Login komponentini yaratdik, u props sifatida onLoginSuccess funksiyani qabul qiladi
  
  const [form, setForm] = useState({
    username: "", // foydalanuvchi loginini saqlash uchun state
    password: "", // foydalanuvchi parolini saqlash uchun state
  })
  
  const [showPassword, setShowPassword] = useState(false)
  // parolni ko‘rsatish/yashirish uchun boolean state (false = yashirish)
  
  const handleChange = (e) => {
    // inputlarda yozilgan qiymatlarni olish uchun funksiya
    setForm({ ...form, [e.target.name]: e.target.value })
    // eski form ma’lumotlarini saqlab qolib, name atributiga qarab yangisini yangilash
  }
  
  const handLogin = async (e) => {
    // login tugmasi bosilganda ishlaydigan funksiya
    e.preventDefault()
    // sahifani qayta yuklashdan saqlash uchun
    
    try {
      const res = await fetch("http://localhost:3000/users")
      // json-server API’dan barcha userlar ro‘yxatini olish
      
      const data = await res.json()
      // javobni JSON formatga o‘tkazish
      
      const user = data.find(
        (u) => u.username === form.username && u.password === form.password
      )
      // foydalanuvchilar ichidan kiritilgan username va password mos keladiganni qidirish
      
      if (user) {
        // agar user topilsa
        toast.success("Login successful! 🎉")
        // muvaffaqiyatli toast xabar chiqarish
        setTimeout(() => {
          onLoginSuccess(user)
        },2000) // parent komponentga user ma’lumotlarini yuborish
        setForm({ username: "", password: "" }) // inputlarni tozalash
      } else {
        toast.error("Invalid username or password ❌")
        // agar topilmasa, xato toast chiqarish
      }
    } catch (error) {
      console.error("Login error:", error)
      toast.error("Server bilan ulanishda xatolik!")
      // agar fetch yoki boshqa xatolik bo‘lsa, toast bilan ko‘rsatish
    }
  }
  
  return (
    <div>
    <h1 className="text-4xl text-center text-black font-bold">Login</h1>
    {/* Sarlavha */}
    
    <input
    placeholder="Login kiriting"
    type="text"
    name="username" // input name state bilan bog‘lanishi uchun
    value={form.username}
    onChange={handleChange}
    className="input input-accent w-full my-3"
    />
    {/* Login kiritish inputi */}
    
    <div className="relative w-full my-3">
    <input
    placeholder="Parol kiriting"
    type={showPassword ? "text" : "password"}
    // agar showPassword true bo‘lsa text, aks holda password bo‘ladi
    name="password"
    value={form.password}
    onChange={handleChange}
    className="input input-accent w-full pr-10"
    />
    <button
    type="button"
    onClick={() => setShowPassword(!showPassword)}
    // tugmani bosganda true ↔ false qilib almashadi
    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600"
    >
    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
    {/* parol ko‘rsatilsa EyeOff, ko‘rsatilmasa Eye ikonasini chiqaradi */}
    </button>
    </div>
    
    <button
    onClick={handLogin}
    // login qilish uchun funksiya chaqiriladi
    className="btn btn-accent w-full font-bold"
    >
    Kirish
    </button>
    
    {/* ToastContainer har doim komponent ichida, lekin return oxirida bo‘lishi kerak */}
    <ToastContainer
    position="top-center"
    autoClose={1000}
    hideProgressBar={false}
    closeOnClick
    pauseOnHover
    draggable
    theme="light"
    transition={Bounce}
    />
    </div>
  )
}

export default Login
// komponentni tashqarida ishlatish uchun eksport qilayapmiz
