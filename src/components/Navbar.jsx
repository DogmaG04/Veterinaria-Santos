// src/components/Navbar.jsx
'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { useCart } from '@/context/CartContext'
import { ShoppingCart, Stethoscope } from 'lucide-react'

export default function Navbar() {
  const pathname = usePathname()
  const { user, logout, isAuthenticated } = useAuth()
  const { setIsOpen, getCartItemsCount } = useCart()

  const handleLogout = () => {
    logout()
  }

  // Nuevo estado + refs para el dropdown del avatar
  const [profileOpen, setProfileOpen] = useState(false)
  const profileRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false)
      }
    }
    function handleEsc(e) {
      if (e.key === 'Escape') setProfileOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEsc)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEsc)
    }
  }, [])

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4">
        {/* Usamos relative aquí para posicionar el centro en md+ */}
        <div className="relative flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <Link href="/" className="flex items-center space-x-3">
              <Image
                src="/logo2.png"          
                alt="Veterinaria Santos"
                width={70}
                height={10}
                className=" object-cover"
                priority
              />
            </Link>
          </div>

          {/* Navigation Links - centrados en md+ */}
          <div className="hidden md:flex md:absolute md:left-1/2 md:transform md:-translate-x-1/2 space-x-10">
            <Link 
              href="/" 
              className={`font-medium pb-1 ${
                pathname === '/' 
                  ? 'text-green-600 border-b-2 border-green-600' 
                  : 'text-gray-600 hover:text-green-600'
              }`}
            >
              Inicio
            </Link>
            <Link 
              href="/productos" 
              className={`font-medium pb-1 ${
                pathname === '/productos' 
                  ? 'text-green-600 border-b-2 border-green-600' 
                  : 'text-gray-600 hover:text-green-600'
              }`}
            >
              Productos
            </Link>
            <Link 
              href="/reservas" 
              className={`font-medium pb-1 ${
                pathname === '/reservas' 
                  ? 'text-green-600 border-b-2 border-green-600' 
                  : 'text-gray-600 hover:text-green-600'
              }`}
            >
              Reservas
            </Link>
            <Link 
              href="/contacto" 
              className={`font-medium pb-1 ${
                pathname === '/contacto' 
                  ? 'text-green-600 border-b-2 border-green-600' 
                  : 'text-gray-600 hover:text-green-600'
              }`}
            >
              Contáctanos
            </Link>
          </div>

          {/* Auth Buttons + Carrito */}
          <div className="flex items-center space-x-4">
            {/* Icono del Carrito */}
            <button
              onClick={() => setIsOpen(true)}
              className="relative p-2 text-gray-600 hover:text-green-600 transition-colors"
            >
              <ShoppingCart className="h-6 w-6" />
              {getCartItemsCount() > 0 && (
                <span className="absolute -top-1 -right-1 bg-green-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {getCartItemsCount()}
                </span>
              )}
            </button>

            {isAuthenticated ? (
              <div className="relative flex items-center" ref={profileRef}>
                {/* Avatar botón */}
                <button
                  onClick={() => setProfileOpen(p => !p)}
                  className="flex items-center space-x-3 focus:outline-none"
                  aria-expanded={profileOpen}
                  aria-haspopup="true"
                >
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center shadow-sm">
                    <span className="text-green-600 text-sm font-semibold">
                      {user?.name?.charAt(0) || 'U'}
                    </span>
                  </div>
                </button>

                {/* Dropdown (globo) */}
                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-44 bg-white border border-gray-200 rounded-lg shadow-lg py-2 z-50">
                    <Link
                      href="/dashboard"
                      onClick={() => setProfileOpen(false)}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      Mi Cuenta
                    </Link>
                    <button
                      onClick={() => { setProfileOpen(false); handleLogout(); }}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      Cerrar Sesión
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link 
                  href="/login" 
                  className="text-green-600 hover:text-green-700 font-medium"
                >
                  Iniciar Sesión
                </Link>
                <Link 
                  href="/register" 
                  className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 font-medium"
                >
                  Registrarse
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}