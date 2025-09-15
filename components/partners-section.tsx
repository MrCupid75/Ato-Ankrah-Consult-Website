import { Card, CardContent } from "@/components/ui/card"

const partners = [
  {
    name: "African Development Bank",
    logo: "/african-development-bank-logo.jpg",
    description: "Strategic partner for infrastructure development projects",
  },
  {
    name: "Trimble",
    logo: "/trimble-surveying-equipment-logo.jpg",
    description: "Advanced surveying technology and equipment provider",
  },
  {
    name: "Leica Geosystems",
    logo: "/leica-geosystems-logo.jpg",
    description: "Precision measurement and surveying solutions",
  },
  {
    name: "Esri",
    logo: "/esri-gis-software-logo.jpg",
    description: "Geographic Information System software and solutions",
  },
  {
    name: "Topcon",
    logo: "/topcon-positioning-systems-logo.jpg",
    description: "GPS and positioning technology systems",
  },
  {
    name: "Bentley Systems",
    logo: "/bentley-systems-engineering-software-logo.jpg",
    description: "Engineering and construction software solutions",
  },
]

export function PartnersSection() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-space-grotesk font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">
            Our Partners
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            We collaborate with industry-leading organizations and technology providers to deliver exceptional results
            for our clients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {partners.map((partner, index) => (
            <Card key={index} className="bg-card border-border hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <div className="mb-6 flex items-center justify-center h-20">
                  <img
                    src={partner.logo || "/placeholder.svg"}
                    alt={`${partner.name} logo`}
                    className="max-h-full max-w-full object-contain opacity-70 hover:opacity-100 transition-opacity duration-300"
                  />
                </div>
                <h3 className="font-space-grotesk font-semibold text-lg mb-3">{partner.name}</h3>
                <p className="text-muted-foreground text-sm text-pretty">{partner.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-card rounded-lg p-8 border border-border">
            <h3 className="font-space-grotesk font-semibold text-2xl mb-4">Become a Partner</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto text-pretty">
              Join our network of trusted partners and collaborate with us on innovative projects across Africa. We're
              always looking for strategic partnerships that drive mutual growth and success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:partnerships@newafricangeoconsult.com"
                className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors duration-200 font-medium"
              >
                Contact Partnership Team
              </a>
              <a
                href="/partnership-opportunities"
                className="inline-flex items-center justify-center px-6 py-3 border border-primary text-primary rounded-md hover:bg-primary hover:text-primary-foreground transition-colors duration-200 font-medium"
              >
                View Opportunities
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
