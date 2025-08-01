export interface BillingUpdateSearchCondition {
  customerId: string;
  customerCode: string;
  customerName: string;
  slipDateFrom: string;
  slipDateTo: string;
  department: string;
  isClosed: "全て" | "未締" | "締済";
}

export interface BillingUpdateType {
  id: string;
  slipNo: string;
  slipDate: string;
  customerId: string;
  customerCode: string;
  customerName: string;
  billingAmount: number;
  taxAmount: number;
  totalAmount: number;
  salesPerson: string;
  department: string;
  isSelected: boolean;
  isClosed: boolean;
  closingDate?: string;
  memo?: string;
}
