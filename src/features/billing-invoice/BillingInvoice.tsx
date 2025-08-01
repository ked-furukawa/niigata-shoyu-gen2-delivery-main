import { useState, useMemo, useEffect } from "react";
import { Box } from "@mui/material";
import { SearchForm } from "./components/SearchForm";
import { InvoiceTable } from "./components/InvoiceTable";
import { useBillingInvoice } from "./hooks/useBillingInvoice";
import { useInvoicePrint } from "../../shared/print/useInvoicePrint";
import type { PrintDataType } from "../../shared/print";
import type { BillingInvoiceDataType, BillingInvoiceSlipType } from "./types";

export const BillingInvoice = () => {
  const { createBillingInvoice, searchSalesSlips, generateInvoiceNo } =
    useBillingInvoice();
  const { printInvoice } = useInvoicePrint();
  const currentDate = new Date().toISOString().split("T")[0];

  const [customerId, setCustomerId] = useState("");
  const [customerCode, setCustomerCode] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [slipItems, setSlipItems] = useState<BillingInvoiceSlipType[]>([]);
  const [selectedSlipIds, setSelectedSlipIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const calculateSummary = useMemo(() => {
    const selectedSlips = slipItems.filter((slip) =>
      selectedSlipIds.includes(slip.id)
    );
    const subtotalAmount = selectedSlips.reduce(
      (sum, slip) => sum + slip.amount,
      0
    );
    const taxAmount = selectedSlips.reduce(
      (sum, slip) => sum + slip.taxAmount,
      0
    );
    const totalAmount = subtotalAmount + taxAmount;

    return { subtotalAmount, taxAmount, totalAmount };
  }, [slipItems, selectedSlipIds]);

  const handleCustomerChange = (id: string, code: string, name: string) => {
    setCustomerId(id);
    setCustomerCode(code);
    setCustomerName(name);
  };

  const handleSearch = () => {
    const slips = searchSalesSlips(customerId, fromDate, toDate);
    setSlipItems(slips);
    setSelectedSlipIds([]);
  };

  const handleReset = () => {
    setCustomerId("");
    setCustomerCode("");
    setCustomerName("");
    setFromDate("");
    setToDate("");
    const allSlips = searchSalesSlips("", "", "");
    setSlipItems(allSlips);
    setSelectedSlipIds([]);
  };

  useEffect(() => {
    const allSlips = searchSalesSlips("", "", "");
    setSlipItems(allSlips);
  }, [searchSalesSlips]);

  const handleSlipToggle = (slipId: string) => {
    setSelectedSlipIds((prev) =>
      prev.includes(slipId)
        ? prev.filter((id) => id !== slipId)
        : [...prev, slipId]
    );
  };

  const handleSelectAll = () => {
    setSelectedSlipIds(slipItems.map((slip) => slip.id));
  };

  const handleDeselectAll = () => {
    setSelectedSlipIds([]);
  };

  const handleIssue = async () => {
    if (selectedSlipIds.length === 0) {
      return;
    }

    setLoading(true);

    try {
      const selectedSlips = slipItems.filter((slip) =>
        selectedSlipIds.includes(slip.id)
      );
      const invoiceData: BillingInvoiceDataType = {
        invoiceNo: generateInvoiceNo(),
        customerId,
        customerCode,
        customerName,
        invoiceDate: currentDate,
        dueDate: "",
        fromDate,
        toDate,
        department: "営業部",
        salesPerson: "",
        memo: "",
        subtotalAmount: calculateSummary.subtotalAmount,
        taxAmount: calculateSummary.taxAmount,
        totalAmount: calculateSummary.totalAmount,
        slipItems: selectedSlips,
      };

      await createBillingInvoice(invoiceData);

      // 発行処理完了後、テーブルデータを更新して発行済みアイテムを除外
      const updatedSlips = searchSalesSlips(customerId, fromDate, toDate);
      setSlipItems(updatedSlips);
      setSelectedSlipIds([]);
    } catch (error) {
      // エラーハンドリング
    } finally {
      setLoading(false);
    }
  };

  const handlePrintInvoice = () => {
    const selectedSlips = slipItems.filter((slip) =>
      selectedSlipIds.includes(slip.id)
    );

    const printData: PrintDataType = {
      slipNo: generateInvoiceNo(),
      date: currentDate,
      customerName,
      customerAddress: "",
      items: selectedSlips.flatMap((slip) =>
        slip.items.map((item: any) => ({
          productCode: item.productId,
          productName: item.productName,
          specification: item.specification,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          amount: item.amount,
        }))
      ),
      subtotal: calculateSummary.subtotalAmount,
      taxAmount: calculateSummary.taxAmount,
      total: calculateSummary.totalAmount,
    };

    printInvoice(printData);
  };

  return (
    <Box>
      <SearchForm
        customerId={customerId}
        fromDate={fromDate}
        toDate={toDate}
        onCustomerChange={handleCustomerChange}
        onFromDateChange={setFromDate}
        onToDateChange={setToDate}
        onSearch={handleSearch}
        onReset={handleReset}
      />

      <InvoiceTable
        slips={slipItems}
        selectedSlipIds={selectedSlipIds}
        onSlipToggle={handleSlipToggle}
        onSelectAll={handleSelectAll}
        onDeselectAll={handleDeselectAll}
        onIssue={handleIssue}
        onPrintInvoice={handlePrintInvoice}
        subtotalAmount={calculateSummary.subtotalAmount}
        taxAmount={calculateSummary.taxAmount}
        totalAmount={calculateSummary.totalAmount}
        loading={loading}
      />
    </Box>
  );
};
