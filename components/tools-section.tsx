import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Satellite, Bone as Drone, Compass, Calculator, Map, Camera, Ruler, Globe } from "lucide-react"

const toolCategories = [
  {
    category: "GPS & Positioning",
    icon: Satellite,
    tools: [
      { name: "Trimble R12i GNSS", type: "Hardware", accuracy: "±1cm" },
      { name: "Leica GS18 T", type: "Hardware", accuracy: "±2cm" },
      { name: "Topcon HiPer VR", type: "Hardware", accuracy: "±1cm" },
    ],
  },
  {
    category: "Drone Technology",
    icon: Drone,
    tools: [
      { name: "DJI Phantom 4 RTK", type: "Hardware", accuracy: "±3cm" },
      { name: "senseFly eBee X", type: "Hardware", accuracy: "±2cm" },
      { name: "Pix4D Mapper", type: "Software", accuracy: "Sub-cm" },
    ],
  },
  {
    category: "Total Stations",
    icon: Compass,
    tools: [
      { name: "Leica TS16", type: "Hardware", accuracy: '±1"' },
      { name: "Trimble S9", type: "Hardware", accuracy: '±0.5"' },
      { name: "Topcon GT-1200", type: "Hardware", accuracy: '±2"' },
    ],
  },
  {
    category: "Software Solutions",
    icon: Calculator,
    tools: [
      { name: "AutoCAD Civil 3D", type: "Software", accuracy: "Design" },
      { name: "ArcGIS Pro", type: "Software", accuracy: "Analysis" },
      { name: "Trimble Business Center", type: "Software", accuracy: "Processing" },
    ],
  },
  {
    category: "Mapping & GIS",
    icon: Map,
    tools: [
      { name: "QGIS", type: "Software", accuracy: "Open Source" },
      { name: "Global Mapper", type: "Software", accuracy: "Analysis" },
      { name: "MicroStation", type: "Software", accuracy: "CAD" },
    ],
  },
  {
    category: "Laser Scanning",
    icon: Camera,
    tools: [
      { name: "Leica RTC360", type: "Hardware", accuracy: "±1mm" },
      { name: "FARO Focus3D", type: "Hardware", accuracy: "±2mm" },
      { name: "Trimble TX8", type: "Hardware", accuracy: "±2mm" },
    ],
  },
]

export function ToolsSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-space-grotesk font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">
            Our Tools & Technology
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            We utilize cutting-edge surveying equipment and software to ensure the highest accuracy and efficiency in
            all our projects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {toolCategories.map((category, index) => {
            const IconComponent = category.icon
            return (
              <Card key={index} className="bg-card border-border hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <IconComponent className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="font-space-grotesk text-lg">{category.category}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {category.tools.map((tool, toolIndex) => (
                      <div key={toolIndex} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div>
                          <h4 className="font-medium text-sm">{tool.name}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline" className="text-xs">
                              {tool.type}
                            </Badge>
                            <span className="text-xs text-muted-foreground">{tool.accuracy}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="mt-16 bg-card rounded-lg p-8 border border-border">
          <div className="text-center mb-8">
            <Globe className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="font-space-grotesk font-semibold text-2xl mb-4">Technology Integration</h3>
            <p className="text-muted-foreground max-w-3xl mx-auto text-pretty">
              Our integrated technology stack ensures seamless data flow from field collection to final deliverables,
              providing our clients with accurate, timely, and comprehensive surveying solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Ruler className="h-8 w-8 text-primary" />
              </div>
              <h4 className="font-space-grotesk font-semibold mb-2">Field Data Collection</h4>
              <p className="text-sm text-muted-foreground">Real-time data capture with millimeter accuracy</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calculator className="h-8 w-8 text-primary" />
              </div>
              <h4 className="font-space-grotesk font-semibold mb-2">Data Processing</h4>
              <p className="text-sm text-muted-foreground">Advanced algorithms for precise calculations</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Map className="h-8 w-8 text-primary" />
              </div>
              <h4 className="font-space-grotesk font-semibold mb-2">Final Deliverables</h4>
              <p className="text-sm text-muted-foreground">Professional maps, reports, and 3D models</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
