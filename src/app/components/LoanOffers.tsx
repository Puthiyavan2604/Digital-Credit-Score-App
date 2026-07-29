import { Check, Info, ArrowRight, Shield, Clock, Percent } from "lucide-react";
import { useState } from "react";

interface LoanOffer {
  id: string;
  name: string;
  type: string;
  maxAmount: number;
  interestRate: number;
  tenure: string;
  processingFee: string;
  features: string[];
  recommended?: boolean;
}

const loanOffers: LoanOffer[] = [
  {
    id: "1",
    name: "Business Growth Loan",
    type: "Business Loan",
    maxAmount: 500000,
    interestRate: 6.5,
    tenure: "12-60 months",
    processingFee: "1.5%",
    features: [
      "Instant approval",
      "Flexible repayment",
      "No collateral required",
      "Quick disbursal in 24 hours",
    ],
    recommended: true,
  },
  {
    id: "2",
    name: "Working Capital Loan",
    type: "Short-term",
    maxAmount: 200000,
    interestRate: 7.2,
    tenure: "6-24 months",
    processingFee: "1%",
    features: [
      "Quick approval in 2 hours",
      "Minimal documentation",
      "Revolving credit line",
      "No prepayment charges",
    ],
  },
  {
    id: "3",
    name: "Inventory Financing",
    type: "Asset-based",
    maxAmount: 300000,
    interestRate: 8.0,
    tenure: "3-12 months",
    processingFee: "1.2%",
    features: [
      "Season-based repayment",
      "Stock as collateral",
      "Flexible EMI options",
      "Easy renewal process",
    ],
  },
  {
    id: "4",
    name: "Merchant Cash Advance",
    type: "Revenue-based",
    maxAmount: 150000,
    interestRate: 9.5,
    tenure: "3-9 months",
    processingFee: "2%",
    features: [
      "No fixed EMI",
      "Payment based on sales",
      "Instant approval",
      "No credit check required",
    ],
  },
];

export function LoanOffers() {
  const [selectedLoan, setSelectedLoan] = useState<string | null>(null);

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
        <h1 className="text-2xl text-foreground">Loan Offers</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Pre-approved offers based on your credit score
        </p>
      </div>

      {/* Eligibility Banner */}
      <div className="bg-gradient-to-r from-secondary to-secondary/80 rounded-xl p-5 text-white">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
            <Shield className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <h3 className="mb-1">You're Pre-Approved!</h3>
            <p className="text-sm opacity-90 mb-3">
              Based on your credit score of 742, you qualify for loans up to ₹5,00,000
            </p>
            <div className="flex gap-4 text-xs">
              <div className="flex items-center gap-1">
                <Check className="w-4 h-4" />
                <span>Instant Approval</span>
              </div>
              <div className="flex items-center gap-1">
                <Check className="w-4 h-4" />
                <span>24hr Disbursal</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {["All Loans", "Business", "Working Capital", "Asset-based"].map((filter) => (
          <button
            key={filter}
            className="px-4 py-2 rounded-full bg-card border border-border text-sm text-foreground hover:bg-accent transition-colors whitespace-nowrap"
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Loan Offers List */}
      <div className="space-y-4">
        {loanOffers.map((loan) => (
          <div
            key={loan.id}
            className={`bg-card rounded-xl border transition-all ${
              loan.recommended
                ? "border-primary shadow-md"
                : "border-border hover:border-primary/50"
            }`}
          >
            {loan.recommended && (
              <div className="bg-primary text-primary-foreground text-xs px-4 py-2 rounded-t-xl flex items-center justify-between">
                <span>⭐ Recommended for you</span>
                <span>Best Rate</span>
              </div>
            )}

            <div className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-foreground mb-1">{loan.name}</h3>
                  <p className="text-xs text-muted-foreground">{loan.type}</p>
                </div>
                <button className="p-2 rounded-full hover:bg-accent transition-colors">
                  <Info className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>

              {/* Loan Details */}
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-1 text-muted-foreground mb-1">
                    <Shield className="w-3 h-3" />
                    <span className="text-xs">Amount</span>
                  </div>
                  <div className="text-foreground">
                    {formatCurrency(loan.maxAmount)}
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-1 text-muted-foreground mb-1">
                    <Percent className="w-3 h-3" />
                    <span className="text-xs">Interest</span>
                  </div>
                  <div className="text-foreground">{loan.interestRate}% p.a.</div>
                </div>

                <div>
                  <div className="flex items-center gap-1 text-muted-foreground mb-1">
                    <Clock className="w-3 h-3" />
                    <span className="text-xs">Tenure</span>
                  </div>
                  <div className="text-foreground text-sm">{loan.tenure}</div>
                </div>
              </div>

              {/* Features */}
              <div className="bg-accent/30 rounded-lg p-3 mb-4">
                <div className="grid grid-cols-2 gap-2">
                  {loan.features.slice(0, 4).map((feature, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                      <span className="text-xs text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Processing Fee */}
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                <span>Processing Fee: {loan.processingFee}</span>
                <span>No hidden charges</span>
              </div>

              {/* Action Button */}
              <button
                onClick={() => setSelectedLoan(loan.id)}
                className={`w-full py-3 rounded-lg flex items-center justify-center gap-2 transition-colors ${
                  loan.recommended
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "bg-accent text-accent-foreground hover:bg-accent/80"
                }`}
              >
                <span>Apply Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Help Section */}
      <div className="bg-card rounded-xl p-5 border border-border">
        <h4 className="text-foreground mb-2">Need help choosing?</h4>
        <p className="text-sm text-muted-foreground mb-4">
          Our loan experts can help you find the best option for your business needs.
        </p>
        <button className="text-sm text-primary hover:underline flex items-center gap-1">
          Talk to an Expert
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
