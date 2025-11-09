"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { ArrowRight, Users, Award, Target } from "lucide-react"

export default function About() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-background to-muted">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-4">
            <p className="text-primary font-semibold text-lg">About The Dawn</p>
            <h1 className="text-5xl sm:text-6xl font-bold text-foreground">Bringing Your Vision to Life</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              A passionate team of digital experts dedicated to transforming businesses through innovative solutions
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img src="/team-building-the-future-of-digital.jpg" alt="The Dawn team" className="rounded-lg shadow-xl" />
            </div>
            <div className="space-y-6">
              <div>
                <h2 className="text-4xl font-bold text-foreground mb-4">Our Journey</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  Founded in Lisdoonvarna, County Clare, The Dawn emerged from a simple vision: to help businesses
                  unlock their digital potential through expert strategy and cutting-edge technology.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  Over the years, we've grown from a small startup to a trusted partner for over 50 businesses across
                  Ireland and beyond. Each project we undertake is an opportunity to push boundaries and deliver
                  exceptional results.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Today, we're proud to lead the digital transformation journey for businesses of all sizes, helping
                  them thrive in an increasingly digital world.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">Our Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">What drives us every single day</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 bg-background">
              <div className="h-14 w-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <Target className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">Focused Excellence</h3>
              <p className="text-muted-foreground leading-relaxed">
                We concentrate our efforts on delivering exceptional results for every project, no matter the size.
              </p>
            </Card>

            <Card className="p-8 bg-background">
              <div className="h-14 w-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <Award className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">Innovation</h3>
              <p className="text-muted-foreground leading-relaxed">
                We stay ahead of industry trends and continuously explore new technologies and methodologies.
              </p>
            </Card>

            <Card className="p-8 bg-background">
              <div className="h-14 w-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <Users className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">Partnership</h3>
              <p className="text-muted-foreground leading-relaxed">
                We work collaboratively with our clients, treating your success as our own.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">50+</div>
              <p className="text-lg text-muted-foreground">Projects Completed</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">30+</div>
              <p className="text-lg text-muted-foreground">Satisfied Clients</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">10+</div>
              <p className="text-lg text-muted-foreground">Years Experience</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">100%</div>
              <p className="text-lg text-muted-foreground">Client Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted">
        <div className="max-w-6xl mx-auto text-center space-y-6">
          <h2 className="text-4xl font-bold text-foreground">Let's Work Together</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join 50+ businesses that have transformed their digital presence with The Dawn.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Get In Touch
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
