import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Calendar, Users } from "lucide-react";

export default function ProjectsPage() {
  const projects = [
    {
      title: "Accra Metropolitan Development Survey",
      location: "Accra, Ghana",
      date: "2024",
      category: "Urban Planning",
      description:
        "Comprehensive topographic survey for major urban development project covering 500 hectares in central Accra.",
      image: "/urban-development-survey-project.jpg",
      status: "Completed",
      client: "Ghana Urban Development Authority",
    },
    {
      title: "Kumasi Industrial Zone Boundary Survey",
      location: "Kumasi, Ghana",
      date: "2023-2024",
      category: "Industrial",
      description:
        "Precise boundary determination and subdivision planning for new industrial development zone.",
      image: "/industrial-zone-surveying.jpg",
      status: "In Progress",
      client: "Ministry of Trade and Industry",
    },
    {
      title: "Cape Coast Highway Construction Layout",
      location: "Cape Coast, Ghana",
      date: "2023",
      category: "Infrastructure",
      description:
        "Construction staking and grade control for 25km highway expansion project.",
      image: "/highway-construction-survey.jpg",
      status: "Completed",
      client: "Ghana Highway Authority",
    },
    {
      title: "Tamale Agricultural Land Survey",
      location: "Tamale, Ghana",
      date: "2023",
      category: "Agricultural",
      description:
        "Large-scale agricultural land mapping and irrigation planning survey covering 2,000 hectares.",
      image: "/agricultural-land-survey.jpg",
      status: "Completed",
      client: "Ministry of Agriculture",
    },
    {
      title: "Tema Port Expansion Survey",
      location: "Tema, Ghana",
      date: "2022-2023",
      category: "Marine",
      description:
        "Bathymetric and topographic surveys for major port expansion and modernization project.",
      image: "/port-expansion-survey.jpg",
      status: "Completed",
      client: "Ghana Ports and Harbours Authority",
    },
    {
      title: "Ashanti Region Mining Survey",
      location: "Ashanti Region, Ghana",
      date: "2022",
      category: "Mining",
      description:
        "Geological and topographic surveys for gold mining concession area mapping.",
      image: "/mining-survey-project.jpg",
      status: "Completed",
      client: "Private Mining Company",
    },
  ];

  const categories = [
    "All",
    "Urban Planning",
    "Industrial",
    "Infrastructure",
    "Agricultural",
    "Marine",
    "Mining",
  ];

  return (
    <h1>Working on it ...</h1>
    // <main className="min-h-screen">
    //   <Navigation />

    //   {/* Hero Section */}
    //   <section className="bg-gradient-to-br from-primary/5 to-secondary/5 py-20">
    //     <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    //       <div className="max-w-4xl mx-auto text-center">
    //         <h1 className="text-4xl md:text-6xl font-space-grotesk font-bold text-foreground mb-6 text-balance">
    //           Our Projects
    //         </h1>
    //         <p className="text-xl text-muted-foreground mb-8 text-pretty">
    //           Showcasing our expertise through successful surveying and construction projects across Africa
    //         </p>
    //       </div>
    //     </div>
    //   </section>

    //   {/* Filter Tabs */}
    //   <section className="py-8 border-b">
    //     <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    //       <div className="flex flex-wrap gap-2 justify-center">
    //         {categories.map((category) => (
    //           <Button key={category} variant={category === "All" ? "default" : "outline"} className="rounded-full">
    //             {category}
    //           </Button>
    //         ))}
    //       </div>
    //     </div>
    //   </section>

    //   {/* Projects Grid */}
    //   <section className="py-20">
    //     <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    //       <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
    //         {projects.map((project, index) => (
    //           <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
    //             <div className="aspect-video overflow-hidden">
    //               <img
    //                 src={project.image || "/placeholder.svg"}
    //                 alt={project.title}
    //                 className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
    //               />
    //             </div>
    //             <CardHeader>
    //               <div className="flex items-center justify-between mb-2">
    //                 <Badge variant={project.status === "Completed" ? "default" : "secondary"}>{project.status}</Badge>
    //                 <Badge variant="outline">{project.category}</Badge>
    //               </div>
    //               <CardTitle className="text-lg font-space-grotesk line-clamp-2">{project.title}</CardTitle>
    //             </CardHeader>
    //             <CardContent>
    //               <p className="text-muted-foreground mb-4 line-clamp-3">{project.description}</p>
    //               <div className="space-y-2 text-sm">
    //                 <div className="flex items-center text-muted-foreground">
    //                   <MapPin className="w-4 h-4 mr-2" />
    //                   {project.location}
    //                 </div>
    //                 <div className="flex items-center text-muted-foreground">
    //                   <Calendar className="w-4 h-4 mr-2" />
    //                   {project.date}
    //                 </div>
    //                 <div className="flex items-center text-muted-foreground">
    //                   <Users className="w-4 h-4 mr-2" />
    //                   {project.client}
    //                 </div>
    //               </div>
    //             </CardContent>
    //           </Card>
    //         ))}
    //       </div>
    //     </div>
    //   </section>

    //   {/* Stats Section */}
    //   <section className="py-20 bg-muted/30">
    //     <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    //       <div className="text-center mb-16">
    //         <h2 className="text-3xl md:text-4xl font-space-grotesk font-bold text-foreground mb-4">
    //           Project Statistics
    //         </h2>
    //         <p className="text-xl text-muted-foreground">Numbers that showcase our experience and expertise</p>
    //       </div>

    //       <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
    //         <div className="text-center">
    //           <div className="text-4xl md:text-5xl font-space-grotesk font-bold text-primary mb-2">150+</div>
    //           <p className="text-muted-foreground">Projects Completed</p>
    //         </div>
    //         <div className="text-center">
    //           <div className="text-4xl md:text-5xl font-space-grotesk font-bold text-primary mb-2">50,000+</div>
    //           <p className="text-muted-foreground">Hectares Surveyed</p>
    //         </div>
    //         <div className="text-center">
    //           <div className="text-4xl md:text-5xl font-space-grotesk font-bold text-primary mb-2">20+</div>
    //           <p className="text-muted-foreground">Years Experience</p>
    //         </div>
    //         <div className="text-center">
    //           <div className="text-4xl md:text-5xl font-space-grotesk font-bold text-primary mb-2">100%</div>
    //           <p className="text-muted-foreground">Client Satisfaction</p>
    //         </div>
    //       </div>
    //     </div>
    //   </section>

    //   <Footer />
    // </main>
  );
}
