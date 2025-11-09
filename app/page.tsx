"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { ArrowRight, Sparkles, Zap, Globe, CheckCircle, Smartphone, PenTool, Video, TrendingUp } from "lucide-react"

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-background to-muted">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="space-y-8 animate-fade-in-left">
              <div className="space-y-4">
                <p className="text-primary font-semibold text-lg">Welcome to Clare Web Solutions</p>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground leading-tight">
                  Transform Your Business Digital Journey
                </h1>
                <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed">
                  We craft stunning digital experiences that drive results. From web development to social media
                  marketing, we're your partner in digital excellence.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 w-full sm:w-auto">
                    Start Your Project
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/services">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                    Explore Services
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative animate-fade-in-right">
              <img
                src="/modern-digital-agency-workspace.png"
                alt="Digital agency workspace"
                className="rounded-lg shadow-xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <p className="text-primary font-semibold mb-2">Our Expertise</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
              Services That Deliver Results & Drive Growth
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              We combine creativity, strategy, and technology to transform your digital presence
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <Card className="p-6 sm:p-8 transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1 animate-fade-in-up">
              <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Globe className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Web Development</h3>
              <p className="text-muted-foreground leading-relaxed">
                Custom websites and web applications built with modern technologies for speed and scalability.
              </p>
            </Card>

            <Card className="p-6 sm:p-8 transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1 animate-fade-in-up animate-delay-100">
              <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Sparkles className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Digital Marketing</h3>
              <p className="text-muted-foreground leading-relaxed">
                Strategic campaigns designed to increase your visibility, reach, and convert customers online.
              </p>
            </Card>

            <Card className="p-6 sm:p-8 transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1 animate-fade-in-up animate-delay-200">
              <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">App Development</h3>
              <p className="text-muted-foreground leading-relaxed">
                Native and cross-platform mobile apps that engage users and drive business growth.
              </p>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Link href="/services">
              <Button size="lg" variant="outline">
                View All Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-muted">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="animate-fade-in-left">
              <img
                src="/team-collaborating-on-digital-project.jpg"
                alt="Our team"
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
            <div className="space-y-8 animate-fade-in-right">
              <div>
                <p className="text-primary font-semibold mb-2">Why Choose Us</p>
                <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Excellence in Every Project</h2>
              </div>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="h-12 w-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">01</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-2">Experienced Team</h3>
                    <p className="text-muted-foreground">
                      10+ years of combined expertise in digital transformation and growth strategies.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="h-12 w-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">02</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-2">Custom Solutions</h3>
                    <p className="text-muted-foreground">
                      Tailored strategies that align with your unique business goals and budget.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="h-12 w-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">03</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-2">Proven Results</h3>
                    <p className="text-muted-foreground">
                      50+ successful projects with measurable ROI and client satisfaction.
                    </p>
                  </div>
                </div>
              </div>

              <Link href="/contact">
                <Button size="lg" className="bg-primary hover:bg-primary/90 w-full sm:w-auto">
                  Get In Touch
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* All Services Showcase */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <p className="text-primary font-semibold mb-2">Full Service Suite</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
              Complete Digital Solutions Under One Roof
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              From concept to launch, we handle everything your business needs to thrive online
            </p>
          </div>

          {/* Row 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Social Media Marketing */}
            <Card className="overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-2 animate-fade-in-up">
              <img
                src="/social-media-marketing-strategy.jpg"
                alt="Social Media Marketing"
                className="w-full h-48 sm:h-56 object-cover"
              />
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-3">
                  <TrendingUp className="h-6 w-6 text-primary" />
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground">Social Media Marketing</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Grow Your Following & Engage Your Audience with targeted campaigns across Instagram, Facebook, TikTok,
                  and LinkedIn.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    Content creation & strategy
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    Community management
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    Paid social campaigns
                  </li>
                </ul>
              </div>
            </Card>

            {/* UI/UX Design */}
            <Card className="overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-2 animate-fade-in-up animate-delay-100">
              <img src="/ui-ux-design-process.jpg" alt="UI/UX Design" className="w-full h-48 sm:h-56 object-cover" />
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-3">
                  <PenTool className="h-6 w-6 text-primary" />
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground">UI/UX Design</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Beautiful Interfaces That Users Love - Crafting intuitive designs that blend aesthetics with
                  functionality.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    User research & wireframing
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    Visual design & prototyping
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    User testing & optimization
                  </li>
                </ul>
              </div>
            </Card>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Video Editing */}
            <Card className="overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-2 animate-fade-in-up animate-delay-200">
              <img
                src="/video-editing-production.jpg"
                alt="Video Editing"
                className="w-full h-48 sm:h-56 object-cover"
              />
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-3">
                  <Video className="h-6 w-6 text-primary" />
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground">Video Editing & Production</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Captivating Stories Through Motion - Professional editing and production for YouTube, TikTok, and
                  social media.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    Video editing & color grading
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    Motion graphics & animations
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    YouTube optimization
                  </li>
                </ul>
              </div>
            </Card>

            {/* App Development */}
            <Card className="overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-2 animate-fade-in-up animate-delay-300">
              <img
                src="/app-development-mobile.jpg"
                alt="App Development"
                className="w-full h-48 sm:h-56 object-cover"
              />
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-3">
                  <Smartphone className="h-6 w-6 text-primary" />
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground">App Development</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Innovative Apps That Solve Real Problems - iOS, Android, and cross-platform solutions that users love.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    Native & cross-platform apps
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    Backend development & APIs
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    App store optimization
                  </li>
                </ul>
              </div>
            </Card>
          </div>

          {/* Row 3 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Digital Marketing */}
            <Card className="overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-2 animate-fade-in-up animate-delay-400">
              <img
                src="/digital-marketing-strategy.jpg"
                alt="Digital Marketing"
                className="w-full h-48 sm:h-56 object-cover"
              />
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-3">
                  <Sparkles className="h-6 w-6 text-primary" />
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground">Digital Marketing</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Data-Driven Strategies for Maximum ROI - SEO, PPC, email marketing, and content strategies that
                  convert.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    SEO & SEM optimization
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    Email & content marketing
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    Analytics & reporting
                  </li>
                </ul>
              </div>
            </Card>

            {/* Web Development */}
            <Card className="overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-2 animate-fade-in-up animate-delay-500">
              <img
                src="/web-development-coding.jpg"
                alt="Web Development"
                className="w-full h-48 sm:h-56 object-cover"
              />
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-3">
                  <Globe className="h-6 w-6 text-primary" />
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground">Web Development</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Lightning-Fast, Secure Websites Built for Growth - Responsive, modern web apps that drive conversions.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    Custom web applications
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    E-commerce solutions
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    Maintenance & support
                  </li>
                </ul>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-primary text-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Proven Track Record of Success</h2>
            <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto">
              Real results from businesses just like yours
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 sm:p-8 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 transition-all duration-300 hover:bg-white/30">
              <div className="text-4xl sm:text-5xl font-bold mb-3 text-white">50+</div>
              <p className="text-lg font-semibold mb-2 text-white">Projects Delivered</p>
              <p className="text-sm text-white/95">For satisfied clients across Ireland</p>
            </div>

            <div className="text-center p-6 sm:p-8 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 transition-all duration-300 hover:bg-white/30">
              <div className="text-4xl sm:text-5xl font-bold mb-3 text-white">98%</div>
              <p className="text-lg font-semibold mb-2 text-white">Client Satisfaction</p>
              <p className="text-sm text-white/95">Exceeding expectations every time</p>
            </div>

            <div className="text-center p-6 sm:p-8 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 transition-all duration-300 hover:bg-white/30">
              <div className="text-4xl sm:text-5xl font-bold mb-3 text-white">10+</div>
              <p className="text-lg font-semibold mb-2 text-white">Years Experience</p>
              <p className="text-sm text-white/95">Staying ahead of digital trends</p>
            </div>

            <div className="text-center p-6 sm:p-8 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 transition-all duration-300 hover:bg-white/30">
              <div className="text-4xl sm:text-5xl font-bold mb-3 text-white">300%</div>
              <p className="text-lg font-semibold mb-2 text-white">Average ROI</p>
              <p className="text-sm text-white/95">For our digital marketing clients</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials & CTA Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <p className="text-primary font-semibold mb-2">Client Love</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
              What Our Clients Are Saying
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 sm:p-8 transition-all duration-300 ease-in-out hover:shadow-lg animate-fade-in-up">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">
                    ★
                  </span>
                ))}
              </div>
              <p className="text-muted-foreground mb-4 italic">
                "Clare Web Solutions transformed our online presence. Our website traffic increased by 250% in just 3
                months!"
              </p>
              <p className="font-bold text-foreground">- Sarah O'Brien, E-commerce Store Owner</p>
            </Card>

            <Card className="p-6 sm:p-8 transition-all duration-300 ease-in-out hover:shadow-lg animate-fade-in-up animate-delay-100">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">
                    ★
                  </span>
                ))}
              </div>
              <p className="text-muted-foreground mb-4 italic">
                "Excellent team with outstanding communication. They delivered our app on time and exceeded all
                expectations!"
              </p>
              <p className="font-bold text-foreground">- Michael Doyle, Tech Startup Founder</p>
            </Card>

            <Card className="p-6 sm:p-8 transition-all duration-300 ease-in-out hover:shadow-lg animate-fade-in-up animate-delay-200">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">
                    ★
                  </span>
                ))}
              </div>
              <p className="text-muted-foreground mb-4 italic">
                "Best investment we've made. Their digital marketing strategy brought us qualified leads consistently."
              </p>
              <p className="font-bold text-foreground">- Emma Murphy, Beauty Brand Director</p>
            </Card>
          </div>

          {/* Final CTA */}
          <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-xl p-8 sm:p-12 text-center border border-primary/20">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
              Ready to Grow Your Business?
            </h3>
            <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's chat about your digital goals. We'll create a custom strategy that drives real results for your
              business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-primary hover:bg-primary/90 w-full sm:w-auto">
                  Schedule Your Free Consultation
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                  Learn More About Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
