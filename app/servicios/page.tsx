import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Monitor, Wrench, Shield, Cloud, Network, HardDrive, Smartphone, Settings, CheckCircle } from "lucide-react"

export default function ServiciosPage() {
  const servicios = [
    {
      icon: Monitor,
      title: "Mantenimiento Preventivo",
      description: "Mantenimiento regular de equipos y sistemas para prevenir fallas",
      features: [
        "Limpieza y optimización de equipos",
        "Actualización de software y drivers",
        "Monitoreo de rendimiento",
        "Reportes mensuales de estado",
      ],
    },
    {
      icon: Wrench,
      title: "Soporte Técnico Remoto",
      description: "Resolución rápida de problemas técnicos a distancia",
      features: [
        "Asistencia remota inmediata",
        "Resolución de problemas de software",
        "Configuración de aplicaciones",
        "Soporte de usuarios finales",
      ],
    },
    {
      icon: Shield,
      title: "Seguridad y Respaldos",
      description: "Protección integral de datos y sistemas empresariales",
      features: [
        "Configuración de antivirus empresarial",
        "Respaldos automáticos programados",
        "Recuperación ante desastres",
        "Auditorías de seguridad",
      ],
    },
    {
      icon: Network,
      title: "Administración de Redes",
      description: "Gestión y optimización de infraestructura de red",
      features: [
        "Configuración de routers y switches",
        "Monitoreo de red 24/7",
        "Optimización de ancho de banda",
        "Resolución de problemas de conectividad",
      ],
    },
    {
      icon: Cloud,
      title: "Migración a la Nube",
      description: "Transición segura hacia soluciones cloud",
      features: [
        "Evaluación de necesidades cloud",
        "Migración de datos y aplicaciones",
        "Configuración de servicios cloud",
        "Capacitación de usuarios",
      ],
    },
    {
      icon: HardDrive,
      title: "Gestión de Servidores",
      description: "Administración completa de servidores empresariales",
      features: [
        "Instalación y configuración",
        "Monitoreo de rendimiento",
        "Actualizaciones de seguridad",
        "Optimización de recursos",
      ],
    },
    {
      icon: Smartphone,
      title: "Soporte de Dispositivos Móviles",
      description: "Gestión de dispositivos móviles empresariales",
      features: [
        "Configuración de dispositivos",
        "Políticas de seguridad móvil",
        "Gestión de aplicaciones",
        "Soporte técnico móvil",
      ],
    },
    {
      icon: Settings,
      title: "Consultoría IT",
      description: "Asesoramiento estratégico en tecnología",
      features: [
        "Evaluación de infraestructura actual",
        "Planificación de upgrades",
        "Recomendaciones de tecnología",
        "Análisis costo-beneficio",
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Header */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-card-foreground mb-6">Nuestros Servicios</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Ofrecemos una gama completa de servicios de IT diseñados para mantener tu empresa funcionando sin
            interrupciones. Desde mantenimiento preventivo hasta consultoría estratégica.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {servicios.map((servicio, index) => {
              const IconComponent = servicio.icon
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow border-border">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <IconComponent className="h-8 w-8 text-primary" />
                      <CardTitle className="text-card-foreground">{servicio.title}</CardTitle>
                    </div>
                    <CardDescription className="text-base">{servicio.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {servicio.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-card-foreground mb-6">Planes Flexibles</h2>
          <p className="text-muted-foreground mb-8">
            Ofrecemos planes mensuales y por proyecto adaptados a las necesidades de tu empresa
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-2 border-primary">
              <CardHeader>
                <CardTitle className="text-2xl">Plan Mensual</CardTitle>
                <CardDescription>Soporte continuo para tu empresa</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-3xl font-bold text-primary">Desde $299/mes</div>
                <ul className="space-y-2 text-left">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Soporte técnico ilimitado</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Mantenimiento preventivo mensual</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Monitoreo 24/7</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Respaldos automáticos</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Por Proyecto</CardTitle>
                <CardDescription>Servicios específicos según necesidad</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-3xl font-bold text-primary">Cotización</div>
                <ul className="space-y-2 text-left">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Migración a la nube</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Instalación de servidores</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Auditorías de seguridad</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Consultoría especializada</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
          <div className="mt-8">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
              <Link href="/nosotros#contacto">Solicitar Cotización</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-muted-foreground">© 2024 TechSupport Pro. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  )
}
