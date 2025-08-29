import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  MessageCircle, 
  Clock, 
  Users,
  Headphones,
  Globe,
  Shield,
  Zap,
  Heart,
  CheckCircle
} from "lucide-react";

const Contact = () => {
  const contactMethods = [
    {
      icon: <Mail className="h-6 w-6" />,
      title: "Email Support",
      description: "Get help via email within 24 hours",
      value: "support@applauseone.com",
      action: "Send Email",
      color: "text-primary"
    },
    {
      icon: <MessageCircle className="h-6 w-6" />,
      title: "Live Chat",
      description: "Chat with our support team instantly",
      value: "Available 24/7",
      action: "Start Chat",
      color: "text-success"
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: "Phone Support",
      description: "Speak directly with our team",
      value: "+1 (555) 123-4567",
      action: "Call Now",
      color: "text-warning"
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Office Location",
      description: "Visit our headquarters",
      value: "123 Survey Street, Opinion City, OC 12345",
      action: "Get Directions",
      color: "text-blue-500"
    }
  ];

  const supportHours = [
    { day: "Monday - Friday", hours: "9:00 AM - 8:00 PM EST" },
    { day: "Saturday", hours: "10:00 AM - 6:00 PM EST" },
    { day: "Sunday", hours: "12:00 PM - 5:00 PM EST" }
  ];

  const quickHelp = [
    {
      icon: <Users className="h-5 w-5" />,
      title: "Account Issues",
      description: "Login problems, password reset, account verification"
    },
    {
      icon: <Zap className="h-5 w-5" />,
      title: "Payment & Rewards",
      description: "Missing points, redemption issues, payment questions"
    },
    {
      icon: <Shield className="h-5 w-5" />,
      title: "Technical Support",
      description: "App bugs, website issues, browser compatibility"
    },
    {
      icon: <Heart className="h-5 w-5" />,
      title: "General Inquiries",
      description: "Partnerships, media requests, general questions"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-success/5 py-20 lg:py-32">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-success/10"></div>
        <div className="absolute top-16 left-1/4 w-80 h-80 bg-primary/15 rounded-full blur-3xl opacity-50 animate-pulse"></div>
        <div className="absolute bottom-16 right-1/4 w-72 h-72 bg-success/15 rounded-full blur-3xl opacity-60 animate-pulse delay-1000"></div>
        <div className="absolute top-20 left-16 w-5 h-5 bg-primary/50 rounded-full animate-bounce delay-500"></div>
        <div className="absolute top-32 right-20 w-3 h-3 bg-success/60 rounded-full animate-bounce delay-800"></div>
        <div className="absolute bottom-24 left-1/3 w-4 h-4 bg-warning/50 rounded-full animate-bounce delay-1100"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-6">
              <div className="animate-fade-in">
                <Badge variant="outline" className="w-fit mx-auto bg-background/80 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-colors duration-300">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  <span className="bg-gradient-to-r from-primary to-success bg-clip-text text-transparent font-medium">Contact Support</span>
                </Badge>
              </div>
              
              <div className="animate-fade-in delay-200">
                <h1 className="text-4xl lg:text-6xl xl:text-7xl font-bold text-balance leading-tight">
                  <span className="bg-gradient-to-r from-foreground via-foreground/90 to-foreground bg-clip-text text-transparent">
                    Get in Touch
                  </span>
                  <br />
                  <span className="bg-gradient-to-r from-primary via-primary/80 to-success bg-clip-text text-transparent animate-[gradient_3s_ease-in-out_infinite] bg-[length:200%_200%]">
                    We're Here to Help
                  </span>
                </h1>
              </div>
              
              <div className="animate-fade-in delay-400">
                <p className="text-xl lg:text-2xl text-muted-foreground text-balance max-w-3xl mx-auto leading-relaxed">
                  Have a question, need support, or want to share feedback? Our friendly team is ready to help you succeed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Choose How to Reach Us
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Multiple ways to get the help you need, when you need it.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactMethods.map((method, index) => (
              <Card key={index} className="card-hover border-0 shadow-card group">
                <CardContent className="p-8 text-center space-y-4">
                  <div className={`bg-primary/10 rounded-full p-4 w-fit mx-auto ${method.color} group-hover:scale-110 transition-transform duration-300`}>
                    {method.icon}
                  </div>
                  <h3 className="text-xl font-semibold">{method.title}</h3>
                  <p className="text-muted-foreground text-sm">{method.description}</p>
                  <p className="font-medium text-foreground">{method.value}</p>
                  <Button variant="outline" size="sm" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    {method.action}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-3xl lg:text-4xl font-bold">
                    Send Us a Message
                  </h2>
                  <p className="text-lg text-muted-foreground">
                    Fill out the form below and we'll get back to you within 24 hours.
                  </p>
                </div>
                
                <Card className="border-0 shadow-card">
                  <CardContent className="p-8">
                    <form className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">First Name</label>
                          <Input placeholder="Enter your first name" className="transition-all duration-300 focus:scale-[1.02]" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Last Name</label>
                          <Input placeholder="Enter your last name" className="transition-all duration-300 focus:scale-[1.02]" />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Email Address</label>
                        <Input type="email" placeholder="Enter your email" className="transition-all duration-300 focus:scale-[1.02]" />
                      </div>
                      
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Subject</label>
                        <Input placeholder="What's this about?" className="transition-all duration-300 focus:scale-[1.02]" />
                      </div>
                      
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Message</label>
                        <Textarea 
                          placeholder="Tell us more about your question or concern..." 
                          rows={6}
                          className="transition-all duration-300 focus:scale-[1.02] resize-none"
                        />
                      </div>
                      
                      <Button className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all duration-300 hover:scale-105 hover:-translate-y-0.5">
                        <Send className="h-4 w-4 mr-2" />
                        Send Message
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Support Info */}
              <div className="space-y-8">
                {/* Support Hours */}
                <Card className="border-0 shadow-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <Clock className="h-5 w-5 text-primary" />
                      Support Hours
                    </CardTitle>
                    <CardDescription>
                      Our team is available during these hours
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {supportHours.map((schedule, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <span className="font-medium">{schedule.day}</span>
                        <span className="text-muted-foreground">{schedule.hours}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Quick Help */}
                <Card className="border-0 shadow-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <Headphones className="h-5 w-5 text-success" />
                      Quick Help Topics
                    </CardTitle>
                    <CardDescription>
                      Common issues we can help you with
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {quickHelp.map((topic, index) => (
                      <div key={index} className="flex gap-4 p-4 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                        <div className="text-primary">
                          {topic.icon}
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-medium">{topic.title}</h4>
                          <p className="text-sm text-muted-foreground">{topic.description}</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Trust Indicators */}
                <Card className="border-0 shadow-card bg-gradient-to-br from-primary/5 to-success/5">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <h3 className="font-semibold text-lg">Why Contact Us?</h3>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <CheckCircle className="h-4 w-4 text-success" />
                          <span className="text-sm">24-hour response guarantee</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <CheckCircle className="h-4 w-4 text-success" />
                          <span className="text-sm">Friendly, knowledgeable support team</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <CheckCircle className="h-4 w-4 text-success" />
                          <span className="text-sm">Multiple contact options available</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <CheckCircle className="h-4 w-4 text-success" />
                          <span className="text-sm">Trusted by 5M+ members worldwide</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Quick answers to common questions. Can't find what you're looking for? Contact us directly!
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="card-hover border-0 shadow-card">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-3">How quickly will I get a response?</h3>
                <p className="text-muted-foreground text-sm">
                  We aim to respond to all inquiries within 24 hours, often much sooner. Live chat gets immediate responses during business hours.
                </p>
              </CardContent>
            </Card>
            
            <Card className="card-hover border-0 shadow-card">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-3">Can I call for urgent issues?</h3>
                <p className="text-muted-foreground text-sm">
                  Yes! Our phone support is available during business hours for urgent account or payment issues.
                </p>
              </CardContent>
            </Card>
            
            <Card className="card-hover border-0 shadow-card">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-3">What information should I include?</h3>
                <p className="text-muted-foreground text-sm">
                  Include your email address, a clear description of the issue, and any relevant screenshots or error messages.
                </p>
              </CardContent>
            </Card>
            
            <Card className="card-hover border-0 shadow-card">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-3">Do you offer support in other languages?</h3>
                <p className="text-muted-foreground text-sm">
                  Currently, we provide support in English, Spanish, and French. We're expanding to more languages soon.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;