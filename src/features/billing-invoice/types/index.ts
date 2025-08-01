export interface BillingInvoiceSearchCondition {
  customerId: string;
  customerCode: string;
  customerName: string;
  fromDate: string;
  toDate: string;
  department: string;
  salesPerson: string;
}

export interface BillingInvoiceFormState {
  keyData: {
    invoiceNo: string;
    customerId: string;
    customerCode: string;
    customerName: string;
    invoiceDate: string;
    dueDate: string;
    fromDate: string;
    toDate: string;
  };
  headerData: {
    department: string;
    salesPerson: string;
    memo: string;
    createdAt: string;
    updatedAt: string;
  };
  slipItems: BillingInvoiceSlipType[];
  summaryData: {
    subtotalAmount: number;
    taxAmount: number;
    totalAmount: number;
    slipCount: number;
  };
  isDisplayed: boolean;
  loading: boolean;
  message: {
    type: "success" | "error" | "info";
    text: string;
  } | null;
}

export interface BillingInvoiceSlipType {
  id: string;
  slipNo: string;
  slipDate: string;
  slipType?: string;
  customerId: string;
  customerCode: string;
  customerName: string;
  amount: number;
  taxAmount: number;
  totalAmount: number;
  items: BillingInvoiceItemType[];
  isSelected?: boolean;
  isUsedForInvoice?: boolean;
  usedInvoiceNo?: string;
}

export interface BillingInvoiceItemType {
  id: string;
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

export interface BillingInvoiceDataType {
  invoiceNo: string;
  customerId: string;
  customerCode: string;
  customerName: string;
  invoiceDate: string;
  dueDate: string;
  fromDate: string;
  toDate: string;
  department: string;
  salesPerson: string;
  memo: string;
  subtotalAmount: number;
  taxAmount: number;
  totalAmount: number;
  slipItems: BillingInvoiceSlipType[];
}
