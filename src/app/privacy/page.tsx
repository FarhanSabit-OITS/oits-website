import Header from "@/components/site/header"
import Footer from "@/components/site/footer"

export default function Privacy() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Header activePage="/privacy" />
      
      <section className="py-16">
        <div className="container mx-auto px-4 md:px-8 lg:px-16 max-w-4xl">
          <h1 className="text-3xl font-bold mb-8">Privacy Policy</h1>
          
          <div className="prose prose max-w-none text-gray-600 space-y-4">
            <p><strong>Last Updated:</strong> October 24, 2025</p>
            
            <h3 className="text-xl font-bold text-gray-900 mt-6">1. Information We Collect</h3>
            <p>We collect information you provide directly to us (e.g., name, email, project details) when you request a quote or use our contact form.</p>
            
            <h3 className="text-xl font-bold text-gray-900 mt-6">2. How We Use Your Information</h3>
            <p>We use your information to communicate with you about your projects, process payments (via third-party providers), and improve our services.</p>
            
            <h3 className="text-xl font-bold text-gray-900 mt-6">3. Data Security</h3>
            <p>We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction.</p>
            
            <h3 className="text-xl font-bold text-gray-900 mt-6">4. Sharing of Information</h3>
            <p>We do not sell, trade, or otherwise transfer your information to outside parties without your consent, except as described in this policy.</p>
            
            <h3 className="text-xl font-bold text-gray-900 mt-6">5. Your Rights</h3>
            <p>You have the right to access, correct, or delete your personal data at any time.</p>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  )
}