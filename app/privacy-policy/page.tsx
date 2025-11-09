import Link from "next/link"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen flex flex-col bg-background">
      <Navigation />

      <section className="flex-1 py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-12 animate-fade-in">
            <Link href="/">
              <Button variant="ghost" className="mb-6">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Privacy Policy</h1>
            <p className="text-muted-foreground text-lg">Last updated: {new Date().toLocaleDateString()}</p>
          </div>

          {/* Content */}
          <div className="space-y-12 animate-fade-in-up text-foreground">
            {/* Section 1 */}
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">1. Introduction</h2>
              <p className="text-muted-foreground leading-relaxed">
                Clare Web Solutions ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy
                explains how we collect, use, disclose, and safeguard your information when you visit our website and
                use our digital services.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Please read this Privacy Policy carefully. If you do not agree with our policies and practices, please
                do not use our services.
              </p>
            </section>

            {/* Section 2 */}
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">2. Information We Collect</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Personal Information You Provide</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We collect personal information that you voluntarily provide when you:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 mt-3 ml-2">
                    <li>Fill out our contact form</li>
                    <li>Request our services</li>
                    <li>Subscribe to our newsletter</li>
                    <li>Communicate with us via email or phone</li>
                    <li>Create an account on our platform</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Automatic Information Collection</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    When you visit our website, we automatically collect certain information about your device and usage
                    patterns, including:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 mt-3 ml-2">
                    <li>IP address</li>
                    <li>Browser type and version</li>
                    <li>Pages visited and time spent on pages</li>
                    <li>Referring website</li>
                    <li>Device type and operating system</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 3 */}
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">3. How We Use Your Information</h2>
              <p className="text-muted-foreground leading-relaxed">
                We use the information we collect for various purposes, including:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-2">
                <li>Providing and improving our services</li>
                <li>Responding to your inquiries and requests</li>
                <li>Sending marketing and promotional communications</li>
                <li>Analyzing website usage and performance</li>
                <li>Ensuring compliance with legal obligations</li>
                <li>Protecting against fraud and security threats</li>
              </ul>
            </section>

            {/* Section 4 */}
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">4. Data Security</h2>
              <p className="text-muted-foreground leading-relaxed">
                We implement comprehensive security measures to protect your personal information from unauthorized
                access, alteration, disclosure, or destruction. Our security measures include:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-2">
                <li>SSL encryption for data transmission</li>
                <li>Secure servers and firewalls</li>
                <li>Regular security audits and updates</li>
                <li>Limited access to personal information</li>
                <li>Employee confidentiality agreements</li>
              </ul>
            </section>

            {/* Section 5 */}
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">5. Cookies and Tracking</h2>
              <p className="text-muted-foreground leading-relaxed">
                We use cookies and similar tracking technologies to enhance your experience on our website. These help
                us understand how you use our site and improve our services. You can control cookie settings through
                your browser preferences.
              </p>
            </section>

            {/* Section 6 */}
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">6. Third-Party Sharing</h2>
              <p className="text-muted-foreground leading-relaxed">
                We do not sell, trade, or rent your personal information to third parties. We may share your information
                only with trusted service providers who assist us in operating our website and conducting our business,
                under strict confidentiality agreements.
              </p>
            </section>

            {/* Section 7 */}
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">7. Your Rights</h2>
              <p className="text-muted-foreground leading-relaxed">You have the right to:</p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-2">
                <li>Access your personal information</li>
                <li>Request correction of inaccurate information</li>
                <li>Request deletion of your data</li>
                <li>Opt-out of marketing communications</li>
                <li>Withdraw consent at any time</li>
              </ul>
            </section>

            {/* Section 8 */}
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">8. Contact Us</h2>
              <p className="text-muted-foreground leading-relaxed">
                If you have questions about this Privacy Policy or our privacy practices, please contact us at:
              </p>
              <div className="bg-muted p-6 rounded-lg mt-4">
                <p className="font-semibold text-foreground mb-2">Clare Web Solutions</p>
                <p className="text-muted-foreground">The Dawn, Bog Road</p>
                <p className="text-muted-foreground">Lisdoonvarna, County Clare V95Y1E8</p>
                <p className="text-muted-foreground mt-3">
                  Email:{" "}
                  <a href="mailto:hello@clareweb.ie" className="text-primary hover:underline">
                    hello@clareweb.ie
                  </a>
                </p>
                <p className="text-muted-foreground">
                  Phone:{" "}
                  <a href="tel:+353892704388" className="text-primary hover:underline">
                    +353 89 270 4388
                  </a>
                </p>
              </div>
            </section>

            {/* Section 9 */}
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">9. Changes to This Policy</h2>
              <p className="text-muted-foreground leading-relaxed">
                We may update this Privacy Policy periodically. We will notify you of any changes by posting the new
                Privacy Policy on this page with an updated "Last updated" date. Your continued use of our services
                following the posting of revised Privacy Policy means you accept and agree to the changes.
              </p>
            </section>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
