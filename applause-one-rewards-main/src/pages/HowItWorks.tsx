import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { 
  UserPlus, 
  ClipboardList, 
  DollarSign, 
  Gift,
  CheckCircle,
  Clock,
  Star,
  Shield
} from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      step: "01",
      icon: <UserPlus className="h-8 w-8" />,
      title: "Sign Up Free",
      description: "Create your account in less than 2 minutes. No fees, no commitments.",
      details: [
        "Quick registration process",
        "Email verification",
        "Profile setup"
      ]
    },
    {
      step: "02", 
      icon: <ClipboardList className="h-8 w-8" />,
      title: "Complete Surveys",
      description: "Answer questions about products, services, and topics you care about.",
      details: [
        "5-15 minute surveys",
        "Mobile-friendly",
        "Various topics"
      ]
    },
    {
      step: "03",
      icon: <DollarSign className="h-8 w-8" />,
      title: "Earn Points",
      description: "Every completed survey earns you points that convert to real USD.",
      details: [
        "$0.50 - $5.00 per survey",
        "Instant point crediting",
        "Bonus opportunities"
      ]
    },
    {
      step: "04",
      icon: <Gift className="h-8 w-8" />,
      title: "Redeem Rewards", 
      description: "Cash out your earnings via PayPal or choose from hundreds of gift cards.",
      details: [
        "Minimum $5 cashout",
        "Instant delivery",
        "No expiration dates"
      ]
    }
  ];

  const benefits = [
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Flexible Schedule",
      description: "Complete surveys whenever you want, wherever you are"
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Data Security", 
      description: "Your personal information is protected with enterprise-grade security"
    },
    {
      icon: <Star className="h-6 w-6" />,
      title: "Quality Surveys",
      description: "We partner with top brands to bring you relevant, interesting surveys"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-blue-500/5 py-20 lg:py-32">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-blue-500/10"></div>
        <div className="absolute top-16 left-1/4 w-80 h-80 bg-primary/15 rounded-full blur-3xl opacity-50 animate-pulse"></div>
        <div className="absolute bottom-16 right-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl opacity-60 animate-pulse delay-1000"></div>
        <div className="absolute top-20 left-16 w-5 h-5 bg-primary/50 rounded-full animate-bounce delay-500"></div>
        <div className="absolute top-32 right-20 w-3 h-3 bg-blue-500/60 rounded-full animate-bounce delay-800"></div>
        <div className="absolute bottom-24 left-1/3 w-4 h-4 bg-success/50 rounded-full animate-bounce delay-1100"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16 max-w-4xl mx-auto">
            <div className="space-y-8">
              <div className="animate-fade-in">
                <Badge variant="outline" className="mb-4 bg-background/80 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-colors duration-300">
                  <span className="bg-gradient-to-r from-primary to-blue-500 bg-clip-text text-transparent font-medium">Simple Process</span>
                </Badge>
              </div>
              
              <div className="animate-fade-in delay-200">
                <h1 className="text-4xl lg:text-6xl xl:text-7xl font-bold mb-6 leading-tight">
                  <span className="bg-gradient-to-r from-foreground via-foreground/90 to-foreground bg-clip-text text-transparent">
                    How It
                  </span>{" "}
                  <span className="bg-gradient-to-r from-primary via-primary/80 to-blue-500 bg-clip-text text-transparent animate-[gradient_3s_ease-in-out_infinite] bg-[length:200%_200%]">
                    Works
                  </span>
                </h1>
              </div>
              
              <div className="animate-fade-in delay-400">
                <p className="text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                  Getting started with Applause One is simple. Follow these four easy steps to start earning money for your opinions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4">

        {/* Steps Section */}
        <section className="py-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Four Simple Steps to Success
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Start earning in minutes with our straightforward process
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-20">
            {steps.map((step, index) => (
              <Card key={index} className="card-hover relative border-0 shadow-card group">
                <CardContent className="p-8 text-center space-y-6">
                  <div className="bg-primary/10 rounded-full p-4 w-fit mx-auto text-primary group-hover:scale-110 transition-transform duration-300">
                    {step.icon}
                  </div>
                  <div className="space-y-4">
                    <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mx-auto shadow-lg shadow-primary/25">
                      {step.step}
                    </div>
                    <h3 className="text-xl font-semibold">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                    <ul className="space-y-2 text-sm">
                      {step.details.map((detail, idx) => (
                        <li key={idx} className="flex items-center justify-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-success" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute -right-4 top-1/2 transform -translate-y-1/2 w-8 h-px bg-gradient-to-r from-primary/50 to-transparent"></div>
                )}
              </Card>
            ))}
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16 bg-muted/30 rounded-2xl mb-16">
          <div className="container mx-auto px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Why Choose Applause One?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                We're committed to providing the best survey experience with fair compensation and respect for your time.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="text-center space-y-4">
                  <div className="bg-primary/10 rounded-full p-3 w-fit mx-auto text-primary">
                    {benefit.icon}
                  </div>
                  <h3 className="text-lg font-semibold">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="card-hover">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-3">How much can I earn?</h3>
                <p className="text-muted-foreground">
                  Most members earn $75-$200 per month depending on survey availability and time spent. Each survey pays $0.50-$5.00.
                </p>
              </CardContent>
            </Card>
            <Card className="card-hover">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-3">When do I get paid?</h3>
                <p className="text-muted-foreground">
                  Payments are processed instantly once you reach the $5 minimum. PayPal transfers are immediate, gift cards are delivered within minutes.
                </p>
              </CardContent>
            </Card>
            <Card className="card-hover">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-3">Is it really free?</h3>
                <p className="text-muted-foreground">
                  Yes! There are no signup fees, membership fees, or hidden costs. We make money from our research partners, not from you.
                </p>
              </CardContent>
            </Card>
            <Card className="card-hover">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-3">What type of surveys?</h3>
                <p className="text-muted-foreground">
                  Topics include consumer products, technology, healthcare, entertainment, politics, and more. All surveys are legitimate market research.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* CTA */}
        <div className="text-center bg-gradient-to-r from-primary to-primary-dark rounded-2xl p-12 text-primary-foreground">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Join over 5 million members who trust Applause One to share their opinions and earn real money.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-6" asChild>
              <Link to="/member/dashboard">Start Earning Now</Link>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-white text-white hover:bg-white hover:text-primary" asChild>
              <Link to="/rewards">View Rewards</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;