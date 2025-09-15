import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Building, Ruler, Calculator } from "lucide-react"

export function ServicesOverview() {
  const services = [
    {
      icon: MapPin,
      title: "Land Surveying",
      description: "Precise boundary surveys, topographic mapping, and cadastral surveys for all property types.",
      image: "/land-surveying-equipment.jpg",
    },
    {
      icon: Building,
      title: "Construction Services",
      description: "Complete construction management from planning to execution with quality assurance.",
      image: "/construction-site-management.jpg",
    },
    {
      icon: Ruler,
      title: "Engineering Design",
      description: "Structural design, site planning, and engineering solutions for complex projects.",
      image: "/engineering-blueprints.jpg",
    },
    {
      icon: Calculator,
      title: "Project Consultation",
      description: "Expert advice on feasibility studies, cost estimation, and project planning.",
      image: "/consultation-meeting.jpg",
    },
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ankrah Ato Consult provides comprehensive land surveying and construction services with precision,
            reliability, and professional excellence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 bg-white">
              <CardContent className="p-6">
                <div className="mb-4">
                  <img
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                  <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center group-hover:bg-emerald-600 transition-colors">
                    <service.icon className="w-6 h-6 text-emerald-600 group-hover:text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
