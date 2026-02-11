import founderImage from "@/assets/founder-vision.png";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function About() {
  return (
    <div className="flex flex-col pb-16">
      <section className="bg-background py-16 md:py-24">
        <div className="container px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent font-medium text-sm">
              Our Story
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary leading-tight">
              Driven by compassion, <br/>Defined by action.
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              ClearPath Advocacy Foundation was founded on a simple belief: no one should have to face a complex crisis alone.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We recognized a gap in the system where vulnerable adults and families were falling through the cracks—not because help wasn't available, but because accessing it was impossibly difficult.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Today, we stand as a hybrid organization—combining the mission-driven heart of a nonprofit with the efficiency and sustainability of a social enterprise.
            </p>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-primary/5 rounded-2xl transform translate-x-4 translate-y-4 -z-10"></div>
            <img 
              src={founderImage} 
              alt="ClearPath Founder" 
              className="rounded-2xl shadow-lg w-full object-cover aspect-[4/5]"
            />
          </div>
        </div>
      </section>

      <section className="bg-secondary/30 py-16 md:py-24">
        <div className="container px-4 md:px-6 max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-3xl font-serif font-bold text-primary">Our Vision</h2>
          <p className="text-xl md:text-2xl font-serif italic text-muted-foreground leading-relaxed">
            "We envision a world where every individual, regardless of their mental health status or income, has a knowledgeable advocate by their side to ensure their rights are respected and their basic needs are met with dignity."
          </p>
          <div className="pt-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Families Served", value: "500+" },
              { label: "Benefits Secured", value: "$2M+" },
              { label: "Years Active", value: "5" },
              { label: "Partner Agencies", value: "25+" }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container px-4 md:px-6 py-16 text-center">
        <h2 className="text-3xl font-serif font-bold text-primary mb-8">Join Our Mission</h2>
        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <Link href="/intake">
            <Button size="lg" className="bg-primary text-white hover:bg-primary/90">
              Partner With Us
            </Button>
          </Link>
          <Link href="/donate">
            <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/5">
              Make a Donation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
