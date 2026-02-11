import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Heart, CreditCard, Lock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Donate() {
  const [amount, setAmount] = useState<number | string>(50);
  const { toast } = useToast();

  const handleDonate = () => {
    toast({
      title: "Thank You!",
      description: "This is a mock donation. In a real app, this would process $" + amount + ".",
    });
  };

  return (
    <div className="container px-4 md:px-6 py-12 md:py-24 max-w-4xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 text-accent font-bold">
            <Heart className="h-5 w-5 fill-current" />
            Support Our Work
          </div>
          <h1 className="text-4xl font-serif font-bold text-primary">Make a difference today.</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Your contribution directly funds advocacy hours for families in crisis. We are a hybrid organization, meaning every dollar donated goes straight to client services for those who cannot pay.
          </p>
          <ul className="space-y-4 pt-4">
            <li className="flex items-center gap-3">
              <div className="bg-primary/10 p-2 rounded-full font-bold text-primary text-sm">$25</div>
              <span className="text-muted-foreground">Provides transportation for one client to a hearing</span>
            </li>
            <li className="flex items-center gap-3">
              <div className="bg-primary/10 p-2 rounded-full font-bold text-primary text-sm">$50</div>
              <span className="text-muted-foreground">Funds one hour of specialized case management</span>
            </li>
            <li className="flex items-center gap-3">
              <div className="bg-primary/10 p-2 rounded-full font-bold text-primary text-sm">$100</div>
              <span className="text-muted-foreground">Supports a full benefits application submission</span>
            </li>
          </ul>
        </div>

        <Card className="border-t-4 border-t-accent shadow-lg">
          <CardHeader>
            <CardTitle>Secure Donation</CardTitle>
            <CardDescription>Choose your contribution amount</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-3 gap-3">
              {[25, 50, 100, 250, 500].map((val) => (
                <Button
                  key={val}
                  variant={amount === val ? "default" : "outline"}
                  onClick={() => setAmount(val)}
                  className={`h-12 text-lg ${amount === val ? "bg-primary text-white" : "border-primary/20 text-primary"}`}
                >
                  ${val}
                </Button>
              ))}
              <div className="relative">
                 <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                 <Input 
                  type="number" 
                  placeholder="Other" 
                  className="h-12 pl-6"
                  value={typeof amount === 'string' ? amount : ''}
                  onChange={(e) => setAmount(e.target.value)}
                  onFocus={() => setAmount("")}
                 />
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-border">
              <div className="space-y-2">
                <Label>Card Information</Label>
                <div className="relative">
                  <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="0000 0000 0000 0000" className="pl-9" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-2">
                  <Label>Expiry</Label>
                  <Input placeholder="MM/YY" />
                </div>
                <div className="space-y-2">
                  <Label>CVC</Label>
                  <Input placeholder="123" />
                </div>
              </div>
            </div>

            <Button onClick={handleDonate} className="w-full h-12 text-lg font-bold bg-accent hover:bg-accent/90 text-white">
              Donate ${amount || "0"}
            </Button>
            
            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <Lock className="h-3 w-3" />
              Secure SSL Encrypted Transaction
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
