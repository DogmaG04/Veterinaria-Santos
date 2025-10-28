// src/components/LayoutWithCart.jsx
'use client'

import Navbar from './Navbar'
import Cart from './Cart'

export default function LayoutWithCart({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Cart />
      <main className="grow">
        {children}
      </main>
    </div>
  )
}