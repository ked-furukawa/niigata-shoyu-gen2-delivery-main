import { useState } from "react";
import { Box } from "@mui/material";
import { SalesDisplay } from "./components/SalesDisplay";
import { useSalesOperations } from "./hooks/useSalesOperations";
import {
  useDeliveryNotePrint,
  useShippingSlipPrint,
  type PrintDataType,
} from "../../shared/print";
import type {
  SalesDetailItemType,
  SalesEntryFormState,
  SalesFormDataType,
} from "./types";

export const SalesEntry = () => {
  const { createSalesEntry } = useSalesOperations();
  const { printDeliveryNote } = useDeliveryNotePrint();
  const { printShippingSlip } = useShippingSlipPrint();
  const currentDate = new Date().toISOString().split("T")[0];

  const convertToPrintData = (): PrintDataType => {
    const totalAmount = formState.detailItems.reduce(
      (sum, item) => sum + item.amount,
      0
    );
    const taxAmount = Math.floor(totalAmount * 0.1);

    return {
      slipNo: formState.keyData.slipNo || "新規",
      date: formState.keyData.slipDate,
      customerName: formState.keyData.customerName || "お客様",
      customerAddress: "",
      items: formState.detailItems.map((item) => ({
        productCode: item.productId,
        productName: item.productName,
        specification: item.specification,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        amount: item.amount,
      })),
      subtotal: totalAmount,
      taxAmount: taxAmount,
      total: totalAmount + taxAmount,
    };
  };

  const handlePrintDeliveryNote = () => {
    const printData = convertToPrintData();
    printDeliveryNote(printData);
  };

  const handlePrintShippingSlip = () => {
    const printData = convertToPrintData();
    printShippingSlip(printData);
  };

  const [formState, setFormState] = useState<SalesEntryFormState>({
    keyData: {
      slipNo: "",
      customerId: "",
      customerCode: "",
      customerName: "",
      slipDate: currentDate,
      slipType: "1",
    },
    headerData: {
      salesDate: currentDate,
      billingDeadline: "",
      monthlyDeadline: "",
      inputPersonCode: "",
      inputPersonName: "",
      salesPersonCode: "",
      salesPersonName: "",
      departmentCode: "",
      departmentName: "",
      directDeliveryCode: "",
      directDeliveryName: "",
      requester: "",
      tel: "",
      expectedArrival: "",
      memo: "",
      confidential: "",
      createdAt: currentDate,
      updatedAt: "",
    },
    detailItems: [
      {
        id: "detail-1",
        category: "1",
        productId: "",
        productName: "",
        specification: "",
        quantity: 0,
        packingCount: 1,
        unitPrice: 0,
        stockQuantity: 0,
        costPrice: 0,
        isSpecialPrice: false,
        specialPrice: 0,
        amount: 0,
        taxType: "課税",
        taxRate: 10,
        itemMemo: "",
        stockAllocationNo: "",
      },
    ],
    isDisplayed: false,
    loading: false,
    message: null,
  });

  const handleKeyFieldChange = (field: string, value: string) => {
    setFormState((prev) => ({
      ...prev,
      keyData: {
        ...prev.keyData,
        [field]: value,
      },
    }));
  };

  const handleHeaderFieldChange = (field: string, value: string) => {
    setFormState((prev) => ({
      ...prev,
      headerData: {
        ...prev.headerData,
        [field]: value,
      },
    }));
  };

  const handleDetailItemChange = (
    index: number,
    field: keyof SalesDetailItemType,
    value: any
  ) => {
    setFormState((prev) => ({
      ...prev,
      detailItems: prev.detailItems.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      ),
    }));
  };

  const handleAddItem = () => {
    const newItem: SalesDetailItemType = {
      id: `detail-${Date.now()}`,
      category: "1",
      productId: "",
      productName: "",
      specification: "",
      quantity: 0,
      packingCount: 1,
      unitPrice: 0,
      stockQuantity: 0,
      costPrice: 0,
      isSpecialPrice: false,
      specialPrice: 0,
      amount: 0,
      taxType: "課税",
      taxRate: 10,
      itemMemo: "",
      stockAllocationNo: "",
    };

    setFormState((prev) => ({
      ...prev,
      detailItems: [...prev.detailItems, newItem],
    }));
  };

  const handleRemoveItem = (index: number) => {
    setFormState((prev) => ({
      ...prev,
      detailItems: prev.detailItems.filter((_, i) => i !== index),
    }));
  };

  const handleDisplay = () => {
    setFormState((prev) => ({ ...prev, isDisplayed: true }));
  };

  const handleStockInquiry = (productId: string) => {
    console.log("在庫照会:", productId);
  };

  const handleStockAllocation = (index: number) => {
    console.log("在庫引当:", index);
  };

  const handleRegister = async () => {
    setFormState((prev) => ({ ...prev, loading: true, message: null }));

    try {
      const formData: SalesFormDataType = {
        slipNo: formState.keyData.slipNo,
        customerId: formState.keyData.customerId,
        customerCode: formState.keyData.customerCode,
        customerName: formState.keyData.customerName,
        slipDate: formState.keyData.slipDate,
        slipType: formState.keyData.slipType,
        salesDate: formState.headerData.salesDate,
        billingDeadline: formState.headerData.billingDeadline,
        monthlyDeadline: formState.headerData.monthlyDeadline,
        inputPerson: formState.headerData.inputPersonCode,
        salesPerson: formState.headerData.salesPersonCode,
        department: formState.headerData.departmentCode,
        directDeliveryDestinationCode: formState.headerData.directDeliveryCode,
        directDeliveryDestinationName: formState.headerData.directDeliveryName,
        requester: formState.headerData.requester,
        tel: formState.headerData.tel,
        expectedArrival: formState.headerData.expectedArrival,
        memo: formState.headerData.memo,
        confidential: formState.headerData.confidential === "true",
        registrationDate: formState.headerData.createdAt,
        lastUpdateDate: formState.headerData.updatedAt,
        slipSeq: "",
        items: formState.detailItems.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
        })),
      };

      await createSalesEntry(formData);

      setFormState((prev) => ({
        ...prev,
        loading: false,
        message: { type: "success", text: "売上伝票を登録しました。" },
      }));
    } catch (error) {
      setFormState((prev) => ({
        ...prev,
        loading: false,
        message: { type: "error", text: "登録に失敗しました。" },
      }));
    }
  };

  const handleReset = () => {
    setFormState((prev) => ({
      ...prev,
      keyData: {
        slipNo: "",
        customerId: "",
        customerCode: "",
        customerName: "",
        slipDate: currentDate,
        slipType: "1",
      },
      headerData: {
        salesDate: currentDate,
        billingDeadline: "",
        monthlyDeadline: "",
        inputPersonCode: "",
        inputPersonName: "",
        salesPersonCode: "",
        salesPersonName: "",
        departmentCode: "",
        departmentName: "",
        directDeliveryCode: "",
        directDeliveryName: "",
        requester: "",
        tel: "",
        expectedArrival: "",
        memo: "",
        confidential: "",
        createdAt: currentDate,
        updatedAt: "",
      },
      detailItems: [
        {
          id: "detail-1",
          category: "1",
          productId: "",
          productName: "",
          specification: "",
          quantity: 0,
          packingCount: 1,
          unitPrice: 0,
          stockQuantity: 0,
          costPrice: 0,
          isSpecialPrice: false,
          specialPrice: 0,
          amount: 0,
          taxType: "課税",
          taxRate: 10,
          itemMemo: "",
          stockAllocationNo: "",
        },
      ],
      isDisplayed: false,
      message: null,
    }));
  };

  return (
    <Box>
      <SalesDisplay
        formState={formState}
        mode="edit"
        onKeyFieldChange={handleKeyFieldChange}
        onHeaderFieldChange={handleHeaderFieldChange}
        onDetailItemChange={handleDetailItemChange}
        onAddItem={handleAddItem}
        onRemoveItem={handleRemoveItem}
        onStockInquiry={handleStockInquiry}
        onStockAllocation={handleStockAllocation}
        onDisplay={handleDisplay}
        onRegister={handleRegister}
        onReset={handleReset}
        onPrintDeliveryNote={handlePrintDeliveryNote}
        onPrintShippingSlip={handlePrintShippingSlip}
      />
    </Box>
  );
};
