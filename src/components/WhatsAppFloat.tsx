import { MessageSquare } from "lucide-react";
import { motion } from 'motion/react';
import { useState, useEffect } from "react";

export function WhatsAppFloat() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Hola, me gustaría reservar una consulta oftalmológica");
    window.open(`https://wa.me/5493572449360?text=${message}`, '_blank');
  };

  return (
    <div className="md:hidden">
      <motion.button
        onClick={handleWhatsAppClick}
        className="fixed bottom-6 right-6 z-50 bg-green-600 hover:bg-green-700 text-white rounded-full p-4 shadow-lg"
        aria-label="Contactar por WhatsApp"
        initial={{ scale: 0, opacity: 0 }}
        animate={isVisible ? { 
          scale: 1, 
          opacity: 1,
          y: 0
        } : { 
          scale: 0, 
          opacity: 0,
          y: 16 
        }}
        transition={{ duration: 0.3, type: "spring", stiffness: 200 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <motion.div
          animate={{ 
            scale: [1, 1.1, 1],
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <MessageSquare className="w-6 h-6" />
        </motion.div>
        
        {/* Pulse ring effect */}
        <motion.div
          className="absolute inset-0 bg-green-600 rounded-full -z-10"
          animate={{ 
            scale: [1, 1.4, 1],
            opacity: [0.6, 0, 0.6]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeOut"
          }}
        />
      </motion.button>
    </div>
  );
}