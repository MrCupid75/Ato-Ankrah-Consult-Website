import { Users, Award, MapPin, Calendar } from "lucide-react"

export function CompanyStats() {
  const stats = [
    {
      icon: Calendar,
      number: "15+",
      label: "Years Experience",
      description: "Serving clients across Ghana",
    },
    {
      icon: MapPin,
      number: "500+",
      label: "Projects Completed",
      description: "Successful land surveys and construction",
    },
    {
      icon: Users,
      number: "50+",
      label: "Expert Team",
      description: "Licensed surveyors and engineers",
    },
    {
      icon: Award,
      number: "98%",
      label: "Client Satisfaction",
      description: "Trusted by government and private sector",
    },
  ]

  return (
    <section className="py-20 bg-emerald-600">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Our Track Record</h2>
          <p className="text-xl text-emerald-100 max-w-3xl mx-auto">
            Numbers that speak to our commitment to excellence and professional service delivery
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl font-bold text-white mb-2">{stat.number}</div>
              <div className="text-xl font-semibold text-emerald-100 mb-2">{stat.label}</div>
              <p className="text-emerald-200 text-sm">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
