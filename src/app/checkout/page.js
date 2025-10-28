// src/app/checkout/page.js
'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { useCart } from '@/context/CartContext'
import LayoutWithCart from '@/components/LayoutWithCart'
import { CreditCard, Truck, Shield, CheckCircle } from 'lucide-react'

export default function Checkout() {
  const { user, isAuthenticated, loading } = useAuth()
  const { cart, clearCart, getCartTotal } = useCart()
  const router = useRouter()
  
  const [step, setStep] = useState(1)
  const [isProcessing, setIsProcessing] = useState(false)
  const [reservationCode, setReservationCode] = useState('')

  const [formData, setFormData] = useState({
    // Información de envío/recogida
    pickupOption: 'local',
    pickupDate: '',
    pickupTime: '',
    
    // Información de pago
    paymentMethod: 'efectivo',
    cardNumber: '',
    cardName: '',
    cardExpiry: '',
    cardCvc: '',
    
    // Información de contacto
    phone: user?.phone || '',
    notes: ''
  })
  
  useEffect(() => {
    if (!loading) {
      if (!isAuthenticated) {
        router.push('/login')
        return
      }
      if (cart.length === 0) {
        router.push('/productos')
        return
      }
    }
  }, [loading, isAuthenticated, cart.length, router])

  // Mostrar loading mientras se verifica la autenticación
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Cargando...</div>
      </div>
    )
  }

  // No renderizar nada si debería redirigir
  if (!isAuthenticated || cart.length === 0) {
    return null
  }

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const generateReservationCode = () => {
    return 'VET-' + Date.now().toString().slice(-6) + Math.random().toString(36).substr(2, 3).toUpperCase()
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsProcessing(true)

    try {
      // Simular procesamiento de pago
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Generar código de reserva
      const code = generateReservationCode()
      setReservationCode(code)
      
      // Solo actualizar el paso a confirmación
      setStep(3)
      
    } catch (error) {
      console.error('Error en el pago:', error)
      alert('Error al procesar el pago. Intenta nuevamente.')
    } finally {
      setIsProcessing(false)
    }
  }

  const subtotal = getCartTotal()
  const tax = subtotal * 0.13 // 13% IVA
  const total = subtotal + tax

  // Agregar estas funciones antes del return
  const handleGoToProducts = (e) => {
    e.preventDefault();
    clearCart();
    router.push('/productos');
  }

  return (
    <LayoutWithCart>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-6xl mx-auto px-4">
          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              {[1, 2, 3].map(stepNum => (
                <div key={stepNum} className="flex flex-col items-center flex-1">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    step >= stepNum ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-600'
                  } font-semibold mb-2`}>
                    {stepNum}
                  </div>
                  <span className="text-sm text-gray-600 text-center">
                    {stepNum === 1 && 'Información'}
                    {stepNum === 2 && 'Pago'}
                    {stepNum === 3 && 'Confirmación'}
                  </span>
                </div>
              ))}
            </div>
            <div className="h-2 bg-gray-200 rounded-full">
              <div 
                className="h-full bg-green-500 rounded-full transition-all"
                style={{ width: step === 1 ? '0%' : step === 2 ? '50%' : '100%' }}
              ></div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Columna izquierda - Formulario */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                {/* Paso 1: Información de recogida */}
                {step === 1 && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Información de Recogida</h2>
                    
                    <div className="space-y-6">
                      {/* Opción de recogida */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-3">
                          ¿Cómo prefieres recibir tu pedido?
                        </label>
                        <div className="grid md:grid-cols-2 gap-4">
                          <div
                            className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                              formData.pickupOption === 'local'
                                ? 'border-green-500 bg-green-50'
                                : 'border-gray-200 hover:border-green-300'
                            }`}
                            onClick={() => setFormData({...formData, pickupOption: 'local'})}
                          >
                            <div className="flex items-center space-x-3">
                              <Truck className="h-6 w-6 text-green-500" />
                              <div>
                                <h3 className="font-semibold">Recoger en local</h3>
                                <p className="text-sm text-gray-600">Gratis</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Fecha y hora de recogida */}
                      {formData.pickupOption === 'local' && (
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Fecha de recogida
                            </label>
                            <input
                              type="date"
                              name="pickupDate"
                              min={new Date().toISOString().split('T')[0]}
                              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-green-500"
                              value={formData.pickupDate}
                              onChange={handleInputChange}
                              required
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Hora de recogida
                            </label>
                            <select
                              name="pickupTime"
                              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-green-500"
                              value={formData.pickupTime}
                              onChange={handleInputChange}
                              required
                            >
                              <option value="">Selecciona una hora</option>
                              <option value="08:00-10:00">08:00 - 10:00</option>
                              <option value="10:00-12:00">10:00 - 12:00</option>
                              <option value="14:00-16:00">14:00 - 16:00</option>
                              <option value="16:00-18:00">16:00 - 18:00</option>
                            </select>
                          </div>
                        </div>
                      )}

                      {/* Información de contacto */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Teléfono de contacto
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-green-500"
                          placeholder="+591 12345678"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Notas adicionales (opcional)
                        </label>
                        <textarea
                          name="notes"
                          rows="3"
                          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-green-500"
                          placeholder="Instrucciones especiales para la entrega..."
                          value={formData.notes}
                          onChange={handleInputChange}
                        />
                      </div>
                    </div>

                    <div className="mt-8 flex justify-end">
                      <button
                        onClick={() => setStep(2)}
                        disabled={!formData.pickupDate || !formData.pickupTime || !formData.phone}
                        className="bg-green-500 text-white px-8 py-3 rounded-lg hover:bg-green-600 font-semibold disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        Continuar al Pago
                      </button>
                    </div>
                  </div>
                )}

                {/* Paso 2: Información de pago */}
                {step === 2 && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Método de Pago</h2>
                    
                    <div className="space-y-6">
                      {/* Selección de método de pago */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-3">
                          Selecciona método de pago
                        </label>
                        <div className="grid md:grid-cols-2 gap-4">
                          <div
                            className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                              formData.paymentMethod === 'efectivo'
                                ? 'border-green-500 bg-green-50'
                                : 'border-gray-200 hover:border-green-300'
                            }`}
                            onClick={() => setFormData({...formData, paymentMethod: 'efectivo'})}
                          >
                            <div className="flex items-center space-x-3">
                              <CreditCard className="h-6 w-6 text-green-500" />
                              <div>
                                <h3 className="font-semibold">Pago en Efectivo</h3>
                                <p className="text-sm text-gray-600">Al recoger el pedido</p>
                              </div>
                            </div>
                          </div>
                          
                          <div
                            className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                              formData.paymentMethod === 'tarjeta'
                                ? 'border-green-500 bg-green-50'
                                : 'border-gray-200 hover:border-green-300'
                            }`}
                            onClick={() => setFormData({...formData, paymentMethod: 'tarjeta'})}
                          >
                            <div className="flex items-center space-x-3">
                              <CreditCard className="h-6 w-6 text-green-500" />
                              <div>
                                <h3 className="font-semibold">Tarjeta de Crédito/Débito</h3>
                                <p className="text-sm text-gray-600">Pago seguro online</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Formulario de tarjeta */}
                      {formData.paymentMethod === 'tarjeta' && (
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Número de tarjeta
                            </label>
                            <input
                              type="text"
                              name="cardNumber"
                              placeholder="1234 5678 9012 3456"
                              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-green-500"
                              value={formData.cardNumber}
                              onChange={handleInputChange}
                            />
                          </div>

                          <div className="grid md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Nombre en la tarjeta
                              </label>
                              <input
                                type="text"
                                name="cardName"
                                placeholder="JUAN PEREZ"
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-green-500"
                                value={formData.cardName}
                                onChange={handleInputChange}
                              />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                  Expira
                                </label>
                                <input
                                  type="text"
                                  name="cardExpiry"
                                  placeholder="MM/AA"
                                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-green-500"
                                  value={formData.cardExpiry}
                                  onChange={handleInputChange}
                                />
                              </div>

                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                  CVV
                                </label>
                                <input
                                  type="text"
                                  name="cardCvc"
                                  placeholder="123"
                                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-green-500"
                                  value={formData.cardCvc}
                                  onChange={handleInputChange}
                                />
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <Shield className="h-4 w-4 text-green-500" />
                            <span>Tu información de pago está protegida</span>
                          </div>
                        </div>
                      )}

                      {/* Información de seguridad */}
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <div className="flex items-start space-x-3">
                          <Shield className="h-5 w-5 text-blue-500 mt-0.5" />
                          <div>
                            <h4 className="font-semibold text-blue-800">Pago Seguro</h4>
                            <p className="text-blue-700 text-sm">
                              Todos los pagos están procesados de forma segura. No almacenamos 
                              la información de tu tarjeta de crédito.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 flex justify-between">
                      <button
                        onClick={() => setStep(1)}
                        className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 font-medium"
                      >
                        Atrás
                      </button>
                      <button
                        onClick={handleSubmit}
                        disabled={isProcessing || (formData.paymentMethod === 'tarjeta' && (!formData.cardNumber || !formData.cardName))}
                        className="bg-green-500 text-white px-8 py-3 rounded-lg hover:bg-green-600 font-semibold disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        {isProcessing ? 'Procesando...' : 'Confirmar Pedido'}
                      </button>
                    </div>
                  </div>
                )}

                {/* Paso 3: Confirmación */}
                {step === 3 && (
                  <div className="text-center py-8">
                    <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">
                      ¡Pedido Confirmado!
                    </h2>
                    <p className="text-gray-600 mb-6">
                      Tu reserva ha sido procesada exitosamente
                    </p>

                    {/* Código de reserva */}
                    <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6 max-w-md mx-auto">
                      <p className="text-sm text-green-700 mb-2">Tu código de reserva es:</p>
                      <p className="text-2xl font-bold text-green-800 font-mono">
                        {reservationCode}
                      </p>
                    </div>

                    {/* Instrucciones */}
                    <div className="text-left max-w-md mx-auto space-y-3 text-sm text-gray-600 mb-6">
                      <p><strong>📦 Para recoger tu pedido:</strong></p>
                      <p>• Presenta este código en nuestro local</p>
                      <p>• Horario: {formData.pickupTime}</p>
                      <p>• Fecha: {new Date(formData.pickupDate).toLocaleDateString()}</p>
                      <p>• Dirección: Av. Elias Meneses</p>
                      {formData.paymentMethod === 'efectivo' && (
                        <p className="text-orange-600">• Pago pendiente: Bs. {total.toFixed(2)}</p>
                      )}
                    </div>
                    <div className="space-y-5">
                      <button
                        onClick={handleGoToProducts}
                        className="block w-full max-w-md mx-auto border border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-50"
                      >
                        Seguir Comprando
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Columna derecha - Resumen del pedido */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-24">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Resumen del Pedido</h3>
                
                {/* Productos */}
                <div className="space-y-3 mb-4">
                  {cart.map(item => (
                    <div key={item.id} className="flex justify-between items-start">
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{item.name}</p>
                        <p className="text-sm text-gray-500">Cantidad: {item.quantity}</p>
                      </div>
                      <span className="font-semibold text-gray-900">
                        Bs. {(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Línea divisoria */}
                <div className="border-t border-gray-200 pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal:</span>
                    <span>Bs. {subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>IVA (13%):</span>
                    <span>Bs. {tax.toFixed(2)}</span>
                  </div>
                  {formData.pickupOption === 'domicilio' && (
                    <div className="flex justify-between text-sm">
                      <span>Envío:</span>
                      <span>Bs. 25.00</span>
                    </div>
                  )}
                  <div className="flex justify-between text-lg font-semibold border-t border-gray-200 pt-2">
                    <span>Total:</span>
                    <span className="text-green-600">
                      Bs. {(formData.pickupOption === 'domicilio' ? total + 25 : total).toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Información del usuario */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h4 className="font-medium text-gray-900 mb-2">Información de Contacto</h4>
                  <p className="text-sm text-gray-600">{user?.name}</p>
                  <p className="text-sm text-gray-600">{user?.email}</p>
                  <p className="text-sm text-gray-600">{formData.phone}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </LayoutWithCart>
  )
}