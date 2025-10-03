import Gallery from '../components/Gallery'
import Image from 'next/image'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Hero Section */}
      <header className="relative overflow-hidden bg-gradient-to-r from-blue-900 via-purple-900 to-indigo-900 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative z-10 text-center py-16 px-4">
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="absolute inset-0 bg-white rounded-full blur-xl opacity-30 animate-pulse"></div>
              <Image
                src="/images/tringraf_logo.jpg"
                alt="Tringraf Logo"
                width={180}
                height={180}
                className="relative z-10 mx-auto rounded-full border-4 border-white shadow-2xl"
              />
            </div>
          </div>
          
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 max-w-md mx-auto border border-white border-opacity-20">
            <p className="text-lg text-white">
              <span className="font-semibold text-yellow-300 bg-black bg-opacity-30 px-4 py-2 rounded-full inline-block mb-3">
                Consultas y presupuestos al 📱
              </span>
              <br />
              <a 
                href="https://wa.me/59891249215" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-green-300 hover:text-green-200 font-bold text-xl underline decoration-green-300 hover:decoration-green-200 transition-all duration-300"
              >
                091249215
              </a>
            </p>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-blue-400 rounded-full opacity-20 animate-bounce"></div>
        <div className="absolute bottom-10 right-10 w-16 h-16 bg-purple-400 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute top-1/2 left-20 w-12 h-12 bg-indigo-400 rounded-full opacity-30 animate-ping"></div>
      </header>

      {/* Gallery Section */}
      <section className="relative py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Nuestros <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Trabajos</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Descubre la calidad y creatividad en cada proyecto que realizamos
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mt-6 rounded-full"></div>
          </div>
          <Gallery />
        </div>
        
        {/* Background decoration */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-blue-50 to-purple-50 opacity-50 -z-10"></div>
      </section>

      {/* Footer */}
      <footer className="relative bg-gradient-to-r from-gray-800 to-gray-900 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-6">
            <h3 className="text-2xl font-bold mb-2">Tringraf</h3>
            <p className="text-gray-300">Tu gráfica profesional</p>
          </div>
          <div className="border-t border-gray-700 pt-6">
            <p className="text-gray-400">
              © {new Date().getFullYear()} Tringraf - Todos los derechos reservados
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}