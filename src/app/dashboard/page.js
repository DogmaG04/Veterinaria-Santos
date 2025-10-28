// src/app/dashboard/page.js
'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'
import LayoutWithCart from '@/components/LayoutWithCart'
import { AlertTriangle, Syringe } from 'lucide-react' // <-- agregado

export default function Dashboard() {
  const { user, isAuthenticated, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/login')
    }
  }, [isAuthenticated, loading, router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Cargando...</div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  // Datos de ejemplo para el dashboard
  const userStats = {
    pets: 2,
    appointments: 3,
    reservations: 1,
    vaccines: 4
  }

  const recentActivity = [
    { id: 1, type: 'appointment', description: 'Consulta general - Firulais', date: '2024-01-15', status: 'completada' },
    { id: 2, type: 'vaccine', description: 'Vacuna antirrábica - Mishi', date: '2024-01-10', status: 'aplicada' },
    { id: 3, type: 'reservation', description: 'Alimento premium - 5kg', date: '2024-01-08', status: 'entregada' }
  ]

  // Obtener mascotas del usuario (ajusta según la estructura real de `user`)
  const userPets = user?.pets || []

  // Calcular vacunas próximas para el dashboard
  const upcomingVaccines = userPets.flatMap(pet =>
    (pet.vaccines || [])
      .filter(v => !v.applied)
      .filter(vaccine => {
        const nextDate = new Date(vaccine.nextDate)
        const today = new Date()
        const thirtyDaysFromNow = new Date()
        thirtyDaysFromNow.setDate(today.getDate() + 30)
        return nextDate <= thirtyDaysFromNow && nextDate >= today
      })
      .map(vaccine => ({
        ...vaccine,
        petName: pet.name,
        petId: pet.id
      }))
  )

  return (
    <LayoutWithCart>
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="grow bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">
              ¡Hola, {user?.name}! 👋
            </h1>
            <p className="text-gray-600 mt-2">
              Bienvenido a tu panel de control
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-2xl">🐕</span>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Mis Mascotas</p>
                  <p className="text-2xl font-bold text-gray-900">{userStats.pets}</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-2xl">📅</span>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Citas Programadas</p>
                  <p className="text-2xl font-bold text-gray-900">{userStats.appointments}</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-2xl">💉</span>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Vacunas</p>
                  <p className="text-2xl font-bold text-gray-900">{userStats.vaccines}</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-2xl">🛒</span>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Reservas Activas</p>
                  <p className="text-2xl font-bold text-gray-900">{userStats.reservations}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Acciones Rápidas */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold mb-4">Acciones Rápidas</h2>
              <div className="grid grid-cols-2 gap-4">
                <Link 
                  href="/reservas" 
                  className="p-4 border border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors text-center"
                >
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <span className="text-xl">📅</span>
                  </div>
                  <span className="font-medium text-gray-900">Agendar Cita</span>
                </Link>

                <Link 
                  href="/productos" 
                  className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors text-center"
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <span className="text-xl">🛒</span>
                  </div>
                  <span className="font-medium text-gray-900">Comprar Productos</span>
                </Link>

                <Link 
                  href="/mascotas" 
                  className="p-4 border border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-colors text-center"
                >
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <span className="text-xl">🐕</span>
                  </div>
                  <span className="font-medium text-gray-900">Mis Mascotas</span>
                </Link>

                <Link 
                  href="/vacunas" 
                  className="p-4 border border-gray-200 rounded-lg hover:border-yellow-500 hover:bg-yellow-50 transition-colors text-center"
                >
                  <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <span className="text-xl">💉</span>
                  </div>
                  <span className="font-medium text-gray-900">Historial Vacunas</span>
                </Link>
              </div>
            </div>

            {/* Actividad Reciente */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold mb-4">Actividad Reciente</h2>
              <div className="space-y-4">
                {recentActivity.map(activity => (
                  <div key={activity.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        activity.type === 'appointment' ? 'bg-green-100' :
                        activity.type === 'vaccine' ? 'bg-purple-100' :
                        'bg-yellow-100'
                      }`}>
                        <span className="text-sm">
                          {activity.type === 'appointment' ? '📅' :
                           activity.type === 'vaccine' ? '💉' : '🛒'}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{activity.description}</p>
                        <p className="text-xs text-gray-500">{activity.date}</p>
                      </div>
                    </div>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      activity.status === 'completada' || activity.status === 'aplicada' || activity.status === 'entregada'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {activity.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recordatorios de Vacunas Pendientes */}
          {upcomingVaccines.length > 0 && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mt-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold flex items-center space-x-2">
                  <AlertTriangle className="h-5 w-5 text-orange-500" />
                  <span>Recordatorios de Vacunas</span>
                </h2>
                <Link href="/vacunas" className="text-green-600 hover:text-green-700 text-sm font-medium">
                  Ver todas
                </Link>
              </div>
              
              <div className="space-y-3">
                {upcomingVaccines.slice(0, 3).map(vaccine => (
                  <div key={`${vaccine.petId}-${vaccine.id}`} className="flex items-center justify-between p-3 border border-orange-200 rounded-lg bg-orange-50">
                    <div className="flex items-center space-x-3">
                      <Syringe className="h-4 w-4 text-orange-600" />
                      <div>
                        <p className="font-medium text-gray-900">{vaccine.type}</p>
                        <p className="text-sm text-gray-600">{vaccine.petName}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-orange-700">
                        {new Date(vaccine.nextDate).toLocaleDateString()}
                      </p>
                      <p className="text-xs text-orange-600">Próxima</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Información del Perfil */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mt-8">
            <h2 className="text-xl font-semibold mb-4">Información de tu Perfil</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Datos Personales</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <p><strong>Nombre:</strong> {user?.name}</p>
                  <p><strong>Email:</strong> {user?.email}</p>
                  <p><strong>Teléfono:</strong> {user?.phone}</p>
                </div>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Próximas Citas</h3>
                <div className="text-sm text-gray-600">
                  <p>No tienes citas programadas</p>
                  <Link href="/reservas" className="text-green-600 hover:text-green-700 text-sm font-medium">
                    Agendar una cita →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
    </LayoutWithCart>
  )
}