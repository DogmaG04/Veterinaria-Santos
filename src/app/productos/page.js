// src/app/productos/page.js (versión actualizada)
'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import { mockProducts } from '@/data/mockData'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Cart from '@/components/Cart'

export default function Productos() {
  const [selectedCategory, setSelectedCategory] = useState('todos')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const { addToCart } = useCart()

  const categories = ['todos', 'Medicina', 'Alimento', 'Juguetes', 'Accesorios']

  const filteredProducts = selectedCategory === 'todos' 
    ? mockProducts 
    : mockProducts.filter(product => product.category === selectedCategory)

  const handleAddToCart = (product, qty = 1) => {
    addToCart(product, qty)
    setSelectedProduct(null)
    setQuantity(1)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Cart />
      
      <main className="grow">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Nuestros Productos</h1>
            <p className="text-xl text-gray-600">Encuentra todo lo que necesita tu mascota</p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filtros */}
            <div className="lg:w-1/4">
              <div className="bg-white p-6 rounded-lg shadow-sm sticky top-24">
                <h3 className="font-semibold text-lg mb-4">Filtrar por Categoría</h3>
                <div className="space-y-2">
                  {categories.map(category => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${
                        selectedCategory === category
                          ? 'bg-green-500 text-white'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Lista de Productos */}
            <div className="lg:w-3/4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map(product => (
                  <div 
                    key={product.id} 
                    className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
                  >
                    <div 
                      className="h-48 bg-gray-200 flex items-center justify-center cursor-pointer"
                      onClick={() => setSelectedProduct(product)}
                    >
                      <span className="text-4xl">📦</span>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                      <p className="text-gray-600 text-sm mb-3">{product.category}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-2xl font-bold text-green-600">Bs. {product.price}</span>
                        <span className={`text-sm px-2 py-1 rounded ${
                          product.stock > 5 ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {product.stock > 5 ? 'En stock' : 'Poco stock'}
                        </span>
                      </div>
                      <button 
                        onClick={() => handleAddToCart(product)}
                        className="w-full mt-4 bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 font-medium"
                      >
                        Agregar al Carrito
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Modal de Detalle del Producto */}
        {selectedProduct && (
          <div className="fixed inset-0 bg-transparent bg-opacity-30 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-gray-100 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-2xl font-bold">{selectedProduct.name}</h2>
                  <button 
                    onClick={() => setSelectedProduct(null)}
                    className="text-gray-500 hover:text-gray-700 text-2xl"
                  >
                    ×
                  </button>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-gray-100 h-64 rounded-lg flex items-center justify-center">
                    <span className="text-6xl">📦</span>
                  </div>
                  
                  <div>
                    <div className="mb-4">
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                        {selectedProduct.category}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 mb-4">
                      Producto de alta calidad para el cuidado y bienestar de tu mascota.
                    </p>
                    
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between">
                        <span>Precio:</span>
                        <span className="text-2xl font-bold text-green-600">Bs. {selectedProduct.price}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Stock disponible:</span>
                        <span className={selectedProduct.stock > 5 ? 'text-green-600' : 'text-yellow-600'}>
                          {selectedProduct.stock} unidades
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Entrega:</span>
                        <span className="text-green-600">Recoge en local</span>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Cantidad:
                        </label>
                        <select 
                          className="w-full border border-gray-300 rounded-lg px-3 py-2"
                          value={quantity}
                          onChange={(e) => setQuantity(parseInt(e.target.value))}
                        >
                          {[...Array(Math.min(selectedProduct.stock, 10))].map((_, i) => (
                            <option key={i + 1} value={i + 1}>{i + 1}</option>
                          ))}
                        </select>
                      </div>
                      
                      <button 
                        onClick={() => handleAddToCart(selectedProduct, quantity)}
                        className="w-full bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 font-semibold text-lg"
                      >
                        Agregar al Carrito - Bs. {(selectedProduct.price * quantity).toFixed(2)}
                      </button>
                      
                      <div className="text-center">
                        <p className="text-sm text-gray-500">
                          Al reservar recibirás una ficha para recoger tu producto en nuestro local
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}