import Header from "@/components/site/header"
import Footer from "@/components/site/footer"

export default function Terms() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Header activePage="/terms" />
      
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-8 lg:px-16 max-w-4xl">
          <h1 className="text-3xl font-bold mb-8">Terms of Service</h1>
          
          <div className="prose prose max-w-none text-gray-600 space-y-4">
            <p><strong>Last Updated:</strong> October 24, 2025</p>
            
            <h3 className="text-xl font-bold text-gray-900 mt-6">1. Acceptance of Terms</h3>
            <p>By accessing and using TechFirm services, you agree to be bound by the following terms and conditions. If you disagree with any part of these terms, you must not access our services.</p>
            
            <h3 className="text-xl font-bold text-gray-900 mt-6">2. Services</h3>
            <p>TechFirm provides software development, maintenance, and consulting services. We reserve the right to modify or discontinue services at any time without prior notice.</p>
            
            <h3 className="text-xl font-bold text-gray-900 mt-6">3. Payment Terms</h3>
            <p>All fees are payable in advance. For projects over $10,000, a 50% deposit is required to commence work. Final payment is due upon project delivery.</p>
            
            <h3 className="text-xl font-bold text-gray-900 mt-6">4. Intellectual Property</h3>
            <p>Client retains all rights to the final product and code delivered. TechFirm retains the right to use generic code snippets in future projects unless explicitly agreed otherwise.</p>
            
            <h3 className="text-xl font-bold text-gray-900 mt-6">5. Limitation of Liability</h3>
            <p>TechFirm shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of the use of our services.</p>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  )
}