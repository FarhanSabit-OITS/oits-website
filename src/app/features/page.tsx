'use client'

import { motion } from "framer-motion"
import Header from "@/components/site/header"
import Footer from "@/components/site/footer"
import { Card3D } from "@/components/ui/3d-card"
import { Code, Zap, Users, Shield, Terminal, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function Features() {
  const features = [
    {
      title: "Copilot",
      desc: "The world's most widely adopted AI developer tool.",
      icon: Zap,
      color: "text-primer-blue",
      bg: "bg-blue-50",
      link: "/"
    },
    {
      title: "Collaboration",
      desc: "Build better software, together with version control.",
      icon: Users,
      color: "text-primer-blue",
      bg: "bg-blue-50",
      link: "/"
    },
    {
      title: "Security",
      desc: "Secure at every layer with vulnerability scanning.",
      icon: Shield,
      color: "text-primer-green",
      bg: "bg-green-50",
      link: "/"
    },
    {
      title: "Actions",
      desc: "Automate your workflow with CI/CD pipelines.",
      icon: Terminal,
      color: "text-primer-purple",
      bg: "bg-purple-50",
      link: "/"
    },
  ]

  const codeSnippet = [
    { text: "name: CI\n", class: "text-white" },
    { text: "on: [push]\n", class: "text-[#a5d6ff]" },
    { text: "jobs:\n", class: "text-white" },
    { text: "  build:\n", class: "text-white" },
    { text: "    runs-on: ubuntu-latest\n", class: "text-white" },
    { text: "    steps:\n", class: "text-white" },
    { text: "      - uses: actions/checkout@v3\n", class: "text-[#a5d6ff]" },
    { text: "      - name: Run tests\n", class: "text-[#ffa657]" },
    { text: "      - run: npm test\n", class: "text-white" },
  ]

  return (
    <main className="min-h-screen bg-white text-primer-black font-sans">
      <Header activePage="/features" />

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-primer-subtle border-b border-primer-border">
        <div className="container mx-auto px-4 md:px-8 lg:px-16 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            The complete developer platform.
          </motion.h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            From ideation to deployment, GitHub provides tools to power the world's best software.
          </p>
        </div>
      </section>

      {/* Bento Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.h2 
              initial={{ opacity: 0 }} 
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-4xl font-bold mb-6 text-gray-900"
            >
              Unlock your full potential.
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {features.map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card3D className="h-64">
                  <div className="tilt-content relative z-10 flex flex-col items-center justify-center h-full text-center p-6">
                    <div className={`mb-4 ${feature.bg} p-3 rounded-full group-hover:scale-110 transition-transform`}>
                      <feature.icon className={`w-8 h-8 ${feature.color}`} />
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-gray-900">{feature.title}</h3>
                    <p className="text-gray-500 mb-6">{feature.desc}</p>
                    <Link href="#" className="text-primer-blue font-semibold hover:underline inline-flex items-center">
                      Learn more <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>
                </Card3D>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Code Visual (Automation) */}
      <section className="py-24 bg-primer-dark text-gray-300">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            
            {/* Left: Controls */}
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Automate everything</h2>
              <p className="text-gray-400 mb-8">Build, test, and deploy your code right from GitHub with Actions.</p>
              
              <div className="space-y-4">
                <button className="w-full text-left p-4 rounded-lg border border-gray-700 bg-transparent hover:bg-gray-800 hover:border-primer-blue transition-all flex items-center justify-between group active-tab">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-900/30 rounded text-primer-blue"><Terminal className="w-6 h-6" /></div>
                    <div>
                      <div className="font-bold text-white">Actions</div>
                      <div className="text-xs text-gray-500">CI/CD Pipelines</div>
                    </div>
                  </div>
                </button>
                <button className="w-full text-left p-4 rounded-lg border border-gray-700 bg-transparent hover:bg-gray-800 hover:border-primer-green transition-all flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-900/30 rounded text-primer-green"><Shield className="w-6 h-6" /></div>
                    <div>
                      <div className="font-bold text-white">Advanced Security</div>
                      <div className="text-xs text-gray-500">Vulnerability Scanning</div>
                    </div>
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
                  </div>
                </button>
              </div>
            </div>

            {/* Right: Code Window */}
            <div>
              <div className="rounded-lg bg-[#0d1117] border border-primer-border shadow-2xl overflow-hidden font-mono text-sm">
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-3 bg-[#161b22] border-b border-gray-700">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-red-500"></div>
                    <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                    <div className="h-3 w-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="text-xs text-gray-400">.github/workflows/build.yml</div>
                </div>
                
                {/* Code Body */}
                <div className="p-6 leading-relaxed min-h-[300px]">
                  {codeSnippet.map((line, i) => (
                    <div key={i} className={line.class}>
                      {line.text}
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}