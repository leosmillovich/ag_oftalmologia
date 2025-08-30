import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { motion } from 'motion/react';

const services = [
  {
    title: "Consulta General",
    description: [
      "Examen oftalmológico completo",
      "Evaluación de refracción"
    ],
    id: "consulta-general"
  },
  {
    title: "Control de Lentes",
    description: [
      "Verificación de graduación",
      "Ajustes y recomendaciones"
    ],
    id: "control-lentes"
  },
  {
    title: "Fondo de Ojo",
    description: [
      "Estudio especializado",
      "Detección temprana de patologías"
    ],
    id: "fondo-ojo"
  },
  {
    title: "Receta de Anteojos",
    description: [
      "Medición precisa de graduación",
      "Asesoramiento en cristales"
    ],
    id: "receta-anteojos"
  },
  {
    title: "Control de Presión",
    description: [
      "Medición de presión ocular",
      "Prevención de glaucoma"
    ],
    id: "control-presion"
  },
  {
    title: "Consulta Pediátrica",
    description: [
      "Examen especializado para niños",
      "Detección temprana de problemas"
    ],
    id: "consulta-pediatrica"
  }
];

export function Services() {
  const handleServiceClick = (serviceId: string, serviceName: string) => {
    const contactSection = document.getElementById('contacto');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      
      // Pre-fill the service select after scroll
      setTimeout(() => {
        const selectElement = document.querySelector('[name="motivo"]') as HTMLSelectElement;
        if (selectElement) {
          const option = Array.from(selectElement.options).find(opt => 
            opt.value.toLowerCase().includes(serviceName.toLowerCase().split(' ')[0])
          );
          if (option) {
            selectElement.value = option.value;
            selectElement.dispatchEvent(new Event('change', { bubbles: true }));
          }
        }
      }, 500);
    }
  };

  return (
    <section id="servicios" className="bg-gray-50 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Ofrecemos una amplia gama de servicios oftalmológicos con tecnología de última generación y atención personalizada.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.1 
              }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -5,
                transition: { duration: 0.3 }
              }}
            >
              <Card className="bg-white border-0 shadow-sm hover:shadow-lg transition-all duration-300 h-full">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-gray-900">
                      {service.title}
                    </h3>
                    
                    <ul className="space-y-2 mb-6">
                      {service.description.map((item, itemIndex) => (
                        <motion.li 
                          key={itemIndex} 
                          className="text-gray-600 flex items-start"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ 
                            delay: (index * 0.1) + (itemIndex * 0.1) + 0.3,
                            duration: 0.4 
                          }}
                          viewport={{ once: true }}
                        >
                          <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          {item}
                        </motion.li>
                      ))}
                    </ul>

                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button 
                        onClick={() => handleServiceClick(service.id, service.title)}
                        variant="outline" 
                        className="w-full border-blue-600 text-blue-600 hover:bg-blue-50 transition-all duration-300"
                      >
                        Consultar por este servicio
                      </Button>
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}