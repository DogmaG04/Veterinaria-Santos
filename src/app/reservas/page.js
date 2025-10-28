// src/app/reservas/page.js
'use client'

import { useState, useEffect } from 'react'
import { 
  Home,
  Building2,
  Scissors,
  Stethoscope,
  Syringe,
  Hospital,
  Cat,
  Dog,
  Plus,
  ArrowLeft
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { mockPets } from '@/data/mockData'

export default function Reservas() {
  const [step, setStep] = useState(1)
  const [reservationData, setReservationData] = useState({
    type: '',
    service: '',
    petId: '',
    date: '',
    time: '',
    notes: ''
  })
  const [showPetForm, setShowPetForm] = useState(false)

  const { user, isAuthenticated, loading } = useAuth()
  const router = useRouter()

  // Redirigir si no está autenticado
  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push('/login')
    }
  }, [isAuthenticated, loading, router])

  // Obtener mascotas del usuario
  const userPets = mockPets.filter(pet => pet.ownerId === user?.id)

  const serviceTypes = [
    { id: 'domicilio', name: 'Servicio a Domicilio', icon: '🏠' },
    { id: 'clinica', name: 'En la Clínica', icon: '🏥' }
  ]

  const services = [
    { id: 'peluqueria', name: 'Peluquería', duration: '3-4 horas', icon: '✂️' },
    { id: 'consulta', name: 'Consulta General', duration: '15-30 min', icon: '🩺' },
    { id: 'vacuna', name: 'Vacunación', duration: '15 min', icon: '💉' },
    { id: 'cirugia', name: 'Cirugía', duration: '3-5 horas', icon: '🏥' }
  ]

  const availableTimes = [
    '08:00', '08:30', '09:00', '09:30', '10:00', '10:30', 
    '11:00', '11:30', '14:00', '14:30', '15:00', '15:30',
    '16:00', '16:30', '17:00', '17:30'
  ]

  const handleNext = () => {
    if (step < 4) setStep(step + 1)
  }

  const handleBack = () => {
    if (step > 1) setStep(step - 1)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const selectedPet = userPets.find(pet => pet.id === parseInt(reservationData.petId))
    
    const reservationSummary = {
      ...reservationData,
      petName: selectedPet?.name,
      petBreed: selectedPet?.breed,
      userName: user?.name,
      userEmail: user?.email
    }
    
    console.log('Reserva enviada:', reservationSummary)
    alert(`¡Reserva realizada con éxito para ${selectedPet?.name}! Te contactaremos para confirmar.`)
    
    // Redirigir al dashboard
    router.push('/dashboard')
  }

  const updateReservationData = (field, value) => {
    setReservationData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handlePetAdded = () => {
    setShowPetForm(false)
    // Recargar las mascotas (en una app real haríamos refetch)
  }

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

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="grow bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 py-8">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              {[1, 2, 3, 4].map(stepNum => (
                <div key={stepNum} className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    step >= stepNum ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-600'
                  } font-semibold`}>
                    {stepNum}
                  </div>
                  <span className="text-sm mt-2 text-gray-600">
                    {stepNum === 1 && 'Tipo'}
                    {stepNum === 2 && 'Servicio'}
                    {stepNum === 3 && 'Mascota'}
                    {stepNum === 4 && 'Fecha/Hora'}
                  </span>
                </div>
              ))}
            </div>
            <div className="h-2 bg-gray-200 rounded-full">
              <div 
                className="h-full bg-green-500 rounded-full transition-all"
                style={{ width: `${(step - 1) * 33.33}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            {/* Step 1: Tipo de Reserva */}
            {step === 1 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Selecciona el tipo de servicio</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {serviceTypes.map(serviceType => (
                    <div
                      key={serviceType.id}
                      className={`border-2 rounded-lg p-6 cursor-pointer transition-all ${
                        reservationData.type === serviceType.id
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 hover:border-green-300'
                      }`}
                      onClick={() => updateReservationData('type', serviceType.id)}
                    >
                      <div className="text-4xl mb-4">{serviceType.icon}</div>
                      <h3 className="text-xl font-semibold mb-2">{serviceType.name}</h3>
                      <p className="text-gray-600">
                        {serviceType.id === 'domicilio' 
                          ? 'Nuestro equipo va hasta tu hogar' 
                          : 'Visítanos en nuestra clínica'}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Servicio */}
            {step === 2 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">¿Qué servicio necesitas?</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {services.map(service => (
                    <div
                      key={service.id}
                      className={`border-2 rounded-lg p-6 cursor-pointer transition-all ${
                        reservationData.service === service.id
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-200 hover:border-green-300'
                      }`}
                      onClick={() => updateReservationData('service', service.id)}
                    >
                      <div className="text-4xl mb-4">{service.icon}</div>
                      <h3 className="text-xl font-semibold mb-2">{service.name}</h3>
                      <p className="text-gray-600">Duración: {service.duration}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Seleccionar Mascota */}
            {step === 3 && !showPetForm && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">¿Para cuál de tus mascotas?</h2>
                
                {userPets.length > 0 ? (
                  <div className="space-y-4">
                    {userPets.map(pet => (
                      <div
                        key={pet.id}
                        className={`border-2 rounded-lg p-6 cursor-pointer transition-all ${
                          reservationData.petId === pet.id.toString()
                            ? 'border-green-500 bg-green-50'
                            : 'border-gray-200 hover:border-green-300'
                        }`}
                        onClick={() => updateReservationData('petId', pet.id.toString())}
                      >
                        <div className="flex items-center space-x-4">
                          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                            <span className="text-2xl">
                              {pet.species === 'Perro' ? '🐕' : '🐈'}
                            </span>
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold">{pet.name}</h3>
                            <p className="text-gray-600">{pet.breed} • {pet.age} años</p>
                            <p className="text-sm text-gray-500">
                              {pet.vaccines.filter(v => !v.applied).length} vacunas pendientes
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    {/* Opción para agregar nueva mascota */}
                    <div
                      className="border-2 border-dashed border-gray-300 rounded-lg p-6 cursor-pointer hover:border-green-400 hover:bg-green-50 transition-colors text-center"
                      onClick={() => setShowPetForm(true)}
                    >
                      <div className="text-4xl mb-2">+</div>
                      <h3 className="text-lg font-semibold text-gray-700">Agregar nueva mascota</h3>
                      <p className="text-gray-500">Registra una mascota que no tengas en tu lista</p>
                    </div>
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
                      Para agendar una reserva, primero necesitas registrar al menos una mascota
                    </p>
                    <button
                      onClick={() => setShowPetForm(true)}
                      className="bg-green-500 text-white px-8 py-3 rounded-lg hover:bg-green-600 font-semibold"
                    >
                      Registrar mi primera mascota
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Formulario para agregar mascota */}
            {step === 3 && showPetForm && (
              <AddPetForm 
                onCancel={() => setShowPetForm(false)}
                onSuccess={handlePetAdded}
              />
            )}

            {/* Step 4: Fecha y Hora */}
            {step === 4 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Selecciona fecha y hora</h2>
                
                {/* Resumen de la reserva */}
                {reservationData.petId && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                        {userPets.find(p => p.id === parseInt(reservationData.petId))?.species === 'Perro' 
                          ? <Dog className="h-6 w-6 text-green-600" />
                          : <Cat className="h-6 w-6 text-green-600" />
                        }
                      </div>
                      <div>
                        <p className="font-semibold text-green-800">
                          Reserva para {userPets.find(p => p.id === parseInt(reservationData.petId))?.name}
                        </p>
                        <p className="text-green-600 text-sm">
                          {services.find(s => s.id === reservationData.service)?.name} • 
                          {reservationData.type === 'domicilio' ? ' A domicilio' : ' En clínica'}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Fecha
                    </label>
                    <input
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      value={reservationData.date}
                      onChange={(e) => updateReservationData('date', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Hora disponible
                    </label>
                    <div className="grid grid-cols-3 gap-2 max-h-60 overflow-y-auto">
                      {availableTimes.map(time => (
                        <button
                          key={time}
                          type="button"
                          className={`p-3 border rounded-lg text-sm ${
                            reservationData.time === time
                              ? 'bg-green-500 text-white border-green-500'
                              : 'border-gray-300 hover:border-green-300'
                          }`}
                          onClick={() => updateReservationData('time', time)}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="mt-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Notas adicionales (opcional)
                  </label>
                  <textarea
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    rows="3"
                    placeholder="Alguna información adicional que debamos conocer..."
                    value={reservationData.notes}
                    onChange={(e) => updateReservationData('notes', e.target.value)}
                  />
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
              <button
                type="button"
                onClick={handleBack}
                className={`px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium ${
                  step === 1 ? 'invisible' : 'visible'
                }`}
              >
                Atrás
              </button>
              
              {step < 4 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={
                    (step === 1 && !reservationData.type) ||
                    (step === 2 && !reservationData.service) ||
                    (step === 3 && !reservationData.petId && !showPetForm)
                  }
                  className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 font-medium disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {step === 3 && !reservationData.petId ? 'Continuar sin mascota' : 'Siguiente'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={!reservationData.date || !reservationData.time}
                  className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 font-medium disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  Confirmar Reserva
                </button>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

// Componente para agregar mascota (versión simplificada para reservas)
function AddPetForm({ onCancel, onSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    species: 'Perro',
    breed: '',
    age: '',
    weight: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Aquí iría la lógica para guardar la mascota
    console.log('Nueva mascota desde reservas:', formData)
    alert(`${formData.name} agregado correctamente!`)
    onSuccess()
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div>
      <div className="flex items-center space-x-4 mb-6">
        <button
          onClick={onCancel}
          className="text-gray-500 hover:text-gray-700"
        >
          ← Volver a mascotas
        </button>
        <h2 className="text-2xl font-bold text-gray-800">Agregar Nueva Mascota</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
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

        <div className="flex space-x-4">
          <button
            type="submit"
            className="bg-green-500 text-white px-8 py-3 rounded-lg hover:bg-green-600 font-semibold"
          >
            Guardar y Continuar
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