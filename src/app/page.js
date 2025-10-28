// src/app/page.js
'use client'

import Link from 'next/link'
import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import LayoutWithCart from '@/components/LayoutWithCart'
import { PawPrint, Stethoscope, Syringe, Scissors, ShoppingCart, Clock, Phone } from 'lucide-react' // <-- agregado

export default function Home() {
  const [activeService, setActiveService] = useState(null)

  const services = [
    {
      id: 1,
      name: "Consultas Veterinarias",
      description: "Atención profesional para el cuidado de tu mascota",
      icon: <Stethoscope className="h-8 w-8 text-green-600" />,
      duration: "15-30 min"
    },
    {
      id: 2,
      name: "Vacunación",
      description: "Control completo de vacunas y refuerzos",
      icon: <Syringe className="h-8 w-8 text-green-600" />,
      duration: "15 min"
    },
    {
      id: 3,
      name: "Peluquería Canina",
      description: "Corte, baño y cuidado estético",
      icon: <Scissors className="h-8 w-8 text-green-600" />,
      duration: "3-4 hrs"
    },
    {
      id: 4,
      name: "Cirugías",
      description: "Procedimientos quirúrgicos especializados",
      icon: <PawPrint className="h-8 w-8 text-green-600" />,
      duration: "3-5 hrs"
    },
    {
      id: 5,
      name: "Productos",
      description: "Alimentos, medicinas y accesorios",
      icon: <ShoppingCart className="h-8 w-8 text-green-600" />,
      duration: "Recoge en local"
    },
    {
      id: 6,
      name: "Emergencias 24/7",
      description: "Atención inmediata para urgencias",
      icon: <Phone className="h-8 w-8 text-green-600" />,
      duration: "24 horas"
    }
  ]

  return (
    <LayoutWithCart>
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="grow">
        {/* Hero Section */}
        <section className="bg-linear-to-r from-green-500 to-green-600 text-white">
          <div className="max-w-7xl mx-auto px-4 py-20 text-center">
            <h1 className="text-5xl font-bold mb-6">
              Cuidamos a tu mascota como familia
            </h1>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Servicios veterinarios completos con amor y profesionalismo. Tu mascota merece lo mejor.
            </p>
          </div>
        </section>

        {/* Horarios Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Horarios de Atención</h2>
            </div>

            <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8">
              <div className="space-y-4">
                {[
                  { day: "Lunes - Viernes", hours: "8:00 AM - 8:00 PM" },
                  { day: "Sábados", hours: "9:00 AM - 6:00 PM" },
                  { day: "Domingos", hours: "9:00 AM - 2:00 PM" },
                  { day: "Emergencias", hours: "24/7" }
                ].map((schedule, index) => (
                  <div key={index} className="flex justify-between items-center py-3 border-b border-gray-200 last:border-b-0">
                    <div className="flex items-center space-x-3">
                      <Clock className="h-5 w-5 text-green-600" />
                      <span className="font-semibold text-gray-800">{schedule.day}</span>
                    </div>
                    <span className="text-green-600 font-medium">{schedule.hours}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-yellow-800 text-center">
                  <strong>Importante:</strong> Para emergencias fuera de horario, llamar al: 
                  <span className="font-bold"> +591 67567994</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-50 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Nuestros Servicios</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Ofrecemos una amplia gama de servicios para el bienestar de tu mascota
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map(service => (
                <div 
                  key={service.id}
                  className="bg-gray-50 p-6 rounded-xl border-2 border-transparent hover:border-green-500 hover:shadow-lg transition-all cursor-pointer"
                  onMouseEnter={() => setActiveService(service.id)}
                  onMouseLeave={() => setActiveService(null)}
                >
                  <div className="text-4xl mb-4">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{service.name}</h3>
                  <p className="text-gray-600 mb-3">{service.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-green-600 font-medium">{service.duration}</span>
                    <Link 
                      href="/reservas" 
                      className="text-green-500 hover:text-green-600 font-semibold text-sm"
                    >
                      Reservar →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
    </LayoutWithCart>
  )
}