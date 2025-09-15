import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin, Calendar } from "lucide-react";
import Link from "next/link";

export function FeaturedProjects() {
  const projects = [
    {
      title: "Residential Estate Survey - East Legon",
      description:
        "Comprehensive boundary survey and subdivision planning for 50-acre residential development.",
      image: "/residential-estate-survey.jpg",
      location: "East Legon, Accra",
      date: "2024",
      category: "Land Surveying",
    },
    {
      title: "Commercial Complex Construction",
      description:
        "Complete construction management for modern office complex with parking facilities.",
      image: "/commercial-construction.jpg",
      location: "Airport City, Accra",
      date: "2023",
      category: "Construction",
    },
    {
      title: "Government Infrastructure Survey",
      description:
        "Topographic survey and engineering design for new government administrative building.",
      image: "/government-building-survey.jpg",
      location: "Kumasi, Ashanti Region",
      date: "2024",
      category: "Engineering",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Showcasing our expertise through successful project deliveries
            across various sectors
          </p>
        </div>

        {/* <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {projects.map((project, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
              <div className="relative">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-emerald-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {project.category}
                  </span>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <MapPin className="w-4 h-4 mr-2" />
                  {project.location}
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <Calendar className="w-4 h-4 mr-2" />
                  {project.date}
                </div>
              </CardContent>
            </Card>
          ))}
        </div> */}

        <div className="text-center">
          <Link href="/projects">
            <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700">
              View All Projects
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
