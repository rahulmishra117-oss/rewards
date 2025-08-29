import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  Award, 
  Shield, 
  Globe,
  Heart,
  Target,
  CheckCircle,
  Building,
  Mail
} from "lucide-react";

const About = () => {
  const values = [
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Trust & Security",
      description: "We prioritize your privacy and data security with enterprise-grade protection."
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Community First",
      description: "Our members are at the heart of everything we do. Your success is our success."
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Fair Rewards",
      description: "We believe in fair compensation for your time and valuable opinions."
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Global Impact",
      description: "Your opinions help shape products and services used by millions worldwide."
    }
  ];



  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-20 lg:py-32">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-success/10"></div>
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary/20 rounded-full blur-3xl opacity-70 animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-success/20 rounded-full blur-3xl opacity-60 animate-pulse delay-1000"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="animate-fade-in">
              <Badge variant="outline" className="w-fit mx-auto bg-background/80 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-colors duration-300">
                <span className="bg-gradient-to-r from-primary to-success bg-clip-text text-transparent font-medium">Est. 2018</span>
              </Badge>
            </div>
            
            <div className="animate-fade-in delay-200">
              <h1 className="text-4xl lg:text-6xl xl:text-7xl font-bold text-balance leading-tight">
                <span className="bg-gradient-to-r from-foreground via-foreground/90 to-foreground bg-clip-text text-transparent">
                  Empowering Voices,
                </span>
                <br />
                <span className="bg-gradient-to-r from-primary via-primary/80 to-success bg-clip-text text-transparent animate-[gradient_3s_ease-in-out_infinite] bg-[length:200%_200%]">
                  Rewarding Opinions
                </span>
              </h1>
            </div>
            
            <div className="animate-fade-in delay-400">
              <p className="text-xl lg:text-2xl text-muted-foreground text-balance max-w-3xl mx-auto leading-relaxed">
                We're on a mission to bridge the gap between consumers and brands by creating the world's most trusted platform for sharing opinions and earning fair rewards.
              </p>
            </div>
            
            {/* Floating accent elements */}
            <div className="absolute top-10 left-10 w-4 h-4 bg-primary/30 rounded-full animate-bounce delay-500"></div>
            <div className="absolute top-20 right-16 w-6 h-6 bg-success/40 rounded-full animate-bounce delay-700"></div>
            <div className="absolute bottom-16 left-20 w-3 h-3 bg-warning/50 rounded-full animate-bounce delay-1000"></div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl lg:text-4xl font-bold">
                  Our Mission
                </h2>
                <p className="text-lg text-muted-foreground">
                  At Applause One, we believe that everyone's opinion matters. We've created a platform where your voice can directly influence the products and services you use every day, while earning real rewards for your time and insights.
                </p>
                <p className="text-lg text-muted-foreground">
                  Since 2018, we've been committed to making market research more democratic, transparent, and rewarding for millions of people worldwide.
                </p>
                <div className="flex items-center space-x-4">
                  <CheckCircle className="h-6 w-6 text-success" />
                  <span className="font-medium">5+ million trusted members</span>
                </div>
                <div className="flex items-center space-x-4">
                  <CheckCircle className="h-6 w-6 text-success" />
                  <span className="font-medium">$45+ million paid out</span>
                </div>
                <div className="flex items-center space-x-4">
                  <CheckCircle className="h-6 w-6 text-success" />
                  <span className="font-medium">150+ million surveys completed</span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <Card className="card-hover border-0 shadow-card">
                  <CardContent className="p-6 text-center">
                    <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-primary">5.2M+</h3>
                    <p className="text-muted-foreground">Active Members</p>
                  </CardContent>
                </Card>
                <Card className="card-hover border-0 shadow-card">
                  <CardContent className="p-6 text-center">
                    <Globe className="h-12 w-12 text-success mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-success">50+</h3>
                    <p className="text-muted-foreground">Countries</p>
                  </CardContent>
                </Card>
                <Card className="card-hover border-0 shadow-card">
                  <CardContent className="p-6 text-center">
                    <Award className="h-12 w-12 text-warning mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-warning">$45M+</h3>
                    <p className="text-muted-foreground">Paid Out</p>
                  </CardContent>
                </Card>
                <Card className="card-hover border-0 shadow-card">
                  <CardContent className="p-6 text-center">
                    <Building className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-primary">500+</h3>
                    <p className="text-muted-foreground">Brand Partners</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Our Values
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              These core values guide everything we do and shape how we interact with our community.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="card-hover border-0 shadow-card">
                <CardContent className="p-8 text-center space-y-4">
                  <div className="bg-primary/10 rounded-full p-4 w-fit mx-auto text-primary">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>



      {/* Contact Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <h2 className="text-3xl lg:text-4xl font-bold">
              Get in Touch
            </h2>
            <p className="text-xl text-muted-foreground">
              Have questions about our mission, values, or how we operate? We'd love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8 py-6">
                <Mail className="h-5 w-5 mr-2" />
                Contact Us
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                Join Our Community
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;