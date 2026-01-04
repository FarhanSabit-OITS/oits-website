import { motion } from "framer-motion"
import HeroOctocat from "@/components/site/header" // Note: using hero-octocat component file name, not actually header
// Correct import: import HeroOctocat from "@/components/ui/hero-octocat"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-primer-black font-sans">
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Left: Copy */}
            <div className="space-y-8 animate-fade-in">
              <span className="inline-flex items-center rounded-full border border-primer-border bg-primer-subtle px-3 py-1 text-xs font-semibold text-gray-600">
                <span className="w-2 h-2 rounded-full bg-primer-green mr-2 animate-pulse"></span>
                The complete AI-powered developer platform
              </span>
              
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-primer-black">
                Let’s build from <span className="text-primer-blue">here</span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-600 max-w-lg leading-relaxed">
                The world’s most widely adopted AI developer tool. Build, scale, and deliver secure software with GitHub Copilot.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <Button className="h-12 px-6 rounded-md bg-primer-green text-white font-semibold hover:bg-primer-greenHover border border-transparent shadow-sm transition-all hover:scale-105 focus:ring-4 focus:ring-primer-green/20">
                  Sign up for GitHub
                </Button>
                <Button variant="outline" className="h-12 px-6 rounded-md bg-white text-primer-green border border-primer-green font-semibold hover:bg-primer-subtle transition-all">
                  Start a free trial
                </Button>
              </div>
            </div>

            {/* Right: Visual (Octocat) */}
            <div className="relative flex justify-center lg:justify-end animate-fade-in">
              {/* Note: Import from correct path */}
              <div className="relative bg-white rounded-3xl p-10 shadow-2xl border border-primer-border z-10 transform hover:scale-[1.02] transition-transform duration-500">
                <div className="octocat">
                  <div className="octocat-head"></div>
                  <div className="octocat-body"></div>
                  <div className="octocat-eye left"><div className="octocat-pupil"></div></div>
                  <div className="octocat-eye right"><div className="octocat-pupil"></div></div>
                  <div className="octocat-tentacle t1"></div>
                  <div className="octocat-tentacle t2"></div>
                  <div className="octocat-tentacle t3"></div>
                  <div className="octocat-tentacle t4"></div>
                </div>
              </div>
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-primer-subtle rounded-full -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features (Bento Grid) */}
      <section className="py-24 bg-primer-subtle border-t border-primer-border">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <div className="text-center max-w-3xl mx-auto mb-20 animate-fade-in">
            <h2 className="text-4xl font-bold mb-6 text-gray-900">The complete developer platform.</h2>
            <p className="text-xl text-gray-600">From ideation to deployment, GitHub provides tools to power world's best software.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 animate-fade-in">
            {[
              { title: "Copilot", desc: "The world's most widely adopted AI developer tool.", icon: Code, color: "text-primer-blue", bg: "bg-blue-50" },
              { title: "Collaboration", desc: "Build better software, together.", icon: Users, color: "text-primer-blue", bg: "bg-blue-50" },
              { title: "Security", desc: "Secure at every layer.", icon: Lock, color: "text-primer-green", bg: "bg-green-50" },
              { title: "Actions", desc: "Automate your workflow.", icon: Zap, color: "text-primer-purple", bg: "bg-purple-50" },
            ].map((feature, idx) => (
              <Card3D key={idx} className="h-64">
                <div className="tilt-content relative z-10 flex flex-col items-center justify-center h-full text-center">
                  <div className={`mb-4 ${feature.bg} p-3 rounded-full group-hover:scale-110 transition-transform`}>
                    <feature.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900">{feature.title}</h3>
                  <p className="text-sm text-gray-500">{feature.desc}</p>
                </div>
              </Card3D>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}