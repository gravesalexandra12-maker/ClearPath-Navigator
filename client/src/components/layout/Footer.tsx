import { Link } from "wouter";
import { HeartHandshake, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary/30 border-t border-border mt-auto">
      <div className="container px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/">
              <a className="flex items-center gap-2 font-serif font-bold text-xl text-primary">
                <HeartHandshake className="h-6 w-6" />
                <span>ClearPath Advocacy</span>
              </a>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Empowering families and individuals through compassionate advocacy,
              benefits navigation, and mental health support.
            </p>
          </div>

          <div>
            <h3 className="font-serif font-bold text-lg mb-4 text-primary">Services</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/services"><a className="hover:text-primary transition-colors">Benefits Navigation</a></Link></li>
              <li><Link href="/services"><a className="hover:text-primary transition-colors">Mental Health Advocacy</a></Link></li>
              <li><Link href="/services"><a className="hover:text-primary transition-colors">Authorized Representative</a></Link></li>
              <li><Link href="/services"><a className="hover:text-primary transition-colors">Case Management</a></Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif font-bold text-lg mb-4 text-primary">Organization</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/about"><a className="hover:text-primary transition-colors">About Us</a></Link></li>
              <li><Link href="/about"><a className="hover:text-primary transition-colors">Our Vision</a></Link></li>
              <li><Link href="/intake"><a className="hover:text-primary transition-colors">Partner With Us</a></Link></li>
              <li><Link href="/donate"><a className="hover:text-primary transition-colors">Donate</a></Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif font-bold text-lg mb-4 text-primary">Contact</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-accent" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-accent" />
                <span>help@clearpathadvocacy.org</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent" />
                <span>123 Hope Street, Suite 100<br/>Cityville, ST 12345</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-12 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} ClearPath Advocacy Foundation. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
