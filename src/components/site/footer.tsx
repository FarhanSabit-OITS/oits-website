export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-primer-border py-12 text-sm">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="font-bold mb-4 text-gray-900">Company</h3>
            <ul className="space-y-2 text-gray-600">
              <li><Link href="/about" className="hover:text-primer-blue hover:underline">About</Link></li>
              <li><Link href="/blog" className="hover:text-primer-blue hover:underline">Blog</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4 text-gray-900">Services</h3>
            <ul className="space-y-2 text-gray-600">
              <li><Link href="/services" className="hover:text-primer-blue hover:underline">Web Development</Link></li>
              <li><Link href="/services" className="hover:text-primer-blue hover:underline">Mobile Apps</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4 text-gray-900">Connect</h3>
            <ul className="space-y-2 text-gray-600">
              <li><Link href="/contact" className="hover:text-primer-blue hover:underline">Contact</Link></li>
              <li><Link href="#" className="hover:text-primer-blue hover:underline">LinkedIn</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4 text-gray-900">Legal</h3>
            <ul className="space-y-2 text-gray-600">
              <li><Link href="#" className="hover:text-primer-blue hover:underline">Privacy</Link></li>
              <li><Link href="#" className="hover:text-primer-blue hover:underline">Terms</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded bg-gradient-to-br from-primer-blue to-primer-purple flex items-center justify-center text-white text-xs">T</div>
            <span>© {currentYear} TechFirm Inc.</span>
          </div>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-gray-900">Privacy</Link>
            <Link href="#" className="hover:text-gray-900">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}