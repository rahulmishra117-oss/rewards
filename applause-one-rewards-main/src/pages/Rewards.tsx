import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { 
  Gift, 
  DollarSign, 
  CreditCard, 
  Star, 
  Clock, 
  Zap, 
  Crown, 
  Shield, 
  Globe,
  Heart,
  Smartphone,
  Coffee
} from "lucide-react";
import paypalIcon from "@/assets/paypal-icon.jpg";
import amazonIcon from "@/assets/amazon-icon.jpg";
import walmartIcon from "@/assets/walmart-icon.jpg";
import starbucksIcon from "@/assets/starbucks-icon.jpg";
import netflixIcon from "@/assets/netflix-icon.jpg";
import appleIcon from "@/assets/apple-icon.jpg";
import uberIcon from "@/assets/uber-icon.jpg";
import googlePlayIcon from "@/assets/google-play-icon.jpg";

const Rewards = () => {
  const rewardCategories = [
    {
      id: "instant-cash",
      title: "Instant Cash",
      description: "Get paid instantly to your account",
      icon: <Zap className="h-5 w-5" />,
      rewards: [
        {
          name: "PayPal Cash",
          description: "Instant transfer to your PayPal account",
          image: paypalIcon,
          denominations: ["$5", "$10", "$25", "$50"],
          points: ["≈500 pts", "≈1,000 pts", "≈2,500 pts", "≈5,000 pts"],
          popular: true
        }
      ]
    },
    {
      id: "gift-cards",
      title: "Gift Cards",
      description: "Popular brands and retailers",
      icon: <Gift className="h-5 w-5" />,
      rewards: [
        {
          name: "Amazon",
          description: "Shop millions of products worldwide",
          image: amazonIcon,
          denominations: ["$5", "$10", "$25", "$50"],
          points: ["≈520 pts", "≈1,000 pts", "≈2,400 pts", "≈4,800 pts"]
        },
        {
          name: "Walmart",
          description: "Groceries, electronics, and more",
          image: walmartIcon,
          denominations: ["$5", "$10", "$25", "$50"],
          points: ["≈510 pts", "≈1,020 pts", "≈2,550 pts", "≈5,100 pts"]
        },
        {
          name: "Starbucks",
          description: "Coffee, drinks, and food",
          image: starbucksIcon,
          denominations: ["$5", "$10", "$25", "$50"],
          points: ["≈520 pts", "≈1,040 pts", "≈2,600 pts", "≈5,200 pts"]
        },
        {
          name: "Netflix",
          description: "Stream movies and TV shows",
          image: netflixIcon,
          denominations: ["$10", "$25", "$50"],
          points: ["≈1,050 pts", "≈2,600 pts", "≈5,200 pts"]
        },
        {
          name: "Apple",
          description: "App Store, iTunes, and Apple services",
          image: appleIcon,
          denominations: ["$5", "$10", "$25", "$50"],
          points: ["≈530 pts", "≈1,050 pts", "≈2,650 pts", "≈5,300 pts"]
        },
        {
          name: "Google Play",
          description: "Apps, games, movies, and books",
          image: googlePlayIcon,
          denominations: ["$5", "$10", "$25", "$50"],
          points: ["≈530 pts", "≈1,050 pts", "≈2,650 pts", "≈5,300 pts"]
        }
      ]
    },
    {
      id: "charity",
      title: "Charity",
      description: "Donate to meaningful causes",
      icon: <Heart className="h-5 w-5" />,
      rewards: [
        {
          name: "Red Cross",
          description: "Disaster relief and humanitarian aid",
          image: paypalIcon,
          denominations: ["$5", "$10", "$25", "$50"],
          points: ["≈500 pts", "≈1,000 pts", "≈2,500 pts", "≈5,000 pts"]
        },
        {
          name: "UNICEF",
          description: "Children's rights and emergency relief",
          image: paypalIcon,
          denominations: ["$5", "$10", "$25", "$50"],
          points: ["≈500 pts", "≈1,000 pts", "≈2,500 pts", "≈5,000 pts"]
        },
        {
          name: "World Wildlife Fund",
          description: "Conservation and environmental protection",
          image: paypalIcon,
          denominations: ["$5", "$10", "$25", "$50"],
          points: ["≈500 pts", "≈1,000 pts", "≈2,500 pts", "≈5,000 pts"]
        }
      ]
    }
  ];

  const faqItems = [
    {
      question: "What is the points to dollar conversion rate?",
      answer: "Generally, 100 points = $1 USD. However, rates may vary slightly by reward type and current promotions. Gift cards sometimes offer better value with bonus discounts."
    },
    {
      question: "How long do payouts take?",
      answer: "PayPal cash is instant (within minutes). Gift cards are delivered within 1-24 hours. Physical rewards may take 3-7 business days for processing and shipping."
    },
    {
      question: "What's the minimum redemption amount?",
      answer: "The minimum redemption is $5 for most rewards. Some premium rewards may have higher minimums. There are no maximum limits on redemptions."
    },
    {
      question: "Are rewards available worldwide?",
      answer: "PayPal cash is available in 200+ countries. Gift card availability varies by region. We're constantly expanding our global reward catalog."
    },
    {
      question: "Do points expire?",
      answer: "Points remain active as long as you earn at least 1 point every 365 days. Active members never lose their points."
    },
    {
      question: "Are there any fees for redeeming rewards?",
      answer: "No, we cover all processing fees. The points shown are exactly what you pay - no hidden costs or transaction fees."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-primary/5 via-background to-success/5 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-success/10"></div>
        <div className="absolute top-10 left-1/4 w-72 h-72 bg-primary/20 rounded-full blur-3xl opacity-50 animate-pulse"></div>
        <div className="absolute bottom-10 right-1/3 w-96 h-96 bg-success/15 rounded-full blur-3xl opacity-60 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-10 w-4 h-4 bg-primary/40 rounded-full animate-bounce delay-300"></div>
        <div className="absolute top-20 right-20 w-6 h-6 bg-success/50 rounded-full animate-bounce delay-700"></div>
        <div className="absolute bottom-20 left-1/3 w-3 h-3 bg-warning/60 rounded-full animate-bounce delay-1200"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-5xl mx-auto space-y-8">
            <div className="space-y-6">
              <div className="animate-fade-in">
                <Badge variant="secondary" className="px-6 py-2 text-sm font-medium bg-background/80 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-colors duration-300">
                  <Gift className="h-4 w-4 mr-2" />
                  <span className="bg-gradient-to-r from-primary to-success bg-clip-text text-transparent font-medium">Rewards Catalog</span>
                </Badge>
              </div>
              
              <div className="animate-fade-in delay-200">
                <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-foreground via-foreground/90 to-foreground bg-clip-text text-transparent">
                    Redeem Your Points for
                  </span>
                  <br />
                  <span className="bg-gradient-to-r from-primary via-primary/80 to-success bg-clip-text text-transparent animate-[gradient_3s_ease-in-out_infinite] bg-[length:200%_200%]">
                    Amazing Rewards
                  </span>
                </h1>
              </div>
              
              <div className="animate-fade-in delay-400">
                <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                  Discover hundreds of ways to turn your survey points into cash, gift cards, and charitable donations. 
                  Join millions of members earning real rewards every day.
                </p>
              </div>
            </div>
            
            <div className="animate-fade-in delay-600">
              <div className="flex flex-wrap gap-6 justify-center items-center">
                <div className="flex items-center gap-2 px-4 py-2 bg-card/80 backdrop-blur-sm rounded-full border border-primary/20 hover:border-primary/40 transition-all duration-300 hover:scale-105">
                  <Shield className="h-4 w-4 text-success" />
                  <span className="text-sm font-medium">Secure & Verified</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-card/80 backdrop-blur-sm rounded-full border border-primary/20 hover:border-primary/40 transition-all duration-300 hover:scale-105">
                  <Zap className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">Instant Payouts</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-card/80 backdrop-blur-sm rounded-full border border-primary/20 hover:border-primary/40 transition-all duration-300 hover:scale-105">
                  <Globe className="h-4 w-4 text-blue-500" />
                  <span className="text-sm font-medium">Global Availability</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rewards Catalog */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Browse Reward Categories</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Choose from instant cash, popular gift cards, charitable donations, and exclusive VIP rewards
            </p>
            <p className="text-sm text-muted-foreground/80">
              Most rewards follow 100 points = $1 conversion. Actual values may differ slightly by brand or country
            </p>
          </div>

          {/* Alternative Layout Option 1: Show All Categories at Once */}
          <div className="space-y-20">
            {rewardCategories.map((category) => (
              <div key={category.id} className="space-y-8">
                <div className="text-center space-y-3">
                  <div className="flex items-center justify-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      {category.icon}
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-foreground">{category.title}</h3>
                  </div>
                  <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{category.description}</p>
                </div>

                {/* Consistent Grid Layout for All Categories */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                  {category.rewards.map((reward, index) => (
                    <Card key={index} className="relative w-full h-full flex flex-col overflow-hidden group hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 border-2 hover:border-primary/20">
                      {reward.popular && (
                        <div className="absolute top-4 right-4 z-10">
                          <Badge className="bg-gradient-to-r from-primary to-primary/80 shadow-lg">
                            <Star className="h-3 w-3 mr-1" />
                            Popular
                          </Badge>
                        </div>
                      )}
                      {reward.vip && (
                        <div className="absolute top-4 right-4 z-10">
                          <Badge className="bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg">
                            <Crown className="h-3 w-3 mr-1" />
                            VIP Only
                          </Badge>
                        </div>
                      )}
                      
                      <CardHeader className="text-center pb-4 flex-shrink-0">
                        <div className="w-20 h-20 mx-auto mb-4 rounded-2xl overflow-hidden border-4 border-muted bg-white shadow-sm">
                          <img 
                            src={reward.image} 
                            alt={`${reward.name} logo`}
                            className="w-full h-full object-contain p-2"
                          />
                        </div>
                        <CardTitle className="text-lg font-bold mb-2 min-h-[3rem] flex items-center justify-center text-center">{reward.name}</CardTitle>
                        <CardDescription className="text-sm leading-relaxed min-h-[3rem] flex items-center justify-center text-center px-2">{reward.description}</CardDescription>
                      </CardHeader>
                      
                      <CardContent className="flex-grow flex flex-col justify-between space-y-4 px-4 pb-6">
                        <div className="grid grid-cols-2 gap-3">
                          {reward.denominations.map((denomination, idx) => (
                            <div key={idx} className="text-center p-3 bg-muted/30 hover:bg-muted/50 rounded-lg transition-colors">
                              <div className="font-bold text-base text-foreground mb-1">{denomination}</div>
                              <div className="text-xs text-muted-foreground font-medium">{reward.points[idx]}</div>
                            </div>
                          ))}
                        </div>
                        
                        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground bg-muted/20 rounded-full py-2 px-3 mt-auto">
                          <Clock className="h-4 w-4 flex-shrink-0" />
                          <span className="font-medium text-center">
                            {category.id === 'instant-cash' ? 'Instant delivery' : 
                             category.id === 'gift-cards' ? 'Within 24 hours' :
                             category.id === 'charity' ? 'Instant donation' : 
                             '1-2 business days'}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  
                  {/* Add placeholder cards if category has fewer than 3 items to maintain grid consistency */}
                  {category.rewards.length < 3 && (
                    <>
                      {Array.from({ length: 3 - category.rewards.length }).map((_, index) => (
                        <Card key={`placeholder-${index}`} className="relative w-full h-full flex flex-col overflow-hidden border-2 border-dashed border-muted/50 bg-muted/10">
                          <CardContent className="flex-grow flex flex-col items-center justify-center p-8 text-center">
                            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-muted/30 flex items-center justify-center">
                              <Gift className="h-8 w-8 text-muted-foreground" />
                            </div>
                            <p className="text-muted-foreground font-medium">More rewards</p>
                            <p className="text-sm text-muted-foreground">coming soon</p>
                          </CardContent>
                        </Card>
                      ))}
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gradient-to-br from-secondary/5 to-muted/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">How Redemption Works</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Simple, fast, and secure - get your rewards in just a few clicks. Our streamlined process ensures you get your rewards quickly and safely.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16 max-w-6xl mx-auto">
            <Card className="text-center h-full border-2 hover:border-primary/30 transition-all duration-300 group">
              <CardHeader className="pb-6">
                <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl flex items-center justify-center group-hover:from-primary/20 group-hover:to-primary/10 transition-colors">
                  <Zap className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-xl font-bold mb-3">Fast Processing</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  PayPal cash is instant, gift cards within 24 hours. No waiting weeks for your rewards. 
                  Our automated system processes most requests immediately.
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center h-full border-2 hover:border-primary/30 transition-all duration-300 group">
              <CardHeader className="pb-6">
                <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-success/10 to-success/5 rounded-2xl flex items-center justify-center group-hover:from-success/20 group-hover:to-success/10 transition-colors">
                  <Shield className="h-8 w-8 text-success" />
                </div>
                <CardTitle className="text-xl font-bold mb-3">Secure Payouts</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Bank-level security with encrypted transactions. Your personal information is always protected 
                  with industry-standard security protocols.
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center h-full border-2 hover:border-primary/30 transition-all duration-300 group">
              <CardHeader className="pb-6">
                <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-blue-500/10 to-blue-500/5 rounded-2xl flex items-center justify-center group-hover:from-blue-500/20 group-hover:to-blue-500/10 transition-colors">
                  <Globe className="h-8 w-8 text-blue-500" />
                </div>
                <CardTitle className="text-xl font-bold mb-3">Global Availability</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Available in 200+ countries with regional gift cards and local payment methods. 
                  We support multiple currencies and payment providers worldwide.
                </p>
              </CardContent>
            </Card>
          </div>
          
          <Card className="border-2 border-primary/10 bg-gradient-to-r from-primary/5 to-primary/10 max-w-4xl mx-auto">
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div className="space-y-2">
                  <div className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">$5</div>
                  <div className="text-sm font-medium text-muted-foreground">Minimum redemption</div>
                  <p className="text-xs text-muted-foreground">Start redeeming with just 500 points</p>
                </div>
                <div className="space-y-2">
                  <div className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">200+</div>
                  <div className="text-sm font-medium text-muted-foreground">Countries supported</div>
                  <p className="text-xs text-muted-foreground">Global reach with local support</p>
                </div>
                <div className="space-y-2">
                  <div className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">0%</div>
                  <div className="text-sm font-medium text-muted-foreground">Processing fees</div>
                  <p className="text-xs text-muted-foreground">We cover all transaction costs</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Frequently Asked Questions</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Everything you need to know about redeeming your rewards. Can't find what you're looking for? Contact our support team.
            </p>
          </div>
          
          <div className="max-w-5xl mx-auto">
            <Accordion type="single" collapsible className="space-y-6">
              {faqItems.map((item, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`} 
                  className="border-2 border-muted/30 rounded-xl px-6 py-2 hover:border-primary/20 transition-colors"
                >
                  <AccordionTrigger className="text-left font-semibold text-lg py-6 hover:no-underline">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-6 text-base leading-relaxed">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary/10 via-primary/5 to-secondary/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/5"></div>
        <div className="container mx-auto px-4 text-center relative">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Start Earning Points and 
                <br />
                <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Unlock These Rewards</span>
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Join millions of members who have already earned over $50 million in rewards. 
                Your opinion has value - turn it into real money today.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-lg px-10 py-4 h-auto shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Gift className="h-6 w-6 mr-3" />
                Join for Free
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="text-lg px-10 py-4 h-auto border-2 hover:bg-primary/5"
              >
                Learn More
              </Button>
            </div>
            
            <div className="flex flex-wrap gap-6 justify-center items-center text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Shield className="h-4 w-4 text-success" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Zap className="h-4 w-4 text-primary" />
                <span>Start earning immediately</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Star className="h-4 w-4 text-amber-500" />
                <span>Trusted by millions</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Rewards;