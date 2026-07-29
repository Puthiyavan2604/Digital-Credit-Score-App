import { useState } from "react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp, DollarSign, ShoppingBag, ArrowUpRight, ArrowDownRight } from "lucide-react";

const salesData = [
  { month: "Jan", sales: 45000, transactions: 125 },
  { month: "Feb", sales: 52000, transactions: 145 },
  { month: "Mar", sales: 48000, transactions: 132 },
  { month: "Apr", sales: 61000, transactions: 168 },
  { month: "May", sales: 55000, transactions: 152 },
  { month: "Jun", sales: 68000, transactions: 186 },
  { month: "Jul", sales: 72000, transactions: 198 },
  { month: "Aug", sales: 78000, transactions: 215 },
];

const categoryData = [
  { category: "Groceries", amount: 125000 },
  { category: "Electronics", amount: 98000 },
  { category: "Clothing", amount: 72000 },
  { category: "Household", amount: 56000 },
  { category: "Others", amount: 42000 },
];

export function Analytics() {
  const [timePeriod, setTimePeriod] = useState<"month" | "quarter" | "year">("month");

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl text-foreground">Sales Analytics</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Track your business performance
        </p>
      </div>

      {/* Time Period Selector */}
      <div className="flex gap-2 bg-muted/50 rounded-lg p-1">
        {(["month", "quarter", "year"] as const).map((period) => (
          <button
            key={period}
            onClick={() => setTimePeriod(period)}
            className={`flex-1 py-2 px-3 rounded-md text-sm transition-colors ${
              timePeriod === period
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {period === "month" ? "Month" : period === "quarter" ? "Quarter" : "Year"}
          </button>
        ))}
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-card rounded-xl p-4 border border-border">
          <div className="flex items-center gap-2 text-primary mb-2">
            <DollarSign className="w-4 h-4" />
            <span className="text-xs text-muted-foreground">Total Revenue</span>
          </div>
          <div className="text-2xl text-foreground">₹3.93L</div>
          <div className="flex items-center gap-1 text-xs text-secondary mt-1">
            <ArrowUpRight className="w-3 h-3" />
            <span>+23.5%</span>
          </div>
        </div>

        <div className="bg-card rounded-xl p-4 border border-border">
          <div className="flex items-center gap-2 text-secondary mb-2">
            <ShoppingBag className="w-4 h-4" />
            <span className="text-xs text-muted-foreground">Transactions</span>
          </div>
          <div className="text-2xl text-foreground">1,121</div>
          <div className="flex items-center gap-1 text-xs text-secondary mt-1">
            <ArrowUpRight className="w-3 h-3" />
            <span>+18.2%</span>
          </div>
        </div>

        <div className="bg-card rounded-xl p-4 border border-border">
          <div className="flex items-center gap-2 text-primary mb-2">
            <TrendingUp className="w-4 h-4" />
            <span className="text-xs text-muted-foreground">Avg. Order</span>
          </div>
          <div className="text-2xl text-foreground">₹350</div>
          <div className="flex items-center gap-1 text-xs text-secondary mt-1">
            <ArrowUpRight className="w-3 h-3" />
            <span>+12.8%</span>
          </div>
        </div>

        <div className="bg-card rounded-xl p-4 border border-border">
          <div className="flex items-center gap-2 text-destructive mb-2">
            <TrendingUp className="w-4 h-4" />
            <span className="text-xs text-muted-foreground">Growth Rate</span>
          </div>
          <div className="text-2xl text-foreground">+8.3%</div>
          <div className="flex items-center gap-1 text-xs text-secondary mt-1">
            <ArrowUpRight className="w-3 h-3" />
            <span>vs last month</span>
          </div>
        </div>
      </div>

      {/* Sales Trend Chart */}
      <div className="bg-card rounded-xl p-5 border border-border">
        <div className="mb-4">
          <h3 className="text-foreground">Sales Trend</h3>
          <p className="text-xs text-muted-foreground mt-1">
            Monthly sales performance
          </p>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={salesData}>
              <defs>
                <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0c66e4" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#0c66e4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="month"
                stroke="#6b7280"
                style={{ fontSize: "12px" }}
              />
              <YAxis stroke="#6b7280" style={{ fontSize: "12px" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                }}
              />
              <Area
                type="monotone"
                dataKey="sales"
                stroke="#0c66e4"
                strokeWidth={2}
                fill="url(#salesGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Transaction Volume */}
      <div className="bg-card rounded-xl p-5 border border-border">
        <div className="mb-4">
          <h3 className="text-foreground">Transaction Volume</h3>
          <p className="text-xs text-muted-foreground mt-1">
            Number of transactions per month
          </p>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="month"
                stroke="#6b7280"
                style={{ fontSize: "12px" }}
              />
              <YAxis stroke="#6b7280" style={{ fontSize: "12px" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                }}
              />
              <Line
                type="monotone"
                dataKey="transactions"
                stroke="#10b981"
                strokeWidth={2}
                dot={{ fill: "#10b981", r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="bg-card rounded-xl p-5 border border-border">
        <div className="mb-4">
          <h3 className="text-foreground">Category Breakdown</h3>
          <p className="text-xs text-muted-foreground mt-1">
            Sales by product category
          </p>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis type="number" stroke="#6b7280" style={{ fontSize: "12px" }} />
              <YAxis
                type="category"
                dataKey="category"
                stroke="#6b7280"
                style={{ fontSize: "12px" }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="amount" fill="#0c66e4" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Insights */}
      <div className="bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-xl p-5 border border-secondary/20">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-5 h-5 text-secondary" />
          </div>
          <div>
            <h4 className="text-foreground mb-1">Business Insight</h4>
            <p className="text-sm text-muted-foreground">
              Your sales have grown by 23.5% this month. Electronics and groceries
              are your top-performing categories. Consider increasing inventory
              for these items.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
