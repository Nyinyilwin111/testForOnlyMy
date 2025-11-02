export interface FinancialSummaryData {
  monthlyRent: number;
  paidAmount: number;
  unpaidAmount: number;
  nextPaymentDue: string; // format: "dd/mm/yyyy"
}

export interface FinancialSummaryProps {
  data: FinancialSummaryData;
}
