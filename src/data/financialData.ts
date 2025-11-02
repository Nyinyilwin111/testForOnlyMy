import type { FinancialSummaryData } from "../types/FinancialSummary";

// Sample financial data
export const sampleFinancialData: FinancialSummaryData = {
  monthlyRent: 120000,
  paidAmount: 70000,
  unpaidAmount: 50000,
  nextPaymentDue: "01 / 11 / 2025",
};

// Optional: multiple entries for testing
export const sampleFinancialList: FinancialSummaryData[] = [
  {
    monthlyRent: 120000,
    paidAmount: 70000,
    unpaidAmount: 50000,
    nextPaymentDue: "01 / 11 / 2025",
  },
  {
    monthlyRent: 150000,
    paidAmount: 100000,
    unpaidAmount: 50000,
    nextPaymentDue: "15 / 11 / 2025",
  },
  {
    monthlyRent: 90000,
    paidAmount: 45000,
    unpaidAmount: 45000,
    nextPaymentDue: "01 / 12 / 2025",
  },
];
