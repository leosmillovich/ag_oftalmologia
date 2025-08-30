import { Card, CardContent } from "./ui/card";
import { Star } from "lucide-react";
import { Badge } from "./ui/badge";

const testimonials = [
  {
    name: "María González",
    location: "Palermo, CABA",
    text: "Excelente atención y muy profesional. Me resolvió un problema que tenía hace meses con mi graduación.",
    rating: 5
  },
  {
    name: "Carlos Rodríguez",
    location: "San Telmo, CABA",
    text: "Muy recomendable. El consultorio es moderno y la doctora se toma el tiempo necesario para explicar todo.",
    rating: 5
  },
  {
    name: "Ana Martínez",
    location: "Belgrano, CABA",
    text: "Llevé a mi hijo y la atención fue excelente. Muy paciente con los niños y explicó todo muy claro.",
    rating: 5
  }
];

const trustBadges = [
  "OSDE",
  "Swiss Medical",
  "Galeno",
  "Medicus",
  "Visa",
  "Mastercard"
];

export function Testimonials() {
  return (
    <section id="testimonios" className="bg-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Lo que dicen nuestros pacientes
          </h2>
          <p className="text-lg text-gray-600">
            La confianza de nuestros pacientes es nuestro mejor respaldo
          </p>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-0 shadow-sm">
              <CardContent className="p-6">
                <div className="space-y-4">
                  {/* Stars */}
                  <div className="flex space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  
                  {/* Testimonial text */}
                  <p className="text-gray-700 leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  
                  {/* Author */}
                  <div className="border-t pt-4">
                    <p className="font-medium text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust badges */}
        <div className="text-center">
          <p className="text-sm text-gray-500 mb-4">Aceptamos las siguientes obras sociales y medios de pago:</p>
          <div className="flex flex-wrap justify-center gap-3">
            {trustBadges.map((badge, index) => (
              <Badge key={index} variant="outline" className="bg-gray-50 text-gray-700 border-gray-200">
                {badge}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}