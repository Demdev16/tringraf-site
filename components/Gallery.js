import { useState } from 'react'
import Image from 'next/image'

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null)

  const images = [
    '/images/1.jpeg',
    '/images/2.jpeg',
    '/images/3.jpeg',
    '/images/4.jpeg',
    '/images/IMG_0873.jpeg',
    '/images/IMG_0893.jpeg',
    '/images/IMG_0909.jpeg',
    '/images/IMG_0990.jpeg',
    '/images/IMG_0996.jpeg',
    '/images/IMG_1017.jpeg',
    '/images/IMG_1076.jpeg',
    '/images/IMG_1078.jpeg',
    '/images/IMG_1105.jpeg',
    '/images/IMG_1172.jpeg',
    '/images/IMG_1206.jpeg',
    '/images/IMG_1237.jpeg',
    '/images/IMG_1249.jpeg',
    '/images/IMG_1252.jpeg',
    '/images/IMG_1272.jpeg',
  ]

  const openLightbox = (src) => {
    setSelectedImage(src)
  }

  const closeLightbox = () => {
    setSelectedImage(null)
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {images.map((src, index) => (
          <div 
            key={index} 
            className="group overflow-hidden rounded-2xl shadow-2xl hover:shadow-3xl hover:scale-105 transform transition-all duration-500 cursor-pointer bg-white"
            onClick={() => openLightbox(src)}
          >
            <div className="relative overflow-hidden">
              <img 
                src={src} 
                alt={`Trabajo ${index+1}`} 
                className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                <p className="text-white font-semibold text-lg">Haz clic para ampliar</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-95 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn"
          onClick={closeLightbox}
        >
          <div className="relative max-w-5xl max-h-full group">
            <button
              onClick={closeLightbox}
              className="absolute -top-16 right-0 text-white text-3xl font-bold bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 rounded-full w-12 h-12 flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
            >
              ×
            </button>
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src={selectedImage}
                alt="Imagen ampliada"
                width={900}
                height={700}
                className="max-w-full max-h-[80vh] object-contain"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
            <div className="text-center mt-6">
              <p className="text-white text-lg opacity-80">Haz clic fuera de la imagen para cerrar</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
