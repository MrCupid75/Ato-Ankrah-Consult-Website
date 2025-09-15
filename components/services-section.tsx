import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Building, Compass, Mountain, Satellite, Calculator, ArrowRight } from "lucide-react"

const services = [
  {
    icon: MapPin,
    title: "Topographic Surveying",
    description: "Detailed elevation mapping and contour analysis for construction and development projects.",
    features: ["3D Terrain Modeling", "Contour Mapping", "Elevation Certificates"],
  },
  {
    icon: Compass,
    title: "Boundary Surveying",
    description: "Precise property line determination and legal boundary establishment.",
    features: ["Property Line Surveys", "Easement Mapping", "Legal Descriptions"],
  },
  {
    icon: Building,
    title: "Construction Layout",
    description: "Accurate positioning and staking for building foundations and infrastructure.",
    features: ["Foundation Staking", "Grade Checking", "As-Built Surveys"],
  },
  {
    icon: Satellite,
    title: "GPS & GIS Services",
    description: "Advanced positioning systems and geographic information system solutions.",
    features: ["GPS Control Networks", "GIS Database Creation", "Spatial Analysis"],
  },
  {
    icon: Mountain,
    title: "Environmental Surveys",
    description: "Specialized surveys for environmental compliance and impact assessment.",
    features: ["Wetland Delineation", "Flood Plain Mapping", "Environmental Monitoring"],
  },
  {
    icon: Calculator,
    title: "Engineering Support",
    description: "Technical surveying support for engineering and architectural projects.",
    features: ["Volume Calculations", "Cross-Section Surveys", "Monitoring Surveys"],
  },
]

export function ServicesSection() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-space-grotesk font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">
            Our Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Comprehensive surveying and construction services tailored to meet your project requirements with precision
            and reliability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <Card key={index} className="bg-card hover:shadow-lg transition-shadow duration-300 border-border">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <IconComponent className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="font-space-grotesk text-xl">{service.title}</CardTitle>
                  <CardDescription className="text-muted-foreground">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant="outline"
                    className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                  >
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
