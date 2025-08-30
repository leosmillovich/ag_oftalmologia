import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export function ScrollIndicator() {
  const handleScrollToServices = () => {
    document.getElementById('servicios')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.div 
      className="flex flex-col items-center space-y-2 cursor-pointer"
      onClick={handleScrollToServices}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.6 }}
    >
      <span 
        className="text-sm font-medium tracking-wider uppercase"
        style={{ color: 'var(--neutral-500)' }}
      >
        Descubre más
      </span>
      
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ 
          duration: 1.5, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="flex flex-col items-center"
      >
        <ChevronDown 
          className="w-6 h-6" 
          style={{ color: 'var(--brand-primary)' }}
        />
      </motion.div>

      {/* Línea decorativa */}
      <motion.div
        className="w-px h-12 mx-auto"
        style={{ backgroundColor: 'var(--neutral-500)' }}
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: 48, opacity: 0.3 }}
        transition={{ delay: 1, duration: 0.8 }}
      />
    </motion.div>
  );
}