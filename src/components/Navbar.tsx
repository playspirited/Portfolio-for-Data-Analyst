import { useState } from "react";
import { BarChart3, Instagram, Facebook, Twitter, Youtube, Linkedin, Menu, X } from "lucide-react";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  const navItems = [
    { label: 'About Me', id: 'about' },
    { label: 'Featured Projects', id: 'projects' },
    { label: 'Testimonials', id: 'testimonials' },
    { label: 'Contact Me', id: 'contact' },
  ];

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        {/* Top Section: Logo and Contact */}
        <div className="flex justify-between items-start mb-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-900 rounded flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg text-gray-900">Abdinasir mohamed yusuf</h1>
              <p className="text-xs text-gray-500">Data Analyst & Insights Specialist</p>
            </div>
          </div>
          
          {/* Contact Info - Desktop */}
          <div className="hidden md:flex gap-12 text-sm">
            <div>
              <p className="text-gray-400 mb-1">Write Me</p>
              <a href="mailto:abdinasirm088@gmail.com" className="text-gray-700 hover:text-gray-900">
              abdinasirm088@gmail.com
              </a>
            </div>
            <div>
              <p className="text-gray-400 mb-1">Call Me</p>
              <a href="tel:252 610731906" className="text-gray-700 hover:text-gray-900">
                252 610731906
              </a>
            </div>
          </div>
          
          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        
        {/* Navigation and Social - Desktop */}
        <div className="hidden md:flex justify-between items-center">
          <div className="flex gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>
          
          <div className="flex gap-3">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" 
               className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center hover:bg-gray-200 transition-colors">
              <Instagram className="w-4 h-4 text-gray-700" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
               className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center hover:bg-gray-200 transition-colors">
              <Facebook className="w-4 h-4 text-gray-700" />
            </a>
            <a href="https://x.com/xhush66" target="_blank" rel="noopener noreferrer"
               className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center hover:bg-gray-200 transition-colors">
              <Twitter className="w-4 h-4 text-gray-700" />
            </a>
            <a href="https://www.tiktok.com/@c.r665" target="_blank" rel="noopener noreferrer"
               className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center hover:bg-gray-200 transition-colors">
              <Youtube className="w-4 h-4 text-gray-700" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
               className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center hover:bg-gray-200 transition-colors">
              <Linkedin className="w-4 h-4 text-gray-700" />
            </a>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4">
            <div className="space-y-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left text-sm text-gray-600 hover:text-gray-900 py-2"
                >
                  {item.label}
                </button>
              ))}
            </div>
            
            <div className="pt-4 border-t border-gray-100">
              <p className="text-xs text-gray-400 mb-2">Write Me</p>
              <a href="mailto:sarah.johnson@email.com" className="text-sm text-gray-700 block mb-3">
                sarah.johnson@email.com
              </a>
              <p className="text-xs text-gray-400 mb-2">Call Me</p>
              <a href="tel:+12345678900" className="text-sm text-gray-700 block">
                +1 (234) 567 89 00
              </a>
            </div>
            
            <div className="flex gap-3 pt-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" 
                 className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center">
                <Instagram className="w-4 h-4 text-gray-700" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
                 className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center">
                <Facebook className="w-4 h-4 text-gray-700" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
                 className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center">
                <Twitter className="w-4 h-4 text-gray-700" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"
                 className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center">
                <Youtube className="w-4 h-4 text-gray-700" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                 className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center">
                <Linkedin className="w-4 h-4 text-gray-700" />
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
