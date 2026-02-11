import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, HeartHandshake, Scale, FileText, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Services() {
  const services = [
    {
      icon: <FileText className="h-10 w-10 text-primary" />,
      title: "Benefits Navigation",
      description: "Expert guidance through complex public benefit applications including Medicaid, SNAP, SSDI, and housing assistance.",
      features: [
        "Eligibility assessment",
        "Application assistance",
        "Documentation gathering",
        "Appeal support"
      ]
    },
    {
      icon: <HeartHandshake className="h-10 w-10 text-primary" />,
      title: "Mental Health Advocacy",
      description: "Dedicated support for individuals navigating the mental healthcare system to ensure access to appropriate treatment.",
      features: [
        "Provider referrals",
        "Treatment coordination",
        "Rights advocacy",
        "Crisis planning"
      ]
    },
    {
      icon: <Scale className="h-10 w-10 text-primary" />,
      title: "Authorized Representative",
      description: "Serving as your official representative for social services and healthcare decisions when you need a trusted voice.",
      features: [
        "Official agency representation",
        "Communication management",
        "Decision support",
        "Records access"
      ]
    },
    {
      icon: <Users className="h-10 w-10 text-primary" />,
      title: "Case Management",
      description: "Holistic, long-term support to coordinate care, housing, and stability goals for sustainable wellbeing.",
      features: [
        "Care planning",
        "Resource linkage",
        "Ongoing monitoring",
        "Goal setting"
      ]
    }
  ];

  return (
    <div className="flex flex-col gap-12 pb-16">
      <section className="bg-secondary/30 py-16 md:py-24">
        <div className="container px-4 md:px-6 text-center max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary">Our Services</h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            We provide comprehensive support designed to empower you through every step of your journey toward stability and health.
          </p>
        </div>
      </section>

      <section className="container px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="border-border/50 shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
              <CardHeader>
                <div className="bg-primary/5 w-fit p-4 rounded-full mb-4">
                  {service.icon}
                </div>
                <CardTitle className="text-2xl font-serif font-bold text-primary">{service.title}</CardTitle>
                <CardDescription className="text-base mt-2">{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-muted-foreground">
                      <Check className="h-5 w-5 text-accent flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-primary text-white py-16 mt-8">
        <div className="container px-4 md:px-6 text-center">
          <h2 className="text-3xl font-serif font-bold mb-6">Not sure what you need?</h2>
          <p className="text-primary-foreground/90 max-w-2xl mx-auto mb-8 text-lg">
            Our intake specialists can help assess your situation and recommend the best path forward.
          </p>
          <Link href="/intake">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-bold px-8">
              Speak with a Specialist <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
