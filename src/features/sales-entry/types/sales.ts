export interface SalesFormDataType {
  slipNo: string;
  customerId: string;
  customerCode: string;
  customerName: string;
  slipDate: string;
  slipType: string;
  salesDate: string;
  billingDeadline: string;
  monthlyDeadline: string;
  inputPerson: string;
  salesPerson: string;
  department: string;
  directDeliveryDestinationCode: string;
  directDeliveryDestinationName: string;
  requester: string;
  tel: string;
  expectedArrival: string;
  memo: string;
  confidential: boolean;
  registrationDate: string;
  lastUpdateDate: string;
  slipSeq: string;
  items: {
    productId: string;
    quantity: number;
  }[];
}

export interface SalesItemFormType {
  productId: string;
  productName: string;
  productSpec: string;
  quantity: number;
  stockQuantity: number;
  unit: string;
  packingCount: string;
  unitPrice: number;
  costPrice: number;
  amount: number;
  specialPrice: string;
  useSpecialPrice: boolean;
  taxType: string;
  taxRate: string;
  itemMemo: string;
  stockAllocation: string;
  taxAmount: number;
  category: string;
}

export interface SalesKeyFormType {
  slipNo: string;
  customerId: string;
  customerCode: string;
  customerName: string;
  slipDate: string;
  slipType: string;
}

export interface SalesHeaderFormType {
  salesDate: string;
  billingDeadline: string;
  monthlyDeadline: string;
  inputPersonCode: string;
  inputPersonName: string;
  salesPersonCode: string;
  salesPersonName: string;
  departmentCode: string;
  departmentName: string;
  directDeliveryCode: string;
  directDeliveryName: string;
  requester: string;
  tel: string;
  expectedArrival: string;
  memo: string;
  confidential: string;
  createdAt: string;
  updatedAt: string;
}

export interface SalesDetailItemType {
  id: string;
  category: string;
  productId: string;
  productName: string;
  specification: string;
  quantity: number;
  packingCount: number;
  unitPrice: number;
  stockQuantity: number;
  costPrice: number;
  isSpecialPrice: boolean;
  specialPrice: number;
  amount: number;
  taxType: string;
  taxRate: number;
  itemMemo: string;
  stockAllocationNo: string;
}

export interface SalesEntryFormState {
  keyData: SalesKeyFormType;
  headerData: SalesHeaderFormType;
  detailItems: SalesDetailItemType[];
  isDisplayed: boolean;
  loading: boolean;
  message: {
    type: "success" | "error";
    text: string;
  } | null;
}

export interface SalesKeySectionProps {
  slipNo: string;
  customerId: string;
  slipDate: string;
  slipType: string;
  onFieldChange: (field: string, value: string) => void;
  onDisplay: () => void;
  isDisplayed: boolean;
  readOnly?: boolean;
}

export interface SalesHeaderSectionProps {
  salesDate: string;
  billingDeadline: string;
  monthlyDeadline: string;
  inputPersonCode: string;
  inputPersonName: string;
  salesPersonCode: string;
  salesPersonName: string;
  departmentCode: string;
  departmentName: string;
  directDeliveryCode: string;
  directDeliveryName: string;
  requester: string;
  tel: string;
  expectedArrival: string;
  memo: string;
  confidential: string;
  createdAt: string;
  updatedAt: string;
  onFieldChange: (field: string, value: string) => void;
  disabled: boolean;
  readOnly?: boolean;
}

export interface SalesDetailSectionProps {
  items: SalesDetailItemType[];
  onItemChange: (
    index: number,
    field: keyof SalesDetailItemType,
    value: any
  ) => void;
  onAddItem: () => void;
  onRemoveItem: (index: number) => void;
  onStockInquiry: (productId: string) => void;
  onStockAllocation: (index: number) => void;
  disabled: boolean;
  readOnly?: boolean;
}

export interface SalesFooterSectionProps {
  items: Array<{
    id: string;
    amount: number;
    taxAmount?: number;
    costPrice: number;
    quantity: number;
    packingCount: number;
  }>;
  onRegister: () => void;
  onReset: () => void;
  onPrintDeliveryNote: () => void;
  onPrintShippingSlip: () => void;
  loading: boolean;
  message: {
    type: "success" | "error";
    text: string;
  } | null;
  readOnly?: boolean;
}
