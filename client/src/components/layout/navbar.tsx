import { Link, useLocation } from "wouter";
import { GraduationCap, Settings } from "lucide-react";

export default function Navbar() {
  const [location] = useLocation();

  const isActive = (path: string) => location === path;

  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-primary flex items-center" data-testid="logo-link">
              <GraduationCap className="mr-2" size={32} />
              LBIS Tech
            </Link>
          </div>
          
          <div className="hidden md:flex space-x-8">
            <Link 
              href="/" 
              className={`transition-colors ${
                isActive('/') 
                  ? 'text-foreground' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              data-testid="nav-home"
            >
              Home
            </Link>
            <Link 
              href="/courses" 
              className={`transition-colors ${
                isActive('/courses') 
                  ? 'text-foreground' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              data-testid="nav-courses"
            >
              Courses
            </Link>
            <Link 
              href="/contact" 
              className={`transition-colors ${
                isActive('/contact') 
                  ? 'text-foreground' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              data-testid="nav-contact"
            >
              Contact
            </Link>
            <Link 
              href="/admin" 
              className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors flex items-center"
              data-testid="nav-admin"
            >
              <Settings className="mr-2" size={16} />
              Admin Dashboard
            </Link>
          </div>
          
          <div className="md:hidden">
            <button className="text-muted-foreground hover:text-foreground" data-testid="mobile-menu-button">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
