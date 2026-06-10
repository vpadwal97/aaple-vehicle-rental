'use client'

import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const [dark, setDark] = useState(true) // ✅ default DARK

  useEffect(() => {
    const saved = localStorage.getItem('theme')

    // if user already saved preference → use it
    const isDark = saved ? saved === 'dark' : true // ✅ default dark

    setDark(isDark)
    document.documentElement.classList.toggle('dark', isDark)
    setMounted(true)
  }, [])

  const toggleTheme = () => {
    const newDark = !dark

    setDark(newDark)
    localStorage.setItem('theme', newDark ? 'dark' : 'light')
    document.documentElement.classList.toggle('dark', newDark)
  }

  if (!mounted) return null

  return (
    <button
      onClick={toggleTheme}
      className={`relative w-14 h-7 flex items-center rounded-full p-1 transition-colors duration-300 ${
        dark ? 'bg-gray-800' : 'bg-gray-300'
      }`}
    >
      <div
        className={`w-5 h-5 bg-white rounded-full shadow-md flex items-center justify-center text-[10px] transition-transform duration-300 ${
          dark ? 'translate-x-7' : 'translate-x-0'
        }`}
      >
        {dark ? '🌙' : '☀️'}
      </div>
    </button>
  )
}