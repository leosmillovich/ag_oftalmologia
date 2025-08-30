import { Button } from "./ui/button";
import { MessageSquare } from "lucide-react";
import { Logo } from "./Logo";
import { motion } from 'motion/react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Hola, me gustaría reservar una consulta oftalmológica");
    window.open(`https://wa.me/5493572449360?text=${message}`, '_blank');
  };

  return (
    <footer style={{ backgroundColor: 'var(--neutral-200)' }} className="py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="grid md:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {/* Logo and description */}
          <div className="space-y-4">
            <Logo size="sm" showText={true} />
            <p style={{ color: 'var(--neutral-500)' }} className="leading-relaxed">
              Consultorio especializado en oftalmología con más de 15 años de experiencia. 
              Cuidamos tu visión con atención personalizada y tecnología de última generación.
            </p>
          </div>

          {/* Quick links */}
          <div className="space-y-4">
            <h4 style={{ color: 'var(--neutral-900)' }}>Enlaces rápidos</h4>
            <div className="space-y-2">
              <a href="#servicios" style={{ color: 'var(--neutral-500)' }} className="block hover:text-primary transition-colors">
                Nuestros servicios
              </a>

              <a href="#contacto" style={{ color: 'var(--neutral-500)' }} className="block hover:text-primary transition-colors">
                Contacto
              </a>
            </div>
          </div>

          {/* Contact and CTA */}
          <div className="space-y-4">
            <h4 style={{ color: 'var(--neutral-900)' }}>Contacto</h4>
            <div className="space-y-2" style={{ color: 'var(--neutral-500)' }}>
              <p>Córdoba 711, X5960</p>
              <p>Río Segundo, Córdoba</p>
              <p>+54 9 3572 44-9360</p>
            </div>
            
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button 
                onClick={handleWhatsAppClick}
                style={{ backgroundColor: 'var(--brand-secondary)' }}
                className="hover:opacity-90 text-white w-full mt-4 transition-all duration-300"
                size="sm"
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                Reservar por WhatsApp
              </Button>
            </motion.div>
          </div>
        </motion.div>

        <motion.div 
          style={{ borderColor: 'var(--neutral-500)' }} 
          className="border-t opacity-30 mt-8 pt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div style={{ color: 'var(--neutral-500)' }}>
              © {currentYear} Oftalmología AG. Todos los derechos reservados.
            </div>
            <div className="flex space-x-6">
              <a href="#" style={{ color: 'var(--neutral-500)' }} className="hover:text-primary transition-colors">
                Política de Privacidad
              </a>
              <a href="#" style={{ color: 'var(--neutral-500)' }} className="hover:text-primary transition-colors">
                Términos y Condiciones
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}