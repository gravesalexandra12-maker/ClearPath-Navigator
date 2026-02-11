import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2, Shield, Users, Heart } from "lucide-react";
import heroImage from "@/assets/hero-support.png";
import communityImage from "@/assets/community-advocacy.png";

export default function Home() {
  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section */}
      <section className="relative w-full bg-secondary/20 overflow-hidden">
        <div className="container px-4 md:px-6 py-12 md:py-24 lg:py-32 grid md:grid-cols-2 gap-8 items-center">
          <div className="flex flex-col gap-6 z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium w-fit">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/40 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Hybrid Nonprofit & Social Enterprise
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-primary leading-tight">
              Navigating Systems, <br />
              <span className="text-accent">Restoring Hope.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-lg leading-relaxed">
              We serve as authorized representatives and health navigators for adults with mental health challenges and low-income families dealing with public benefits.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-2">
              <Link href="/intake">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold h-12 px-8 shadow-lg shadow-primary/20">
                  Request Help
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" size="lg" className="h-12 px-8 border-primary/20 text-primary hover:bg-primary/5">
                  Our Mission
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-accent/10 rounded-full blur-3xl opacity-50 -z-10"></div>
            <img 
              src={heroImage} 
              alt="Hands supporting each other" 
              className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/3] border-4 border-white transform rotate-2 hover:rotate-0 transition-transform duration-500"
            />
          </div>
        </div>
      </section>

      {/* Mission/Trust Section */}
      <section className="container px-4 md:px-6">
        <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="bg-card p-8 rounded-xl shadow-sm border border-border/50 hover:shadow-md transition-shadow">
            <div className="bg-primary/10 p-3 rounded-full w-fit mb-4 mx-auto md:mx-0">
              <Shield className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-serif font-bold mb-3">Authorized Representation</h3>
            <p className="text-muted-foreground">
              We act as your official voice in complex systems, ensuring your rights are protected and your needs are met.
            </p>
          </div>
          <div className="bg-card p-8 rounded-xl shadow-sm border border-border/50 hover:shadow-md transition-shadow">
            <div className="bg-secondary p-3 rounded-full w-fit mb-4 mx-auto md:mx-0">
              <Heart className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-serif font-bold mb-3">Mental Health Focus</h3>
            <p className="text-muted-foreground">
              Specialized support for adults navigating mental health challenges, with compassion and understanding.
            </p>
          </div>
          <div className="bg-card p-8 rounded-xl shadow-sm border border-border/50 hover:shadow-md transition-shadow">
            <div className="bg-accent/10 p-3 rounded-full w-fit mb-4 mx-auto md:mx-0">
              <Users className="h-8 w-8 text-accent" />
            </div>
            <h3 className="text-xl font-serif font-bold mb-3">Holistic Support</h3>
            <p className="text-muted-foreground">
              From public benefits to housing stability, we look at the whole picture to help families thrive.
            </p>
          </div>
        </div>
      </section>

      {/* Feature Split Section */}
      <section className="bg-muted/30 py-16">
        <div className="container px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 relative">
             <img 
              src={communityImage} 
              alt="Community advocacy illustration" 
              className="rounded-2xl shadow-xl w-full object-cover aspect-video"
            />
          </div>
          <div className="order-1 md:order-2 space-y-6">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary">
              We walk the path with you.
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Navigating public benefits and healthcare systems can be overwhelming, especially when managing mental health challenges. ClearPath Advocacy Foundation cuts through the red tape.
            </p>
            <ul className="space-y-4 mt-4">
              {[
                "Medicaid & Medicare Enrollment Assistance",
                "SSI/SSDI Application Support",
                "SNAP & Housing Benefit Navigation",
                "Crisis Intervention & Advocacy"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
            <Link href="/services">
              <Button variant="link" className="mt-4 p-0 text-primary font-bold text-lg hover:text-primary/80">
                Explore All Services <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container px-4 md:px-6">
        <div className="bg-primary rounded-3xl p-8 md:p-16 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-4xl font-serif font-bold">
              Ready to find a clear path forward?
            </h2>
            <p className="text-primary-foreground/90 text-lg">
              Whether you need help for yourself, a family member, or a client, our team is ready to listen and act.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
              <Link href="/intake">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-bold border-none">
                  Get Started
                </Button>
              </Link>
              <Link href="/donate">
                <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10 hover:text-white">
                  Support Our Mission
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
