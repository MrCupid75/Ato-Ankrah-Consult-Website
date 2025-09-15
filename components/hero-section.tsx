import { Button } from "@/components/ui/button"
import { ArrowRight, MapPin, Building, Ruler } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-muted/50 to-background">
      {/* Background Image Placeholder */}
      <div className="absolute inset-0 z-0">
        <img
          src="/professional-surveying-team-at-work.jpg"
          alt="Professional surveying team at work"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-background/40" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-space-grotesk font-bold text-4xl sm:text-5xl lg:text-6xl text-foreground mb-6 text-balance">
            Professional Land Surveying & Construction Services
          </h1>
          <p className="text-xl sm:text-2xl text-muted-foreground mb-8 text-pretty max-w-3xl mx-auto">
            Ankrah Ato Consult delivers precision geospatial solutions and expert construction management across Africa
            with cutting-edge technology and decades of experience.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/contact">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/projects">
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              >
                View Our Work
              </Button>
            </Link>
          </div>

          {/* Key Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <MapPin className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-space-grotesk font-semibold text-lg mb-2">Land Surveying</h3>
              <p className="text-muted-foreground">
                Precise topographic and boundary surveys using advanced GPS and drone technology.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Building className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-space-grotesk font-semibold text-lg mb-2">Construction Management</h3>
              <p className="text-muted-foreground">
                End-to-end project management from planning to completion with quality assurance.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Ruler className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-space-grotesk font-semibold text-lg mb-2">Geospatial Solutions</h3>
              <p className="text-muted-foreground">
                Comprehensive mapping and spatial analysis for informed decision-making.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
