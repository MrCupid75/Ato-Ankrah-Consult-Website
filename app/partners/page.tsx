import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function PartnersPage() {
  const partners = [
    {
      name: "Land Commission",
      type: "Government Agency",
      description:
        "Ghana's premier land administration agency responsible for land policy, management, and administration across the country.",
      logo: "/land-commission-ghana-logo.jpg",
      partnership: "Strategic Partner",
      since: "2018",
      projects: "25+ Joint Projects",
    },
    {
      name: "CSIR",
      type: "Research Institute",
      description:
        "Council for Scientific and Industrial Research - Ghana's leading scientific research organization driving innovation and development.",
      logo: "/csir-ghana-logo.jpg",
      partnership: "Research Collaboration",
      since: "2020",
      projects: "15+ Research Projects",
    },
  ]

  const benefits = [
    {
      title: "Enhanced Expertise",
      description: "Access to specialized knowledge and cutting-edge research from leading institutions",
    },
    {
      title: "Quality Assurance",
      description: "Rigorous standards and best practices backed by institutional credibility",
    },
    {
      title: "Innovation Access",
      description: "Latest technologies and methodologies through collaborative research and development",
    },
    {
      title: "Regulatory Compliance",
      description: "Seamless navigation of regulatory requirements through government partnerships",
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
              Our Partners
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Collaborating with leading institutions to deliver exceptional surveying and construction services
            </p>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-space-grotesk font-bold text-foreground mb-4">
              Strategic Partnerships
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We work closely with government agencies and research institutions to ensure the highest standards of
              service delivery
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {partners.map((partner, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <img
                      src={partner.logo || "/placeholder.svg"}
                      alt={`${partner.name} logo`}
                      className="h-20 mx-auto mb-4 object-contain"
                    />
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <h3 className="text-2xl font-space-grotesk font-bold">{partner.name}</h3>
                      <Badge variant="outline">{partner.type}</Badge>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-6 text-center">{partner.description}</p>

                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Partnership Type</div>
                      <div className="font-medium text-primary">{partner.partnership}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Since</div>
                      <div className="font-medium">{partner.since}</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Collaboration</div>
                      <div className="font-medium">{partner.projects}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Benefits */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-space-grotesk font-bold text-foreground mb-4">
              Partnership Benefits
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              How our strategic partnerships enhance the value we deliver to our clients
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center h-full">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <div className="w-6 h-6 bg-primary rounded-full"></div>
                  </div>
                  <h3 className="text-lg font-space-grotesk font-bold mb-3">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Collaboration Process */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-space-grotesk font-bold text-foreground mb-4">
              How We Collaborate
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our structured approach to partnership ensures seamless collaboration and optimal results
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold text-xl">
                1
              </div>
              <h3 className="text-xl font-space-grotesk font-bold mb-3">Project Planning</h3>
              <p className="text-muted-foreground">
                Joint planning sessions to align objectives, resources, and timelines for optimal project outcomes
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold text-xl">
                2
              </div>
              <h3 className="text-xl font-space-grotesk font-bold mb-3">Resource Sharing</h3>
              <p className="text-muted-foreground">
                Leveraging combined expertise, technology, and resources to deliver superior results
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold text-xl">
                3
              </div>
              <h3 className="text-xl font-space-grotesk font-bold mb-3">Quality Delivery</h3>
              <p className="text-muted-foreground">
                Continuous collaboration and quality assurance throughout project execution and delivery
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
