import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { 
  HelpCircle, 
  MessageCircle, 
  Mail, 
  Phone, 
  Search, 
  FileText, 
  Shield, 
  CreditCard,
  Gift,
  Users,
  Clock,
  AlertCircle,
  CheckCircle,
  Book,
  Video,
  Send
} from "lucide-react";

const Help = () => {
  const helpCategories = [
    {
      id: "getting-started",
      title: "Getting Started",
      icon: <Book className="h-5 w-5" />,
      articles: [
        { title: "How to create an account", description: "Step-by-step guide to join our community" },
        { title: "Completing your first survey", description: "Everything you need to know about surveys" },
        { title: "Understanding your dashboard", description: "Navigate your member area with ease" },
        { title: "Profile setup and verification", description: "Optimize your profile for more opportunities" }
      ]
    },
    {
      id: "surveys",
      title: "Surveys & Earning",
      icon: <FileText className="h-5 w-5" />,
      articles: [
        { title: "How to find available surveys", description: "Discover earning opportunities" },
        { title: "Survey completion tips", description: "Maximize your success rate" },
        { title: "Points system explained", description: "Understanding how points work" },
        { title: "Why was I disqualified?", description: "Common reasons and how to avoid them" }
      ]
    },
    {
      id: "rewards",
      title: "Rewards & Redemption",
      icon: <Gift className="h-5 w-5" />,
      articles: [
        { title: "How to redeem your points", description: "Step-by-step redemption process" },
        { title: "Available reward options", description: "Explore all redemption choices" },
        { title: "Delivery times and methods", description: "When and how you'll receive rewards" },
        { title: "Reward troubleshooting", description: "Common issues and solutions" }
      ]
    },
    {
      id: "account",
      title: "Account & Security",
      icon: <Shield className="h-5 w-5" />,
      articles: [
        { title: "Account security best practices", description: "Keep your account safe" },
        { title: "Updating personal information", description: "How to change your details" },
        { title: "Password reset and recovery", description: "Regain access to your account" },
        { title: "Account verification process", description: "Complete your verification" }
      ]
    }
  ];

  const faqItems = [
    {
      question: "How long does it take to receive my rewards?",
      answer: "PayPal cash is instant (within minutes), gift cards are delivered within 1-24 hours, and physical rewards take 3-7 business days for processing and shipping."
    },
    {
      question: "Why was I disqualified from a survey?",
      answer: "Disqualifications happen when your profile doesn't match the survey requirements, or if you provide inconsistent answers. This is normal and helps ensure quality data for our clients."
    },
    {
      question: "How can I earn more points?",
      answer: "Complete more surveys, refer friends, participate in special promotions, and keep your profile updated to receive more survey invitations."
    },
    {
      question: "What's the minimum amount I can redeem?",
      answer: "The minimum redemption is $5 (500 points) for most rewards. Some premium rewards may have higher minimums."
    },
    {
      question: "Do my points expire?",
      answer: "Points remain active as long as you earn at least 1 point every 365 days. Active members never lose their points."
    },
    {
      question: "Can I change my reward after redemption?",
      answer: "Once a reward is processed, it cannot be changed or canceled. Please double-check your selection before confirming."
    },
    {
      question: "How do I update my email address?",
      answer: "Go to your Profile settings, update your email address, and verify the new email through the confirmation link we'll send you."
    },
    {
      question: "Is my personal information secure?",
      answer: "Yes, we use bank-level encryption and never sell your personal information. We only share anonymized survey responses with our research partners."
    }
  ];

  const contactMethods = [
    {
      icon: <MessageCircle className="h-6 w-6" />,
      title: "Live Chat",
      description: "Get instant help from our support team",
      availability: "24/7 available",
      action: "Start Chat",
      primary: true
    },
    {
      icon: <Mail className="h-6 w-6" />,
      title: "Email Support",
      description: "Send us a detailed message",
      availability: "Response within 24 hours",
      action: "Send Email"
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: "Phone Support",
      description: "Speak directly with our team",
      availability: "Mon-Fri, 9AM-6PM EST",
      action: "Call Now"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary/5 via-background to-blue-500/5 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-blue-500/10"></div>
        <div className="absolute top-10 right-1/4 w-80 h-80 bg-primary/15 rounded-full blur-3xl opacity-50 animate-pulse"></div>
        <div className="absolute bottom-10 left-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl opacity-60 animate-pulse delay-1000"></div>
        <div className="absolute top-16 left-16 w-5 h-5 bg-primary/50 rounded-full animate-bounce delay-500"></div>
        <div className="absolute top-32 right-20 w-3 h-3 bg-blue-500/60 rounded-full animate-bounce delay-800"></div>
        <div className="absolute bottom-24 left-1/3 w-4 h-4 bg-success/50 rounded-full animate-bounce delay-1100"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto space-y-8">
            <div className="space-y-6">
              <div className="animate-fade-in">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto backdrop-blur-sm border border-primary/20 hover:border-primary/40 transition-colors duration-300">
                  <HelpCircle className="h-8 w-8 text-primary" />
                </div>
              </div>
              
              <div className="animate-fade-in delay-200">
                <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-foreground via-foreground/90 to-foreground bg-clip-text text-transparent">
                    How Can We
                  </span>
                  <br />
                  <span className="bg-gradient-to-r from-primary via-primary/80 to-blue-500 bg-clip-text text-transparent animate-[gradient_3s_ease-in-out_infinite] bg-[length:200%_200%]">
                    Help You?
                  </span>
                </h1>
              </div>
              
              <div className="animate-fade-in delay-400">
                <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                  Find answers to your questions, get support, and learn how to make the most of your survey rewards experience.
                </p>
              </div>
            </div>
            
            {/* Search Bar */}
            <div className="animate-fade-in delay-600">
              <div className="max-w-2xl mx-auto">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input 
                    placeholder="Search for help articles, FAQs, or topics..." 
                    className="pl-12 pr-4 py-6 text-lg border-2 focus:border-primary bg-background/80 backdrop-blur-sm hover:bg-background/90 transition-all duration-300"
                  />
                  <Button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all duration-300" size="sm">
                    Search
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="browse" className="max-w-6xl mx-auto">
            <TabsList className="grid w-full grid-cols-3 mb-12">
              <TabsTrigger value="browse" className="text-base">
                <Book className="h-4 w-4 mr-2" />
                Browse Help
              </TabsTrigger>
              <TabsTrigger value="faq" className="text-base">
                <HelpCircle className="h-4 w-4 mr-2" />
                FAQ
              </TabsTrigger>
              <TabsTrigger value="contact" className="text-base">
                <MessageCircle className="h-4 w-4 mr-2" />
                Contact Support
              </TabsTrigger>
            </TabsList>

            {/* Browse Help */}
            <TabsContent value="browse" className="space-y-12">
              <div className="text-center space-y-4">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">Help Categories</h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                  Browse our comprehensive help articles organized by topic
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {helpCategories.map((category) => (
                  <Card key={category.id} className="h-full border-2 hover:border-primary/20 transition-all duration-300 group">
                    <CardHeader className="pb-4">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                          {category.icon}
                        </div>
                        <CardTitle className="text-xl">{category.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {category.articles.map((article, index) => (
                          <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                            <FileText className="h-4 w-4 text-muted-foreground mt-1 flex-shrink-0" />
                            <div>
                              <h4 className="font-medium text-foreground hover:text-primary transition-colors">
                                {article.title}
                              </h4>
                              <p className="text-sm text-muted-foreground">{article.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Quick Stats */}
              <Card className="border-2 border-primary/10 bg-gradient-to-r from-primary/5 to-primary/10">
                <CardContent className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    <div className="space-y-2">
                      <div className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">150+</div>
                      <div className="text-sm font-medium text-muted-foreground">Help articles</div>
                      <p className="text-xs text-muted-foreground">Comprehensive guides and tutorials</p>
                    </div>
                    <div className="space-y-2">
                      <div className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">24/7</div>
                      <div className="text-sm font-medium text-muted-foreground">Support available</div>
                      <p className="text-xs text-muted-foreground">Get help whenever you need it</p>
                    </div>
                    <div className="space-y-2">
                      <div className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">95%</div>
                      <div className="text-sm font-medium text-muted-foreground">Issue resolution rate</div>
                      <p className="text-xs text-muted-foreground">We solve problems quickly</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* FAQ */}
            <TabsContent value="faq" className="space-y-12">
              <div className="text-center space-y-4">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">Frequently Asked Questions</h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                  Quick answers to the most common questions from our community
                </p>
              </div>

              <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="space-y-4">
                  {faqItems.map((item, index) => (
                    <AccordionItem 
                      key={index} 
                      value={`item-${index}`} 
                      className="border-2 border-muted/30 rounded-xl px-6 py-2 hover:border-primary/20 transition-colors"
                    >
                      <AccordionTrigger className="text-left font-semibold text-base py-6 hover:no-underline">
                        {item.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground pb-6 text-base leading-relaxed">
                        {item.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>

              <div className="text-center">
                <p className="text-muted-foreground mb-4">Can't find what you're looking for?</p>
                <Button variant="outline" size="lg">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Contact Support
                </Button>
              </div>
            </TabsContent>

            {/* Contact Support */}
            <TabsContent value="contact" className="space-y-12">
              <div className="text-center space-y-4">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">Contact Our Support Team</h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                  Choose your preferred way to get in touch with us. We're here to help!
                </p>
              </div>

              {/* Contact Methods */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                {contactMethods.map((method, index) => (
                  <Card key={index} className={`text-center h-full border-2 transition-all duration-300 ${
                    method.primary 
                      ? 'border-primary/30 bg-gradient-to-br from-primary/5 to-primary/10' 
                      : 'hover:border-primary/20'
                  }`}>
                    <CardHeader className="pb-4">
                      <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center ${
                        method.primary ? 'bg-primary/20' : 'bg-muted/50'
                      }`}>
                        <div className={method.primary ? 'text-primary' : 'text-muted-foreground'}>
                          {method.icon}
                        </div>
                      </div>
                      <CardTitle className="text-xl">{method.title}</CardTitle>
                      <CardDescription className="text-base">{method.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          {method.availability}
                        </div>
                        <Button 
                          className={`w-full ${method.primary ? 'bg-primary hover:bg-primary/90' : ''}`}
                          variant={method.primary ? 'default' : 'outline'}
                        >
                          {method.action}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Contact Form */}
              <Card className="max-w-3xl mx-auto border-2">
                <CardHeader>
                  <CardTitle className="text-xl text-center">Send us a Message</CardTitle>
                  <CardDescription className="text-center">
                    Fill out the form below and we'll get back to you as soon as possible
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Name</label>
                      <Input placeholder="Your full name" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Email</label>
                      <Input placeholder="your.email@example.com" type="email" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Subject</label>
                    <Input placeholder="What's this about?" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Message</label>
                    <Textarea 
                      placeholder="Please describe your question or issue in detail..." 
                      rows={6}
                    />
                  </div>
                  <Button className="w-full" size="lg">
                    <Send className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Additional Resources */}
      <section className="py-20 bg-gradient-to-br from-secondary/5 to-muted/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Additional Resources</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Explore more ways to get help and stay informed about updates
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <Card className="text-center h-full border-2 hover:border-primary/30 transition-all duration-300 group">
              <CardHeader className="pb-6">
                <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-blue-500/10 to-blue-500/5 rounded-2xl flex items-center justify-center group-hover:from-blue-500/20 group-hover:to-blue-500/10 transition-colors">
                  <Video className="h-8 w-8 text-blue-500" />
                </div>
                <CardTitle className="text-lg font-bold mb-3">Video Tutorials</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  Watch step-by-step video guides for common tasks and features.
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  Watch Videos
                </Button>
              </CardContent>
            </Card>
            
            <Card className="text-center h-full border-2 hover:border-primary/30 transition-all duration-300 group">
              <CardHeader className="pb-6">
                <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-green-500/10 to-green-500/5 rounded-2xl flex items-center justify-center group-hover:from-green-500/20 group-hover:to-green-500/10 transition-colors">
                  <Users className="h-8 w-8 text-green-500" />
                </div>
                <CardTitle className="text-lg font-bold mb-3">Community Forum</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  Connect with other members and share experiences and tips.
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  Join Forum
                </Button>
              </CardContent>
            </Card>
            
            <Card className="text-center h-full border-2 hover:border-primary/30 transition-all duration-300 group">
              <CardHeader className="pb-6">
                <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-purple-500/10 to-purple-500/5 rounded-2xl flex items-center justify-center group-hover:from-purple-500/20 group-hover:to-purple-500/10 transition-colors">
                  <AlertCircle className="h-8 w-8 text-purple-500" />
                </div>
                <CardTitle className="text-lg font-bold mb-3">System Status</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  Check if there are any ongoing issues or maintenance updates.
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  Check Status
                </Button>
              </CardContent>
            </Card>
            
            <Card className="text-center h-full border-2 hover:border-primary/30 transition-all duration-300 group">
              <CardHeader className="pb-6">
                <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-amber-500/10 to-amber-500/5 rounded-2xl flex items-center justify-center group-hover:from-amber-500/20 group-hover:to-amber-500/10 transition-colors">
                  <CheckCircle className="h-8 w-8 text-amber-500" />
                </div>
                <CardTitle className="text-lg font-bold mb-3">Feature Requests</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  Suggest new features or improvements to make our platform better.
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  Submit Idea
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Help;