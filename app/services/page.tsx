import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Building, Ruler, Compass, Mountain, Home, Zap, Shield } from "lucide-react"

export default function ServicesPage() {
  const services = [
    {
      icon: MapPin,
      title: "Topographic Surveying",
      description:
        "Detailed mapping of land features, elevations, and natural boundaries using advanced GPS and total station technology.",
      features: ["Contour mapping", "Elevation certificates", "Boundary determination", "Digital terrain models"],
    },
    {
      icon: Building,
      title: "Construction Layout",
      description: "Precise positioning and staking of building foundations, utilities, and infrastructure projects.",
      features: ["Foundation layout", "Utility marking", "Grade staking", "As-built surveys"],
    },
    {
      icon: Ruler,
      title: "Boundary Surveying",
      description: "Legal property boundary determination and documentation for land ownership and development.",
      features: ["Property line surveys", "Easement surveys", "Subdivision platting", "Legal descriptions"],
    },
    {
      icon: Compass,
      title: "Geodetic Surveying",
      description: "High-precision surveying for large-scale projects using satellite positioning systems.",
      features: ["GPS control networks", "Coordinate systems", "Datum transformations", "Precision positioning"],
    },
    {
      icon: Mountain,
      title: "Mining Surveys",
      description: "Specialized surveying services for mining operations and mineral exploration projects.",
      features: ["Mine planning", "Volume calculations", "Stockpile surveys", "Underground mapping"],
    },
    {
      icon: Home,
      title: "Residential Surveys",
      description: "Comprehensive surveying services for residential properties and developments.",
      features: ["Mortgage surveys", "ALTA surveys", "Plot plans", "Fence line surveys"],
    },
  ]

  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-secondary/5 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-space-grotesk font-bold text-foreground mb-6 text-balance">
              Our Services
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Comprehensive surveying and construction services tailored to meet your project needs
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="h-full hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <service.icon className="w-12 h-12 text-primary mb-4" />
                  <CardTitle className="text-xl font-space-grotesk">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm">
                        <div className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-space-grotesk font-bold text-foreground mb-4">
              Why Choose Ankrah Ato Consult?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We combine traditional expertise with modern technology to deliver exceptional results
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <Zap className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-space-grotesk font-bold mb-2">Fast Turnaround</h3>
              <p className="text-muted-foreground">Quick project completion without compromising quality</p>
            </div>
            <div className="text-center">
              <Shield className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-space-grotesk font-bold mb-2">Licensed & Insured</h3>
              <p className="text-muted-foreground">Fully licensed professionals with comprehensive insurance</p>
            </div>
            <div className="text-center">
              <Compass className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-space-grotesk font-bold mb-2">Advanced Technology</h3>
              <p className="text-muted-foreground">Latest GPS, drone, and surveying equipment</p>
            </div>
            <div className="text-center">
              <Building className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-space-grotesk font-bold mb-2">Proven Experience</h3>
              <p className="text-muted-foreground">Decades of experience across diverse projects</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary rounded-2xl p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-space-grotesk font-bold text-primary-foreground mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Contact us today for a free consultation and detailed project quote
            </p>
            <Button variant="secondary" size="lg" className="bg-background text-foreground hover:bg-background/90">
              Get Free Quote
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
