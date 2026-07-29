import { ArrowUpRight, Info, Shield, TrendingUp, Bell, Calculator } from "lucide-react";
import { Link } from "react-router";

export function Dashboard() {
  const creditScore = 742;
  const maxScore = 900;
  const scorePercentage = (creditScore / maxScore) * 100;

  // Credit score color based on range
  const getScoreColor = (score: number) => {
    if (score >= 750) return "#10b981"; // Excellent - green
    if (score >= 650) return "#0c66e4"; // Good - blue
    if (score >= 550) return "#f59e0b"; // Fair - orange
    return "#ef4444"; // Poor - red
  };

  const scoreColor = getScoreColor(creditScore);

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl text-foreground">Good Evening</h1>
          <p className="text-sm text-muted-foreground mt-1">Rajesh Kumar</p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/notifications"
            className="relative p-2 rounded-full bg-accent/50 hover:bg-accent transition-colors"
          >
            <Bell className="w-5 h-5 text-foreground" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full"></span>
          </Link>
          <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
            RK
          </div>
        </div>
      </div>

      {/* Credit Score Card */}
      <div className="bg-gradient-to-br from-[#0c66e4] to-[#0a52b8] rounded-2xl p-6 text-white shadow-lg">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              <span className="text-sm opacity-90">Credit Score</span>
            </div>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-5xl font-bold">{creditScore}</span>
              <span className="text-lg opacity-80">/ {maxScore}</span>
            </div>
          </div>
          <button className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors">
            <Info className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden mb-3">
          <div
            className="h-full bg-white rounded-full transition-all duration-500"
            style={{ width: `${scorePercentage}%` }}
          />
        </div>

        <div className="flex items-center gap-2">
          <div className="px-3 py-1 bg-white/20 rounded-full text-xs">
            Excellent
          </div>
          <span className="text-xs opacity-80">
            +12 points from last month
          </span>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-card rounded-xl p-4 border border-border">
          <div className="flex items-center gap-2 text-secondary mb-2">
            <TrendingUp className="w-4 h-4" />
            <span className="text-xs text-muted-foreground">Monthly Sales</span>
          </div>
          <div className="text-2xl text-foreground">₹2.4L</div>
          <div className="flex items-center gap-1 text-xs text-secondary mt-1">
            <ArrowUpRight className="w-3 h-3" />
            <span>+18% from last month</span>
          </div>
        </div>

        <div className="bg-card rounded-xl p-4 border border-border">
          <div className="flex items-center gap-2 text-primary mb-2">
            <Shield className="w-4 h-4" />
            <span className="text-xs text-muted-foreground">Loan Eligible</span>
          </div>
          <div className="text-2xl text-foreground">₹5L</div>
          <div className="text-xs text-muted-foreground mt-1">
            Pre-approved amount
          </div>
        </div>
      </div>

      {/* Loan Eligibility */}
      <div className="bg-card rounded-xl p-5 border border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-foreground">Loan Eligibility</h3>
          <Link
            to="/loans"
            className="text-sm text-primary hover:underline flex items-center gap-1"
          >
            View All
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-accent/50 rounded-lg">
            <div>
              <div className="text-sm text-foreground">Business Loan</div>
              <div className="text-xs text-muted-foreground mt-1">
                Up to ₹5,00,000
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-foreground">6.5%</div>
              <div className="text-xs text-muted-foreground">Interest</div>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-accent/50 rounded-lg">
            <div>
              <div className="text-sm text-foreground">Working Capital</div>
              <div className="text-xs text-muted-foreground mt-1">
                Up to ₹2,00,000
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-foreground">7.2%</div>
              <div className="text-xs text-muted-foreground">Interest</div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-card rounded-xl p-5 border border-border">
        <h3 className="text-foreground mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-3">
          <Link
            to="/analytics"
            className="flex flex-col items-center justify-center p-4 bg-accent/50 rounded-lg hover:bg-accent transition-colors"
          >
            <TrendingUp className="w-6 h-6 text-primary mb-2" />
            <span className="text-sm text-foreground">View Analytics</span>
          </Link>
          <Link
            to="/emi-planner"
            className="flex flex-col items-center justify-center p-4 bg-accent/50 rounded-lg hover:bg-accent transition-colors"
          >
            <Calculator className="w-6 h-6 text-secondary mb-2" />
            <span className="text-sm text-foreground">EMI Calculator</span>
          </Link>
        </div>
      </div>
    </div>
  );
}