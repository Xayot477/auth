import React, { useState } from "react";

const Profile = ({ user, onLogout }) => {
  const [avatar, setAvatar] = useState("https://i.pravatar.cc/150?img=3");
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    username: user?.username || "",
    useremail: user?.useremail || "", // signupdagi nomni moslashtirdim
    password: user?.password || "",
  });
  const [showSettings, setShowSettings] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Rasm yuklash funksiyasi
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imgUrl = URL.createObjectURL(file);
      setAvatar(imgUrl);
    }
  };

  // Inputlarni boshqarish
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Profilni serverda yangilash
  const handleSave = async () => {
    try {
      await fetch(`http://localhost:3000/users/${user.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      alert("Profil yangilandi ✅");
      setIsEditing(false);
    } catch (err) {
      console.error("Update error:", err);
      alert("Serverda xatolik!");
    }
  };

  return (
    <div
      className={`flex flex-col items-center justify-center min-h-screen p-6 transition ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-gradient-to-r from-indigo-400 to-purple-600 text-white"
      }`}
    >
      {/* Profil kartasi */}
      <div className="bg-white text-gray-800 rounded-2xl shadow-2xl p-8 w-[420px]">
        {/* Profil rasmi */}
        <div className="flex flex-col items-center">
          <img
            src={avatar}
            alt="Profile"
            className="w-28 h-28 rounded-full object-cover border-4 border-indigo-500 shadow-lg"
          />
          <label className="mt-3 cursor-pointer bg-indigo-500 text-white px-4 py-2 rounded-xl hover:bg-indigo-600 transition">
            Rasm yuklash
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </label>
        </div>

        {/* Foydalanuvchi ma'lumotlari */}
        <div className="mt-6 text-center">
          {isEditing ? (
            <>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className="border p-2 w-full rounded mb-2"
              />
              <input
                type="email"
                name="useremail"
                value={formData.useremail}
                onChange={handleChange}
                className="border p-2 w-full rounded mb-2"
              />
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="border p-2 w-full rounded"
              />
              <button
                onClick={handleSave}
                className="mt-3 w-full bg-green-500 text-white py-2 rounded-xl hover:bg-green-600 transition"
              >
                Saqlash
              </button>
            </>
          ) : (
            <>
              <h2 className="text-2xl font-bold">{formData.username}</h2>
              <p className="text-gray-600">{formData.useremail}</p>
            </>
          )}
        </div>

        {/* Jonka progress bar */}
        <div className="mt-6">
          <p className="text-sm font-semibold mb-1">Profil to‘ldirish darajasi</p>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-indigo-500 h-3 rounded-full"
              style={{ width: "70%" }}
            ></div>
          </div>
        </div>

        {/* Funksiyalar */}
        <div className="mt-6 flex flex-col gap-3">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="w-full bg-blue-500 text-white py-2 rounded-xl hover:bg-blue-600 transition"
          >
            {isEditing ? "Bekor qilish" : "Profilni tahrirlash"}
          </button>

          <button
            onClick={() => setShowSettings(true)}
            className="w-full bg-green-500 text-white py-2 rounded-xl hover:bg-green-600 transition"
          >
            Sozlamalar
          </button>

          <button
            onClick={onLogout}
            className="w-full bg-red-500 text-white py-2 rounded-xl hover:bg-red-600 transition"
          >
            Chiqish
          </button>
        </div>

        {/* Do‘stlar ro‘yxati */}
        <div className="mt-8">
          <h3 className="text-lg font-bold mb-3">Do‘stlarim</h3>
          <ul className="space-y-2">
            {["Ali", "Vali", "Gulbahor"].map((friend, i) => (
              <li
                key={i}
                className="p-2 bg-gray-100 rounded-lg flex justify-between items-center"
              >
                <span>{friend}</span>
                <button className="text-sm text-blue-500">Chat</button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Sozlamalar modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded-xl shadow-lg w-96 text-gray-800">
            <h2 className="text-xl font-bold mb-4">Sozlamalar</h2>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="bg-indigo-500 text-white py-2 rounded-xl hover:bg-indigo-600"
              >
                {darkMode ? "Light Mode" : "Dark Mode"}
              </button>
              <button className="bg-purple-500 text-white py-2 rounded-xl hover:bg-purple-600">
                Tilni o‘zgartirish
              </button>
            </div>
            <button
              onClick={() => setShowSettings(false)}
              className="mt-4 w-full bg-red-500 text-white py-2 rounded-xl hover:bg-red-600"
            >
              Yopish
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
