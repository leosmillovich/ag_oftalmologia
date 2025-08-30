import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Logo } from "./Logo";
import { ScrollIndicator } from "./ScrollIndicator";
import { motion } from 'motion/react';

export function Hero() {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Hola, me gustaría reservar una consulta oftalmológica");
    window.open(`https://wa.me/5493572449360?text=${message}`, '_blank');
  };

  const handleScrollToContact = () => {
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[calc(100vh-80px)] flex flex-col overflow-hidden">
      {/* Background with subtle gradient and patterns */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-100"></div>
      
      {/* Subtle background patterns */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-slate-400 rounded-full blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex items-center px-4 py-12 lg:py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            {/* Left content */}
            <div className="space-y-8">
              {/* Logo */}
              <motion.div 
                className="lg:hidden mb-6"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
              >
                <Logo size="md" showText={true} />
              </motion.div>

              {/* Headlines */}
              <div className="space-y-6">
                <motion.h1 
                  className="text-3xl lg:text-5xl xl:text-6xl font-bold text-slate-800 leading-tight"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.8 }}
                >
                  Cuidamos tu visión con 
                  <span className="text-blue-600 block"> turnos simples y rápidos</span>
                </motion.h1>
                
                <motion.p 
                  className="text-lg lg:text-xl text-slate-600 leading-relaxed max-w-lg"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                >
                  Consultas, controles y recetas en un solo lugar. Atención personalizada con más de 15 años de experiencia.
                </motion.p>
              </div>

              {/* Trust badges */}
              <motion.div 
                className="flex flex-wrap gap-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                <Badge variant="secondary" className="bg-blue-100/80 text-blue-800 border-blue-200/50 backdrop-blur-sm">
                  +15 años de experiencia
                </Badge>
                <Badge variant="secondary" className="bg-slate-100/80 text-slate-700 border-slate-200/50 backdrop-blur-sm">
                  Río Segundo, Córdoba
                </Badge>
                <Badge variant="secondary" className="bg-green-100/80 text-green-800 border-green-200/50 backdrop-blur-sm">
                  turnos por whatsapp
                </Badge>
              </motion.div>

              {/* CTAs */}
              <motion.div 
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button 
                    onClick={handleWhatsAppClick}
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 font-medium transition-all duration-300 shadow-lg hover:shadow-xl"
                    size="lg"
                  >
                    Reservar por WhatsApp
                  </Button>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button 
                    onClick={handleScrollToContact}
                    variant="outline" 
                    className="border-slate-300 text-slate-700 hover:bg-slate-50 px-6 py-3 font-medium transition-all duration-300 bg-white/80 backdrop-blur-sm"
                    size="lg"
                  >
                    Escribir por formulario
                  </Button>
                </motion.div>
              </motion.div>
            </div>

            {/* Right content - Business Cards Stack */}
            <div className="hidden lg:flex justify-center items-center relative h-96">
              {/* Card Stack - Card 3 (Bottom) */}
              <motion.div 
                className="absolute"
                initial={{ opacity: 0, scale: 0.8, rotate: -12, y: 20 }}
                animate={{ opacity: 0.6, scale: 0.95, rotate: -8, y: 15 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="bg-gradient-to-br from-slate-100 to-slate-200 rounded-lg p-8 shadow-lg w-80 h-48 border border-slate-300/50">
                  <div className="h-full flex flex-col justify-between">
                    <div className="opacity-40">
                      <Logo size="md" showText={true} />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Card Stack - Card 2 (Middle) */}
              <motion.div 
                className="absolute"
                initial={{ opacity: 0, scale: 0.8, rotate: 8, y: 10 }}
                animate={{ opacity: 0.8, scale: 0.98, rotate: 5, y: 8 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-8 shadow-xl w-80 h-48 border border-blue-200/50">
                  <div className="h-full flex flex-col justify-between">
                    <div className="opacity-60">
                      <Logo size="md" showText={true} />
                    </div>
                    <div className="text-xs text-slate-600 opacity-60">
                      <p>Córdoba 711</p>
                      <p>Río Segundo, Córdoba</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Card Stack - Card 1 (Top/Main) */}
              <motion.div 
                className="relative z-10"
                initial={{ opacity: 0, scale: 0.8, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: -2 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                whileHover={{ 
                  scale: 1.05, 
                  rotate: 0,
                  transition: { duration: 0.3 }
                }}
              >
                <div className="bg-gradient-to-br from-white to-slate-50 rounded-lg p-8 shadow-2xl w-80 h-48 border border-slate-200/50 relative overflow-hidden">
                  {/* Subtle texture pattern */}
                  <div className="absolute inset-0 opacity-[0.02]">
                    <div className="absolute inset-0" style={{
                      backgroundImage: `radial-gradient(circle at 1px 1px, rgba(0,0,0,0.15) 1px, transparent 0)`,
                      backgroundSize: '20px 20px'
                    }}></div>
                  </div>
                  
                  <div className="relative h-full flex flex-col justify-between">
                    {/* Header with logo */}
                    <div className="space-y-3">
                      <Logo size="md" showText={true} />
                      <div className="h-px bg-gradient-to-r from-blue-200 via-blue-300 to-transparent"></div>
                    </div>
                    
                    {/* Contact info */}
                    <div className="space-y-2 text-sm text-slate-700">
                      <div className="flex items-center gap-2">
                        <div className="w-1 h-1 bg-blue-400 rounded-full"></div>
                        <span className="font-medium">+54 9 3572 44-9360</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-1 h-1 bg-blue-400 rounded-full"></div>
                        <span>Córdoba 711, X5960</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-1 h-1 bg-blue-400 rounded-full"></div>
                        <span>Río Segundo, Córdoba</span>
                      </div>
                    </div>

                    {/* Vintage corner decoration */}
                    <div className="absolute top-2 right-2 w-8 h-8">
                      <div className="absolute inset-0 border-t-2 border-r-2 border-blue-200/30 rounded-tr-lg"></div>
                      <div className="absolute top-1 right-1 w-2 h-2 border-t border-r border-blue-300/50"></div>
                    </div>
                    <div className="absolute bottom-2 left-2 w-8 h-8">
                      <div className="absolute inset-0 border-b-2 border-l-2 border-blue-200/30 rounded-bl-lg"></div>
                      <div className="absolute bottom-1 left-1 w-2 h-2 border-b border-l border-blue-300/50"></div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="relative z-10 pb-8 flex justify-center">
        <ScrollIndicator />
      </div>
    </section>
  );
}