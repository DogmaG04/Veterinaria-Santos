// src/components/Footer.jsx
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">V</span>
              </div>
              <span className="text-xl font-bold">Veterinaria Santos</span>
            </div>
            <p className="text-gray-300 mb-4">
              Cuidamos de tus mascotas con amor y profesionalismo. Ofrecemos servicios 
              veterinarios completos para el bienestar de tu compañero fiel.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-green-500 transition-colors">
                <span className="text-sm">fb</span>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-green-500 transition-colors">
                <span className="text-sm">ig</span>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-green-500 transition-colors">
                <span className="text-sm">tw</span>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-green-500 transition-colors">
                <span className="text-sm">in</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-300 hover:text-white transition-colors">Inicio</Link></li>
              <li><Link href="/productos" className="text-gray-300 hover:text-white transition-colors">Productos</Link></li>
              <li><Link href="/reservas" className="text-gray-300 hover:text-white transition-colors">Reservas</Link></li>
              <li><Link href="/contacto" className="text-gray-300 hover:text-white transition-colors">Contáctanos</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contacto</h3>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-center space-x-2">
                <span>📍</span>
                <span>Av. Elias Meneces</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>📞</span>
                <span>+591 67567994</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>✉️</span>
                <span>Alexsantos@veterinaria.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>🕒</span>
                <span>Lun-Vie: 8AM-8PM</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Veterinaria Santos. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}