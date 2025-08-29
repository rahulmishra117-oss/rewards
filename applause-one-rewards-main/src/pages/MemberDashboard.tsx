import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { StatsCard } from "@/components/ui/stats-card";
import { Link } from "react-router-dom";
import { 
  DollarSign, 
  TrendingUp, 
  Gift, 
  Clock,
  Star,
  Trophy,
  Target,
  ArrowRight,
  CheckCircle,
  Calendar
} from "lucide-react";

const MemberDashboard = () => {
  const [user] = useState({
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    memberSince: "March 2024",
    totalEarnings: 245.50,
    pointsBalance: 2850,
    surveysCompleted: 47,
    currentRank: "Gold Member"
  });

  const recentSurveys = [
    {
      id: 1,
      title: "Consumer Electronics Survey",
      reward: "$3.50",
      duration: "12 min",
      category: "Technology",
      status: "available"
    },
    {
      id: 2,
      title: "Food & Dining Preferences",
      reward: "$2.00",
      duration: "8 min", 
      category: "Lifestyle",
      status: "available"
    },
    {
      id: 3,
      title: "Travel & Tourism Survey",
      reward: "$4.00",
      duration: "15 min",
      category: "Travel",
      status: "available"
    },
    {
      id: 4,
      title: "Healthcare Opinions",
      reward: "$2.50",
      duration: "10 min",
      category: "Health",
      status: "completed"
    }
  ];

  const achievements = [
    { name: "First Survey", icon: <Star className="h-4 w-4" />, completed: true },
    { name: "Week Streak", icon: <Calendar className="h-4 w-4" />, completed: true },
    { name: "50 Surveys", icon: <Target className="h-4 w-4" />, completed: false },
    { name: "Top Contributor", icon: <Trophy className="h-4 w-4" />, completed: false }
  ];

  return (
    <div className="min-h-screen bg-muted/20 py-8">
      <div className="container mx-auto px-4">
        {/* Welcome Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold">Welcome back, {user.name}!</h1>
              <p className="text-muted-foreground">Here's your earning summary and available surveys.</p>
            </div>
            <Badge variant="secondary" className="bg-success/10 text-success px-4 py-2">
              {user.currentRank}
            </Badge>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total Earnings"
            value={`$${user.totalEarnings.toFixed(2)}`}
            icon={<DollarSign className="h-6 w-6" />}
            trend={{ value: 12, isPositive: true }}
          />
          <StatsCard
            title="Points Balance"
            value={user.pointsBalance.toLocaleString()}
            description="≈ $28.50 USD"
            icon={<Gift className="h-6 w-6" />}
          />
          <StatsCard
            title="Surveys Completed"
            value={user.surveysCompleted}
            icon={<CheckCircle className="h-6 w-6" />}
            trend={{ value: 8, isPositive: true }}
          />
          <StatsCard
            title="This Month"
            value="$45.50"
            description="12 surveys completed"
            icon={<TrendingUp className="h-6 w-6" />}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Available Surveys */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>Available Surveys</CardTitle>
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/member/surveys">View All</Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentSurveys.map((survey) => (
                  <div 
                    key={survey.id} 
                    className={`p-4 rounded-lg border ${
                      survey.status === 'completed' 
                        ? 'bg-muted/30 opacity-60' 
                        : 'bg-card hover:bg-card-hover card-hover cursor-pointer'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <h3 className="font-medium">{survey.title}</h3>
                          <Badge variant="outline" className="text-xs">
                            {survey.category}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <DollarSign className="h-3 w-3" />
                            {survey.reward}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {survey.duration}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {survey.status === 'completed' ? (
                          <Badge variant="secondary" className="bg-success/10 text-success">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Completed
                          </Badge>
                        ) : (
                          <Button size="sm" className="btn-primary">
                            Start Survey
                            <ArrowRight className="h-3 w-3 ml-1" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Progress Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Monthly Goal</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress to $100</span>
                    <span>$45.50 / $100</span>
                  </div>
                  <Progress value={45.5} className="h-2" />
                </div>
                <p className="text-sm text-muted-foreground">
                  Complete 11 more surveys to reach your monthly goal!
                </p>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Achievements</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {achievements.map((achievement, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className={`p-2 rounded-full ${
                      achievement.completed 
                        ? 'bg-success/10 text-success' 
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {achievement.icon}
                    </div>
                    <span className={`text-sm font-medium ${
                      achievement.completed ? 'text-foreground' : 'text-muted-foreground'
                    }`}>
                      {achievement.name}
                    </span>
                    {achievement.completed && (
                      <CheckCircle className="h-4 w-4 text-success ml-auto" />
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link to="/member/rewards">
                    <Gift className="h-4 w-4 mr-2" />
                    Redeem Rewards
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link to="/member/profile">
                    <Target className="h-4 w-4 mr-2" />
                    Update Profile
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link to="/member/support">
                    <Trophy className="h-4 w-4 mr-2" />
                    Get Support
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemberDashboard;