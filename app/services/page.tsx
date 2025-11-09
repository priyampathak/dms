"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { ArrowRight, Code, Share2, Smartphone, Palette, Video, TrendingUp } from "lucide-react"

const services = [
  {
    icon: Code,
    title: "Web Development",
    description:
      "Custom websites and web applications built with cutting-edge technologies like Next.js, React, and Node.js.",
    features: ["Responsive Design", "SEO Optimized", "Fast Performance", "Scalable Architecture"],
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description: "Comprehensive marketing strategies to boost your online presence and drive qualified leads.",
    features: ["SEO Strategy", "Content Marketing", "Analytics & Reporting", "Campaign Management"],
    color: "from-emerald-500 to-emerald-600",
  },
  {
    icon: Share2,
    title: "Social Media Marketing",
    description: "Engage your audience and build brand loyalty through strategic social media campaigns.",
    features: ["Content Creation", "Community Management", "Paid Advertising", "Brand Strategy"],
    color: "from-pink-500 to-pink-600",
  },
  {
    icon: Smartphone,
    title: "App Development",
    description: "Native and cross-platform mobile applications that deliver exceptional user experiences.",
    features: ["iOS Development", "Android Development", "Cross-platform Apps", "API Integration"],
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Beautiful, intuitive interfaces designed with your users in mind and proven conversion strategies.",
    features: ["Wireframing", "Prototyping", "User Research", "Design System"],
    color: "from-orange-500 to-orange-600",
  },
  {
    icon: Video,
    title: "Video Editing & Production",
    description: "Professional video content that tells your story and engages your audience.",
    features: ["Video Editing", "Motion Graphics", "Animation", "Social Media Videos"],
    color: "from-red-500 to-red-600",
  },
]

export default function Services() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-background to-muted">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-4 mb-12">
            <p className="text-primary font-semibold text-lg">Our Services</p>
            <h1 className="text-5xl sm:text-6xl font-bold text-foreground">Comprehensive Digital Solutions</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              From strategy to execution, we provide end-to-end services to elevate your digital presence
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon
              return (
                <Card key={index} className="p-8 hover:shadow-lg transition-all hover:-translate-y-1">
                  <div
                    className={`h-14 w-14 bg-gradient-to-br ${service.color} rounded-lg flex items-center justify-center mb-6`}
                  >
                    <IconComponent className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">{service.description}</p>
                  <div className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                        <span className="text-sm text-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Link href="/contact">
                    <Button variant="ghost" className="text-primary hover:text-primary/80 p-0">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted">
        <div className="max-w-6xl mx-auto text-center space-y-6">
          <h2 className="text-4xl font-bold text-foreground">Ready to Transform Your Business?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Let's discuss how our services can help you achieve your digital goals.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Start Your Project Today
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
