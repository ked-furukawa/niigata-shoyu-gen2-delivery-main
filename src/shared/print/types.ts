export interface PrintDataType {
  slipNo: string;
  date: string;
  customerName: string;
  customerAddress?: string;
  items: Array<{
    productCode: string;
    productName: string;
    specification: string;
    quantity: number;
    unitPrice: number;
    amount: number;
    date?: string;
  }>;
  subtotal: number;
  taxAmount: number;
  total: number;
}

export interface PrintOptionsType {
  documentType: "delivery-note" | "shipping-slip";
  data: PrintDataType;
}

export interface PrintHookReturnType {
  printDeliveryNote: (data: PrintDataType) => void;
  printShippingSlip: (data: PrintDataType) => void;
  printInvoice: (data: PrintDataType) => void;
  isLoading: boolean;
  error: string | null;
}

export interface PrintValidationResultType {
  isValid: boolean;
  errorMessage?: string;
}
