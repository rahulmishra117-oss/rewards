
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StatsCard } from "@/components/ui/stats-card";
import { 
  CheckCircle, 
  DollarSign, 
  Users, 
  Gift, 
  Star, 
  Shield,
  Clock,
  Globe,
  TrendingUp,
  Award
} from "lucide-react";
import heroImage from "@/assets/hero-image-new.jpg";

const Home = () => {
  const features = [
    {
      icon: <DollarSign className="h-8 w-8" />,
      title: "Earn Real Money",
      description: "Get paid in USD for every survey you complete. Cash out via PayPal, Amazon, or gift cards."
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Trusted & Secure",
      description: "Your data is protected with enterprise-grade security. Trusted by millions worldwide."
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: "Quick & Easy",
      description: "Surveys take just 5-15 minutes. Complete them anywhere, anytime on any device."
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Global Community",
      description: "Join panelists from around the world sharing opinions on brands and products."
    }
  ];

  const rewards = [
    { name: "Amazon Gift Cards", amount: "$5 - $100", popular: true },
    { name: "PayPal Cash", amount: "$1 - $500", popular: true },
    { name: "Starbucks Cards", amount: "$5 - $50", popular: false },
    { name: "Walmart Cards", amount: "$10 - $100", popular: false },
    { name: "Target Cards", amount: "$5 - $75", popular: true },
    { name: "iTunes Cards", amount: "$10 - $50", popular: false }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-success/5">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-success/10"></div>
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-primary/15 rounded-full blur-3xl opacity-50 animate-pulse"></div>
        <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-success/15 rounded-full blur-3xl opacity-60 animate-pulse delay-1000"></div>
        <div className="absolute top-16 left-16 w-6 h-6 bg-primary/40 rounded-full animate-bounce delay-500"></div>
        <div className="absolute top-32 right-20 w-4 h-4 bg-success/60 rounded-full animate-bounce delay-800"></div>
        <div className="absolute bottom-24 left-1/3 w-5 h-5 bg-warning/50 rounded-full animate-bounce delay-1100"></div>
        
        <div className="container mx-auto px-4 py-20 lg:py-32 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="animate-fade-in">
                  <Badge variant="outline" className="w-fit bg-background/80 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300 hover:scale-105">
                    <span className="bg-gradient-to-r from-primary to-success bg-clip-text text-transparent font-medium">Trusted by 5M+ Members</span>
                  </Badge>
                </div>
                
                <div className="animate-fade-in delay-200">
                  <h1 className="text-4xl lg:text-6xl xl:text-7xl font-bold text-balance leading-tight">
                    <span className="bg-gradient-to-r from-foreground via-foreground/90 to-foreground bg-clip-text text-transparent">
                      Share Your{" "}
                    </span>
                    <span className="bg-gradient-to-r from-primary via-blue-500 to-primary bg-clip-text text-transparent animate-[gradient_3s_ease-in-out_infinite] bg-[length:200%_200%]">
                      Opinions
                    </span>
                    <span className="bg-gradient-to-r from-foreground via-foreground/90 to-foreground bg-clip-text text-transparent">
                      ,
                    </span>
                    <br />
                    <span className="bg-gradient-to-r from-foreground via-foreground/90 to-foreground bg-clip-text text-transparent">
                      Earn{" "}
                    </span>
                    <span className="bg-gradient-to-r from-success via-green-400 to-success bg-clip-text text-transparent animate-[gradient_3s_ease-in-out_infinite] bg-[length:200%_200%]">
                      Real Rewards
                    </span>
                  </h1>
                </div>
                
                <div className="animate-fade-in delay-400">
                  <p className="text-xl lg:text-2xl text-muted-foreground text-balance max-w-lg leading-relaxed">
                    Join millions of people worldwide who earn money by sharing their opinions in quick surveys. Get paid in USD.
                  </p>
                </div>
              </div>
              
              <div className="animate-fade-in delay-600">
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    size="lg" 
                    className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all duration-300 hover:scale-105 hover:-translate-y-1 text-lg px-8 py-6"
                  >
                    Start Earning Today
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="text-lg px-8 py-6 border-primary/20 hover:border-primary/40 hover:bg-primary/5 transition-all duration-300 hover:scale-105"
                  >
                    How It Works
                  </Button>
                </div>
              </div>

              <div className="animate-fade-in delay-800">
                <div className="flex items-center space-x-6 pt-4">
                  <div className="flex items-center space-x-2 group cursor-pointer">
                    <CheckCircle className="h-5 w-5 text-success group-hover:scale-110 transition-transform duration-300" />
                    <span className="text-sm font-medium group-hover:text-success transition-colors duration-300">Free to join</span>
                  </div>
                  <div className="flex items-center space-x-2 group cursor-pointer">
                    <CheckCircle className="h-5 w-5 text-success group-hover:scale-110 transition-transform duration-300" />
                    <span className="text-sm font-medium group-hover:text-success transition-colors duration-300">Instant payouts</span>
                  </div>
                  <div className="flex items-center space-x-2 group cursor-pointer">
                    <CheckCircle className="h-5 w-5 text-success group-hover:scale-110 transition-transform duration-300" />
                    <span className="text-sm font-medium group-hover:text-success transition-colors duration-300">No hidden fees</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative animate-fade-in delay-1000">
              <div className="relative group">
                <img 
                  src={heroImage} 
                  alt="People sharing opinions and earning rewards" 
                  className="rounded-2xl shadow-2xl transition-all duration-500 group-hover:shadow-3xl group-hover:scale-[1.02]"
                />
                
                {/* Enhanced Earnings Card */}
                <div className="absolute -bottom-6 -left-6 bg-background/95 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-success/20 hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer group/card">
                  <div className="flex items-center space-x-4">
                    <div className="bg-gradient-to-r from-success to-green-400 rounded-full p-3 shadow-lg shadow-success/25 group-hover/card:scale-110 transition-transform duration-300">
                      <DollarSign className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground group-hover/card:text-foreground transition-colors duration-300">Average Monthly Earnings</p>
                      <p className="text-xl font-bold bg-gradient-to-r from-success to-green-400 bg-clip-text text-transparent">$75 - $200</p>
                    </div>
                  </div>
                  
                  {/* Subtle glow effect */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-success/5 to-green-400/5 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300"></div>
                </div>
                
                {/* Floating accent elements */}
                <div className="absolute top-4 right-4 w-3 h-3 bg-primary/60 rounded-full animate-bounce delay-300"></div>
                <div className="absolute top-16 left-4 w-2 h-2 bg-success/50 rounded-full animate-bounce delay-700"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <StatsCard
              title="Active Members"
              value="5.2M+"
              icon={<Users className="h-6 w-6" />}
              trend={{ value: 12, isPositive: true }}
            />
            <StatsCard
              title="Surveys Completed"
              value="150M+"
              icon={<CheckCircle className="h-6 w-6" />}
              trend={{ value: 8, isPositive: true }}
            />
            <StatsCard
              title="Total Paid Out"
              value="$45M+"
              icon={<Award className="h-6 w-6" />}
              trend={{ value: 15, isPositive: true }}
            />
            <StatsCard
              title="Average Rating"
              value="4.8/5"
              icon={<Star className="h-6 w-6" />}
              description="Based on 250k+ reviews"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Why Choose Applause One?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We make it simple to share your opinions and get rewarded. Here's what makes us different.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="card-hover border-0 shadow-card">
                <CardContent className="p-8 text-center space-y-4">
                  <div className="bg-primary/10 rounded-full p-4 w-fit mx-auto text-primary">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Rewards Preview */}
      <section className="py-20 bg-gradient-to-br from-muted/30 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Popular Rewards
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Choose from hundreds of reward options including cash, gift cards, and more.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {rewards.map((reward, index) => (
              <Card key={index} className="card-hover">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold">{reward.name}</h3>
                    {reward.popular && (
                      <Badge variant="secondary" className="bg-success/10 text-success">
                        Popular
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-success">{reward.amount}</span>
                    <Gift className="h-6 w-6 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center">
            <Button size="lg" variant="outline">
              View All Rewards
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl lg:text-4xl font-bold">
              Ready to Start Earning?
            </h2>
            <p className="text-xl text-primary-foreground/80">
              Join millions of people who trust Applause One to share their opinions and earn real rewards. It's completely free to get started.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
                Join Now - It's Free
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-white text-white hover:bg-white hover:text-primary">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;