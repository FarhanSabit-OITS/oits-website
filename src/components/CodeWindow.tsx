import { motion } from "framer-motion";

export default function CodeWindow() {
  return (
    <section className="bg-gray-900 py-20 text-white">
      <div className="container mx-auto max-w-[1280px] px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold">Automate your workflow</h2>
          <p className="text-gray-400 mt-2">Ship faster with our CI/CD actions.</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mx-auto max-w-4xl overflow-hidden rounded-xl border border-gray-700 shadow-2xl"
        >
          {/* Window Controls */}
          <div className="flex items-center gap-2 bg-gray-800 px-4 py-3 border-b border-gray-700">
            <div className="h-3 w-3 rounded-full bg-red-500" />
            <div className="h-3 w-3 rounded-full bg-yellow-500" />
            <div className="h-3 w-3 rounded-full bg-green-500" />
            <div className="ml-4 text-xs font-mono text-gray-400">workflow.yml</div>
          </div>

          {/* Code Content */}
          <div className="bg-[#0d1117] p-6 font-mono text-sm leading-relaxed overflow-x-auto">
            <div className="flex">
              <span className="w-8 text-right text-gray-600 mr-4 select-none">1</span>
              <span className="text-gray-300">name: <span className="text-[#a5d6ff]">CI</span></span>
            </div>
            <div className="flex">
              <span className="w-8 text-right text-gray-600 mr-4 select-none">2</span>
              <span className="text-gray-300">on: [<span className="text-[#a5d6ff]">push</span>]</span>
            </div>
            <div className="flex">
              <span className="w-8 text-right text-gray-600 mr-4 select-none">3</span>
              <span className="text-gray-300">jobs:</span>
            </div>
            <div className="flex">
              <span className="w-8 text-right text-gray-600 mr-4 select-none">4</span>
              <div className="pl-4">
                <span className="text-[#d2a8ff]">build</span>:
              </div>
            </div>
            <div className="flex">
              <span className="w-8 text-right text-gray-600 mr-4 select-none">5</span>
              <div className="pl-8">
                <span className="text-gray-300">runs-on: <span className="text-[#79c0ff]">ubuntu-latest</span></span>
              </div>
            </div>
            <div className="flex">
              <span className="w-8 text-right text-gray-600 mr-4 select-none">6</span>
              <div className="pl-8">
                <span className="text-gray-300">steps:</span>
              </div>
            </div>
            <div className="flex">
              <span className="w-8 text-right text-gray-600 mr-4 select-none">7</span>
              <div className="pl-12">
                <span className="text-gray-300">- uses: <span className="text-[#a5d6ff]">actions/checkout@v3</span></span>
              </div>
            </div>
            <div className="flex">
              <span className="w-8 text-right text-gray-600 mr-4 select-none">8</span>
              <div className="pl-12">
                <span className="text-[#ffa657]">- name: Run tests</span>
              </div>
            </div>
            <div className="flex">
              <span className="w-8 text-right text-gray-600 mr-4 select-none">9</span>
              <div className="pl-12">
                <span className="text-gray-300">run: <span className="text-[#a5d6ff]">npm test</span></span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}