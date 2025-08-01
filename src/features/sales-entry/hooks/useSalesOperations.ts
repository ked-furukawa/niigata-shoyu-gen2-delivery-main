import { useState, useCallback } from "react";
import type { SalesFormDataType } from "../types";
import { mockCustomers, mockProducts } from "../../../shared/mock-data";

export const useSalesOperations = () => {
  const [loading, setLoading] = useState(false);

  const createSalesEntry = useCallback(async (formData: SalesFormDataType) => {
    setLoading(true);
    try {
      const customer = mockCustomers.find((c) => c.id === formData.customerId);
      if (!customer) throw new Error("顧客が見つかりません");

      const items = formData.items.map((item) => {
        const product = mockProducts.find((p) => p.id === item.productId);
        if (!product) throw new Error("製品が見つかりません");

        const amount = product.price * item.quantity;
        return {
          id: Math.random().toString(36).substr(2, 9),
          productId: product.id,
          productName: product.name,
          quantity: item.quantity,
          unitPrice: product.price,
          amount,
        };
      });

      const totalAmount = items.reduce((sum, item) => sum + item.amount, 0);

      // 商品の在庫数を更新
      formData.items.forEach((item) => {
        const product = mockProducts.find((p) => p.id === item.productId);
        if (product) {
          product.stock -= item.quantity;
        }
      });

      console.log("売上登録完了:", {
        customer: customer.name,
        items,
        totalAmount,
        date: formData.salesDate,
      });

      return { success: true, totalAmount };
    } catch (error) {
      console.error("売上入力エラー:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    createSalesEntry,
    customers: mockCustomers,
    products: mockProducts,
  };
};
