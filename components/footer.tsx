"use client"

import Link from "next/link"
import { Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="animate-fade-in">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 bg-primary-foreground rounded-lg flex items-center justify-center">
                <span className="text-primary font-bold text-xs">CWS</span>
              </div>
              <span className="font-bold text-lg">Clare Web Solutions</span>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Transforming businesses through innovative digital solutions in Ireland.
            </p>
          </div>

          {/* Links */}
          <div className="animate-fade-in animate-delay-100">
            <h3 className="font-bold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-primary-foreground/80 transition-all duration-300 ease-in-out">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-primary-foreground/80 transition-all duration-300 ease-in-out"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-primary-foreground/80 transition-all duration-300 ease-in-out"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-primary-foreground/80 transition-all duration-300 ease-in-out"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="animate-fade-in animate-delay-200">
            <h3 className="font-bold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <span className="hover:text-primary-foreground/80 transition-all duration-300 ease-in-out cursor-default">
                  Web Development
                </span>
              </li>
              <li>
                <span className="hover:text-primary-foreground/80 transition-all duration-300 ease-in-out cursor-default">
                  App Development
                </span>
              </li>
              <li>
                <span className="hover:text-primary-foreground/80 transition-all duration-300 ease-in-out cursor-default">
                  Digital Marketing
                </span>
              </li>
              <li>
                <span className="hover:text-primary-foreground/80 transition-all duration-300 ease-in-out cursor-default">
                  UI/UX Design
                </span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="animate-fade-in animate-delay-300">
            <h3 className="font-bold mb-4">Contact</h3>
            <div className="space-y-3 text-sm">
              <div className="flex gap-2 items-start">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <div>
                  <p>The Dawn, Bog Road</p>
                  <p>Lisdoonvarna, County Clare</p>
                </div>
              </div>
              <div className="flex gap-2 items-center">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <a
                  href="tel:+353892704388"
                  className="hover:text-primary-foreground/80 transition-all duration-300 ease-in-out"
                >
                  +353 89 270 4388
                </a>
              </div>
              <div className="flex gap-2 items-center">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <a
                  href="mailto:hello@clareweb.ie"
                  className="hover:text-primary-foreground/80 transition-all duration-300 ease-in-out"
                >
                  hello@clareweb.ie
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-primary-foreground/80 gap-4">
            <p>&copy; {currentYear} Clare Web Solutions. All rights reserved.</p>
            <div className="flex gap-4 sm:gap-6 flex-wrap justify-center">
              <Link
                href="/privacy-policy"
                className="hover:text-primary-foreground transition-all duration-300 ease-in-out"
              >
                Privacy Policy
              </Link>
              <Link
                href="/return-policy"
                className="hover:text-primary-foreground transition-all duration-300 ease-in-out"
              >
                Return Policy
              </Link>
              <Link href="#" className="hover:text-primary-foreground transition-all duration-300 ease-in-out">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
