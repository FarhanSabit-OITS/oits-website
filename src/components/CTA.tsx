import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="bg-gray-50 py-24 border-t border-gray-200">
      <div className="container mx-auto max-w-[1280px] px-4 md:px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">Millions of developers call us home.</h2>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Whether you’re scaling your development process or just learning to code, our platform is where you belong.
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button className="h-12 rounded-md bg-git-green text-white hover:bg-git-greenHover border-0 px-8">
            Start your free trial
          </Button>
          <Button variant="outline" className="h-12 rounded-md border-gray-300 hover:bg-white px-8">
            Contact Sales <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}