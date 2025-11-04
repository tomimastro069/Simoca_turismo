import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { 
  MapPin, 
  Thermometer, 
  Calendar, 
  UtensilsCrossed, 
  Hotel, 
  Car,
  Users,
  Leaf,
  Camera,
  ChevronDown,
  Sun,
  Cloud,
  Palmtree,
  Clock,
  Mountain,
  Star,
  Phone,
  Mail,
  Wifi,
  Coffee,
  ParkingCircle,
  X
} from 'lucide-react';
import { Card } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Button } from './components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './components/ui/dialog';
import { ImageWithFallback } from './components/figma/ImageWithFallback';

export default function App() {
  const { scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [selectedHotel, setSelectedHotel] = useState<any>(null);
  const [selectedPlato, setSelectedPlato] = useState(0);
  
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const atractivos = [
    {
      title: "Feria de Simoca",
      description: "Todos los sábados desde el siglo XVII. Intercambio de productos, comidas típicas y espectáculos folklóricos.",
      icon: UtensilsCrossed,
      color: "from-orange-500 to-red-500"
    },
    {
      title: "Festival Nacional del Sulky",
      description: "En noviembre. Desfile de sulkys y caballos, música y tradiciones gauchas.",
      icon: Calendar,
      color: "from-amber-500 to-orange-600"
    },
    {
      title: "Paseos en Sulky",
      description: "Experiencia turística emblemática por el casco urbano.",
      icon: Car,
      color: "from-green-500 to-emerald-600"
    },
    {
      title: "Sitios Históricos",
      description: "Plaza Bartolomé Mitre, Iglesia Nuestra Señora de la Merced, museo local y antiguos talleres de sulkys.",
      icon: Mountain,
      color: "from-blue-500 to-cyan-500"
    }
  ];

  const gastronomia = [
    { 
      name: "Empanadas Tucumanas", 
      emoji: "🥟",
      image: "https://images.unsplash.com/photo-1646314230198-e27c375e1a2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbXBhbmFkYXMlMjBhcmdlbnRpbmFzJTIwZm9vZHxlbnwxfHx8fDE3NjIxODY0MDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Deliciosas empanadas tucumanas con carne cortada a cuchillo, pasas y aceitunas."
    },
    { 
      name: "Locro y Tamales", 
      emoji: "🍲",
      image: "https://images.unsplash.com/photo-1752162958264-22f6f5aecd96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2NybyUyMGFyZ2VudGlubyUyMHN0ZXd8ZW58MXx8fHwxNzYyMTg2NDEwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Guiso tradicional con maíz, porotos, carne y chorizo. Los tamales son un clásico regional."
    },
    { 
      name: "Asado Criollo", 
      emoji: "🥩",
      image: "https://images.unsplash.com/photo-1562625964-ffe9b2f617fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2FkbyUyMGFyZ2VudGlubyUyMGJhcmJlY3VlfGVufDF8fHx8MTc2MjE4NjQxMHww&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Carnes a la parrilla con fuego de leña, un ritual gastronómico argentino."
    },
    { 
      name: "Dulce de Batata", 
      emoji: "🍠",
      image: "https://www.cocinandoconcatman.com/wp-content/uploads/2014/04/dulce-de-batata-portada-youtube-970x610.jpg",
      description: "Dulce artesanal de batata, perfecto acompañado con queso fresco."
    },
    { 
      name: "Alfeñiques", 
      emoji: "🍬",
      image: "https://images.unsplash.com/photo-1705589416715-a532f06a3c53?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGNhbmR5JTIwc3dlZXRzfGVufDF8fHx8MTc2MjE4NjQxMXww&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Dulces tradicionales de azúcar que se venden en la feria de Simoca."
    }
  ];

  const alojamientos = [
    { 
      name: "Hotel Simoca Tucumán", 
      stars: 3,
      image: "https://images.unsplash.com/photo-1629946423992-c89d2a43e0e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3RlbCUyMGV4dGVyaW9yJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzYyMDkyOTc1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Hotel céntrico con todas las comodidades modernas y atención personalizada. Ideal para familias y viajeros de negocios.",
      phone: "+54 3865 45-1234",
      email: "info@hotelsimoca.com.ar",
      address: "Av. Libertad 456, Simoca, Tucumán",
      services: ["WiFi gratuito", "Estacionamiento", "Desayuno incluido", "Aire acondicionado", "TV por cable"]
    },
    { 
      name: "Hostal El Portal", 
      stars: 2,
      image: "https://images.unsplash.com/photo-1594130139005-3f0c0f0e7c5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwaG9zdGVsJTIwcm9vbXxlbnwxfHx8fDE3NjIxODU1ODF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Acogedor hostal de estilo familiar, perfecto para mochileros y turistas que buscan experiencias auténticas.",
      phone: "+54 3865 45-5678",
      email: "contacto@hostalportal.com",
      address: "Calle San Martín 234, Simoca, Tucumán",
      services: ["WiFi gratuito", "Cocina compartida", "Patio común", "Ventiladores"]
    },
    { 
      name: "Hospedaje Rivadavia", 
      stars: 2,
      image: "https://images.unsplash.com/photo-1737807478452-260777e0505d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3V0aXF1ZSUyMGhvdGVsJTIwZW50cmFuY2V8ZW58MXx8fHwxNzYyMTY0MjcwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Alojamiento económico y confortable, a pasos de la feria tradicional. Ambiente tranquilo y seguro.",
      phone: "+54 3865 45-9012",
      email: "reservas@hospedajerivadavia.com",
      address: "Rivadavia 789, Simoca, Tucumán",
      services: ["WiFi", "Estacionamiento", "Desayuno opcional", "Limpieza diaria"]
    },
    { 
      name: "Pampas Modern Apartment", 
      stars: 3,
      image: "https://images.unsplash.com/photo-1515263487990-61b07816b324?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcGFydG1lbnQlMjBidWlsZGluZ3xlbnwxfHx8fDE3NjIwODU4MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Modernos apartamentos totalmente equipados con vistas panorámicas. Perfectos para estadías prolongadas.",
      phone: "+54 3865 45-3456",
      email: "info@pampasapartments.com",
      address: "Barrio Los Andes s/n, Simoca, Tucumán",
      services: ["WiFi gratuito", "Estacionamiento privado", "Cocina completa", "Aire acondicionado", "Smart TV", "Lavandería"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-orange-50">
      {/* Navigation */}
      <motion.nav 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <motion.div 
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
          >
            <Palmtree className={`w-8 h-8 ${scrolled ? 'text-orange-600' : 'text-white'}`} />
            <span className={`${scrolled ? 'text-gray-900' : 'text-white'}`}>
              Simoca Turismo
            </span>
          </motion.div>
          <div className="hidden md:flex gap-6">
            {['Inicio', 'Atractivos', 'Gastronomía', 'Alojamiento'].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`transition-colors ${
                  scrolled ? 'text-gray-700 hover:text-orange-600' : 'text-white hover:text-orange-300'
                }`}
                whileHover={{ y: -2 }}
              >
                {item}
              </motion.a>
            ))}
          </div>
          
          <Button 
            className={`md:hidden ${scrolled ? 'bg-orange-600' : 'bg-white/20'}`}
            size="sm"
          >
            Menú
          </Button>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1615483892222-92824769df2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmdlbnRpbmElMjBsYW5kc2NhcGUlMjBjb3VudHJ5c2lkZXxlbnwxfHx8fDE3NjIxODUwMDV8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Simoca Landscape"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-orange-900/40" />
        </div>
        
        <motion.div 
          className="relative z-10 text-center text-white px-4"
          style={{ opacity, scale }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Badge className="mb-4 bg-orange-500/90 text-white border-0 px-4 py-1">
              🏙️ Tucumán, Argentina
            </Badge>
          </motion.div>
          
          <motion.h1 
            className="mb-6 text-white"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            SIMOCA
          </motion.h1>
          
          <motion.p 
            className="mb-8 text-orange-100 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            "Cuna de la Tradición" - Donde la historia, la música y la gastronomía se encuentran cada sábado
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex gap-4 justify-center"
          >
            <Button variant="outline" className="bg-white/10 backdrop-blur-sm text-white border-white hover:bg-white/20"   onClick={() => window.open('https://youtu.be/bkOA3bgGsp4', '_blank')}>
              Ver Video
            </Button>
          </motion.div>
        </motion.div>

        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-8 h-8 text-white" />
        </motion.div>
      </section>

      {/* Ubicación y Clima */}
      <section className="py-20 px-4" id="inicio">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-8"
          >
            {/* Ubicación */}
            <motion.div variants={fadeInUp}>
              <Card className="p-8 bg-white/80 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 border-0">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-blue-900">Ubicación</h2>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Mountain className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-gray-700">Sur de Tucumán, Argentina</p>
                      <p className="text-sm text-gray-500">27°15'47.1"S 65°21'31.8"W</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Car className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-gray-700">A 50 km de San Miguel de Tucumán</p>
                      <p className="text-sm text-gray-500">1 hora aprox. por RN 38 o RN 157</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mountain className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-gray-700">Altitud: 400–500 m s.n.m.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-gray-700">Región: Circuito Turístico Sur</p>
                      <p className="text-sm text-gray-500">Límites: Leales (N), S. del Estero (E), Graneros (S)</p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Clima */}
            <motion.div variants={fadeInUp}>
              <Card className="p-8 bg-white/80 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 border-0">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg">
                    <Thermometer className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-orange-900">Clima</h2>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Sun className="w-5 h-5 text-orange-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-gray-700">Subtropical con estación seca</p>
                      <p className="text-sm text-gray-500">Media anual: 21°C (Min 13°C - Max 25°C)</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Cloud className="w-5 h-5 text-orange-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-gray-700">Lluvias: octubre a marzo</p>
                      <p className="text-sm text-gray-500">Precipitaciones: &gt;1000 mm anuales</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-orange-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-gray-700">Mejor temporada para visitar</p>
                      <p className="text-sm text-gray-500">Abril a Noviembre (Julio: Feria / Nov: Sulky)</p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Historia */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-amber-600 text-white border-0">
              📜 Historia
            </Badge>
            <h2 className="mb-4 text-gray-900">Raíces y Tradición</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Un destino con más de tres siglos de historia viva
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="p-8 bg-gradient-to-br from-amber-50 to-orange-50 border-0 h-full">
                <h3 className="mb-4 text-amber-900">Origen del Nombre</h3>
                <p className="text-gray-700 mb-4">
                  <strong className="text-amber-800">"Simoca"</strong> proviene del quichua <em>"Shim Mu Kay"</em>, que significa <strong>"lugar de paz y silencio"</strong>.
                </p>
                <div className="space-y-3 text-gray-700">
                  <p className="flex items-start gap-2">
                    <span className="text-amber-600 mt-1">•</span>
                    <span><strong>Pueblos originarios:</strong> Beliches y Simocas (Tonocoté y Lule)</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="text-amber-600 mt-1">•</span>
                    <span><strong>Fundación oficial:</strong> 24 de septiembre de 1859 como "Pueblo de Mercedes"</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="text-amber-600 mt-1">•</span>
                    <span>Recuperó su nombre original posteriormente</span>
                  </p>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="p-8 bg-gradient-to-br from-blue-50 to-sky-50 border-0 h-full">
                <h3 className="mb-4 text-blue-900">Legado Histórico</h3>
                <div className="space-y-3 text-gray-700">
                  <p className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">✦</span>
                    <span>Parte del histórico <strong>corredor comercial</strong> entre el Valle Calchaquí y el Chaco</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">✦</span>
                    <span>Su famosa <strong>feria surgió en el siglo XVII</strong> como punto de intercambio de productos agropecuarios</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">✦</span>
                    <span>Mantiene viva la tradición del <strong>trueque</strong> hasta el día de hoy</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">✦</span>
                    <span>Más de <strong>300 años</strong> de historia ferial ininterrumpida</span>
                  </p>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Cómo Llegar */}
      <section className="py-20 px-4 bg-gradient-to-b from-sky-50 to-white">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-cyan-600 text-white border-0">
              🚗 Acceso
            </Badge>
            <h2 className="mb-4 text-gray-900">Cómo Llegar</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Diferentes opciones para llegar a Simoca desde las principales ciudades
            </p>
          </motion.div>

          <Tabs defaultValue="tucuman" className="max-w-5xl mx-auto">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
              <TabsTrigger value="tucuman">Tucumán</TabsTrigger>
              <TabsTrigger value="buenosaires">Buenos Aires</TabsTrigger>
              <TabsTrigger value="cordoba">Córdoba</TabsTrigger>
              <TabsTrigger value="mendoza">Mendoza</TabsTrigger>
              <TabsTrigger value="bariloche">Bariloche</TabsTrigger>
            </TabsList>
            
            <TabsContent value="tucuman">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <Card className="p-8 border-0 bg-white/80 backdrop-blur-sm">
                  <h3 className="mb-6 text-cyan-900">Desde San Miguel de Tucumán</h3>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-blue-100 rounded-lg">
                        <Car className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-800 mb-2"><strong>En auto particular</strong></p>
                        <p className="text-gray-600">50-65 km (1 hora aprox.)</p>
                        <p className="text-sm text-gray-500">Vía RN 38 o RN 157</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-green-100 rounded-lg">
                        <span className="text-2xl">🚌</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-800 mb-2"><strong>Transporte público</strong></p>
                        <p className="text-gray-600">Empresas: Tradio y El Simoqueño</p>
                        <p className="text-sm text-gray-500">Salidas regulares desde terminal</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </TabsContent>
            
            <TabsContent value="buenosaires">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <Card className="p-8 border-0 bg-white/80 backdrop-blur-sm">
                  <h3 className="mb-6 text-cyan-900">Desde Buenos Aires</h3>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-blue-100 rounded-lg">
                        <span className="text-2xl">✈️</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-800 mb-2"><strong>Opción recomendada: Avión + traslado</strong></p>
                        <p className="text-gray-600">Ezeiza/Aeroparque → Aeropuerto de Tucumán (2 h)</p>
                        <p className="text-sm text-gray-500">Luego transfer + colectivo a Simoca (1 h 30 min)</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-green-100 rounded-lg">
                        <span className="text-2xl">🚌</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-800 mb-2"><strong>Ómnibus de larga distancia</strong></p>
                        <p className="text-gray-600">1.300 km (16-18 horas)</p>
                        <p className="text-sm text-gray-500">Por Ruta Nacional 38</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </TabsContent>
            
            <TabsContent value="cordoba">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <Card className="p-8 border-0 bg-white/80 backdrop-blur-sm">
                  <h3 className="mb-6 text-cyan-900">Desde Córdoba</h3>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-blue-100 rounded-lg">
                        <span className="text-2xl">✈️</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-800 mb-2"><strong>Vuelo directo + traslado</strong></p>
                        <p className="text-gray-600">1 hora de vuelo + 1 hora terrestre</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-green-100 rounded-lg">
                        <span className="text-2xl">🚌</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-800 mb-2"><strong>Por carretera</strong></p>
                        <p className="text-gray-600">565 km (~7 horas)</p>
                        <p className="text-sm text-gray-500">Por Ruta Nacional 157</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </TabsContent>
            
            <TabsContent value="mendoza">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <Card className="p-8 border-0 bg-white/80 backdrop-blur-sm">
                  <h3 className="mb-6 text-cyan-900">Desde Mendoza</h3>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-blue-100 rounded-lg">
                        <span className="text-2xl">✈️</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-800 mb-2"><strong>Vuelo a Tucumán + traslado</strong></p>
                        <p className="text-gray-600">Opción más rápida y cómoda</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-green-100 rounded-lg">
                        <span className="text-2xl">🚌</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-800 mb-2"><strong>Ómnibus</strong></p>
                        <p className="text-gray-600">912 km (~11 horas)</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </TabsContent>
            
            <TabsContent value="bariloche">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <Card className="p-8 border-0 bg-white/80 backdrop-blur-sm">
                  <h3 className="mb-6 text-cyan-900">Desde Bariloche</h3>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-blue-100 rounded-lg">
                        <span className="text-2xl">✈️</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-800 mb-2"><strong>Vuelo con escalas</strong></p>
                        <p className="text-gray-600">Vía Buenos Aires o Córdoba</p>
                        <p className="text-sm text-gray-500">Opción recomendada por distancia</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-amber-100 rounded-lg">
                        <span className="text-2xl">🚌</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-800 mb-2"><strong>Ómnibus (viaje largo)</strong></p>
                        <p className="text-gray-600">~2.100 km (~28 horas)</p>
                        <p className="text-sm text-gray-500">Solo para viajeros experimentados</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </TabsContent>
          </Tabs>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12"
          >
            <Card className="p-6 bg-cyan-50 border-cyan-200">
              <p className="text-gray-700 text-center">
                <strong className="text-cyan-800">📍 Aeropuerto:</strong> Aeropuerto Internacional Teniente Benjamín Matienzo (Tucumán) - 50 km de Simoca
              </p>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Atractivos Turísticos */}
      <section className="py-20 px-4 bg-gradient-to-b from-orange-50 to-sky-50" id="atractivos">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-orange-500 text-white border-0">
              🎡 Experiencias Únicas
            </Badge>
            <h2 className="mb-4 text-gray-900">Principales Atractivos</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Descubre la riqueza cultural y tradicional de Simoca
            </p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-6"
          >
            {atractivos.map((atractivo, index) => (
              <motion.div
                key={atractivo.title}
                variants={fadeInUp}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
              >
                <Card className="p-6 h-full bg-white hover:shadow-2xl transition-all duration-300 border-0 overflow-hidden relative">
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${atractivo.color} opacity-10 rounded-full -mr-16 -mt-16`} />
                  <div className="relative">
                    <div className={`inline-flex p-3 bg-gradient-to-br ${atractivo.color} rounded-lg mb-4`}>
                      <atractivo.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="mb-3 text-gray-900">{atractivo.title}</h3>
                    <p className="text-gray-600">{atractivo.description}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Galería de Imágenes */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-16 grid md:grid-cols-3 gap-6"
          >
            {[
              { src: "https://images.unsplash.com/photo-1702390563333-969c6b9fa566?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMG1hcmtldCUyMGZhaXJ8ZW58MXx8fHwxNzYyMTg1MDA1fDA&ixlib=rb-4.1.0&q=80&w=1080", alt: "Feria de Simoca" },
              { src: "https://images.unsplash.com/photo-1710144095903-446a3887ba85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3JzZSUyMGNhcnJpYWdlJTIwc3Vsa3l8ZW58MXx8fHwxNzYyMTg1MDA1fDA&ixlib=rb-4.1.0&q=80&w=1080", alt: "Sulky tradicional" },
              { src: "https://images.unsplash.com/photo-1561459523-b1f358bcd9d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvbmlhbCUyMGNodXJjaCUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NjIxODUwMDZ8MA&ixlib=rb-4.1.0&q=80&w=1080", alt: "Iglesia La Merced" }
            ].map((img, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="relative overflow-hidden rounded-xl shadow-lg aspect-[4/3]"
              >
                <ImageWithFallback
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-4">
                  <p className="text-white">{img.alt}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Gastronomía */}
      <section className="py-20 px-4" id="gastronomía">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-green-600 text-white border-0">
              🥘 Sabores Auténticos
            </Badge>
            <h2 className="mb-4 text-gray-900">Gastronomía Típica</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Degusta los sabores tradicionales de la región
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]"
            >
              <ImageWithFallback
                key={gastronomia[selectedPlato].image}
                src={gastronomia[selectedPlato].image}
                alt={gastronomia[selectedPlato].name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <h3 className="mb-2 text-white">{gastronomia[selectedPlato].name}</h3>
                <p className="text-white/90 text-sm">{gastronomia[selectedPlato].description}</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              {gastronomia.map((plato, index) => (
                <motion.div
                  key={plato.name}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setSelectedPlato(index)}
                >
                  <Card className={`p-5 cursor-pointer transition-all duration-300 overflow-hidden relative group ${
                    selectedPlato === index 
                      ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-xl scale-105' 
                      : 'bg-white hover:shadow-lg hover:border-green-300'
                  }`}>
                    <div className="flex items-center gap-4 relative z-10">
                      <div className={`text-4xl transition-transform duration-300 ${
                        selectedPlato === index ? 'scale-110' : 'group-hover:scale-110'
                      }`}>
                        {plato.emoji}
                      </div>
                      <div className="flex-1">
                        <p className={`transition-colors ${
                          selectedPlato === index ? 'text-white' : 'text-gray-800 group-hover:text-green-700'
                        }`}>
                          {plato.name}
                        </p>
                        {selectedPlato === index && (
                          <motion.p 
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="text-white/90 text-sm mt-1"
                          >
                            Seleccionado
                          </motion.p>
                        )}
                      </div>
                      {selectedPlato === index && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-3 h-3 bg-white rounded-full"
                        />
                      )}
                    </div>
                    {selectedPlato !== index && (
                      <div className="absolute inset-0 bg-gradient-to-r from-green-50 to-emerald-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    )}
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Alojamiento */}
      <section className="py-20 px-4 bg-gradient-to-b from-sky-50 to-white" id="alojamiento">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-blue-600 text-white border-0">
              🏨 Hospedaje
            </Badge>
            <h2 className="mb-4 text-gray-900">Alojamiento y Servicios</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Opciones cómodas para tu estadía en Simoca
            </p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {alojamientos.map((hotel) => (
              <motion.div
                key={hotel.name}
                variants={fadeInUp}
                whileHover={{ y: -5 }}
              >
                <Card 
                  className="bg-white hover:shadow-xl transition-all duration-300 border-0 h-full overflow-hidden cursor-pointer group"
                  onClick={() => setSelectedHotel(hotel)}
                >
                  <div className="relative h-48 overflow-hidden">
                    <ImageWithFallback
                      src={hotel.image}
                      alt={hotel.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-3 left-3 flex gap-1">
                      {Array.from({ length: hotel.stars }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-orange-400 text-orange-400" />
                      ))}
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="text-gray-900 group-hover:text-blue-600 transition-colors">{hotel.name}</h3>
                    <p className="text-sm text-gray-500 mt-1">Click para más información</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12"
          >
            <Card className="p-8 bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-0">
              <h3 className="mb-4 text-white">Infraestructura y Servicios</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <p className="opacity-90">✓ Agua potable (95% cobertura)</p>
                  <p className="opacity-90">✓ Electricidad completa</p>
                  <p className="opacity-90">✓ Cloacas (33% cobertura)</p>
                </div>
                <div>
                  <p className="opacity-90">✓ Hospital local equipado</p>
                  <p className="opacity-90">✓ Estación policial</p>
                  <p className="opacity-90">✓ Centros de salud</p>
                </div>
                <div>
                  <p className="opacity-90">✓ Transporte urbano regular</p>
                  <p className="opacity-90">✓ Terminal de ómnibus</p>
                  <p className="opacity-90">✓ Conectividad RN 38 y 157</p>
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8"
          >
            <Card className="p-6 bg-amber-50 border-amber-200">
              <p className="text-gray-700 text-center">
                <strong className="text-amber-800">Dato útil:</strong> La mayoría de turistas se hospedan en San Miguel de Tucumán (a 1 hora) y visitan Simoca por el día, especialmente los sábados para disfrutar de la famosa feria.
              </p>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Modal de Detalles del Hotel */}
      <Dialog open={!!selectedHotel} onOpenChange={() => setSelectedHotel(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedHotel && (
            <>
              <DialogHeader>
                <div className="relative h-64 -mx-6 -mt-6 mb-4">
                  <ImageWithFallback
                    src={selectedHotel.image}
                    alt={selectedHotel.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <div className="flex gap-1 mb-2">
                      {Array.from({ length: selectedHotel.stars }).map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-orange-400 text-orange-400" />
                      ))}
                    </div>
                    <DialogTitle className="text-white text-2xl">{selectedHotel.name}</DialogTitle>
                  </div>
                </div>
              </DialogHeader>

              <div className="space-y-6">
                <DialogDescription className="text-gray-700">
                  {selectedHotel.description}
                </DialogDescription>

                {/* Información de Contacto */}
                <div className="space-y-3">
                  <h4 className="text-gray-900">Información de Contacto</h4>
                  
                  <div className="flex items-center gap-3 text-gray-700">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Phone className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Teléfono</p>
                      <p>{selectedHotel.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-gray-700">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <Mail className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <p>{selectedHotel.email}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-gray-700">
                    <div className="p-2 bg-orange-100 rounded-lg">
                      <MapPin className="w-5 h-5 text-orange-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Dirección</p>
                      <p>{selectedHotel.address}</p>
                    </div>
                  </div>
                </div>

                {/* Servicios */}
                <div>
                  <h4 className="mb-3 text-gray-900">Servicios e Instalaciones</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {selectedHotel.services.map((service: string, index: number) => (
                      <div key={index} className="flex items-center gap-2 text-gray-700">
                        <div className="w-2 h-2 bg-blue-600 rounded-full" />
                        <span className="text-sm">{service}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Botones de Acción */}
                <div className="flex gap-3 pt-4">
                  <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white">
                    <Phone className="w-4 h-4 mr-2" />
                    Llamar
                  </Button>
                  <Button className="flex-1 bg-green-600 hover:bg-green-700 text-white">
                    <Mail className="w-4 h-4 mr-2" />
                    Enviar Email
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>



      {/* Entorno Natural Detallado */}
      <section className="py-20 px-4 bg-gradient-to-b from-white to-green-50">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-green-600 text-white border-0">
              🌿 Naturaleza
            </Badge>
            <h2 className="mb-4 text-gray-900">Entorno Natural</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Biodiversidad y paisajes únicos de la llanura tucumana
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="p-8 bg-white border-0 h-full">
                <h3 className="mb-6 text-green-900">Geografía y Vegetación</h3>
                <div className="space-y-4 text-gray-700">
                  <div className="flex items-start gap-3">
                    <Mountain className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-800">Relieve</p>
                      <p className="text-sm">Llanura tucumana con suaves ondulaciones</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Leaf className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-800">Flora</p>
                      <p className="text-sm">Transición entre Chaco Seco y Yungas: quebracho, algarrobo, mistol, tala y vinal</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Cloud className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-800">Ríos</p>
                      <p className="text-sm">Río Marapa y canales de riego tradicionales</p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="p-8 bg-white border-0 h-full">
                <h3 className="mb-6 text-green-900">Fauna y Agricultura</h3>
                <div className="space-y-4 text-gray-700">
                  <div className="flex items-start gap-3">
                    <Camera className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-800">Fauna Local</p>
                      <p className="text-sm">Puma, tatú carreta, corzuela, charata y martineta</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Leaf className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-800">Agricultura</p>
                      <p className="text-sm">Campos de caña de azúcar, cítricos y batata</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Sun className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-800">Ecoturismo</p>
                      <p className="text-sm">Ideal para fotografía rural, observación de aves y agroturismo</p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8"
          >
            <motion.div variants={fadeInUp}>
              <Card className="p-8 text-center bg-white hover:shadow-2xl transition-all duration-300 border-0">
                <Users className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="mb-2 text-gray-900">36,973</h3>
                <p className="text-gray-600">Habitantes</p>
                <p className="text-sm text-gray-500 mt-2">Censo 2022</p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="p-8 text-center bg-white hover:shadow-2xl transition-all duration-300 border-0">
                <Mountain className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="mb-2 text-gray-900">328 m</h3>
                <p className="text-gray-600">Altitud media</p>
                <p className="text-sm text-gray-500 mt-2">Nivel del mar</p>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="p-8 text-center bg-white hover:shadow-2xl transition-all duration-300 border-0">
                <Camera className="w-12 h-12 text-orange-600 mx-auto mb-4" />
                <h3 className="mb-2 text-gray-900">Fotografía</h3>
                <p className="text-gray-600">Atardeceres únicos</p>
                <p className="text-sm text-gray-500 mt-2">Paisajes rurales ideales</p>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Proyectos Turísticos */}
      <section className="py-20 px-4 bg-gradient-to-b from-white to-blue-50">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-blue-600 text-white border-0">
              🚀 Futuro
            </Badge>
            <h2 className="mb-4 text-gray-900">Planes y Proyectos</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Desarrollo sostenible para fortalecer el turismo local
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="p-8 bg-white border-l-4 border-green-500 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-6 h-6 text-green-600" />
                  <h3 className="text-green-900">Corto Plazo</h3>
                </div>
                <p className="text-sm text-gray-500 mb-4">Próximo año</p>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">✓</span>
                    <span>Señalética bilingüe en predio ferial</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">✓</span>
                    <span>Instalación de sanitarios y circuitos señalizados</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">✓</span>
                    <span>Capacitación en atención al turista</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">✓</span>
                    <span>Circuito oficial de paseo en sulky</span>
                  </li>
                </ul>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="p-8 bg-white border-l-4 border-blue-500 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <Calendar className="w-6 h-6 text-blue-600" />
                  <h3 className="text-blue-900">Mediano Plazo</h3>
                </div>
                <p className="text-sm text-gray-500 mb-4">2-4 años</p>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">✓</span>
                    <span>"Ruta del Dulce y la Batata" con visitas guiadas</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">✓</span>
                    <span>Hostería municipal y red de alojamientos rurales</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">✓</span>
                    <span>Incentivos para posadas y camping municipal</span>
                  </li>
                </ul>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Card className="p-8 bg-white border-l-4 border-purple-500 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <Star className="w-6 h-6 text-purple-600" />
                  <h3 className="text-purple-900">Largo Plazo</h3>
                </div>
                <p className="text-sm text-gray-500 mb-4">5-8 años</p>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 mt-1">✓</span>
                    <span>Marca turística "Simoca, Cuna de la Tradición"</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 mt-1">✓</span>
                    <span>Alianzas regionales (Monteros, Concepción, Graneros)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 mt-1">✓</span>
                    <span>Certificación "Artesanía Simoqueña"</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-600 mt-1">✓</span>
                    <span>Mejora de conectividad vial e internet</span>
                  </li>
                </ul>
              </Card>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-12"
          >
            <Card className="p-8 bg-gradient-to-r from-green-500 to-emerald-600 text-white border-0">
              <h3 className="mb-4 text-white">🌱 Sostenibilidad y Adaptación Climática</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <p className="opacity-90">✓ Techados ventilados en la feria</p>
                  <p className="opacity-90">✓ Eventos en horarios frescos</p>
                  <p className="opacity-90">✓ Mejora de drenaje urbano y acequias históricas</p>
                </div>
                <div className="space-y-2">
                  <p className="opacity-90">✓ Uso de vegetación nativa para reducir riego</p>
                  <p className="opacity-90">✓ Promoción del turismo responsable</p>
                  <p className="opacity-90">✓ Turismo comunitario sostenible</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Landscape Banner */}
      <section className="relative h-96 overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1651445817916-9f0dc8478d21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW5zZXQlMjBydXJhbCUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjIxODUwMDZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Simoca Sunset"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center text-white px-4"
          >
            <h2 className="mb-4 text-white">Viví la Tradición Tucumana</h2>
            <p className="mb-8 max-w-2xl mx-auto text-orange-100">
              "Simoca, donde la tradición sigue viva"
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Palmtree className="w-6 h-6 text-orange-500" />
                <span>Simoca Turismo</span>
              </div>
              <p className="text-gray-400 text-sm">
                Descubre la cuna de la tradición en el corazón de Tucumán
              </p>
            </div>
            <div>
              <h3 className="mb-4 text-white">Enlaces Útiles</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#inicio" className="hover:text-orange-500 transition-colors">Inicio</a></li>
                <li><a href="#atractivos" className="hover:text-orange-500 transition-colors">Atractivos</a></li>
                <li><a href="#gastronomía" className="hover:text-orange-500 transition-colors">Gastronomía</a></li>
                <li><a href="#alojamiento" className="hover:text-orange-500 transition-colors">Alojamiento</a></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-white">Información</h3>
              <p className="text-sm text-gray-400">
                📍 Simoca, Tucumán, Argentina<br />
                🌐 Circuito Sur de Tucumán<br />
                📅 Feria: Todos los sábados<br />
                🏛️ Municipalidad: www.simoca.gob.ar<br />
                ✈️ Aeropuerto más cercano: Tucumán (50 km)
              </p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center">
            <p className="text-sm text-gray-400 mb-2">© 2025 Simoca Turismo. Todos los derechos reservados.</p>
            <p className="text-xs text-gray-500 italic">"Simoca, donde la tradición sigue viva" - Cuna del Sulky y la identidad tucumana</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
