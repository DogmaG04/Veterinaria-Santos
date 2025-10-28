// src/components/Cart.jsx
'use client'

import { useCart } from '@/context/CartContext'
import { X, Plus, Minus, ShoppingBag } from 'lucide-react'
import Link from 'next/link'

export default function Cart() {
  const { 
    cart, 
    isOpen, 
    setIsOpen, 
    removeFromCart, 
    updateQuantity, 
    getCartTotal,
    getCartItemsCount 
  } = useCart()

  if (!isOpen) return null

  return (
    <>
      {/* Fondo*/}
      <div 
        className="fixed inset-0 bg-transparent  backdrop-blur-sm z-10"
        onClick={() => setIsOpen(false)}
      />
      
      {/* Panel del carrito */}
      <div className="fixed inset-0 flex items-center justify-center z-50">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-hidden 
                        transform transition-all duration-300 ease-in-out 
                        scale-100 opacity-100">
          <div className="flex h-full flex-col">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
              <div className="flex items-center space-x-2">
                <ShoppingBag className="h-6 w-6 text-green-500" />
                <h2 className="text-lg font-semibold">Tu Carrito</h2>
                <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                  {getCartItemsCount()} items
                </span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-gray-500 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Lista de productos */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingBag className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Tu carrito está vacío
                  </h3>
                  <p className="text-gray-500 mb-6">
                    Agrega algunos productos para tu mascota
                  </p>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition-colors"
                  >
                    Seguir comprando
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map(item => (
                    <div key={item.id} className="flex items-center space-x-4 border-b border-gray-200 pb-4">
                      {/* Imagen del producto */}
                      <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center shrink-0">
                        <span className="text-2xl">📦</span>
                      </div>
                      
                      {/* Información del producto */}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-gray-900 truncate">
                          {item.name}
                        </h3>
                        <p className="text-sm text-gray-500">{item.category}</p>
                        <p className="text-lg font-semibold text-green-600">
                          Bs. {item.price}
                        </p>
                      </div>
                      
                      {/* Controles de cantidad */}
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-8 text-center font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      
                      {/* Botón eliminar */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-400 hover:text-red-500 transition-colors p-1"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer - Total y botones */}
            {cart.length > 0 && (
              <div className="border-t border-gray-200 px-6 py-4 space-y-4">
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total:</span>
                  <span className="text-green-600">Bs. {getCartTotal().toFixed(2)}</span>
                </div>
                
                <div className="space-y-2">
                  <Link
                    href="/checkout"
                    onClick={() => setIsOpen(false)}
                    className="block w-full bg-green-500 text-white text-center py-3 px-4 rounded-lg hover:bg-green-600 font-semibold transition-colors"
                  >
                    Proceder al Pago
                  </Link>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="block w-full border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Seguir comprando
                  </button>
                </div>
                
                <p className="text-xs text-gray-500 text-center">
                  Los productos se reservan para recoger en nuestro local
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}