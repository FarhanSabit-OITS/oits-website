import { Separator } from "@/components/ui/separator";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-50 border-t py-12 text-sm">
      <div className="container mx-auto max-w-[1280px] px-4 md:px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5 mb-12">
          {/* Columns */}
          <div className="space-y-4">
            <h3 className="font-bold mb-4">Product</h3>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" className="hover:underline hover:text-git-blue">Features</a></li>
              <li><a href="#" className="hover:underline hover:text-git-blue">Security</a></li>
              <li><a href="#" className="hover:underline hover:text-git-blue">Team</a></li>
              <li><a href="#" className="hover:underline hover:text-git-blue">Enterprise</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="font-bold mb-4">Platform</h3>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" className="hover:underline hover:text-git-blue">Developer API</a></li>
              <li><a href="#" className="hover:underline hover:text-git-blue">Partners</a></li>
              <li><a href="#" className="hover:underline hover:text-git-blue">Atom</a></li>
              <li><a href="#" className="hover:underline hover:text-git-blue">Electron</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="font-bold mb-4">Support</h3>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" className="hover:underline hover:text-git-blue">Docs</a></li>
              <li><a href="#" className="hover:underline hover:text-git-blue">Community Forum</a></li>
              <li><a href="#" className="hover:underline hover:text-git-blue">Professional Services</a></li>
              <li><a href="#" className="hover:underline hover:text-git-blue">Status</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="font-bold mb-4">Company</h3>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" className="hover:underline hover:text-git-blue">About</a></li>
              <li><a href="#" className="hover:underline hover:text-git-blue">Blog</a></li>
              <li><a href="#" className="hover:underline hover:text-git-blue">Careers</a></li>
              <li><a href="#" className="hover:underline hover:text-git-blue">Press</a></li>
            </ul>
          </div>
        </div>

        <Separator className="mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center text-gray-500">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            {/* Simple Icon Logo */}
            <div className="h-6 w-6 rounded-full bg-gray-800 flex items-center justify-center text-white text-xs">G</div>
            <span>© {currentYear} YourBrand, Inc.</span>
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-gray-900">Terms</a>
            <a href="#" className="hover:text-gray-900">Privacy</a>
            <a href="#" className="hover:text-gray-900">Sitemap</a>
            <a href="#" className="hover:text-gray-900">What is Git?</a>
          </div>
        </div>
      </div>
    </footer>
  );
}