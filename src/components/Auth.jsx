// React kutubxonasidan kerakli narsalarni olib kelyapmiz
import React, { useState } from "react";

// Boshqa fayllardan componentlarni olib kelyapmiz
import Login from "./Login";     // Kirish (login) componenti
import SiginUp from "./SiginUp"; // Ro‘yxatdan o‘tish (signup) componenti
import Profile from "./Profile"; // Foydalanuvchi profili componenti

// Auth degan asosiy component yaratilyapti
const Auth = () => {
  // useState yordamida login holatini saqlaymiz (true = login sahifasi ochiladi)
  const [isLogin, setIsLogin] = useState(true);

  // Foydalanuvchi ma'lumotlarini saqlash uchun state (boshlanishida null)
  const [user, setUser] = useState(null);

  // Agar login muvaffaqiyatli bo‘lsa, user ma’lumotini saqlaymiz
  const handleSuccess = (loggedUser) => {
    setUser(loggedUser);
  };

  // Logout bosilganda userni null qilib tashlaymiz va yana login oynasini ochamiz
  const handleLogout = () => {
    setUser(null);
    setIsLogin(true);
  };

  // Component ekranda nima chiqishini belgilash qismi
  return (
    <div className="h-screen">{/* Butun sahifaga balandlik beramiz */}
      
      {/* Agar user bor bo‘lsa, Profile sahifasi ochiladi */}
      {user ? (
        <Profile user={user} onLogout={handleLogout} />
      ) : (
        // Agar user yo‘q bo‘lsa login/signup oynasi chiqadi
        <div className="flex items-center justify-center h-screen bg-gradient-to-r from-blue-400 to-purple-500">
          {/* O‘rtada oq rangdagi quti */}
          <div className="bg-white p-8 rounded-2xl shadow-lg w-96">
            
            {/* Agar isLogin true bo‘lsa Login component chiqadi */}
            {isLogin ? (
              <>
                {/* Login formasi */}
                <Login onLoginSuccess={handleSuccess} />

                {/* Pastida "Akkountingiz yo‘qmi?" savoli */}
                <p className="mt-4 text-center text-gray-600">
                  Akkountingiz yo‘qmi?{" "}
                  {/* Ro‘yxatdan o‘tish tugmasi */}
                  <button
                    onClick={() => setIsLogin(false)}
                    className="text-blue-500 underline"
                  >
                    Ro‘yxatdan o‘ting
                  </button>
                </p>
              </>
            ) : (
              // Agar isLogin false bo‘lsa Signup formasi chiqadi
              <SiginUp onSwitch={() => setIsLogin(true)} />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// Componentni tashqariga export qilyapmiz
export default Auth;
