import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/5 to-secondary/5 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-space-grotesk font-bold text-foreground mb-6 text-balance">
              Contact Us
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Ready to start your surveying project? Get in touch with our
              expert team today
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl font-space-grotesk">
                  Send us a Message
                </CardTitle>
                <p className="text-muted-foreground">
                  Fill out the form below and we'll get back to you within 24
                  hours
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      First Name
                    </label>
                    <Input placeholder="John" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Last Name
                    </label>
                    <Input placeholder="Doe" />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Email
                  </label>
                  <Input type="email" placeholder="john@example.com" />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Phone
                  </label>
                  <Input type="tel" placeholder="+233 XX XXX XXXX" />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Project Type
                  </label>
                  <select className="w-full p-3 border border-input rounded-md bg-background">
                    <option>Select a service</option>
                    <option>Topographic Surveying</option>
                    <option>Construction Layout</option>
                    <option>Boundary Surveying</option>
                    <option>Geodetic Surveying</option>
                    <option>Mining Surveys</option>
                    <option>Residential Surveys</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Project Details
                  </label>
                  <Textarea
                    placeholder="Please describe your project requirements, location, timeline, and any specific needs..."
                    rows={4}
                  />
                </div>

                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  Send Message
                </Button>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-space-grotesk font-bold mb-6">
                  Get in Touch
                </h2>
                <p className="text-muted-foreground mb-8">
                  We're here to help with all your surveying and construction
                  needs. Contact us through any of the methods below or visit
                  our office.
                </p>
              </div>

              <div className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <MapPin className="w-6 h-6 text-primary mt-1" />
                      <div>
                        <h3 className="font-semibold mb-1">Office Address</h3>
                        <p className="text-muted-foreground">
                          123 Liberation Road
                          <br />
                          Accra, Greater Accra Region
                          <br />
                          Ghana
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <Phone className="w-6 h-6 text-primary mt-1" />
                      <div>
                        <h3 className="font-semibold mb-1">Phone Numbers</h3>
                        <p className="text-muted-foreground">
                          Office: +233 24 272 7327
                          <br />
                          Mobile: +233 24 272 7327
                          <br />
                          Emergency: +233 24 272 7327
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <Mail className="w-6 h-6 text-primary mt-1" />
                      <div>
                        <h3 className="font-semibold mb-1">Email Addresses</h3>
                        <p className="text-muted-foreground">
                          General: info@ankrahatoconsult.com
                          <br />
                          Projects: projects@ankrahatoconsult.com
                          <br />
                          Support: support@ankrahatoconsult.com
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <Clock className="w-6 h-6 text-primary mt-1" />
                      <div>
                        <h3 className="font-semibold mb-1">Business Hours</h3>
                        <p className="text-muted-foreground">
                          Monday - Friday: 8:00 AM - 6:00 PM
                          <br />
                          Saturday: 9:00 AM - 2:00 PM
                          <br />
                          Sunday: Closed
                          <br />
                          Emergency services available 24/7
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-space-grotesk font-bold text-foreground mb-4">
              Find Our Office
            </h2>
            <p className="text-xl text-muted-foreground">
              Located in the heart of Accra for easy access and consultation
            </p>
          </div>

          <div className="bg-muted rounded-2xl p-8 text-center">
            <div className="aspect-video bg-background rounded-lg flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-space-grotesk font-bold mb-2">
                  Interactive Map
                </h3>
                <p className="text-muted-foreground">
                  Map integration would be implemented here
                  <br />
                  showing our office location in Accra
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
