import { Shield, Clock, Users, Award, CheckCircle, Zap } from "lucide-react"

export function WhyChooseUs() {
  const reasons = [
    {
      icon: Shield,
      title: "Licensed & Insured",
      description: "Fully licensed surveyors and engineers with comprehensive insurance coverage",
    },
    {
      icon: Clock,
      title: "Timely Delivery",
      description: "Committed to meeting deadlines without compromising on quality standards",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Experienced professionals with deep knowledge of local regulations",
    },
    {
      icon: Award,
      title: "Quality Assurance",
      description: "Rigorous quality control processes ensure accurate and reliable results",
    },
    {
      icon: Zap,
      title: "Modern Technology",
      description: "Latest surveying equipment and software for precision and efficiency",
    },
    {
      icon: CheckCircle,
      title: "Proven Track Record",
      description: "Successful completion of projects for government and private clients",
    },
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Why Choose Ankrah Ato Consult?</h2>
            <p className="text-xl text-gray-600 mb-8">
              We combine years of experience with cutting-edge technology to deliver exceptional results for every
              project, big or small.
            </p>

            <div className="grid gap-6">
              {reasons.map((reason, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <reason.icon className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{reason.title}</h3>
                    <p className="text-gray-600">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <img
              src="/professional-surveying-team-at-work.jpg"
              alt="Professional surveying team at work"
              className="w-full h-96 object-cover rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
              <div className="text-3xl font-bold text-emerald-600 mb-1">15+</div>
              <div className="text-sm text-gray-600">Years of Excellence</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
