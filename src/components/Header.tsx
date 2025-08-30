import { motion } from 'motion/react';
import { Phone, MapPin, Clock } from 'lucide-react';

export function Header() {
  const handlePhoneClick = () => {
    window.open('tel:+5493572449360', '_self');
  };

  const handleMapClick = () => {
    window.open('https://maps.google.com/?q=Córdoba 711, X5960 Río Segundo, Córdoba', '_blank');
  };

  return (
    <motion.header 
      className="bg-white border-b border-gray-100 py-3 px-4"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
          {/* Contact info */}
          <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6">
            <motion.button
              onClick={handlePhoneClick}
              className="flex items-center space-x-2 text-sm text-gray-600 hover:text-blue-600 transition-colors"
              whileHover={{ scale: 1.02 }}
            >
              <Phone className="w-4 h-4" />
              <span>+54 9 3572 44-9360</span>
            </motion.button>
            
            <motion.button
              onClick={handleMapClick}
              className="flex items-center space-x-2 text-sm text-gray-600 hover:text-blue-600 transition-colors"
              whileHover={{ scale: 1.02 }}
            >
              <MapPin className="w-4 h-4" />
              <span>Córdoba 711, Río Segundo</span>
            </motion.button>
          </div>

          {/* Hours */}
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Clock className="w-4 h-4" />
            <span>Lun-Vie: 9:00-18:00 | Sáb: 9:00-13:00</span>
          </div>
        </div>
      </div>
    </motion.header>
  );
}