export interface CustomerType {
  id: string;
  code: string;
  name: string;
  email: string;
  address: string;
  phone: string;
}

export interface ProductType {
  id: string;
  name: string;
  spec?: string;
  price: number;
  costPrice?: number;
  unit: string;
  packingCount?: number;
  stock: number;
  category?: string;
}

// 顧客マスタ
export const mockCustomers: CustomerType[] = [
  {
    id: "1",
    code: "C001",
    name: "山崎醸造株式会社",
    email: "orders@yamazaki-brewing.co.jp",
    address: "東京都品川区大井1-2-3",
    phone: "03-1234-5678",
  },
  {
    id: "2",
    code: "C002",
    name: "田中商事",
    email: "info@tanaka-shoji.com",
    address: "大阪府大阪市中央区本町2-4-5",
    phone: "06-9876-5432",
  },
  {
    id: "3",
    code: "C003",
    name: "佐藤食品",
    email: "contact@sato-foods.jp",
    address: "愛知県名古屋市中区栄3-6-7",
    phone: "052-1111-2222",
  },
  {
    id: "4",
    code: "C004",
    name: "鈴木物産",
    email: "suzuki@suzuki-bussan.co.jp",
    address: "神奈川県横浜市西区みなとみらい1-1-1",
    phone: "045-2222-3333",
  },
  {
    id: "5",
    code: "C005",
    name: "高橋商店",
    email: "takahashi@takahashi-shop.jp",
    address: "福岡県福岡市博多区駅前2-3-4",
    phone: "092-4444-5555",
  },
];

// 商品マスタ
export const mockProducts: ProductType[] = [
  {
    id: "SY001",
    name: "醤油 1L",
    spec: "濃口醤油 1000ml",
    price: 800,
    costPrice: 650,
    unit: "本",
    packingCount: 12,
    stock: 150,
    category: "調味料",
  },
  {
    id: "SY002",
    name: "醤油 500ml",
    spec: "濃口醤油 500ml",
    price: 450,
    costPrice: 360,
    unit: "本",
    packingCount: 24,
    stock: 300,
    category: "調味料",
  },
  {
    id: "SY003",
    name: "薄口醤油 1L",
    spec: "薄口醤油 1000ml",
    price: 850,
    costPrice: 680,
    unit: "本",
    packingCount: 12,
    stock: 120,
    category: "調味料",
  },
  {
    id: "MS001",
    name: "味噌 500g",
    spec: "赤味噌 500g袋入り",
    price: 600,
    costPrice: 480,
    unit: "袋",
    packingCount: 20,
    stock: 200,
    category: "調味料",
  },
  {
    id: "MS002",
    name: "白味噌 1kg",
    spec: "京風白味噌 1kg容器",
    price: 1200,
    costPrice: 950,
    unit: "個",
    packingCount: 10,
    stock: 120,
    category: "調味料",
  },
  {
    id: "MS003",
    name: "合わせ味噌 750g",
    spec: "赤白合わせ味噌 750g",
    price: 900,
    costPrice: 720,
    unit: "袋",
    packingCount: 15,
    stock: 160,
    category: "調味料",
  },
  {
    id: "DS001",
    name: "だし醤油 300ml",
    spec: "かつお風味 300ml",
    price: 380,
    costPrice: 300,
    unit: "本",
    packingCount: 30,
    stock: 150,
    category: "調味料",
  },
  {
    id: "DS002",
    name: "昆布だし醤油 500ml",
    spec: "昆布風味 500ml",
    price: 520,
    costPrice: 410,
    unit: "本",
    packingCount: 20,
    stock: 140,
    category: "調味料",
  },
  {
    id: "MR001",
    name: "みりん 500ml",
    spec: "本みりん 500ml",
    price: 680,
    costPrice: 550,
    unit: "本",
    packingCount: 18,
    stock: 180,
    category: "調味料",
  },
  {
    id: "SU001",
    name: "米酢 500ml",
    spec: "純米酢 500ml",
    price: 420,
    costPrice: 340,
    unit: "本",
    packingCount: 24,
    stock: 240,
    category: "調味料",
  },
  {
    id: "SO001",
    name: "ソース 300ml",
    spec: "中濃ソース 300ml",
    price: 320,
    costPrice: 260,
    unit: "本",
    packingCount: 36,
    stock: 180,
    category: "調味料",
  },
  {
    id: "KE001",
    name: "ケチャップ 500g",
    spec: "トマトケチャップ 500g",
    price: 280,
    costPrice: 220,
    unit: "本",
    packingCount: 40,
    stock: 240,
    category: "調味料",
  },
];

export interface BillingType {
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
  fromDate: string;
  toDate: string;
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

export interface ClosingUpdateType {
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
  isSelected: boolean;
  isClosed: boolean;
  closingDate?: string;
  memo?: string;
}

export const mockBillings: BillingType[] = [
  {
    id: "B001",
    customerId: "1",
    customerCode: "C001",
    customerName: "山崎醸造株式会社",
    billingDate: "2024-01-31",
    dueDate: "2024-02-28",
    billingAmount: 125000,
    taxAmount: 12500,
    totalAmount: 137500,
    paidAmount: 0,
    remainingAmount: 137500,
    status: "未払い",
    slipCount: 5,
    fromDate: "2024-01-01",
    toDate: "2024-01-31",
    salesPerson: "営業部 田中",
    department: "営業部",
    memo: "月末締め翌月末払い",
  },
  {
    id: "B002",
    customerId: "2",
    customerCode: "C002",
    customerName: "田中商事",
    billingDate: "2024-01-31",
    dueDate: "2024-02-28",
    billingAmount: 98000,
    taxAmount: 9800,
    totalAmount: 107800,
    paidAmount: 107800,
    remainingAmount: 0,
    status: "入金済み",
    slipCount: 3,
    fromDate: "2024-01-01",
    toDate: "2024-01-31",
    salesPerson: "営業部 佐藤",
    department: "営業部",
  },
  {
    id: "B003",
    customerId: "3",
    customerCode: "C003",
    customerName: "佐藤食品",
    billingDate: "2024-01-31",
    dueDate: "2024-02-28",
    billingAmount: 76500,
    taxAmount: 7650,
    totalAmount: 84150,
    paidAmount: 50000,
    remainingAmount: 34150,
    status: "一部入金",
    slipCount: 4,
    fromDate: "2024-01-01",
    toDate: "2024-01-31",
    salesPerson: "営業部 高橋",
    department: "営業部",
    memo: "残金は来週入金予定",
  },
  {
    id: "B004",
    customerId: "4",
    customerCode: "C004",
    customerName: "鈴木物産",
    billingDate: "2024-02-29",
    dueDate: "2024-03-31",
    billingAmount: 145000,
    taxAmount: 14500,
    totalAmount: 159500,
    paidAmount: 0,
    remainingAmount: 159500,
    status: "未払い",
    slipCount: 6,
    fromDate: "2024-02-01",
    toDate: "2024-02-29",
    salesPerson: "営業部 田中",
    department: "営業部",
  },
  {
    id: "B005",
    customerId: "5",
    customerCode: "C005",
    customerName: "高橋商店",
    billingDate: "2024-02-29",
    dueDate: "2024-03-31",
    billingAmount: 55000,
    taxAmount: 5500,
    totalAmount: 60500,
    paidAmount: 60500,
    remainingAmount: 0,
    status: "入金済み",
    slipCount: 2,
    fromDate: "2024-02-01",
    toDate: "2024-02-29",
    salesPerson: "営業部 佐藤",
    department: "営業部",
  },
];

export const mockBillingDetails: BillingDetailType[] = [
  {
    id: "BD001",
    billingId: "B001",
    slipNo: "2024010001",
    slipDate: "2024-01-05",
    productId: "SY001",
    productName: "醤油 1L",
    specification: "濃口醤油 1000ml",
    quantity: 20,
    unitPrice: 800,
    amount: 16000,
    taxType: "課税",
    taxRate: 10,
    taxAmount: 1600,
  },
  {
    id: "BD002",
    billingId: "B001",
    slipNo: "2024010001",
    slipDate: "2024-01-05",
    productId: "MS001",
    productName: "味噌 500g",
    specification: "赤味噌 500g袋入り",
    quantity: 30,
    unitPrice: 600,
    amount: 18000,
    taxType: "課税",
    taxRate: 10,
    taxAmount: 1800,
  },
  {
    id: "BD003",
    billingId: "B001",
    slipNo: "2024010015",
    slipDate: "2024-01-15",
    productId: "SY002",
    productName: "醤油 500ml",
    specification: "濃口醤油 500ml",
    quantity: 50,
    unitPrice: 450,
    amount: 22500,
    taxType: "課税",
    taxRate: 10,
    taxAmount: 2250,
  },
];

export const mockClosingUpdates: ClosingUpdateType[] = [
  {
    id: "CU001",
    slipNo: "2024030001",
    slipDate: "2024-03-01",
    customerId: "1",
    customerCode: "C001",
    customerName: "山崎醸造株式会社",
    billingAmount: 45000,
    taxAmount: 4500,
    totalAmount: 49500,
    salesPerson: "営業部 田中",
    isSelected: false,
    isClosed: false,
  },
  {
    id: "CU002",
    slipNo: "2024030002",
    slipDate: "2024-03-02",
    customerId: "2",
    customerCode: "C002",
    customerName: "田中商事",
    billingAmount: 32000,
    taxAmount: 3200,
    totalAmount: 35200,
    salesPerson: "営業部 佐藤",
    isSelected: false,
    isClosed: false,
  },
  {
    id: "CU003",
    slipNo: "2024030003",
    slipDate: "2024-03-03",
    customerId: "3",
    customerCode: "C003",
    customerName: "佐藤食品",
    billingAmount: 28000,
    taxAmount: 2800,
    totalAmount: 30800,
    salesPerson: "営業部 高橋",
    isSelected: false,
    isClosed: false,
  },
  {
    id: "CU004",
    slipNo: "2024030004",
    slipDate: "2024-03-04",
    customerId: "4",
    customerCode: "C004",
    customerName: "鈴木物産",
    billingAmount: 67000,
    taxAmount: 6700,
    totalAmount: 73700,
    salesPerson: "営業部 田中",
    isSelected: false,
    isClosed: false,
  },
  {
    id: "CU005",
    slipNo: "2024030005",
    slipDate: "2024-03-05",
    customerId: "5",
    customerCode: "C005",
    customerName: "高橋商店",
    billingAmount: 19000,
    taxAmount: 1900,
    totalAmount: 20900,
    salesPerson: "営業部 佐藤",
    isSelected: false,
    isClosed: false,
  },
  {
    id: "CU006",
    slipNo: "2024030006",
    slipDate: "2024-03-06",
    customerId: "1",
    customerCode: "C001",
    customerName: "山崎醸造株式会社",
    billingAmount: 55000,
    taxAmount: 5500,
    totalAmount: 60500,
    salesPerson: "営業部 田中",
    isSelected: false,
    isClosed: false,
  },
];

export interface SalesSlipType {
  id: string;
  slipNo: string;
  customerId: string;
  customerCode: string;
  customerName: string;
  slipDate: string;
  slipType: "1" | "2" | "3" | "9";
  slipTypeName: string;
  salesDate: string;
  inputPersonCode: string;
  inputPersonName: string;
  salesPersonCode: string;
  salesPersonName: string;
  directDeliveryCode?: string;
  directDeliveryName?: string;
  requester?: string;
  tel?: string;
  expectedArrival?: string;
  memo?: string;
  items: SalesSlipItemType[];
  totalAmount: number;
  totalTax: number;
  totalWithTax: number;
  grossProfit: number;
  grossProfitRate: number;
  createdAt: string;
  updatedAt: string;
  isUsedForInvoice?: boolean;
  usedInvoiceNo?: string;
}

export interface SalesSlipItemType {
  id: string;
  category: "1" | "2" | "3" | "8" | "9";
  categoryName: string;
  productId: string;
  productName: string;
  specification: string;
  quantity: number;
  packingCount: number;
  unitPrice: number;
  costPrice: number;
  amount: number;
  taxType: string;
  taxRate: number;
  taxAmount: number;
  itemMemo?: string;
  isSpecialPrice: boolean;
}

export const mockSalesSlips: SalesSlipType[] = [
  {
    id: "1",
    slipNo: "S202401001",
    customerId: "1",
    customerCode: "C001",
    customerName: "山崎醸造株式会社",
    slipDate: "2024-01-15",
    slipType: "1",
    slipTypeName: "売上伝票",
    salesDate: "2024-01-15",
    inputPersonCode: "E001",
    inputPersonName: "田中太郎",
    salesPersonCode: "E001",
    salesPersonName: "田中太郎",
    requester: "山崎部長",
    tel: "03-1234-5678",
    expectedArrival: "2024-01-17",
    memo: "急ぎの案件",
    items: [
      {
        id: "1-1",
        category: "1",
        categoryName: "売上",
        productId: "SY001",
        productName: "醤油 1L",
        specification: "濃口醤油 1000ml",
        quantity: 10,
        packingCount: 12,
        unitPrice: 800,
        costPrice: 650,
        amount: 96000,
        taxType: "課税",
        taxRate: 10,
        taxAmount: 9600,
        isSpecialPrice: false,
      },
      {
        id: "1-2",
        category: "1",
        categoryName: "売上",
        productId: "MS001",
        productName: "味噌 500g",
        specification: "赤味噌 500g袋入り",
        quantity: 5,
        packingCount: 20,
        unitPrice: 600,
        costPrice: 480,
        amount: 60000,
        taxType: "課税",
        taxRate: 10,
        taxAmount: 6000,
        isSpecialPrice: false,
      },
    ],
    totalAmount: 156000,
    totalTax: 15600,
    totalWithTax: 171600,
    grossProfit: 84000,
    grossProfitRate: 53.8,
    createdAt: "2024-01-15T10:30:00Z",
    updatedAt: "2024-01-15T10:30:00Z",
  },
  {
    id: "2",
    slipNo: "S202401002",
    customerId: "2",
    customerCode: "C002",
    customerName: "田中商事",
    slipDate: "2024-01-16",
    slipType: "1",
    slipTypeName: "売上伝票",
    salesDate: "2024-01-16",
    inputPersonCode: "E002",
    inputPersonName: "佐藤花子",
    salesPersonCode: "E002",
    salesPersonName: "佐藤花子",
    requester: "田中社長",
    tel: "06-9876-5432",
    expectedArrival: "2024-01-18",
    items: [
      {
        id: "2-1",
        category: "1",
        categoryName: "売上",
        productId: "SY002",
        productName: "醤油 500ml",
        specification: "濃口醤油 500ml",
        quantity: 20,
        packingCount: 24,
        unitPrice: 450,
        costPrice: 360,
        amount: 216000,
        taxType: "課税",
        taxRate: 10,
        taxAmount: 21600,
        isSpecialPrice: false,
      },
    ],
    totalAmount: 216000,
    totalTax: 21600,
    totalWithTax: 237600,
    grossProfit: 43200,
    grossProfitRate: 20.0,
    createdAt: "2024-01-16T14:20:00Z",
    updatedAt: "2024-01-16T14:20:00Z",
  },
  {
    id: "3",
    slipNo: "S202401003",
    customerId: "3",
    customerCode: "C003",
    customerName: "佐藤食品",
    slipDate: "2024-01-17",
    slipType: "2",
    slipTypeName: "返品伝票",
    salesDate: "2024-01-17",
    inputPersonCode: "E001",
    inputPersonName: "田中太郎",
    salesPersonCode: "E001",
    salesPersonName: "田中太郎",
    requester: "佐藤課長",
    tel: "052-1111-2222",
    memo: "品質不良のため返品",
    items: [
      {
        id: "3-1",
        category: "2",
        categoryName: "返品",
        productId: "SY003",
        productName: "薄口醤油 1L",
        specification: "薄口醤油 1000ml",
        quantity: 2,
        packingCount: 12,
        unitPrice: 850,
        costPrice: 680,
        amount: 20400,
        taxType: "課税",
        taxRate: 10,
        taxAmount: 2040,
        isSpecialPrice: false,
      },
    ],
    totalAmount: 20400,
    totalTax: 2040,
    totalWithTax: 22440,
    grossProfit: 3400,
    grossProfitRate: 16.7,
    createdAt: "2024-01-17T09:15:00Z",
    updatedAt: "2024-01-17T09:15:00Z",
  },
  {
    id: "4",
    slipNo: "S202401004",
    customerId: "4",
    customerCode: "C004",
    customerName: "鈴木物産",
    slipDate: "2024-01-18",
    slipType: "1",
    slipTypeName: "売上伝票",
    salesDate: "2024-01-18",
    inputPersonCode: "E003",
    inputPersonName: "鈴木一郎",
    salesPersonCode: "E003",
    salesPersonName: "鈴木一郎",
    directDeliveryCode: "C005",
    directDeliveryName: "高橋商店",
    requester: "鈴木専務",
    tel: "045-2222-3333",
    expectedArrival: "2024-01-20",
    memo: "直送案件",
    items: [
      {
        id: "4-1",
        category: "1",
        categoryName: "売上",
        productId: "DS001",
        productName: "だし醤油 300ml",
        specification: "かつお風味 300ml",
        quantity: 15,
        packingCount: 30,
        unitPrice: 380,
        costPrice: 300,
        amount: 171000,
        taxType: "課税",
        taxRate: 10,
        taxAmount: 17100,
        isSpecialPrice: false,
      },
      {
        id: "4-2",
        category: "1",
        categoryName: "売上",
        productId: "MR001",
        productName: "みりん 500ml",
        specification: "本みりん 500ml",
        quantity: 8,
        packingCount: 18,
        unitPrice: 680,
        costPrice: 550,
        amount: 97920,
        taxType: "課税",
        taxRate: 10,
        taxAmount: 9792,
        isSpecialPrice: false,
      },
    ],
    totalAmount: 268920,
    totalTax: 26892,
    totalWithTax: 295812,
    grossProfit: 36000,
    grossProfitRate: 13.4,
    createdAt: "2024-01-18T16:45:00Z",
    updatedAt: "2024-01-18T16:45:00Z",
  },
  {
    id: "5",
    slipNo: "S202401005",
    customerId: "5",
    customerCode: "C005",
    customerName: "高橋商店",
    slipDate: "2024-01-19",
    slipType: "1",
    slipTypeName: "売上伝票",
    salesDate: "2024-01-19",
    inputPersonCode: "E002",
    inputPersonName: "佐藤花子",
    salesPersonCode: "E002",
    salesPersonName: "佐藤花子",
    requester: "高橋店長",
    tel: "092-4444-5555",
    expectedArrival: "2024-01-21",
    items: [
      {
        id: "5-1",
        category: "1",
        categoryName: "売上",
        productId: "SU001",
        productName: "米酢 500ml",
        specification: "純米酢 500ml",
        quantity: 12,
        packingCount: 24,
        unitPrice: 420,
        costPrice: 340,
        amount: 120960,
        taxType: "課税",
        taxRate: 10,
        taxAmount: 12096,
        itemMemo: "キャンペーン価格適用",
        isSpecialPrice: true,
      },
    ],
    totalAmount: 120960,
    totalTax: 12096,
    totalWithTax: 133056,
    grossProfit: 23040,
    grossProfitRate: 19.0,
    createdAt: "2024-01-19T11:30:00Z",
    updatedAt: "2024-01-19T11:30:00Z",
  },
];

// 売上チェックリスト用の型定義（伝票ベース）
export interface ChecklistSlipItem {
  id: string;
  category: string;
  productCode: string;
  productName: string;
  specification: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  amount: number;
  taxType: string;
  itemMemo: string;
  stockQuantity: number;
  packingCount: number;
  costPrice: number;
  specialPrice: number;
  taxRate: number;
  stockAllocation: string;
}

export interface SalesSlipChecklist {
  id: string;
  slipNo: string;
  slipDate: string;
  customerCode: string;
  customerName: string;
  totalAmount: number;
  itemCount: number;
  items: ChecklistSlipItem[];
  checked: boolean;
  memo?: string;
}

// 直送先別売上日報用の型定義
export interface DirectDeliveryType {
  id: string;
  code: string;
  name: string;
  address: string;
  phone: string;
}

export interface SalesReportItem {
  id: string;
  directDeliveryCode: string;
  directDeliveryName: string;
  currentSalesAmount: number;
  currentProfitAmount: number;
  currentProfitRate: number;
  previousSalesAmount: number;
  previousProfitAmount: number;
  previousProfitRate: number;
  salesGrowthRate: number;
  profitGrowthRate: number;
}

// 直送先マスタ
export const mockDirectDeliveries: DirectDeliveryType[] = [
  {
    id: "1",
    code: "D001",
    name: "東京卸売市場",
    address: "東京都中央区築地1-1-1",
    phone: "03-3333-4444",
  },
  {
    id: "2",
    code: "D002",
    name: "大阪食品センター",
    address: "大阪府大阪市住之江区南港北1-1-1",
    phone: "06-5555-6666",
  },
  {
    id: "3",
    code: "D003",
    name: "名古屋流通センター",
    address: "愛知県名古屋市港区金城ふ頭1-1-1",
    phone: "052-7777-8888",
  },
  {
    id: "4",
    code: "D004",
    name: "福岡食材市場",
    address: "福岡県福岡市東区みなと香椎1-1-1",
    phone: "092-9999-1111",
  },
];

// 売上チェックリスト用のmockデータ（伝票ベース）
export const mockChecklistData: SalesSlipChecklist[] = [
  {
    id: "slip-1",
    slipNo: "S2024001",
    slipDate: "2024-01-15",
    customerCode: "C001",
    customerName: "山崎醸造株式会社",
    totalAmount: 30110,
    itemCount: 4,
    checked: false,
    memo: "",
    items: [
      {
        id: "slip-1-item-1",
        category: "1",
        productCode: "SY001",
        productName: "醤油 1L",
        specification: "濃口醤油 1000ml",
        quantity: 10,
        unit: "本",
        unitPrice: 800,
        amount: 8000,
        taxType: "課税",
        itemMemo: "",
        stockQuantity: 120,
        packingCount: 12,
        costPrice: 600,
        specialPrice: 0,
        taxRate: 10,
        stockAllocation: "",
      },
      {
        id: "slip-1-item-2",
        category: "1",
        productCode: "SY003",
        productName: "薄口醤油 1L",
        specification: "薄口醤油 1000ml",
        quantity: 15,
        unit: "本",
        unitPrice: 850,
        amount: 12750,
        taxType: "課税",
        itemMemo: "",
        stockQuantity: 80,
        packingCount: 12,
        costPrice: 650,
        specialPrice: 0,
        taxRate: 10,
        stockAllocation: "",
      },
      {
        id: "slip-1-item-3",
        category: "1",
        productCode: "MS001",
        productName: "味噌 500g",
        specification: "赤味噌 500g袋入り",
        quantity: 8,
        unit: "袋",
        unitPrice: 420,
        amount: 3360,
        taxType: "課税",
        itemMemo: "特売品",
        stockQuantity: 45,
        packingCount: 1,
        costPrice: 280,
        specialPrice: 400,
        taxRate: 10,
        stockAllocation: "",
      },
      {
        id: "slip-1-item-4",
        category: "1",
        productCode: "SU001",
        productName: "米酢 500ml",
        specification: "純米酢 500ml",
        quantity: 12,
        unit: "本",
        unitPrice: 500,
        amount: 6000,
        taxType: "課税",
        itemMemo: "",
        stockQuantity: 36,
        packingCount: 6,
        costPrice: 350,
        specialPrice: 0,
        taxRate: 10,
        stockAllocation: "OUT-001",
      },
    ],
  },
  {
    id: "slip-2",
    slipNo: "S2024002",
    slipDate: "2024-01-15",
    customerCode: "C002",
    customerName: "田中商事",
    totalAmount: 21600,
    itemCount: 3,
    checked: true,
    memo: "確認済み",
    items: [
      {
        id: "slip-2-item-1",
        category: "1",
        productCode: "DS001",
        productName: "だし醤油 300ml",
        specification: "かつお風味 300ml",
        quantity: 20,
        unit: "本",
        unitPrice: 380,
        amount: 7600,
        taxType: "課税",
        itemMemo: "確認済み",
        stockQuantity: 96,
        packingCount: 24,
        costPrice: 280,
        specialPrice: 0,
        taxRate: 10,
        stockAllocation: "OUT-002",
      },
      {
        id: "slip-2-item-2",
        category: "1",
        productCode: "KJ001",
        productName: "甘酒 200ml",
        specification: "ノンアルコール 200ml",
        quantity: 30,
        unit: "本",
        unitPrice: 280,
        amount: 8400,
        taxType: "課税",
        itemMemo: "季節商品",
        stockQuantity: 60,
        packingCount: 20,
        costPrice: 200,
        specialPrice: 0,
        taxRate: 10,
        stockAllocation: "",
      },
      {
        id: "slip-2-item-3",
        category: "1",
        productCode: "WS001",
        productName: "わさび 50g",
        specification: "チューブわさび 50g",
        quantity: 18,
        unit: "本",
        unitPrice: 320,
        amount: 5760,
        taxType: "課税",
        itemMemo: "",
        stockQuantity: 72,
        packingCount: 12,
        costPrice: 240,
        specialPrice: 0,
        taxRate: 10,
        stockAllocation: "",
      },
    ],
  },
  {
    id: "slip-3",
    slipNo: "S2024004",
    slipDate: "2024-01-17",
    customerCode: "C003",
    customerName: "佐藤食品",
    totalAmount: 18540,
    itemCount: 4,
    checked: false,
    memo: "",
    items: [
      {
        id: "slip-3-item-1",
        category: "1",
        productCode: "MS001",
        productName: "味噌 500g",
        specification: "赤味噌 500g袋入り",
        quantity: 8,
        unit: "袋",
        unitPrice: 600,
        amount: 4800,
        taxType: "課税",
        itemMemo: "",
        stockQuantity: 32,
        packingCount: 1,
        costPrice: 380,
        specialPrice: 0,
        taxRate: 10,
        stockAllocation: "",
      },
      {
        id: "slip-3-item-2",
        category: "1",
        productCode: "TS001",
        productName: "つゆの素 400ml",
        specification: "だしつゆ濃縮 400ml",
        quantity: 15,
        unit: "本",
        unitPrice: 680,
        amount: 10200,
        taxType: "課税",
        itemMemo: "人気商品",
        stockQuantity: 48,
        packingCount: 12,
        costPrice: 480,
        specialPrice: 0,
        taxRate: 10,
        stockAllocation: "OUT-003",
      },
      {
        id: "slip-3-item-3",
        category: "1",
        productCode: "KR001",
        productName: "からし 100g",
        specification: "粉からし 100g袋入り",
        quantity: 12,
        unit: "袋",
        unitPrice: 180,
        amount: 2160,
        taxType: "課税",
        itemMemo: "",
        stockQuantity: 84,
        packingCount: 1,
        costPrice: 120,
        specialPrice: 0,
        taxRate: 10,
        stockAllocation: "",
      },
      {
        id: "slip-3-item-4",
        category: "2",
        productCode: "SY001",
        productName: "醤油 1L",
        specification: "濃口醤油 1000ml",
        quantity: 2,
        unit: "本",
        unitPrice: 800,
        amount: 1600,
        taxType: "課税",
        itemMemo: "返品処理",
        stockQuantity: 120,
        packingCount: 12,
        costPrice: 600,
        specialPrice: 0,
        taxRate: 10,
        stockAllocation: "",
      },
    ],
  },
  {
    id: "slip-4",
    slipNo: "S2024005",
    slipDate: "2024-01-18",
    customerCode: "C004",
    customerName: "鈴木物産",
    totalAmount: 24560,
    itemCount: 3,
    checked: true,
    memo: "急ぎ確認要",
    items: [
      {
        id: "slip-4-item-1",
        category: "1",
        productCode: "MR001",
        productName: "みりん 500ml",
        specification: "本みりん 500ml",
        quantity: 12,
        unit: "本",
        unitPrice: 680,
        amount: 8160,
        taxType: "課税",
        itemMemo: "本みりん使用",
        stockQuantity: 24,
        packingCount: 6,
        costPrice: 500,
        specialPrice: 0,
        taxRate: 10,
        stockAllocation: "OUT-004",
      },
      {
        id: "slip-4-item-2",
        category: "1",
        productCode: "SY002",
        productName: "薄口醤油 1L",
        specification: "薄口醤油 1000ml",
        quantity: 10,
        unit: "本",
        unitPrice: 850,
        amount: 8500,
        taxType: "課税",
        itemMemo: "高級品",
        stockQuantity: 60,
        packingCount: 12,
        costPrice: 650,
        specialPrice: 800,
        taxRate: 10,
        stockAllocation: "",
      },
      {
        id: "slip-4-item-3",
        category: "1",
        productCode: "MS002",
        productName: "白味噌 500g",
        specification: "白味噌 500g袋入り",
        quantity: 16,
        unit: "袋",
        unitPrice: 490,
        amount: 7840,
        taxType: "課税",
        itemMemo: "関西風",
        stockQuantity: 28,
        packingCount: 1,
        costPrice: 320,
        specialPrice: 0,
        taxRate: 10,
        stockAllocation: "",
      },
    ],
  },
  {
    id: "slip-5",
    slipNo: "S2024006",
    slipDate: "2024-01-19",
    customerCode: "C005",
    customerName: "高橋商店",
    totalAmount: 23100,
    itemCount: 4,
    checked: false,
    memo: "",
    items: [
      {
        id: "slip-5-item-1",
        category: "1",
        productCode: "SU001",
        productName: "米酢 500ml",
        specification: "純米酢 500ml",
        quantity: 8,
        unit: "本",
        unitPrice: 520,
        amount: 4160,
        taxType: "課税",
        itemMemo: "",
        stockQuantity: 18,
        packingCount: 6,
        costPrice: 380,
        specialPrice: 500,
        taxRate: 10,
        stockAllocation: "",
      },
      {
        id: "slip-5-item-2",
        category: "1",
        productCode: "KJ001",
        productName: "甘酒 200ml",
        specification: "ノンアルコール 200ml",
        quantity: 25,
        unit: "本",
        unitPrice: 280,
        amount: 7000,
        taxType: "課税",
        itemMemo: "季節商品",
        stockQuantity: 40,
        packingCount: 20,
        costPrice: 200,
        specialPrice: 0,
        taxRate: 10,
        stockAllocation: "OUT-005",
      },
      {
        id: "slip-5-item-3",
        category: "1",
        productCode: "DS002",
        productName: "ポン酢 360ml",
        specification: "柑橘風味 360ml",
        quantity: 14,
        unit: "本",
        unitPrice: 450,
        amount: 6300,
        taxType: "課税",
        itemMemo: "新商品",
        stockQuantity: 42,
        packingCount: 12,
        costPrice: 320,
        specialPrice: 0,
        taxRate: 10,
        stockAllocation: "",
      },
      {
        id: "slip-5-item-4",
        category: "3",
        productCode: "MS001",
        productName: "味噌 500g",
        specification: "赤味噌 500g袋入り",
        quantity: 5,
        unit: "袋",
        unitPrice: 420,
        amount: 2100,
        taxType: "課税",
        itemMemo: "値引処理",
        stockQuantity: 45,
        packingCount: 1,
        costPrice: 280,
        specialPrice: 0,
        taxRate: 10,
        stockAllocation: "",
      },
    ],
  },
];

// 直送先別売上日報用のmockデータ
export const mockSalesReportData: SalesReportItem[] = [
  {
    id: "1",
    directDeliveryCode: "D001",
    directDeliveryName: "東京卸売市場",
    currentSalesAmount: 1500000,
    currentProfitAmount: 450000,
    currentProfitRate: 30.0,
    previousSalesAmount: 1200000,
    previousProfitAmount: 360000,
    previousProfitRate: 30.0,
    salesGrowthRate: 25.0,
    profitGrowthRate: 25.0,
  },
  {
    id: "2",
    directDeliveryCode: "D002",
    directDeliveryName: "大阪食品センター",
    currentSalesAmount: 1200000,
    currentProfitAmount: 300000,
    currentProfitRate: 25.0,
    previousSalesAmount: 1400000,
    previousProfitAmount: 350000,
    previousProfitRate: 25.0,
    salesGrowthRate: -14.3,
    profitGrowthRate: -14.3,
  },
  {
    id: "3",
    directDeliveryCode: "D003",
    directDeliveryName: "名古屋流通センター",
    currentSalesAmount: 800000,
    currentProfitAmount: 240000,
    currentProfitRate: 30.0,
    previousSalesAmount: 750000,
    previousProfitAmount: 225000,
    previousProfitRate: 30.0,
    salesGrowthRate: 6.7,
    profitGrowthRate: 6.7,
  },
  {
    id: "4",
    directDeliveryCode: "D004",
    directDeliveryName: "福岡食材市場",
    currentSalesAmount: 950000,
    currentProfitAmount: 285000,
    currentProfitRate: 30.0,
    previousSalesAmount: 900000,
    previousProfitAmount: 270000,
    previousProfitRate: 30.0,
    salesGrowthRate: 5.6,
    profitGrowthRate: 5.6,
  },
];
