import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Satellite,
  Bone as Drone,
  Compass,
  Camera,
  Zap,
  Shield,
} from "lucide-react";

export default function ToolsPage() {
  const equipment = [
    {
      category: "GPS & GNSS Systems",
      icon: Satellite,
      items: [
        {
          name: "Trimble R12i GNSS Receiver",
          description:
            "High-precision GNSS receiver with integrated IMU technology for accurate positioning",
          accuracy: "Sub-centimeter",
          features: [
            "Real-time corrections",
            "Multi-constellation",
            "Tilt compensation",
          ],
        },
        {
          name: "Leica GS18 T GNSS RTK Rover",
          description:
            "Revolutionary tilt-compensated GNSS smart antenna for efficient surveying",
          accuracy: "2cm + 1ppm",
          features: [
            "Visual positioning",
            "Immune to magnetic interference",
            "All-weather operation",
          ],
        },
      ],
    },
    {
      category: "Total Stations",
      icon: Compass,
      items: [
        {
          name: "Leica TS16 Total Station",
          description:
            "Self-learning total station with automatic target recognition and tracking",
          accuracy: '1" angular, 1mm + 1.5ppm distance',
          features: [
            "Automatic target recognition",
            "Dynamic lock",
            "Captivate software",
          ],
        },
        {
          name: "Trimble S9 Robotic Total Station",
          description:
            "High-performance robotic total station for demanding surveying applications",
          accuracy: '1" angular, 1mm + 1ppm distance',
          features: [
            "Autolock technology",
            "Long-range EDM",
            "Trimble Access software",
          ],
        },
      ],
    },
    {
      category: "UAV/Drone Systems",
      icon: Drone,
      items: [
        {
          name: "DJI Phantom 4 RTK",
          description:
            "Professional mapping drone with real-time kinematic positioning",
          accuracy: "Centimeter-level positioning",
          features: ["RTK module", "Mechanical shutter", "Obstacle sensing"],
        },
        {
          name: "senseFly eBee X Fixed-Wing",
          description:
            "Professional mapping drone for large-area surveys and inspections",
          accuracy: "3cm absolute accuracy",
          features: [
            "90-minute flight time",
            "2000 hectare coverage",
            "PPK processing",
          ],
        },
      ],
    },
    {
      category: "Laser Scanning",
      icon: Zap,
      items: [
        {
          name: "Leica RTC360 3D Laser Scanner",
          description:
            "High-speed 3D reality capture solution for detailed point cloud generation",
          accuracy: "1.9mm at 10m",
          features: [
            "2 million points/second",
            "HDR imaging",
            "Real-time registration",
          ],
        },
        {
          name: "FARO Focus S Plus",
          description:
            "Ultra-portable 3D laser scanner for indoor and outdoor applications",
          accuracy: "±2mm",
          features: ["Integrated GPS", "Compass", "Height sensor"],
        },
      ],
    },
    {
      category: "Digital Levels",
      icon: Shield,
      items: [
        {
          name: "Leica DNA03 Digital Level",
          description:
            "High-precision digital level for accurate elevation measurements",
          accuracy: "0.3mm/km",
          features: ["Automatic readings", "Data recording", "Quality control"],
        },
        {
          name: "Trimble DiNi Digital Level",
          description:
            "Robust digital level for construction and engineering applications",
          accuracy: "0.3mm/km",
          features: [
            "Automatic compensation",
            "Data storage",
            "Bluetooth connectivity",
          ],
        },
      ],
    },
    {
      category: "Cameras & Imaging",
      icon: Camera,
      items: [
        {
          name: "Phase One iXM-100 Metric Camera",
          description:
            "High-resolution metric camera for aerial photogrammetry",
          accuracy: "100MP resolution",
          features: [
            "Metric calibration",
            "Global shutter",
            "Integrated GPS/IMU",
          ],
        },
        {
          name: "Sony α7R IV Camera System",
          description:
            "High-resolution camera for terrestrial photogrammetry and documentation",
          accuracy: "61MP resolution",
          features: [
            "Full-frame sensor",
            "Image stabilization",
            "Weather sealing",
          ],
        },
      ],
    },
  ];

  const software = [
    {
      name: "Trimble Business Center",
      description:
        "Comprehensive office software for survey data processing and CAD design",
      capabilities: [
        "Survey data processing",
        "CAD design",
        "Point cloud processing",
        "Volume calculations",
      ],
    },
    {
      name: "Leica Infinity",
      description:
        "Universal measurement office software for all surveying applications",
      capabilities: [
        "Multi-sensor data processing",
        "Quality control",
        "Coordinate transformations",
        "Reporting",
      ],
    },
    {
      name: "Pix4Dmapper",
      description:
        "Professional photogrammetry software for drone mapping and surveying",
      capabilities: [
        "Orthomosaic generation",
        "3D modeling",
        "Volume measurements",
        "Point cloud extraction",
      ],
    },
    {
      name: "AutoCAD Civil 3D",
      description: "Civil engineering design and documentation software",
      capabilities: [
        "Site design",
        "Road design",
        "Pipe networks",
        "Grading and earthworks",
      ],
    },
  ];

  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-secondary/5 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-space-grotesk font-bold text-foreground mb-6 text-balance">
              Tools & Technology
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              State-of-the-art surveying equipment and software for precision
              and efficiency
            </p>
          </div>
        </div>
      </section>

      {/* Equipment Categories */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-space-grotesk font-bold text-foreground mb-4">
              Professional Equipment
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our comprehensive suite of surveying instruments ensures accuracy
              and efficiency in every project
            </p>
          </div>

          {/* <div className="space-y-12">
            {equipment.map((category, categoryIndex) => (
              <div key={categoryIndex}>
                <div className="flex items-center mb-8">
                  <category.icon className="w-8 h-8 text-primary mr-4" />
                  <h3 className="text-2xl font-space-grotesk font-bold">{category.category}</h3>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {category.items.map((item, itemIndex) => (
                    <Card key={itemIndex} className="hover:shadow-lg transition-shadow duration-300">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <CardTitle className="text-lg font-space-grotesk">{item.name}</CardTitle>
                          <Badge variant="outline">{item.accuracy}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground mb-4">{item.description}</p>
                        <div>
                          <h4 className="font-medium mb-2">Key Features:</h4>
                          <ul className="space-y-1">
                            {item.features.map((feature, featureIndex) => (
                              <li key={featureIndex} className="flex items-center text-sm">
                                <div className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div> */}
        </div>
      </section>

      {/* Software Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-space-grotesk font-bold text-foreground mb-4">
              Professional Software
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Industry-leading software solutions for data processing, analysis,
              and project delivery
            </p>
          </div>

          {/* <div className="grid md:grid-cols-2 gap-8">
            {software.map((item, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow duration-300"
              >
                <CardHeader>
                  <CardTitle className="text-xl font-space-grotesk">
                    {item.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    {item.description}
                  </p>
                  <div>
                    <h4 className="font-medium mb-2">Capabilities:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {item.capabilities.map((capability, capIndex) => (
                        <div
                          key={capIndex}
                          className="flex items-center text-sm"
                        >
                          <div className="w-2 h-2 bg-primary rounded-full mr-2 flex-shrink-0" />
                          {capability}
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div> */}
        </div>
      </section>

      {/* Technology Advantages */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-space-grotesk font-bold text-foreground mb-4">
              Technology Advantages
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              How our advanced tools translate to superior project outcomes
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-space-grotesk font-bold mb-2">
                Faster Data Collection
              </h3>
              <p className="text-muted-foreground text-sm">
                Advanced automation reduces field time by up to 50%
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-space-grotesk font-bold mb-2">
                Higher Accuracy
              </h3>
              <p className="text-muted-foreground text-sm">
                Sub-centimeter precision for critical measurements
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Satellite className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-space-grotesk font-bold mb-2">
                Real-time Processing
              </h3>
              <p className="text-muted-foreground text-sm">
                Immediate data validation and quality control
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Camera className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-space-grotesk font-bold mb-2">
                Comprehensive Documentation
              </h3>
              <p className="text-muted-foreground text-sm">
                Detailed visual records and 3D models
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
