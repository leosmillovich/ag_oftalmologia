import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import { Card, CardContent } from "./ui/card";
import { MapPin, Clock, Phone, MessageSquare } from "lucide-react";
import { toast } from "sonner@2.0.3";
import { motion } from 'motion/react';

export function Contact() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    motivo: "",
    mensaje: "",
    acepta: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (value: string) => {
    setFormData(prev => ({ ...prev, motivo: value }));
  };

  const handleCheckboxChange = (checked: boolean) => {
    setFormData(prev => ({ ...prev, acepta: checked }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.nombre || (!formData.email && !formData.telefono) || !formData.motivo || !formData.acepta) {
      toast.error("Por favor completa todos los campos obligatorios");
      return;
    }

    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast.success("Tu consulta fue enviada exitosamente. Te contactaremos a la brevedad.");
    
    // Reset form
    setFormData({
      nombre: "",
      email: "",
      telefono: "",
      motivo: "",
      mensaje: "",
      acepta: false
    });
    
    setIsSubmitting(false);
  };

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Hola, me gustaría reservar una consulta oftalmológica");
    window.open(`https://wa.me/5493572449360?text=${message}`, '_blank');
  };

  const handlePhoneClick = () => {
    window.open('tel:+5493572449360', '_self');
  };

  const handleMapClick = () => {
    window.open('https://maps.google.com/?q=Córdoba 711, X5960 Río Segundo, Córdoba', '_blank');
  };

  return (
    <section id="contacto" className="bg-gray-50 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Contacto
          </h2>
          <p className="text-lg text-gray-600">
            Contame qué necesitás y te respondemos a la brevedad
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Card className="bg-white border-0 shadow-sm">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="nombre">Nombre completo *</Label>
                    <Input
                      id="nombre"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleInputChange}
                      className="mt-2"
                      placeholder="Tu nombre completo"
                      required
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="mt-2"
                        placeholder="tu@email.com"
                      />
                    </div>
                    <div>
                      <Label htmlFor="telefono">Teléfono</Label>
                      <Input
                        id="telefono"
                        name="telefono"
                        type="tel"
                        value={formData.telefono}
                        onChange={handleInputChange}
                        className="mt-2"
                        placeholder="11 1234-5678"
                      />
                    </div>
                  </div>
                  
                  <p className="text-sm text-gray-500">* Al menos email o teléfono es requerido</p>

                  <div>
                    <Label htmlFor="motivo">Motivo de consulta *</Label>
                    <Select onValueChange={handleSelectChange} value={formData.motivo}>
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Selecciona el motivo" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="consulta-general">Consulta general</SelectItem>
                        <SelectItem value="control-lentes">Control de lentes</SelectItem>
                        <SelectItem value="fondo-ojo">Fondo de ojo</SelectItem>
                        <SelectItem value="receta-anteojos">Receta de anteojos</SelectItem>
                        <SelectItem value="control-presion">Control de presión</SelectItem>
                        <SelectItem value="consulta-pediatrica">Consulta pediátrica</SelectItem>
                        <SelectItem value="otro">Otro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="mensaje">Mensaje</Label>
                    <Textarea
                      id="mensaje"
                      name="mensaje"
                      value={formData.mensaje}
                      onChange={handleInputChange}
                      className="mt-2 min-h-24"
                      placeholder="Contanos más detalles sobre tu consulta..."
                    />
                  </div>

                  <div className="flex items-start space-x-3">
                    <Checkbox
                      id="acepta"
                      checked={formData.acepta}
                      onCheckedChange={handleCheckboxChange}
                      className="mt-1"
                    />
                    <Label htmlFor="acepta" className="text-sm leading-relaxed">
                      Acepto la política de privacidad y el tratamiento de mis datos personales *
                    </Label>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Enviando..." : "Enviar consulta"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Info */}
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Card className="bg-white border-0 shadow-sm">
              <CardContent className="p-6">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Información de contacto</h3>
                  </div>

                  <div className="space-y-4">
                    <motion.button 
                      onClick={handleWhatsAppClick}
                      className="flex items-center space-x-3 w-full p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors group"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <MessageSquare className="w-6 h-6 text-green-600" />
                      <div className="text-left">
                        <p className="font-medium text-green-800">WhatsApp</p>
                        <p className="text-green-600">+54 9 3572 44-9360</p>
                      </div>
                    </motion.button>

                    <button 
                      onClick={handlePhoneClick}
                      className="flex items-center space-x-3 w-full p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors group"
                    >
                      <Phone className="w-6 h-6 text-blue-600" />
                      <div className="text-left">
                        <p className="font-medium text-blue-800">Teléfono</p>
                        <p className="text-blue-600">+54 9 3572 44-9360</p>
                      </div>
                    </button>

                    <button 
                      onClick={handleMapClick}
                      className="flex items-center space-x-3 w-full p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors group"
                    >
                      <MapPin className="w-6 h-6 text-gray-600" />
                      <div className="text-left">
                        <p className="font-medium text-gray-800">Dirección</p>
                        <p className="text-gray-600">Córdoba 711, X5960 Río Segundo, Córdoba</p>
                      </div>
                    </button>

                    <div className="flex items-center space-x-3 p-4 bg-yellow-50 rounded-lg">
                      <Clock className="w-6 h-6 text-yellow-600" />
                      <div>
                        <p className="font-medium text-yellow-800">Horarios</p>
                        <p className="text-yellow-700 text-sm">Lun-Vie: 9:00-18:00</p>
                        <p className="text-yellow-700 text-sm">Sáb: 9:00-13:00</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}