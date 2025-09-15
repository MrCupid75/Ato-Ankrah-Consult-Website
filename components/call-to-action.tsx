import { Button } from "@/components/ui/button"
import { ArrowRight, Phone, Mail } from "lucide-react"
import Link from "next/link"

export function CallToAction() {
  return (
    <section className="py-20 bg-gradient-to-r from-emerald-600 to-emerald-700">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Start Your Next Project?</h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-3xl mx-auto">
            Get in touch with our expert team today for a free consultation and project quote. We're here to bring your
            vision to life with precision and professionalism.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Link href="/contact">
              <Button size="lg" variant="secondary" className="bg-white text-emerald-600 hover:bg-gray-100">
                Get Free Quote
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <div className="flex items-center space-x-6 text-white">
              <div className="flex items-center">
                <Phone className="w-5 h-5 mr-2" />
                <span>+233 24 123 4567</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 mr-2" />
                <span>info@ankrahatoconsult.com</span>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-2">24/7</div>
              <div className="text-emerald-100">Emergency Support</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-2">Free</div>
              <div className="text-emerald-100">Initial Consultation</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-2">Fast</div>
              <div className="text-emerald-100">Project Turnaround</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
