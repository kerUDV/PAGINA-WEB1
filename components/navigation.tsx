"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Monitor } from "lucide-react"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-background border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Monitor className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-foreground">TechSupport Pro</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-foreground hover:text-primary transition-colors">
              Inicio
            </Link>
            <Link href="/servicios" className="text-foreground hover:text-primary transition-colors">
              Servicios
            </Link>
            <Link href="/nosotros" className="text-foreground hover:text-primary transition-colors">
              Nosotros
            </Link>
            <Button asChild className="bg-primary hover:bg-primary/90">
              <Link href="/nosotros#contacto">Contactar</Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-card">
              <Link
                href="/"
                className="block px-3 py-2 text-card-foreground hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Inicio
              </Link>
              <Link
                href="/servicios"
                className="block px-3 py-2 text-card-foreground hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Servicios
              </Link>
              <Link
                href="/nosotros"
                className="block px-3 py-2 text-card-foreground hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Nosotros
              </Link>
              <Button asChild className="w-full mt-2">
                <Link href="/nosotros#contacto" onClick={() => setIsOpen(false)}>
                  Contactar
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
