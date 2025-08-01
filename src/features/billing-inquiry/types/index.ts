export interface BillingInquirySearchCondition {
  customerId: string;
  customerCode: string;
  customerName: string;
  billingDateFrom: string;
  billingDateTo: string;
  dueDateFrom: string;
  dueDateTo: string;
  status: "全て" | "未払い" | "入金済み" | "一部入金";
  department: string;
}

export interface BillingInquiryType {
  id: string;
  customerId: string;
  customerCode: string;
  customerName: string;
  billingDate: string;
  dueDate: string;
  billingAmount: number;
  taxAmount: number;
  totalAmount: number;
  paidAmount: number;
  remainingAmount: number;
  status: "未払い" | "入金済み" | "一部入金";
  slipCount: number;
  salesPerson: string;
  department: string;
  memo?: string;
}

export interface BillingDetailType {
  id: string;
  billingId: string;
  slipNo: string;
  slipDate: string;
  productId: string;
  productName: string;
  specification: string;
  quantity: number;
  unitPrice: number;
  amount: number;
  taxType: string;
  taxRate: number;
  taxAmount: number;
}
