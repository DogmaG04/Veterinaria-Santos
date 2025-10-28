// src/app/admin/page.js
'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import LayoutWithCart from '@/components/LayoutWithCart'
import { 
  Package, 
  Users, 
  BarChart3, 
  ShoppingCart,
  Settings,
  Plus,
  Edit3,
  Trash2,
  Search,
  CheckCircle,
  Clock,
  XCircle,
  User,
  Stethoscope,
  Calendar
} from 'lucide-react'
import { mockProducts, mockAppointments } from '@/data/mockData'

export default function Admin() {
  const { user, isAuthenticated, loading, logout } = useAuth()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('productos')
  const [showProductForm, setShowProductForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [showUserMenu, setShowUserMenu] = useState(false)
  const userMenuRef = useRef(null)

  // Verificar si es administrador
  useEffect(() => {
    if (!loading && (!isAuthenticated || user?.role !== 'admin')) {
      router.push('/dashboard')
    }
  }, [isAuthenticated, loading, user, router])

  // Cerrar menú de usuario al hacer clic fuera
  useEffect(() => {
    const handleOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setShowUserMenu(false)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [userMenuRef])

  const handleLogout = async () => {
    try {
      if (logout) await logout()
    } catch (err) {
      console.error('Logout error', err)
    } finally {
      router.push('/login')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Cargando...</div>
      </div>
    )
  }

  if (!isAuthenticated || user?.role !== 'admin') {
    return null
  }

  // Datos de ejemplo para estadísticas
  const stats = {
    totalProducts: mockProducts.length,
    lowStock: mockProducts.filter(p => p.stock < 5).length,
    totalUsers: 45,
    pendingOrders: mockAppointments.filter(a => a.status === 'pending').length
  }

  return (
    <LayoutWithCart>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center space-x-3">
                  <Settings className="h-8 w-8 text-blue-500" />
                  <span>Panel de Administración</span>
                </h1>
                <p className="text-gray-600">
                  Gestión completa del sistema veterinario
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <p className="font-semibold text-gray-900">{user?.name}</p>
                  <p className="text-sm text-gray-500">Rol: Administrador</p>
                </div>

                {/* Trigger y burbuja de usuario */}
                <div ref={userMenuRef} className="relative">
                  <button
                    onClick={() => setShowUserMenu(s => !s)}
                    className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center focus:outline-none"
                    title="Abrir menú de usuario"
                  >
                    <User className="h-5 w-5 text-blue-600" />
                  </button>

                  {showUserMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                      <div className="py-2">
                        <button
                          onClick={() => { setShowUserMenu(false); router.push('/profile') }}
                          className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          Perfil
                        </button>
                        <button
                          onClick={() => { setShowUserMenu(false); handleLogout() }}
                          className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          Cerrar sesión
                        </button>
                      </div>
                    </div>
                  )}
                </div>

              </div>
            </div>
          </div>

          {/* Estadísticas Rápidas */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalProducts}</p>
                  <p className="text-gray-600">Productos</p>
                </div>
                <Package className="h-8 w-8 text-blue-500" />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-red-600">{stats.lowStock}</p>
                  <p className="text-gray-600">Stock Bajo</p>
                </div>
                <Package className="h-8 w-8 text-red-500" />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalUsers}</p>
                  <p className="text-gray-600">Usuarios</p>
                </div>
                <Users className="h-8 w-8 text-green-500" />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-orange-600">{stats.pendingOrders}</p>
                  <p className="text-gray-600">Pedidos Pendientes</p>
                </div>
                <ShoppingCart className="h-8 w-8 text-orange-500" />
              </div>
            </div>
          </div>

          {/* Pestañas de Navegación */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
            <div className="flex border-b border-gray-200">
              <button
                onClick={() => setActiveTab('productos')}
                className={`flex items-center space-x-2 px-6 py-4 border-b-2 font-medium text-sm ${
                  activeTab === 'productos'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <Package className="h-4 w-4" />
                <span>Productos</span>
              </button>
              <button
                onClick={() => setActiveTab('reservas')}
                className={`flex items-center space-x-2 px-6 py-4 border-b-2 font-medium text-sm ${
                  activeTab === 'reservas'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <ShoppingCart className="h-4 w-4" />
                <span>Reservas de Productos</span>
              </button>
              <button
                onClick={() => setActiveTab('usuarios')}
                className={`flex items-center space-x-2 px-6 py-4 border-b-2 font-medium text-sm ${
                  activeTab === 'usuarios'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <Users className="h-4 w-4" />
                <span>Usuarios</span>
              </button>
              <button
                onClick={() => setActiveTab('reportes')}
                className={`flex items-center space-x-2 px-6 py-4 border-b-2 font-medium text-sm ${
                  activeTab === 'reportes'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <BarChart3 className="h-4 w-4" />
                <span>Reportes</span>
              </button>
            </div>

            <div className="p-6">
              {activeTab === 'productos' && (
                <ProductosTab 
                  onAddProduct={() => setShowProductForm(true)}
                  onEditProduct={setEditingProduct}
                  searchTerm={searchTerm}
                  onSearchChange={setSearchTerm}
                />
              )}

              {activeTab === 'reservas' && (
                <ReservasTab />
              )}

              {activeTab === 'usuarios' && (
                <UsuariosTab />
              )}

              {activeTab === 'reportes' && (
                <ReportesTab />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal de Producto */}
      {(showProductForm || editingProduct) && (
        <ProductFormModal
          product={editingProduct}
          onClose={() => {
            setShowProductForm(false)
            setEditingProduct(null)
          }}
          onSave={(product) => {
            console.log('Producto guardado:', product)
            setShowProductForm(false)
            setEditingProduct(null)
          }}
        />
      )}
    </LayoutWithCart>
  )
}

// Componente para la pestaña de Productos
function ProductosTab({ onAddProduct, onEditProduct, searchTerm, onSearchChange }) {
  const filteredProducts = mockProducts.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleDeleteProduct = (productId) => {
    if (confirm('¿Estás seguro de que quieres eliminar este producto?')) {
      console.log('Eliminar producto:', productId)
      // Aquí iría la lógica para eliminar de la base de datos
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">Gestión de Productos</h2>
          <p className="text-gray-600">Administra el catálogo de productos</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar productos..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-64"
            />
          </div>
          <button
            onClick={onAddProduct}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 font-medium flex items-center space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span>Agregar Producto</span>
          </button>
        </div>
      </div>

      {/* Lista de Productos */}
      <div className="bg-white border border-gray-200 rounded-lg">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Producto
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Categoría
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Precio
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Stock
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Estado
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredProducts.map(product => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mr-3">
                        <Package className="h-5 w-5 text-gray-400" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{product.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    Bs. {product.price}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.stock} unidades
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      product.stock > 10 
                        ? 'bg-green-100 text-green-800'
                        : product.stock > 5
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {product.stock > 10 ? 'Alto' : product.stock > 5 ? 'Medio' : 'Bajo'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => onEditProduct(product)}
                        className="text-blue-600 hover:text-blue-900"
                        title="Editar producto"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(product.id)}
                        className="text-red-600 hover:text-red-900"
                        title="Eliminar producto"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No se encontraron productos</h3>
            <p className="text-gray-500">Intenta con otros términos de búsqueda.</p>
          </div>
        )}
      </div>
    </div>
  )
}

// Componente para la pestaña de Reservas de Productos
function ReservasTab() {
  // Datos de ejemplo para reservas de productos
  const productReservations = [
    {
      id: 1,
      code: 'VET-123456',
      userName: 'Juan Perez',
      userPhone: '+591 12345678',
      products: [
        { name: 'Vacuna Anti-Rabia', quantity: 1, price: 50.00 }
      ],
      total: 50.00,
      status: 'pending',
      pickupDate: '2024-02-20',
      pickupTime: '10:00-12:00'
    },
    {
      id: 2,
      code: 'VET-123457',
      userName: 'Maria Garcia',
      userPhone: '+591 87654321',
      products: [
        { name: 'Alimento Premium', quantity: 2, price: 25.00 },
        { name: 'Juguete para Gatos', quantity: 1, price: 12.00 }
      ],
      total: 62.00,
      status: 'delivered',
      pickupDate: '2024-02-18',
      pickupTime: '14:00-16:00'
    }
  ]

  const getStatusBadge = (status) => {
    switch (status) {
      case 'pending':
        return <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1"><Clock className="h-3 w-3" /><span>Pendiente</span></span>
      case 'delivered':
        return <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1"><CheckCircle className="h-3 w-3" /><span>Entregado</span></span>
      case 'cancelled':
        return <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1"><XCircle className="h-3 w-3" /><span>Cancelado</span></span>
      default:
        return <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs font-medium">Desconocido</span>
    }
  }

  const updateReservationStatus = (reservationId, newStatus) => {
    console.log(`Actualizar reserva ${reservationId} a estado: ${newStatus}`)
    // Aquí iría la lógica para actualizar en la base de datos
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-800">Reservas de Productos</h2>
        <p className="text-gray-600">Gestiona las reservas y entregas de productos</p>
      </div>

      <div className="space-y-4">
        {productReservations.map(reservation => (
          <div key={reservation.id} className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{reservation.code}</h3>
                <p className="text-gray-600">{reservation.userName} • {reservation.userPhone}</p>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-500">Total: <span className="font-semibold text-gray-900">Bs. {reservation.total}</span></div>
                <div className="text-sm text-gray-500">{reservation.pickupDate} • {reservation.pickupTime}</div>
              </div>
            </div>

            {/* Productos */}
            <div className="mb-4">
              <h4 className="font-medium text-gray-900 mb-2">Productos:</h4>
              <div className="space-y-2">
                {reservation.products.map((product, index) => (
                  <div key={index} className="flex justify-between items-center text-sm">
                    <span>{product.quantity}x {product.name}</span>
                    <span>Bs. {product.price * product.quantity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Acciones */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              {getStatusBadge(reservation.status)}
              
              <div className="flex items-center space-x-2">
                {reservation.status === 'pending' && (
                  <>
                    <button
                      onClick={() => updateReservationStatus(reservation.id, 'delivered')}
                      className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600 flex items-center space-x-1"
                    >
                      <CheckCircle className="h-3 w-3" />
                      <span>Marcar Entregado</span>
                    </button>
                    <button
                      onClick={() => updateReservationStatus(reservation.id, 'cancelled')}
                      className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 flex items-center space-x-1"
                    >
                      <XCircle className="h-3 w-3" />
                      <span>Cancelar</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// Componente para la pestaña de Usuarios
function UsuariosTab() {
  // Datos de ejemplo para usuarios
  const users = [
    { id: 1, name: 'Juan Perez', email: 'juan@ejemplo.com', role: 'client', pets: 2, joinDate: '2024-01-15' },
    { id: 2, name: 'Maria Garcia', email: 'maria@ejemplo.com', role: 'client', pets: 1, joinDate: '2024-01-20' },
    { id: 3, name: 'Alex Santos', email: 'alexsantos@gmail.com', role: 'vet', pets: 0, joinDate: '2024-01-10' },
    { id: 4, name: 'Administrador', email: 'admin@veterinaria.com', role: 'admin', pets: 0, joinDate: '2024-01-01' }
  ]

  const getRoleBadge = (role) => {
    switch (role) {
      case 'client':
        return <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1"><User className="h-3 w-3" /><span>Cliente</span></span>
      case 'vet':
        return <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1"><Stethoscope className="h-3 w-3" /><span>Veterinario</span></span>
      case 'admin':
        return <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1"><Settings className="h-3 w-3" /><span>Administrador</span></span>
      default:
        return <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs font-medium">Desconocido</span>
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-800">Gestión de Usuarios</h2>
        <p className="text-gray-600">Administra los usuarios del sistema</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Usuario
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Rol
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Mascotas
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Fecha de Registro
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {users.map(user => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center mr-3">
                        <User className="h-4 w-4 text-gray-400" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{user.name}</div>
                        <div className="text-sm text-gray-500">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getRoleBadge(user.role)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {user.pets} mascotas
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(user.joinDate).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

// Componente para la pestaña de Reportes
function ReportesTab() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-800">Reportes y Estadísticas</h2>
        <p className="text-gray-600">Métricas y análisis del sistema</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Estadísticas de Ventas */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center space-x-2">
            <ShoppingCart className="h-5 w-5 text-green-500" />
            <span>Ventas del Mes</span>
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Total Ventas:</span>
              <span className="font-semibold">Bs. 2,450.00</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Productos Vendidos:</span>
              <span className="font-semibold">45 unidades</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Pedidos Completados:</span>
              <span className="font-semibold">28 pedidos</span>
            </div>
          </div>
        </div>

        {/* Productos Más Vendidos */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center space-x-2">
            <Package className="h-5 w-5 text-blue-500" />
            <span>Productos Populares</span>
          </h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Vacuna Anti-Rabia</span>
              <span className="font-medium">15 ventas</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Alimento Premium</span>
              <span className="font-medium">12 ventas</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Antiparasitario</span>
              <span className="font-medium">8 ventas</span>
            </div>
          </div>
        </div>

        {/* Estadísticas de Usuarios */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center space-x-2">
            <Users className="h-5 w-5 text-purple-500" />
            <span>Estadísticas de Usuarios</span>
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Total Usuarios:</span>
              <span className="font-semibold">45</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Clientes:</span>
              <span className="font-semibold">42</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Veterinarios:</span>
              <span className="font-semibold">2</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Administradores:</span>
              <span className="font-semibold">1</span>
            </div>
          </div>
        </div>

        {/* Reservas de Citas */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-orange-500" />
            <span>Citas del Mes</span>
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Total Citas:</span>
              <span className="font-semibold">67</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Consultas:</span>
              <span className="font-semibold">45</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Vacunaciones:</span>
              <span className="font-semibold">18</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Peluquería:</span>
              <span className="font-semibold">4</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Modal para formulario de producto (se implementará después)
function ProductFormModal({ product, onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: product?.name || '',
    category: product?.category || 'Medicina',
    price: product?.price || '',
    stock: product?.stock || '',
    description: product?.description || ''
  })
  const [isSaving, setIsSaving] = useState(false)

  const categories = ['Medicina', 'Alimento', 'Juguetes', 'Accesorios', 'Higiene', 'Otros']

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSaving(true)

    try {
      // Simular guardado
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const productData = {
        id: product?.id || Date.now(),
        name: formData.name,
        category: formData.category,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
        description: formData.description
      }

      onSave(productData)
      
    } catch (error) {
      console.error('Error al guardar producto:', error)
      alert('Error al guardar el producto. Intenta nuevamente.')
    } finally {
      setIsSaving(false)
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // Cambié aquí la clase del overlay: si hay product (editar) será transparente
  return (
    <div className={`fixed inset-0 ${product ? 'bg-transparent' : 'backdrop-blur-sm'} backdrop-blur-sm flex items-center justify-center p-4 z-50`}>
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
              <Package className="h-5 w-5 text-blue-500" />
              <span>{product ? 'Editar Producto' : 'Agregar Producto'}</span>
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <XCircle className="h-5 w-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Nombre del Producto */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nombre del Producto *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Ej: Vacuna Anti-Rabia, Alimento Premium..."
                required
              />
            </div>

            {/* Categoría */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Categoría *
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            {/* Precio y Stock */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Precio (Bs.) *
                </label>
                <input
                  type="number"
                  name="price"
                  step="0.01"
                  min="0"
                  value={formData.price}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="0.00"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Stock *
                </label>
                <input
                  type="number"
                  name="stock"
                  min="0"
                  value={formData.stock}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="0"
                  required
                />
              </div>
            </div>

            {/* Descripción */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Descripción
              </label>
              <textarea
                name="description"
                rows="3"
                value={formData.description}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Descripción detallada del producto..."
              />
            </div>

            {/* Preview del Producto */}
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Vista Previa:</h4>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                  <Package className="h-6 w-6 text-gray-400" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{formData.name || 'Nombre del producto'}</p>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">{formData.category}</span>
                    <span className="font-semibold text-blue-600">
                      Bs. {formData.price || '0.00'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-gray-500">
                    <span>Stock: {formData.stock || '0'} unidades</span>
                    <span className={`px-2 py-1 rounded-full ${
                      formData.stock > 10 
                        ? 'bg-green-100 text-green-800'
                        : formData.stock > 5
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {formData.stock > 10 ? 'Alto' : formData.stock > 5 ? 'Medio' : 'Bajo'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Botones de acción */}
            <div className="flex space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                disabled={isSaving}
                className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 font-medium disabled:opacity-50"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="flex-1 bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 font-medium disabled:opacity-50 flex items-center justify-center space-x-2"
              >
                {isSaving ? (
                  <>
                    <Clock className="h-4 w-4 animate-spin" />
                    <span>Guardando...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle className="h-4 w-4" />
                    <span>{product ? 'Actualizar' : 'Crear'} Producto</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}