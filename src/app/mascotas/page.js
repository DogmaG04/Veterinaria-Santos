// src/app/mascotas/page.js
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { mockPets } from '@/data/mockData'

export default function Mascotas() {
  const { user, isAuthenticated, loading } = useAuth()
  const router = useRouter()
  const [showAddForm, setShowAddForm] = useState(false)
  const [selectedPet, setSelectedPet] = useState(null)

  // Redirigir si no está autenticado
  if (!loading && !isAuthenticated) {
    router.push('/login')
    return null
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Cargando...</div>
      </div>
    )
  }

  // Filtrar mascotas del usuario actual
  const userPets = mockPets.filter(pet => pet.ownerId === user?.id)

  const handlePetClick = (pet) => {
    setSelectedPet(pet)
  }

  const handleBackToList = () => {
    setSelectedPet(null)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="grow bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Mis Mascotas 🐾
                </h1>
                <p className="text-gray-600 mt-2">
                  Gestiona la información de tus compañeros fieles
                </p>
              </div>
              <button
                onClick={() => setShowAddForm(true)}
                className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 font-semibold"
              >
                + Agregar Mascota
              </button>
            </div>
          </div>

          {selectedPet ? (
            <PetDetailView 
              pet={selectedPet} 
              onBack={handleBackToList}
            />
          ) : (
            <PetListView 
              pets={userPets}
              onPetClick={handlePetClick}
              showAddForm={showAddForm}
              onCloseForm={() => setShowAddForm(false)}
            />
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}

// Componente para lista de mascotas
function PetListView({ pets, onPetClick, showAddForm, onCloseForm }) {
  return (
    <div className="space-y-6">
      {/* Grid de mascotas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pets.map(pet => (
          <div 
            key={pet.id}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => onPetClick(pet)}
          >
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">
                  {pet.species === 'Perro' ? '🐕' : '🐈'}
                </span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{pet.name}</h3>
                <p className="text-gray-600">{pet.breed}</p>
              </div>
            </div>
            
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Edad:</span>
                <span className="font-medium">{pet.age} años</span>
              </div>
              <div className="flex justify-between">
                <span>Peso:</span>
                <span className="font-medium">{pet.weight} kg</span>
              </div>
              <div className="flex justify-between">
                <span>Vacunas pendientes:</span>
                <span className="font-medium text-orange-600">
                  {pet.vaccines.filter(v => !v.applied).length}
                </span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200">
              <button className="w-full text-green-600 hover:text-green-700 font-medium text-sm">
                Ver detalles →
              </button>
            </div>
          </div>
        ))}

        {/* Tarjeta para agregar nueva mascota */}
        <div 
          className="bg-white rounded-xl shadow-sm border-2 border-dashed border-gray-300 p-6 cursor-pointer hover:border-green-400 hover:bg-green-50 transition-colors flex flex-col items-center justify-center min-h-[200px]"
          onClick={() => onPetClick('new')}
        >
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <span className="text-2xl text-gray-400">+</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-600 mb-2">
            Agregar Mascota
          </h3>
          <p className="text-gray-500 text-sm text-center">
            Registra una nueva mascota en tu cuenta
          </p>
        </div>
      </div>

      {/* Estado vacío */}
      {pets.length === 0 && !showAddForm && (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">🐕</span>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No tienes mascotas registradas
          </h3>
          <p className="text-gray-600 mb-6">
            Comienza agregando tu primera mascota para gestionar su salud
          </p>
          <button
            onClick={() => onPetClick('new')}
            className="bg-green-500 text-white px-8 py-3 rounded-lg hover:bg-green-600 font-semibold"
          >
            Agregar mi primera mascota
          </button>
        </div>
      )}
    </div>
  )
}

// Componente para vista detallada de mascota
function PetDetailView({ pet, onBack }) {
  if (pet === 'new') {
    return <AddPetForm onCancel={onBack} />
  }

  const pendingVaccines = pet.vaccines.filter(v => !v.applied)
  const completedVaccines = pet.vaccines.filter(v => v.applied)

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
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">
                  {pet.species === 'Perro' ? '🐕' : '🐈'}
                </span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{pet.name}</h2>
                <p className="text-gray-600">{pet.breed} • {pet.species}</p>
              </div>
            </div>
          </div>
          <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
            Activo
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="grid md:grid-cols-2 gap-4">
          {/* Información Básica */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Información Básica</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Nombre:</span>
                <span className="font-medium">{pet.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Raza:</span>
                <span className="font-medium">{pet.breed}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Especie:</span>
                <span className="font-medium">{pet.species}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Edad:</span>
                <span className="font-medium">{pet.age} años</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Peso:</span>
                <span className="font-medium">{pet.weight} kg</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Fecha nacimiento:</span>
                <span className="font-medium">{new Date(pet.birthDate).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Alergias:</span>
                <span className="font-medium">{pet.allergies}</span>
              </div>
            </div>

            {/* Notas */}
            {pet.notes && (
              <div className="mt-6">
                <h4 className="font-semibold text-gray-900 mb-2">Notas adicionales</h4>
                <p className="text-gray-600 bg-gray-50 p-3 rounded-lg">{pet.notes}</p>
              </div>
            )}
          </div>

          {/* Información Médica */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Información Médica</h3>
            
            {/* Vacunas Pendientes */}
            {pendingVaccines.length > 0 && (
              <div className="mb-6">
                <h4 className="font-medium text-orange-700 mb-2">⚠️ Vacunas Pendientes</h4>
                <div className="space-y-2">
                  {pendingVaccines.map(vaccine => (
                    <div key={vaccine.id} className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{vaccine.type}</span>
                        <span className="text-orange-700 text-sm">
                          {new Date(vaccine.nextDate).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-orange-600 text-sm mt-1">
                        Próxima fecha programada
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Vacunas Completadas */}
            <div className="mb-6">
              <h4 className="font-medium text-green-700 mb-2">✅ Vacunas Completadas</h4>
              <div className="space-y-2">
                {completedVaccines.map(vaccine => (
                  <div key={vaccine.id} className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{vaccine.type}</span>
                      <span className="text-green-700 text-sm">
                        {new Date(vaccine.date).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Últimas Consultas */}
            <div>
              <h4 className="font-medium text-gray-900 mb-2">📅 Últimas Consultas</h4>
              <div className="space-y-3">
                {pet.appointments.slice(0, 2).map(appointment => (
                  <div key={appointment.id} className="border border-gray-200 rounded-lg p-3">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-medium text-gray-900">{appointment.type}</span>
                      <span className="text-gray-500 text-sm">
                        {new Date(appointment.date).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm mb-1">{appointment.diagnosis}</p>
                    <p className="text-gray-500 text-xs">Veterinario: {appointment.vet}</p>
                  </div>
                ))}
                {pet.appointments.length === 0 && (
                  <p className="text-gray-500 text-sm">No hay consultas registradas</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Acciones */}
        <div className="mt-8 pt-6 border-t border-gray-200 flex space-x-4">
          <Link 
            href="/reservas"
            className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 font-medium"
          >
            Agendar Cita para {pet.name}
          </Link>
          <button className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-50 font-medium">
            Editar Información Básica
          </button>
        </div>
      </div>
    </div>
  )
}

// Componente para agregar nueva mascota
function AddPetForm({ onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    species: 'Perro',
    breed: '',
    age: '',
    weight: '',
    birthDate: '',
    allergies: 'Ninguna',
    notes: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Aquí iría la lógica para guardar la mascota
    console.log('Nueva mascota:', formData)
    alert('Mascota agregada correctamente')
    onCancel()
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="border-b border-gray-200 p-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={onCancel}
            className="text-gray-500 hover:text-gray-700"
          >
            ← Volver
          </button>
          <h2 className="text-2xl font-bold text-gray-900">Agregar Nueva Mascota</h2>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nombre de la mascota *
            </label>
            <input
              type="text"
              name="name"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              placeholder="Ej: Firulais"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Especie *
            </label>
            <select
              name="species"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              value={formData.species}
              onChange={handleChange}
            >
              <option value="Perro">Perro</option>
              <option value="Gato">Gato</option>
              <option value="Otro">Otro</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Raza *
            </label>
            <input
              type="text"
              name="breed"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              placeholder="Ej: Labrador, Siamés"
              value={formData.breed}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Edad (años) *
            </label>
            <input
              type="number"
              name="age"
              required
              min="0"
              max="30"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              placeholder="3"
              value={formData.age}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Peso (kg) *
            </label>
            <input
              type="number"
              name="weight"
              required
              step="0.1"
              min="0.1"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              placeholder="5.5"
              value={formData.weight}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fecha de nacimiento (aproximada)
            </label>
            <input
              type="date"
              name="birthDate"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              value={formData.birthDate}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Alergias conocidas
          </label>
          <input
            type="text"
            name="allergies"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
            placeholder="Ej: Ninguna, Alergia al pollo, etc."
            value={formData.allergies}
            onChange={handleChange}
          />
        </div>

        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Notas adicionales
          </label>
          <textarea
            name="notes"
            rows="3"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
            placeholder="Comportamiento, preferencias, etc."
            value={formData.notes}
            onChange={handleChange}
          />
        </div>

        <div className="mt-8 flex space-x-4">
          <button
            type="submit"
            className="bg-green-500 text-white px-8 py-3 rounded-lg hover:bg-green-600 font-semibold"
          >
            Guardar Mascota
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-50 font-semibold"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  )
}