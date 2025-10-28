// src/app/veterinario/page.js
'use client'
import { LogOut, User } from 'lucide-react'
import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import LayoutWithCart from '@/components/LayoutWithCart'
import { 
  Calendar, 
  Clock, 
  Stethoscope, 
  Syringe, 
  Scissors,
  Home,
  Phone,
  MessageCircle,
  CheckCircle,
  XCircle,
  Edit3,
  Search,
  Filter,
  PawPrint
} from 'lucide-react'
import { mockAppointments, mockPets } from '@/data/mockData'

export default function Veterinario() {
  const { user, isAuthenticated, loading, logout } = useAuth() // Agregar logout
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('agenda')
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedAppointment, setSelectedAppointment] = useState(null)
  const [profileOpen, setProfileOpen] = useState(false) // Agregar estado para el dropdown
  const profileRef = useRef(null) // Agregar ref para el click outside
  
  // Verificar si es veterinario
  useEffect(() => {
    if (!loading && (!isAuthenticated || user?.role !== 'vet')) {
      router.push('/dashboard')
    }
  }, [isAuthenticated, loading, user, router])

  // Agregar useEffect para manejar click outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false)
      }
    }
    
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Función para manejar el logout
  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Cargando...</div>
      </div>
    )
  }

  if (!isAuthenticated || user?.role !== 'vet') {
    return null
  }

  // Filtrar citas por fecha seleccionada
  const todaysAppointments = mockAppointments.filter(apt => 
    apt.date === selectedDate
  )

  // Estadísticas rápidas
  const stats = {
    total: todaysAppointments.length,
    pending: todaysAppointments.filter(apt => apt.status === 'pending').length,
    confirmed: todaysAppointments.filter(apt => apt.status === 'confirmed').length,
    completed: todaysAppointments.filter(apt => apt.status === 'completed').length
  }

  const handleSendWhatsApp = (phone, message, appointment = null) => {
  // Limpiar y formatear el número de teléfono
  const cleanPhone = phone.replace(/\D/g, '')
  const formattedPhone = cleanPhone.startsWith('591') ? cleanPhone : `591${cleanPhone}`
  const encodedMessage = encodeURIComponent(message)
  const whatsappUrl = `https://wa.me/${formattedPhone}?text=${encodedMessage}`
  
  window.open(whatsappUrl, '_blank')
  if (appointment) {
    console.log(`WhatsApp enviado para cita ${appointment.id}:`, message)
  }
}

  // Modificar la sección del perfil en el header
  return (
    <LayoutWithCart>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center space-x-3">
                  <Stethoscope className="h-8 w-8 text-green-500" />
                  <span>Panel Veterinario</span>
                </h1>
                <p className="text-gray-600">
                  Gestión de citas y historial médico de mascotas
                </p>
              </div>
              
              {/* Modificar esta parte para agregar el dropdown */}
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <p className="font-semibold text-gray-900">{user?.name || 'Dr. Veterinario'}</p>
                  <p className="text-sm text-gray-500">Rol: Veterinario</p>
                </div>
                <div className="relative" ref={profileRef}>
                  <button
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center hover:bg-green-200 transition-colors"
                  >
                    <User className="h-5 w-5 text-green-600" />
                  </button>

                  {/* Dropdown Menu */}
                  {profileOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 border border-gray-200 z-50">
                      <div className="px-4 py-2 border-b border-gray-200">
                        <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                        <p className="text-xs text-gray-500">{user?.email}</p>
                      </div>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center space-x-2"
                      >
                        <LogOut className="h-4 w-4" />
                        <span>Cerrar Sesión</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Pestañas de Navegación */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
            <div className="flex border-b border-gray-200">
              <button
                onClick={() => setActiveTab('agenda')}
                className={`flex items-center space-x-2 px-6 py-4 border-b-2 font-medium text-sm ${
                  activeTab === 'agenda'
                    ? 'border-green-500 text-green-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <Calendar className="h-4 w-4" />
                <span>Agenda</span>
              </button>
              <button
                onClick={() => setActiveTab('mascotas')}
                className={`flex items-center space-x-2 px-6 py-4 border-b-2 font-medium text-sm ${
                  activeTab === 'mascotas'
                    ? 'border-green-500 text-green-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <PawPrint className="h-4 w-4" />
                <span>Todas las Mascotas</span>
              </button>
              <button
                onClick={() => setActiveTab('vacunas')}
                className={`flex items-center space-x-2 px-6 py-4 border-b-2 font-medium text-sm ${
                  activeTab === 'vacunas'
                    ? 'border-green-500 text-green-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <Syringe className="h-4 w-4" />
                <span>Control de Vacunas</span>
              </button>
            </div>

            <div className="p-6">
              {activeTab === 'agenda' && (
                <AgendaTab 
                  appointments={todaysAppointments}
                  selectedDate={selectedDate}
                  onDateChange={setSelectedDate}
                  stats={stats}
                  onEditAppointment={setSelectedAppointment}
                  onSendWhatsApp={handleSendWhatsApp}
                />
              )}

              {activeTab === 'mascotas' && (
                <MascotasTab 
                  pets={mockPets}
                  searchTerm={searchTerm}
                  onSearchChange={setSearchTerm}
                />
              )}

              {activeTab === 'vacunas' && (
                <VacunasTab pets={mockPets} />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal de Edición de Cita */}
      {selectedAppointment && (
        <EditAppointmentModal
          appointment={selectedAppointment}
          onClose={() => setSelectedAppointment(null)}
          onSendWhatsApp={handleSendWhatsApp}
        />
      )}
    </LayoutWithCart>
  )
}

// Componente para la pestaña de Agenda
function AgendaTab({ appointments, selectedDate, onDateChange, stats, onEditAppointment, onSendWhatsApp }) {
  const getAppointmentIcon = (type) => {
    switch (type) {
      case 'consulta': return <Stethoscope className="h-4 w-4" />
      case 'vacuna': return <Syringe className="h-4 w-4" />
      case 'peluqueria': return <Scissors className="h-4 w-4" />
      default: return <Clock className="h-4 w-4" />
    }
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'pending':
        return <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-medium">Pendiente</span>
      case 'confirmed':
        return <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">Confirmada</span>
      case 'completed':
        return <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">Completada</span>
      case 'cancelled':
        return <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-medium">Cancelada</span>
      default:
        return <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs font-medium">Desconocido</span>
    }
  }

  return (
    <div className="space-y-6">
      {/* Header de Agenda */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">Agenda del Día</h2>
          <p className="text-gray-600">
            {new Date(selectedDate).toLocaleDateString('es-ES', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>
        
        <div className="flex items-center space-x-4">
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => onDateChange(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-green-500"
          />
        </div>
      </div>

      {/* Estadísticas Rápidas */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
          <div className="text-sm text-gray-600">Total Citas</div>
        </div>
        <div className="bg-white border border-yellow-200 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
          <div className="text-sm text-gray-600">Pendientes</div>
        </div>
        <div className="bg-white border border-green-200 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-green-600">{stats.confirmed}</div>
          <div className="text-sm text-gray-600">Confirmadas</div>
        </div>
        <div className="bg-white border border-blue-200 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-blue-600">{stats.completed}</div>
          <div className="text-sm text-gray-600">Completadas</div>
        </div>
      </div>

      {/* Lista de Citas */}
      <div className="bg-gray-50 rounded-lg border border-gray-200">
        {appointments.length > 0 ? (
          <div className="divide-y divide-gray-200">
            {appointments.map(appointment => (
              <div key={appointment.id} className="p-4 hover:bg-white transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      {getAppointmentIcon(appointment.type)}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="font-semibold text-gray-900">{appointment.petName}</h3>
                        {getStatusBadge(appointment.status)}
                      </div>
                      <p className="text-gray-600 text-sm">{appointment.description}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                        <div className="flex items-center space-x-1">
                          <User className="h-3 w-3" />
                          <span>{appointment.userName}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Phone className="h-3 w-3" />
                          <span>{appointment.userPhone}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <div className="text-right mr-4">
                      <div className="font-semibold text-gray-900">{appointment.time}</div>
                      <div className="text-sm text-gray-500">Hora</div>
                    </div>
                    
                    <button
                      onClick={() => onEditAppointment(appointment)}
                      className="p-2 text-gray-400 hover:text-green-600 transition-colors"
                      title="Editar cita"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    
                    <button
                      onClick={() => onSendWhatsApp(
                        appointment.userPhone,
                        `Hola ${appointment.userName}, te contactamos sobre la cita de ${appointment.petName} programada para hoy a las ${appointment.time}.`
                      )}
                      className="p-2 text-gray-400 hover:text-green-600 transition-colors"
                      title="Enviar WhatsApp"
                    >
                      <MessageCircle className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No hay citas programadas</h3>
            <p className="text-gray-500">No hay citas agendadas para esta fecha.</p>
          </div>
        )}
      </div>
    </div>
  )
}

// Componente para la pestaña de Mascotas
function MascotasTab({ pets, searchTerm, onSearchChange }) {
  const filteredPets = pets.filter(pet =>
    pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pet.breed.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pet.ownerName?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">Todas las Mascotas</h2>
          <p className="text-gray-600">Gestión del historial médico completo</p>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar mascota o dueño..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 w-64"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPets.map(pet => (
          <div key={pet.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <PawPrint className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{pet.name}</h3>
                <p className="text-gray-600">{pet.breed} • {pet.species}</p>
                <p className="text-sm text-gray-500">{pet.age} años</p>
              </div>
            </div>
            
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Vacunas aplicadas:</span>
                <span className="font-medium text-green-600">
                  {pet.vaccines.filter(v => v.applied).length}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Vacunas pendientes:</span>
                <span className="font-medium text-orange-600">
                  {pet.vaccines.filter(v => !v.applied).length}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Peso:</span>
                <span className="font-medium">{pet.weight} kg</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200">
              <button className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 font-medium flex items-center justify-center space-x-2">
                <Stethoscope className="h-4 w-4" />
                <span>Ver Historial Médico</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredPets.length === 0 && (
        <div className="text-center py-12">
          <PawPrint className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No se encontraron mascotas</h3>
          <p className="text-gray-500">Intenta con otros términos de búsqueda.</p>
        </div>
      )}
    </div>
  )
}

// Componente para la pestaña de Vacunas
function VacunasTab({ pets }) {
  const allVaccines = pets.flatMap(pet => 
    pet.vaccines.map(vaccine => ({
      ...vaccine,
      petName: pet.name,
      petId: pet.id
    }))
  )

  const pendingVaccines = allVaccines.filter(v => !v.applied)
  const overdueVaccines = pendingVaccines.filter(v => new Date(v.nextDate) < new Date())

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-800">Control de Vacunas</h2>
        <p className="text-gray-600">Gestión del calendario de vacunación</p>
      </div>

      {/* Alertas */}
      {overdueVaccines.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <XCircle className="h-5 w-5 text-red-500" />
            <div>
              <h3 className="font-semibold text-red-800">
                Vacunas Vencidas ({overdueVaccines.length})
              </h3>
              <p className="text-red-700 text-sm">
                Requieren atención inmediata
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Vacunas Pendientes */}
      <div className="bg-white border border-gray-200 rounded-lg">
        <div className="border-b border-gray-200 p-4">
          <h3 className="font-semibold text-gray-800 flex items-center space-x-2">
            <Clock className="h-5 w-5 text-orange-500" />
            <span>Vacunas Pendientes ({pendingVaccines.length})</span>
          </h3>
        </div>

        <div className="p-4">
          {pendingVaccines.length > 0 ? (
            <div className="space-y-3">
              {pendingVaccines.map(vaccine => {
                const isOverdue = new Date(vaccine.nextDate) < new Date()
                
                return (
                  <div 
                    key={`${vaccine.petId}-${vaccine.id}`}
                    className={`flex items-center justify-between p-3 rounded-lg ${
                      isOverdue 
                        ? 'bg-red-50 border border-red-200' 
                        : 'bg-orange-50 border border-orange-200'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <Syringe className={`h-4 w-4 ${isOverdue ? 'text-red-500' : 'text-orange-500'}`} />
                      <div>
                        <p className="font-medium text-gray-900">{vaccine.type}</p>
                        <p className="text-sm text-gray-600">{vaccine.petName}</p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <p className={`text-sm font-medium ${isOverdue ? 'text-red-700' : 'text-orange-700'}`}>
                        {new Date(vaccine.nextDate).toLocaleDateString()}
                      </p>
                      <p className="text-xs text-gray-500">
                        {isOverdue ? 'Vencida' : 'Próxima aplicación'}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="text-center py-8">
              <CheckCircle className="h-12 w-12 text-green-400 mx-auto mb-3" />
              <p className="text-gray-600">¡Excelente! No hay vacunas pendientes</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// Modal completo para editar citas
function EditAppointmentModal({ appointment, onClose, onSendWhatsApp }) {
  const [formData, setFormData] = useState({
    date: appointment.date,
    time: appointment.time,
    reason: '',
    notifyClient: true
  })
  const [isSaving, setIsSaving] = useState(false)

  const availableTimes = [
    '08:00', '08:30', '09:00', '09:30', '10:00', '10:30', 
    '11:00', '11:30', '14:00', '14:30', '15:00', '15:30',
    '16:00', '16:30', '17:00', '17:30'
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSaving(true)

    try {
      // Simular guardado
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Si se debe notificar al cliente
      if (formData.notifyClient) {
        const message = `Hola ${appointment.userName}, tu cita para ${appointment.petName} ha sido reprogramada para el ${new Date(formData.date).toLocaleDateString()} a las ${formData.time}. ${formData.reason ? `Motivo: ${formData.reason}` : ''}`
        
        onSendWhatsApp(appointment.userPhone, message)
      }

      // Cerrar modal después de guardar
      onClose()
      
    } catch (error) {
      console.error('Error al guardar cambios:', error)
      alert('Error al guardar los cambios. Intenta nuevamente.')
    } finally {
      setIsSaving(false)
    }
  }

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const getAppointmentTypeText = (type) => {
    switch (type) {
      case 'consulta': return 'Consulta General'
      case 'vacuna': return 'Vacunación'
      case 'peluqueria': return 'Peluquería'
      default: return type
    }
  }

  return (
    <div className="fixed inset-0 bg-transparent bg-opacity-50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
              <Edit3 className="h-5 w-5 text-green-500" />
              <span>Reprogramar Cita</span>
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <XCircle className="h-5 w-5" />
            </button>
          </div>

          {/* Información de la cita */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <PawPrint className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">{appointment.petName}</h4>
                <p className="text-sm text-gray-600">{getAppointmentTypeText(appointment.type)}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500">Dueño:</span>
                <p className="font-medium">{appointment.userName}</p>
              </div>
              <div>
                <span className="text-gray-500">Teléfono:</span>
                <p className="font-medium">{appointment.userPhone}</p>
              </div>
              <div>
                <span className="text-gray-500">Fecha original:</span>
                <p className="font-medium">
                  {new Date(appointment.date).toLocaleDateString()} a las {appointment.time}
                </p>
              </div>
              <div>
                <span className="text-gray-500">Estado:</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  appointment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                  appointment.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {appointment.status === 'pending' ? 'Pendiente' : 'Confirmada'}
                </span>
              </div>
            </div>
          </div>

          {/* Formulario de edición */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Nueva Fecha */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nueva Fecha
              </label>
              <input
                type="date"
                name="date"
                min={new Date().toISOString().split('T')[0]}
                value={formData.date}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-green-500"
                required
              />
            </div>

            {/* Nueva Hora */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nueva Hora
              </label>
              <select
                name="time"
                value={formData.time}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-green-500"
                required
              >
                <option value="">Selecciona una hora</option>
                {availableTimes.map(time => (
                  <option key={time} value={time}>{time}</option>
                ))}
              </select>
            </div>

            {/* Motivo del cambio */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Motivo del cambio (opcional)
              </label>
              <textarea
                name="reason"
                rows="3"
                placeholder="Ej: Conflicto de horario, emergencia médica, etc."
                value={formData.reason}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>

            {/* Notificar al cliente */}
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                name="notifyClient"
                id="notifyClient"
                checked={formData.notifyClient}
                onChange={handleInputChange}
                className="h-4 w-4 text-green-500 focus:ring-green-500 border-gray-300 rounded"
              />
              <label htmlFor="notifyClient" className="text-sm text-gray-700">
                Notificar al cliente via WhatsApp
              </label>
            </div>

            {formData.notifyClient && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <div className="flex items-center space-x-2 text-sm text-blue-700">
                  <MessageCircle className="h-4 w-4" />
                  <span>
                    Se enviará: "Hola {appointment.userName}, tu cita para {appointment.petName} ha sido reprogramada para el {new Date(formData.date).toLocaleDateString()} a las {formData.time}"
                  </span>
                </div>
              </div>
            )}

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
                className="flex-1 bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600 font-medium disabled:opacity-50 flex items-center justify-center space-x-2"
              >
                {isSaving ? (
                  <>
                    <Clock className="h-4 w-4 animate-spin" />
                    <span>Guardando...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle className="h-4 w-4" />
                    <span>Guardar Cambios</span>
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