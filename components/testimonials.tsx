import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

export function Testimonials() {
  const testimonials = [
    {
      name: "Dr. Kwame Asante",
      position: "Project Director",
      company: "Ghana Land Commission",
      content:
        "Ankrah Ato Consult delivered exceptional surveying services for our land registration project. Their attention to detail and professional approach exceeded our expectations.",
      rating: 5,
      image: "/client-testimonial-1.jpg",
    },
    {
      name: "Sarah Osei",
      position: "Development Manager",
      company: "Accra Properties Ltd",
      content:
        "The team's expertise in both surveying and construction made our residential development project seamless. Highly recommend their comprehensive services.",
      rating: 5,
      image: "/client-testimonial-2.jpg",
    },
    {
      name: "Eng. Michael Boateng",
      position: "Infrastructure Coordinator",
      company: "CSIR Ghana",
      content:
        "Professional, reliable, and technically sound. Ankrah Ato Consult has been our trusted partner for multiple government infrastructure projects.",
      rating: 5,
      image: "/client-testimonial-3.jpg",
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our satisfied clients have to say about our services.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="relative bg-gray-50 border-0 hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <Quote className="w-8 h-8 text-emerald-600 mb-4" />
                <p className="text-gray-700 mb-6 italic">"{testimonial.content}"</p>

                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>

                <div className="flex items-center">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.position}</div>
                    <div className="text-sm text-emerald-600 font-medium">{testimonial.company}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
