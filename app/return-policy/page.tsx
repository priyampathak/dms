import Link from "next/link"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default function ReturnPolicy() {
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
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Return & Refund Policy</h1>
            <p className="text-muted-foreground text-lg">Last updated: {new Date().toLocaleDateString()}</p>
          </div>

          {/* Content */}
          <div className="space-y-12 animate-fade-in-up text-foreground">
            {/* Section 1 */}
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">1. Overview</h2>
              <p className="text-muted-foreground leading-relaxed">
                At Clare Web Solutions, we are committed to delivering exceptional service and ensuring your complete
                satisfaction. This Return & Refund Policy outlines the terms and conditions for returning or canceling
                our services and receiving refunds.
              </p>
            </section>

            {/* Section 2 */}
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">2. Refund Eligibility</h2>
              <p className="text-muted-foreground leading-relaxed">
                Refunds are considered on a case-by-case basis depending on the nature of our service and your specific
                situation. The following conditions apply:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-2">
                <li>Requests must be made within 30 days of service commencement</li>
                <li>Services must not have been substantially completed</li>
                <li>The request must be submitted in writing with a detailed explanation</li>
                <li>Refunds are not available for services already delivered and accepted</li>
                <li>Custom development work may have limited refund eligibility</li>
              </ul>
            </section>

            {/* Section 3 */}
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">3. Refund Process</h2>
              <div className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">To request a refund, please follow these steps:</p>
                <ol className="list-decimal list-inside text-muted-foreground space-y-2 ml-2">
                  <li>
                    Contact us via email at{" "}
                    <a href="mailto:hello@clareweb.ie" className="text-primary hover:underline">
                      hello@clareweb.ie
                    </a>{" "}
                    with your request
                  </li>
                  <li>Provide your order/contract details and reason for the refund request</li>
                  <li>Our team will review your request within 5-7 business days</li>
                  <li>If approved, we will process your refund within 14 business days</li>
                  <li>Refunds will be issued to the original payment method</li>
                </ol>
              </div>
            </section>

            {/* Section 4 */}
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">4. Non-Refundable Items</h2>
              <p className="text-muted-foreground leading-relaxed">
                The following items and services are generally non-refundable:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-2">
                <li>Services fully completed and delivered</li>
                <li>Content created based on your specifications</li>
                <li>Third-party integrations and licenses</li>
                <li>Rush delivery or expedited services</li>
                <li>Services used or partially completed</li>
                <li>Domain registrations and hosting services</li>
              </ul>
            </section>

            {/* Section 5 */}
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">5. Subscription Cancellation</h2>
              <p className="text-muted-foreground leading-relaxed">For subscription-based services:</p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-2">
                <li>You may cancel your subscription at any time</li>
                <li>Cancellations take effect at the end of your current billing cycle</li>
                <li>No refunds are provided for unused portions of the subscription</li>
                <li>Your data will be retained for 30 days after cancellation</li>
                <li>All services will cease immediately upon cancellation request</li>
              </ul>
            </section>

            {/* Section 6 */}
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">6. Partial Refunds</h2>
              <p className="text-muted-foreground leading-relaxed">
                In certain circumstances, we may offer partial refunds based on:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-2">
                <li>Work completed versus work remaining</li>
                <li>Time invested in your project</li>
                <li>Resources used and materials consumed</li>
                <li>Extent of service utilization</li>
              </ul>
            </section>

            {/* Section 7 */}
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">7. Service Failure Refunds</h2>
              <p className="text-muted-foreground leading-relaxed">
                If we fail to deliver services as agreed, or if services are not performed to a professional standard,
                we will:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-2">
                <li>Attempt to resolve the issue within 10 business days</li>
                <li>Re-do the work without additional charge</li>
                <li>Offer a partial or full refund if resolution is not possible</li>
                <li>Maintain open communication throughout the process</li>
              </ul>
            </section>

            {/* Section 8 */}
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">8. Payment and Deposits</h2>
              <p className="text-muted-foreground leading-relaxed">
                For projects requiring deposits or advance payments:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-2">
                <li>Deposits are non-refundable once work has commenced</li>
                <li>Unused deposits may be credited toward future services</li>
                <li>A signed agreement will detail deposit and refund terms</li>
              </ul>
            </section>

            {/* Section 9 */}
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">9. Dispute Resolution</h2>
              <p className="text-muted-foreground leading-relaxed">In case of disputes regarding refunds:</p>
              <ol className="list-decimal list-inside text-muted-foreground space-y-2 ml-2">
                <li>Contact our support team with detailed documentation</li>
                <li>We will attempt to resolve within 14 business days</li>
                <li>Escalation to management for complex cases</li>
                <li>Final decision will be communicated in writing</li>
              </ol>
            </section>

            {/* Section 10 */}
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">10. Contact Us</h2>
              <p className="text-muted-foreground leading-relaxed">
                For refund requests, inquiries, or concerns about this policy, please contact us:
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

            {/* Section 11 */}
            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">11. Policy Updates</h2>
              <p className="text-muted-foreground leading-relaxed">
                We reserve the right to modify this Return & Refund Policy at any time. Changes will be posted on this
                page with an updated "Last updated" date. Your continued use of our services indicates your acceptance
                of any changes to this policy.
              </p>
            </section>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
