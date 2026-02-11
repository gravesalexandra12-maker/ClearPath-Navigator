import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const intakeSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Valid phone number required"),
  serviceType: z.string().min(1, "Please select a service"),
  description: z.string().min(10, "Please provide a brief description"),
});

const referralSchema = z.object({
  orgName: z.string().min(2, "Organization name is required"),
  contactName: z.string().min(2, "Contact name is required"),
  email: z.string().email("Invalid email address"),
  clientInitials: z.string().max(3, "Initials only for privacy"),
  referralReason: z.string().min(10, "Please explain the reason for referral"),
});

export default function Intake() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("individual");

  const intakeForm = useForm<z.infer<typeof intakeSchema>>({
    resolver: zodResolver(intakeSchema),
  });

  const referralForm = useForm<z.infer<typeof referralSchema>>({
    resolver: zodResolver(referralSchema),
  });

  function onIntakeSubmit(data: z.infer<typeof intakeSchema>) {
    console.log("Intake Data:", data);
    toast({
      title: "Request Received",
      description: "We have received your request and will contact you within 24 hours.",
    });
    intakeForm.reset();
  }

  function onReferralSubmit(data: z.infer<typeof referralSchema>) {
    console.log("Referral Data:", data);
    toast({
      title: "Referral Submitted",
      description: "Thank you for the referral. Our intake team will review it shortly.",
    });
    referralForm.reset();
  }

  return (
    <div className="container px-4 md:px-6 py-12 md:py-16 max-w-4xl mx-auto">
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-4xl font-serif font-bold text-primary">How can we help?</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Whether you are seeking help for yourself or referring a client, please fill out the form below to get started.
        </p>
      </div>

      <Tabs defaultValue="individual" className="w-full" onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2 mb-8 h-auto p-1 bg-muted/50 rounded-lg">
          <TabsTrigger value="individual" className="py-3 text-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">Individual Request</TabsTrigger>
          <TabsTrigger value="partner" className="py-3 text-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">Partner Referral</TabsTrigger>
        </TabsList>

        <TabsContent value="individual">
          <Card>
            <CardHeader>
              <CardTitle>Request Services</CardTitle>
              <CardDescription>Tell us a bit about your situation so we can connect you with the right advocate.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...intakeForm}>
                <form onSubmit={intakeForm.handleSubmit(onIntakeSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={intakeForm.control}
                      name="fullName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Jane Doe" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={intakeForm.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number</FormLabel>
                          <FormControl>
                            <Input placeholder="(555) 555-5555" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <FormField
                    control={intakeForm.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input placeholder="jane@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={intakeForm.control}
                    name="serviceType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Type of Assistance Needed</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a service category" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="benefits">Benefits Navigation (SNAP, Medicaid, etc.)</SelectItem>
                            <SelectItem value="mental-health">Mental Health Advocacy</SelectItem>
                            <SelectItem value="rep">Authorized Representative</SelectItem>
                            <SelectItem value="case-management">General Case Management</SelectItem>
                            <SelectItem value="other">Other / Unsure</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={intakeForm.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>How can we help?</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Please briefly describe your current situation..." 
                            className="min-h-[120px]"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-lg py-6">
                    Submit Request
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="partner">
          <Card>
            <CardHeader>
              <CardTitle>Partner Referral Form</CardTitle>
              <CardDescription>For social workers, healthcare providers, and community partners.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...referralForm}>
                <form onSubmit={referralForm.handleSubmit(onReferralSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={referralForm.control}
                      name="orgName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Organization Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Community Health Center" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={referralForm.control}
                      name="contactName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Your Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Referring Provider" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                     <FormField
                      control={referralForm.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Work Email</FormLabel>
                          <FormControl>
                            <Input placeholder="you@organization.org" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={referralForm.control}
                      name="clientInitials"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Client Initials</FormLabel>
                          <FormControl>
                            <Input placeholder="J.D." maxLength={3} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={referralForm.control}
                    name="referralReason"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Reason for Referral</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Describe the client's needs and current status..." 
                            className="min-h-[120px]"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-white font-bold text-lg py-6">
                    Submit Referral
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
