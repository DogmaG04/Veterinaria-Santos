// src/app/vacunas/page.js
'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import LayoutWithCart from '@/components/LayoutWithCart'
import { Calendar, Clock, CheckCircle, AlertTriangle, Syringe } from 'lucide-react'
import { mockPets } from '@/data/mockData'
import Navbar from '@/components/Navbar'

export default function Vacunas() {
  const { user, isAuthenticated, loading } = useAuth()
  const router = useRouter()
  const [selectedPet, setSelectedPet] = useState(null)
  const [activeTab, setActiveTab] = useState('pendientes')

  // Redirigir si no está autenticado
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

  // Obtener mascotas del usuario
  const userPets = mockPets.filter(pet => pet.ownerId === user?.id)

  // Obtener todas las vacunas del usuario
  const allVaccines = userPets.flatMap(pet => 
    pet.vaccines.map(vaccine => ({
      ...vaccine,
      petName: pet.name,
      petId: pet.id,
      petSpecies: pet.species
    }))
  )

  // Separar vacunas pendientes y completadas
  const pendingVaccines = allVaccines.filter(v => !v.applied)
  const completedVaccines = allVaccines.filter(v => v.applied)

  // Próximas vacunas (próximos 30 días)
  const upcomingVaccines = pendingVaccines.filter(vaccine => {
    const nextDate = new Date(vaccine.nextDate)
    const today = new Date()
    const thirtyDaysFromNow = new Date()
    thirtyDaysFromNow.setDate(today.getDate() + 30)
    return nextDate <= thirtyDaysFromNow && nextDate >= today
  })

  // Vacunas vencidas
  const overdueVaccines = pendingVaccines.filter(vaccine => {
    return new Date(vaccine.nextDate) < new Date()
  })

  return (
    <LayoutWithCart>
        <Navbar />
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-6xl mx-auto px-4">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Control de Vacunas 💉
            </h1>
            <p className="text-gray-600">
              Gestiona y monitorea el calendario de vacunación de tus mascotas
            </p>
          </div>

          {selectedPet ? (
            <PetVaccinesDetail 
              pet={selectedPet} 
              onBack={() => setSelectedPet(null)}
            />
          ) : (
            <div className="space-y-6">
              {/* Alertas importantes */}
              {(overdueVaccines.length > 0 || upcomingVaccines.length > 0) && (
                <div className="space-y-3">
                  {/* Vacunas vencidas */}
                  {overdueVaccines.length > 0 && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                      <div className="flex items-center space-x-3">
                        <AlertTriangle className="h-5 w-5 text-red-500" />
                        <div>
                          <h3 className="font-semibold text-red-800">
                            Vacunas Vencidas ({overdueVaccines.length})
                          </h3>
                          <p className="text-red-700 text-sm">
                            Tienes vacunas que requieren atención inmediata
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Vacunas próximas */}
                  {upcomingVaccines.length > 0 && (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <div className="flex items-center space-x-3">
                        <Clock className="h-5 w-5 text-yellow-500" />
                        <div>
                          <h3 className="font-semibold text-yellow-800">
                            Vacunas Próximas ({upcomingVaccines.length})
                          </h3>
                          <p className="text-yellow-700 text-sm">
                            Programadas para los próximos 30 días
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Resumen de vacunas */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 text-center">
                  <div className="text-2xl font-bold text-gray-900 mb-1">
                    {userPets.length}
                  </div>
                  <div className="text-sm text-gray-600">Mascotas</div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 text-center">
                  <div className="text-2xl font-bold text-green-600 mb-1">
                    {completedVaccines.length}
                  </div>
                  <div className="text-sm text-gray-600">Completadas</div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 text-center">
                  <div className="text-2xl font-bold text-orange-600 mb-1">
                    {pendingVaccines.length}
                  </div>
                  <div className="text-sm text-gray-600">Pendientes</div>
                </div>
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 text-center">
                  <div className="text-2xl font-bold text-red-600 mb-1">
                    {overdueVaccines.length}
                  </div>
                  <div className="text-sm text-gray-600">Vencidas</div>
                </div>
              </div>

              {/* Lista de mascotas */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                <div className="border-b border-gray-200 p-6">
                  <h2 className="text-xl font-semibold text-gray-800">Tus Mascotas</h2>
                </div>

                <div className="p-6">
                  {userPets.length > 0 ? (
                    <div className="space-y-4">
                      {userPets.map(pet => {
                        const petPendingVaccines = pet.vaccines.filter(v => !v.applied)
                        const petCompletedVaccines = pet.vaccines.filter(v => v.applied)
                        const petOverdueVaccines = petPendingVaccines.filter(v => new Date(v.nextDate) < new Date())

                        return (
                          <div 
                            key={pet.id}
                            className="border border-gray-200 rounded-lg p-4 hover:border-green-300 hover:shadow-md transition-all cursor-pointer"
                            onClick={() => setSelectedPet(pet)}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                                  <span className="text-xl">
                                    {pet.species === 'Perro' ? '🐕' : '🐈'}
                                  </span>
                                </div>
                                <div>
                                  <h3 className="text-lg font-semibold text-gray-900">
                                    {pet.name}
                                  </h3>
                                  <p className="text-gray-600">{pet.breed}</p>
                                </div>
                              </div>

                              <div className="text-right">
                                <div className="flex items-center space-x-4 text-sm">
                                  <div className={`px-2 py-1 rounded-full ${
                                    petOverdueVaccines.length > 0 
                                      ? 'bg-red-100 text-red-800' 
                                      : 'bg-green-100 text-green-800'
                                  }`}>
                                    {petOverdueVaccines.length > 0 ? '⚠️ ' : ''}
                                    {petPendingVaccines.length} pendientes
                                  </div>
                                  <div className="text-gray-500">
                                    {petCompletedVaccines.length} aplicadas
                                  </div>
                                  <button className="text-green-600 hover:text-green-700 font-medium">
                                    Ver detalles →
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-3xl">🐕</span>
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        No tienes mascotas registradas
                      </h3>
                      <p className="text-gray-600 mb-6">
                        Registra una mascota para comenzar a gestionar sus vacunas
                      </p>
                      <button
                        onClick={() => router.push('/mascotas')}
                        className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 font-semibold"
                      >
                        Registrar Mascota
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Calendario de próximas vacunas */}
              {upcomingVaccines.length > 0 && (
                <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                  <div className="border-b border-gray-200 p-6">
                    <h2 className="text-xl font-semibold text-gray-800 flex items-center space-x-2">
                      <Calendar className="h-5 w-5" />
                      <span>Próximas Vacunas (30 días)</span>
                    </h2>
                  </div>

                  <div className="p-6">
                    <div className="space-y-3">
                      {upcomingVaccines.map(vaccine => (
                        <div key={`${vaccine.petId}-${vaccine.id}`} className="flex items-center justify-between p-3 border border-yellow-200 rounded-lg bg-yellow-50">
                          <div className="flex items-center space-x-3">
                            <Syringe className="h-4 w-4 text-yellow-600" />
                            <div>
                              <p className="font-medium text-gray-900">{vaccine.type}</p>
                              <p className="text-sm text-gray-600">{vaccine.petName}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium text-yellow-700">
                              {new Date(vaccine.nextDate).toLocaleDateString()}
                            </p>
                            <p className="text-xs text-yellow-600">Próxima aplicación</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </LayoutWithCart>
  )
}

// Componente para vista detallada de vacunas por mascota
function PetVaccinesDetail({ pet, onBack }) {
  const pendingVaccines = pet.vaccines.filter(v => !v.applied)
  const completedVaccines = pet.vaccines.filter(v => v.applied)
  const overdueVaccines = pendingVaccines.filter(v => new Date(v.nextDate) < new Date())

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      {/* Header */}
      <div className="border-b border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className="text-gray-500 hover:text-gray-700"
            >
              ← Volver
            </button>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-xl">
                  {pet.species === 'Perro' ? '🐕' : '🐈'}
                </span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{pet.name}</h2>
                <p className="text-gray-600">Control de Vacunación</p>
              </div>
            </div>
          </div>
          
          {/* Estadísticas rápidas */}
          <div className="flex items-center space-x-4 text-sm">
            <div className="text-center">
              <div className="text-lg font-bold text-green-600">{completedVaccines.length}</div>
              <div className="text-gray-500">Aplicadas</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-orange-600">{pendingVaccines.length}</div>
              <div className="text-gray-500">Pendientes</div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Vacunas Pendientes */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center space-x-2">
              <Clock className="h-5 w-5 text-orange-500" />
              <span>Vacunas Pendientes ({pendingVaccines.length})</span>
            </h3>

            {pendingVaccines.length > 0 ? (
              <div className="space-y-3">
                {pendingVaccines.map(vaccine => {
                  const isOverdue = new Date(vaccine.nextDate) < new Date()
                  
                  return (
                    <div 
                      key={vaccine.id}
                      className={`border rounded-lg p-4 ${
                        isOverdue 
                          ? 'border-red-200 bg-red-50' 
                          : 'border-orange-200 bg-orange-50'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h4 className="font-semibold text-gray-900">{vaccine.type}</h4>
                          <p className="text-sm text-gray-600">{vaccine.notes}</p>
                        </div>
                        {isOverdue ? (
                          <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-medium">
                            ⚠️ Vencida
                          </span>
                        ) : (
                          <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-xs font-medium">
                            Próxima
                          </span>
                        )}
                      </div>
                      
                      <div className="flex justify-between items-center text-sm">
                        <span className={`font-medium ${
                          isOverdue ? 'text-red-700' : 'text-orange-700'
                        }`}>
                          {new Date(vaccine.nextDate).toLocaleDateString()}
                        </span>
                        <button 
                          onClick={() => {/* Aquí iría la lógica para agendar cita de vacunación */}}
                          className="text-green-600 hover:text-green-700 font-medium text-sm"
                        >
                          Agendar aplicación →
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="text-center py-8 border border-gray-200 rounded-lg">
                <CheckCircle className="h-12 w-12 text-green-400 mx-auto mb-3" />
                <p className="text-gray-600">¡Excelente! No hay vacunas pendientes</p>
                <p className="text-sm text-gray-500 mt-1">Todas las vacunas están al día</p>
              </div>
            )}
          </div>

          {/* Historial de Vacunas Aplicadas */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <span>Historial de Vacunas ({completedVaccines.length})</span>
            </h3>

            {completedVaccines.length > 0 ? (
              <div className="space-y-3">
                {completedVaccines.map(vaccine => (
                  <div key={vaccine.id} className="border border-green-200 bg-green-50 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-semibold text-gray-900">{vaccine.type}</h4>
                        <p className="text-sm text-gray-600">{vaccine.notes}</p>
                      </div>
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                        ✅ Aplicada
                      </span>
                    </div>
                    
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex justify-between">
                        <span>Fecha aplicación:</span>
                        <span className="font-medium">{new Date(vaccine.date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Veterinario:</span>
                        <span className="font-medium">{vaccine.veterinario}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Próxima dosis:</span>
                        <span className="font-medium text-green-700">{new Date(vaccine.nextDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 border border-gray-200 rounded-lg">
                <Syringe className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600">No hay vacunas aplicadas</p>
                <p className="text-sm text-gray-500 mt-1">El historial aparecerá aquí</p>
              </div>
            )}
          </div>
        </div>

        {/* Información importante */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-semibold text-blue-800 mb-2">💡 Información importante</h4>
          <ul className="text-blue-700 text-sm space-y-1">
            <li>• Las vacunas pendientes requieren programación de cita</li>
            <li>• Las vacunas vencidas (⚠️) necesitan atención inmediata</li>
            <li>• Contacta con tu veterinario para cualquier duda</li>
            <li>• Mantén el calendario de vacunación actualizado</li>
          </ul>
        </div>
      </div>
    </div>
  )
}