'use client'

import { useState } from 'react'

export default function LanguageDropdown() {
  const [open, setOpen] = useState(false)

  const changeLanguage = (lang: string) => {
    const select = document.querySelector(
      '.goog-te-combo'
    ) as HTMLSelectElement | null

    if (select) {
      select.value = lang
      select.dispatchEvent(new Event('change'))
    }

    setOpen(false)
  }

  return (
    <div className="relative inline-block notranslate">
      <button
        onClick={() => setOpen(!open)}
        className="px-4 py-2 rounded-md bg-gray-200 dark:bg-gray-800 text-sm flex items-center gap-2"
      >
        Language
        <span>▼</span>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-40 rounded-md border bg-white dark:bg-gray-900 shadow-lg z-50">
          <button
            onClick={() => changeLanguage('en')}
            className="block w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            English
          </button>

          <button
            onClick={() => changeLanguage('hi')}
            className="block w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            Hindi
          </button>

          <button
            onClick={() => changeLanguage('mr')}
            className="block w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            Marathi
          </button>
        </div>
      )}
    </div>
  )
}



// 'use client'
// import { useEffect } from 'react'

// export default function LanguageButtons() {
//   const changeLanguage = (lang: string) => {
//     const select = document.querySelector('.goog-te-combo') as HTMLSelectElement
//     if (select) {
//       select.value = lang
//       select.dispatchEvent(new Event('change'))
//     }
//   }

//   // Wait for google widget to load
//   useEffect(() => {
//     const interval = setInterval(() => {
//       const select = document.querySelector('.goog-te-combo')
//       if (select) clearInterval(interval)
//     }, 500)
//     return () => clearInterval(interval) // Cleanup interval on unmount
//   }, [])

//   {/* Added "notranslate" class to the container below */}
//   return (
//     <div className="flex gap-2 notranslate"> 
//       <button 
//         onClick={() => changeLanguage('en')} 
//         className="px-3 py-1 rounded-full bg-gray-200 dark:bg-gray-800 text-sm"
//       >
//         English
//       </button>
//       <button 
//         onClick={() => changeLanguage('hi')} 
//         className="px-3 py-1 rounded-full bg-gray-200 dark:bg-gray-800 text-sm"
//       >
//         Hindi
//       </button>
//       <button 
//         onClick={() => changeLanguage('mr')} 
//         className="px-3 py-1 rounded-full bg-gray-200 dark:bg-gray-800 text-sm"
//       >
//         Marathi
//       </button>
//     </div>
//   )
// }




// 'use client'

// import { useEffect, useState } from 'react'

// export default function LanguageToggle() {
//   const [activeLang, setActiveLang] = useState('en')

//   const changeLanguage = (lang: string) => {
//     const select = document.querySelector(
//       '.goog-te-combo'
//     ) as HTMLSelectElement

//     if (select) {
//       select.value = lang
//       select.dispatchEvent(new Event('change'))
//       setActiveLang(lang)
//     }
//   }

//   useEffect(() => {
//     const interval = setInterval(() => {
//       const select = document.querySelector('.goog-te-combo')
//       if (select) clearInterval(interval)
//     }, 500)

//     return () => clearInterval(interval)
//   }, [])

//   const languages = [
//     { code: 'en', label: 'English' },
//     { code: 'hi', label: 'Hindi' },
//     { code: 'mr', label: 'Marathi' },
//   ]

//   return (
//     <div className="notranslate">
//       <div className="relative flex w-fit rounded-full bg-gray-200 dark:bg-gray-800 p-1">
//         {/* Sliding Background */}
//         <div
//           className={`absolute top-1 bottom-1 w-1/3 rounded-full bg-white dark:bg-gray-700 shadow-md transition-all duration-300 ease-in-out ${
//             activeLang === 'en'
//               ? 'translate-x-0'
//               : activeLang === 'hi'
//               ? 'translate-x-full'
//               : 'translate-x-[200%]'
//           }`}
//         />

//         {languages.map((lang) => (
//           <button
//             key={lang.code}
//             onClick={() => changeLanguage(lang.code)}
//             className={`relative z-10 px-5 py-2 text-sm font-medium transition-colors duration-300 ${
//               activeLang === lang.code
//                 ? 'text-black dark:text-white'
//                 : 'text-gray-600 dark:text-gray-400'
//             }`}
//           >
//             {lang.label}
//           </button>
//         ))}
//       </div>
//     </div>
//   )
// }