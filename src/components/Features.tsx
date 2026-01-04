import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Code, Users, Shield, Rocket, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const features = [
  {
    icon: Code,
    title: "Copilot",
    desc: "The world’s most widely adopted AI developer tool.",
    color: "text-purple-600",
    bg: "bg-purple-50",
    link: "Explore Copilot"
  },
  {
    icon: Users,
    title: "Collaboration",
    desc: "Build better software, together. The best teams run on OUR_PLATFORM.",
    color: "text-blue-600",
    bg: "bg-blue-50",
    link: "Explore Collaboration"
  },
  {
    icon: Shield,
    title: "Security",
    desc: "Secure at every layer. We scan for vulnerabilities and fix them.",
    color: "text-green-600",
    bg: "bg-green-50",
    link: "Explore Security"
  }
];

export default function Features() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto max-w-[1280px] px-4 md:px-6">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mb-4">
            The complete developer platform.
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Whether you’re a startup or an enterprise, our platform scales with your workflow.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Left Column: Feature Cards */}
          <div className="grid gap-6 sm:grid-cols-2">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="h-full border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <CardHeader>
                    <div className={`h-12 w-12 rounded-md ${feature.bg} ${feature.color} flex items-center justify-center mb-4`}>
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-6">{feature.desc}</p>
                    <Button variant="link" className="h-auto p-0 text-git-blue hover:text-blue-700 flex items-center gap-1">
                      {feature.link} <ChevronRight className="h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Right Column: Accordion FAQ style */}
          <div className="rounded-lg border border-gray-200 bg-gray-50 p-6">
            <h3 className="text-xl font-bold mb-6">Why choose us?</h3>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1" className="border-b border-gray-200">
                <AccordionTrigger>Is it free for open source?</AccordionTrigger>
                <AccordionContent>
                  Yes! We provide free hosting and tools for public open source projects, with generous tiers for private projects.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2" className="border-b border-gray-200">
                <AccordionTrigger>Can I self-host?</AccordionTrigger>
                <AccordionContent>
                  Absolutely. Our self-hosted solution is available for enterprise customers who need complete control over their infrastructure.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>How does the AI integration work?</AccordionTrigger>
                <AccordionContent>
                  We use advanced Large Language Models trained on code to suggest completions, fix bugs, and explain complex logic right in your editor.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}