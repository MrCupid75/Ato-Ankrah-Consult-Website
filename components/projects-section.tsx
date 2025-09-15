import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Calendar, MapPin } from "lucide-react"

const projects = [
  {
    title: "Lagos Commercial Complex",
    location: "Lagos, Nigeria",
    year: "2024",
    category: "Commercial",
    description:
      "Complete surveying and construction management for a 50,000 sq ft commercial complex including topographic surveys, boundary determination, and construction layout.",
    image: "/modern-commercial-building-construction-site.jpg",
    tags: ["Topographic Survey", "Construction Management", "GPS Mapping"],
  },
  {
    title: "Accra Residential Development",
    location: "Accra, Ghana",
    year: "2023",
    category: "Residential",
    description:
      "Large-scale residential development project involving subdivision planning, utility mapping, and environmental compliance surveys.",
    image: "/residential-housing-development-aerial-view.jpg",
    tags: ["Subdivision Planning", "Utility Mapping", "Environmental Survey"],
  },
  {
    title: "Nairobi Infrastructure Project",
    location: "Nairobi, Kenya",
    year: "2023",
    category: "Infrastructure",
    description:
      "Major infrastructure development including road construction, drainage systems, and public utilities with comprehensive GIS mapping.",
    image: "/road-construction-and-infrastructure-development.jpg",
    tags: ["Infrastructure", "GIS Mapping", "Road Construction"],
  },
  {
    title: "Cape Town Mining Survey",
    location: "Cape Town, South Africa",
    year: "2022",
    category: "Mining",
    description:
      "Precision mining surveys including volume calculations, environmental monitoring, and safety compliance assessments.",
    image: "/mining-site-with-surveying-equipment.jpg",
    tags: ["Mining Survey", "Volume Calculation", "Environmental Monitoring"],
  },
]

export function ProjectsSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-space-grotesk font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">
            Featured Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Showcasing our expertise across diverse projects throughout Africa, from commercial developments to
            infrastructure and mining operations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="overflow-hidden bg-card border-border hover:shadow-lg transition-shadow duration-300"
            >
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                    {project.category}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {project.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {project.year}
                  </div>
                </div>
                <h3 className="font-space-grotesk font-semibold text-xl mb-3">{project.title}</h3>
                <p className="text-muted-foreground mb-4 text-pretty">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <Badge key={tagIndex} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <Button
                  variant="outline"
                  className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                >
                  View Project Details
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            View All Projects
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  )
}
