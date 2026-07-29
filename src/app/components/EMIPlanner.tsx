import { useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { Calculator, IndianRupee, Calendar, Percent, Info } from "lucide-react";

export function EMIPlanner() {
  const [loanAmount, setLoanAmount] = useState(300000);
  const [interestRate, setInterestRate] = useState(6.5);
  const [tenure, setTenure] = useState(24);

  // EMI Calculation
  const calculateEMI = () => {
    const principal = loanAmount;
    const rate = interestRate / 12 / 100;
    const months = tenure;

    const emi =
      (principal * rate * Math.pow(1 + rate, months)) /
      (Math.pow(1 + rate, months) - 1);

    const totalAmount = emi * months;
    const totalInterest = totalAmount - principal;

    return {
      emi: Math.round(emi),
      totalAmount: Math.round(totalAmount),
      totalInterest: Math.round(totalInterest),
      principal: principal,
    };
  };

  const result = calculateEMI();

  const pieData = [
    { name: "Principal", value: result.principal, color: "#0c66e4" },
    { name: "Interest", value: result.totalInterest, color: "#10b981" },
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl text-foreground">EMI Calculator</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Plan your loan repayment schedule
        </p>
      </div>

      {/* Calculator Card */}
      <div className="bg-card rounded-xl p-5 border border-border">
        <div className="flex items-center gap-2 mb-6">
          <Calculator className="w-5 h-5 text-primary" />
          <h3 className="text-foreground">Loan Details</h3>
        </div>

        {/* Loan Amount */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm text-foreground flex items-center gap-2">
              <IndianRupee className="w-4 h-4 text-muted-foreground" />
              Loan Amount
            </label>
            <span className="text-sm text-primary">
              {formatCurrency(loanAmount)}
            </span>
          </div>
          <input
            type="range"
            min="50000"
            max="1000000"
            step="10000"
            value={loanAmount}
            onChange={(e) => setLoanAmount(Number(e.target.value))}
            className="w-full h-2 bg-accent rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>₹50K</span>
            <span>₹10L</span>
          </div>
        </div>

        {/* Interest Rate */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm text-foreground flex items-center gap-2">
              <Percent className="w-4 h-4 text-muted-foreground" />
              Interest Rate
            </label>
            <span className="text-sm text-primary">{interestRate}% p.a.</span>
          </div>
          <input
            type="range"
            min="5"
            max="20"
            step="0.5"
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
            className="w-full h-2 bg-accent rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>5%</span>
            <span>20%</span>
          </div>
        </div>

        {/* Tenure */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm text-foreground flex items-center gap-2">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              Loan Tenure
            </label>
            <span className="text-sm text-primary">{tenure} months</span>
          </div>
          <input
            type="range"
            min="6"
            max="60"
            step="6"
            value={tenure}
            onChange={(e) => setTenure(Number(e.target.value))}
            className="w-full h-2 bg-accent rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>6 months</span>
            <span>60 months</span>
          </div>
        </div>
      </div>

      {/* EMI Result */}
      <div className="bg-gradient-to-br from-primary to-primary/80 rounded-xl p-6 text-white">
        <div className="text-center">
          <p className="text-sm opacity-90 mb-2">Monthly EMI</p>
          <div className="text-4xl mb-1">{formatCurrency(result.emi)}</div>
          <p className="text-xs opacity-80">per month for {tenure} months</p>
        </div>
      </div>

      {/* Breakdown */}
      <div className="bg-card rounded-xl p-5 border border-border">
        <h3 className="text-foreground mb-4">Payment Breakdown</h3>
        
        <div className="space-y-3 mb-6">
          <div className="flex items-center justify-between p-3 bg-accent/30 rounded-lg">
            <span className="text-sm text-foreground">Principal Amount</span>
            <span className="text-foreground">
              {formatCurrency(result.principal)}
            </span>
          </div>
          <div className="flex items-center justify-between p-3 bg-accent/30 rounded-lg">
            <span className="text-sm text-foreground">Total Interest</span>
            <span className="text-foreground">
              {formatCurrency(result.totalInterest)}
            </span>
          </div>
          <div className="flex items-center justify-between p-3 bg-primary/10 rounded-lg border border-primary/20">
            <span className="text-sm text-foreground">Total Amount</span>
            <span className="text-foreground">
              {formatCurrency(result.totalAmount)}
            </span>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={2}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: number) => formatCurrency(value)}
                contentStyle={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                }}
              />
              <Legend
                verticalAlign="bottom"
                height={36}
                iconType="circle"
                formatter={(value) => (
                  <span className="text-sm text-foreground">{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Repayment Schedule Preview */}
      <div className="bg-card rounded-xl p-5 border border-border">
        <h3 className="text-foreground mb-4">Repayment Schedule</h3>
        
        <div className="space-y-2">
          {[1, 2, 3].map((month) => {
            const remainingPrincipal = result.principal - ((result.principal / tenure) * month);
            const monthlyInterest = (remainingPrincipal * interestRate) / 12 / 100;
            const monthlyPrincipal = result.emi - monthlyInterest;

            return (
              <div
                key={month}
                className="flex items-center justify-between p-3 bg-accent/20 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm">
                    {month}
                  </div>
                  <div>
                    <div className="text-sm text-foreground">
                      EMI: {formatCurrency(result.emi)}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Principal: {formatCurrency(monthlyPrincipal)} | Interest:{" "}
                      {formatCurrency(monthlyInterest)}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <button className="w-full mt-4 py-3 bg-accent text-accent-foreground rounded-lg hover:bg-accent/80 transition-colors text-sm">
          View Complete Schedule
        </button>
      </div>

      {/* Info Banner */}
      <div className="bg-secondary/10 rounded-xl p-4 border border-secondary/20">
        <div className="flex items-start gap-3">
          <Info className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-foreground mb-1">Tip: Lower EMI</p>
            <p className="text-xs text-muted-foreground">
              Increase your loan tenure to reduce monthly EMI, or make a higher down
              payment to reduce the principal amount.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
