// src/context/AuthContext.js completo actualizado:
'use client'

import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Simular verificación de sesión al cargar
  useEffect(() => {
    const savedUser = localStorage.getItem('vet_user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const login = (credentials) => {
    // Usuarios de prueba
    const testUsers = {
      // Veterinario
      'alexsantos@gmail.com': {
        id: 1001,
        name: 'Alex Santos',
        email: 'alexsantos@gmail.com',
        phone: '+591 76543210',
        role: 'vet',
        specialty: 'Veterinario General'
      },
      // Administrador
      'admin@gmail.com': {
        id: 1000,
        name: 'Administrador Sistema',
        email: 'admin@gmail.com',
        phone: '+591 70000000',
        role: 'admin'
      },
      // Cliente normal
      'prueba1@gmail.com': {
        id: 1,
        name: 'Prueba1',
        email: 'prueba1@gmail.com',
        phone: '+591 12345678',
        role: 'client',
        pets: []
      }
    }

    // Verificar credenciales
    const user = testUsers[credentials.email]
    
    if (user && credentials.password === '123456') { // misma contraseña para todos de prueba
      setUser(user)
      localStorage.setItem('vet_user', JSON.stringify(user))
      return user
    } else {
      throw new Error('Credenciales inválidas')
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('vet_user')
  }

  const register = (userData) => {
    // En una app real, aquí harías la llamada a la API
    const newUser = {
      ...userData,
      id: Date.now(),
      role: 'client', // Siempre cliente al registrarse
      pets: []
    }
    setUser(newUser)
    localStorage.setItem('vet_user', JSON.stringify(newUser))
    return newUser
  }

  return (
    <AuthContext.Provider value={{
      user,
      login,
      logout,
      register,
      loading,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider')
  }
  return context
}