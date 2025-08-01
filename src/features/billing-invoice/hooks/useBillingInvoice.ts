import { useCallback } from "react";
import { mockCustomers, mockSalesSlips } from "../../../shared/mock-data";
import type { BillingInvoiceDataType, BillingInvoiceSlipType } from "../types";

export const useBillingInvoice = () => {
  const createBillingInvoice = useCallback(
    async (invoiceData: BillingInvoiceDataType) => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 1000));

        invoiceData.slipItems.forEach((slip) => {
          const originalSlip = mockSalesSlips.find((s) => s.id === slip.id);
          if (originalSlip) {
            (originalSlip as any).isUsedForInvoice = true;
            (originalSlip as any).usedInvoiceNo = invoiceData.invoiceNo;
          }
        });

        return {
          success: true,
          invoiceNo: invoiceData.invoiceNo,
          message: "請求書を発行しました。",
        };
      } catch (error) {
        throw new Error("請求書の発行に失敗しました。");
      }
    },
    []
  );

  const searchSalesSlips = useCallback(
    (
      customerId: string,
      fromDate: string,
      toDate: string
    ): BillingInvoiceSlipType[] => {
      const filteredSlips = mockSalesSlips.filter((slip) => {
        // 得意先が指定されている場合のみフィルタ
        if (customerId && slip.customerId !== customerId) return false;
        // 開始日が指定されている場合のみフィルタ
        if (fromDate && slip.slipDate < fromDate) return false;
        // 終了日が指定されている場合のみフィルタ
        if (toDate && slip.slipDate > toDate) return false;
        // 締め済みは除外
        if ((slip as any).isClosed) return false;
        // 請求済みは除外（未請求のみ表示）
        if ((slip as any).isUsedForInvoice) return false;
        return true;
      });

      return filteredSlips.map((slip) => ({
        id: slip.id,
        slipNo: slip.slipNo,
        slipDate: slip.slipDate,
        customerId: slip.customerId,
        customerCode: slip.customerCode,
        customerName: slip.customerName,
        amount: slip.totalAmount,
        taxAmount:
          (slip as any).taxAmount || Math.floor(slip.totalAmount * 0.1),
        totalAmount:
          (slip as any).totalWithTax ||
          slip.totalAmount + Math.floor(slip.totalAmount * 0.1),
        items: slip.items.map((item) => ({
          id: item.id,
          productId: item.productId,
          productName: item.productName,
          specification: item.specification,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          amount: item.amount,
          taxType: item.taxType,
          taxRate: item.taxRate,
          taxAmount: Math.floor(item.amount * (item.taxRate / 100)),
        })),
        isSelected: false,
        isUsedForInvoice: (slip as any).isUsedForInvoice || false,
        usedInvoiceNo: (slip as any).usedInvoiceNo || undefined,
      }));
    },
    []
  );

  const getCustomerByCode = useCallback((customerCode: string) => {
    return mockCustomers.find((customer) => customer.code === customerCode);
  }, []);

  const generateInvoiceNo = useCallback(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    const time =
      String(now.getHours()).padStart(2, "0") +
      String(now.getMinutes()).padStart(2, "0");
    return `INV${year}${month}${day}${time}`;
  }, []);

  return {
    createBillingInvoice,
    searchSalesSlips,
    getCustomerByCode,
    generateInvoiceNo,
  };
};
