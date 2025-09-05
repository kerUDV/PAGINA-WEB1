import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Monitor, Shield, Wrench, Users, Clock } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Soporte IT Profesional para tu Empresa
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty">
            Ofrecemos servicios de mantenimiento y soporte técnico especializado para empresas que no cuentan con un
            departamento de IT interno. Confiabilidad y expertise a tu alcance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
              <Link href="/servicios">Ver Servicios</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/nosotros#contacto">Contactar Ahora</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-card-foreground mb-12">
            ¿Por qué elegir TechSupport Pro?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border">
              <CardHeader>
                <Shield className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-card-foreground">Confiabilidad</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Más de 5 años de experiencia brindando soporte técnico confiable a empresas de diversos sectores.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader>
                <Clock className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-card-foreground">Disponibilidad</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Soporte técnico disponible cuando lo necesites, con tiempos de respuesta rápidos y eficientes.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader>
                <Users className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-card-foreground">Personalizado</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Soluciones adaptadas a las necesidades específicas de tu empresa y presupuesto.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">Nuestros Servicios Principales</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Monitor className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Mantenimiento Preventivo</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Mantenimiento regular de equipos y sistemas para prevenir fallas y optimizar el rendimiento.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Wrench className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Soporte Técnico</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Resolución rápida de problemas técnicos y asistencia remota para mantener tu empresa operativa.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Shield className="h-8 w-8 text-primary mb-2" />
                <CardTitle>Seguridad IT</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Implementación de medidas de seguridad y respaldo para proteger la información de tu empresa.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
          <div className="text-center mt-8">
            <Button asChild variant="outline" size="lg">
              <Link href="/servicios">Ver Todos los Servicios</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">¿Listo para mejorar tu infraestructura IT?</h2>
          <p className="text-xl mb-8 opacity-90">
            Contáctanos hoy mismo para una consulta gratuita y descubre cómo podemos ayudar a tu empresa.
          </p>
          <Button asChild size="lg" variant="secondary">
            <Link href="/nosotros#contacto">Solicitar Consulta Gratuita</Link>
          </Button>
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
