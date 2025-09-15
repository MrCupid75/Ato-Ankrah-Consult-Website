import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Award, Target, Eye } from "lucide-react"

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-secondary/5 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-space-grotesk font-bold text-foreground mb-6 text-balance">
              About Ankrah Ato Consult
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Leading the way in precision land surveying and construction services across Africa
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-space-grotesk font-bold text-foreground mb-6">Our Story</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Founded with a vision to revolutionize land surveying and construction in Africa, Ankrah Ato Consult has
                grown to become a trusted partner for governments, corporations, and communities across the continent.
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                With over two decades of combined experience, our team brings together traditional surveying expertise
                with cutting-edge technology to deliver precise, reliable, and innovative solutions.
              </p>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Learn More About Our Services
              </Button>
            </div>
            <div className="bg-muted rounded-2xl p-8">
              <img
                src="/professional-surveying-team-at-work.jpg"
                alt="Ankrah Ato Consult team"
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-8">
                <Target className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-space-grotesk font-bold mb-4">Our Mission</h3>
                <p className="text-muted-foreground">
                  To provide accurate, reliable, and innovative surveying and construction services that support
                  sustainable development across Africa.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-8">
                <Eye className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-space-grotesk font-bold mb-4">Our Vision</h3>
                <p className="text-muted-foreground">
                  To be the leading surveying and construction consultancy in Africa, known for excellence, innovation,
                  and positive community impact.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-8">
                <Award className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-space-grotesk font-bold mb-4">Our Values</h3>
                <p className="text-muted-foreground">
                  Precision, integrity, innovation, and commitment to excellence in every project we undertake.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-space-grotesk font-bold text-foreground mb-4">Our Expert Team</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Meet the professionals who bring decades of experience and expertise to every project
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((member) => (
              <Card key={member} className="text-center">
                <CardContent className="p-6">
                  <img
                    src={`/professional-team-member-.jpg?height=200&width=200&query=professional team member ${member}`}
                    alt={`Team member ${member}`}
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-lg font-space-grotesk font-bold mb-2">Team Member {member}</h3>
                  <p className="text-primary font-medium mb-2">Senior Surveyor</p>
                  <p className="text-sm text-muted-foreground">
                    Specialized in topographic surveying and construction layout
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
