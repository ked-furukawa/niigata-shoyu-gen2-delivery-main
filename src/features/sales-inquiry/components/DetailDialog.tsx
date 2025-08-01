import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { SalesDisplay } from "../../sales-entry/components/SalesDisplay";
import {
  useDeliveryNotePrint,
  useShippingSlipPrint,
  type PrintDataType,
} from "../../../shared/print";
import type { SalesSlipType } from "../../../shared/mock-data";
import type {
  SalesEntryFormState,
  SalesDetailItemType,
} from "../../sales-entry/types";

interface DetailDialogProps {
  open: boolean;
  onClose: () => void;
  selectedSlip: SalesSlipType | null;
}

export const DetailDialog = ({
  open,
  onClose,
  selectedSlip,
}: DetailDialogProps) => {
  const { printDeliveryNote } = useDeliveryNotePrint();
  const { printShippingSlip } = useShippingSlipPrint();

  if (!selectedSlip) {
    return null;
  }

  const detailItems: SalesDetailItemType[] = selectedSlip.items.map((item) => ({
    id: item.id,
    category: item.category,
    productId: item.productId,
    productName: item.productName,
    specification: item.specification,
    quantity: item.quantity,
    packingCount: item.packingCount,
    unitPrice: item.unitPrice,
    stockQuantity: 0,
    costPrice: item.costPrice,
    isSpecialPrice: item.isSpecialPrice,
    specialPrice: item.isSpecialPrice ? item.unitPrice : 0,
    amount: item.amount,
    taxType: item.taxType,
    taxRate: item.taxRate,
    itemMemo: item.itemMemo || "",
    stockAllocationNo: "",
  }));

  const formState: SalesEntryFormState = {
    keyData: {
      slipNo: selectedSlip.slipNo,
      customerId: selectedSlip.customerId,
      customerCode: selectedSlip.customerCode,
      customerName: selectedSlip.customerName,
      slipDate: selectedSlip.slipDate,
      slipType: selectedSlip.slipType,
    },
    headerData: {
      salesDate: selectedSlip.salesDate,
      billingDeadline: "",
      monthlyDeadline: "",
      inputPersonCode: selectedSlip.inputPersonCode,
      inputPersonName: selectedSlip.inputPersonName,
      salesPersonCode: selectedSlip.salesPersonCode,
      salesPersonName: selectedSlip.salesPersonName,
      departmentCode: "",
      departmentName: "",
      directDeliveryCode: selectedSlip.directDeliveryCode || "",
      directDeliveryName: selectedSlip.directDeliveryName || "",
      requester: selectedSlip.requester || "",
      tel: selectedSlip.tel || "",
      expectedArrival: selectedSlip.expectedArrival || "",
      memo: selectedSlip.memo || "",
      confidential: "",
      createdAt: selectedSlip.createdAt,
      updatedAt: selectedSlip.updatedAt,
    },
    detailItems,
    isDisplayed: true,
    loading: false,
    message: null,
  };

  const convertToPrintData = (): PrintDataType => {
    const totalAmount = detailItems.reduce((sum, item) => sum + item.amount, 0);
    const taxAmount = Math.floor(totalAmount * 0.1);

    return {
      slipNo: selectedSlip.slipNo,
      date: selectedSlip.slipDate,
      customerName: selectedSlip.customerName || "お客様",
      customerAddress: "",
      items: detailItems.map((item) => ({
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

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xl"
      fullWidth
      PaperProps={{
        sx: { borderRadius: 2 },
      }}
    >
      <DialogTitle
        sx={{
          bgcolor: "grey.100",
          fontWeight: "bold",
          py: 2,
          mb: 1,
        }}
      >
        売上明細 - {selectedSlip.slipNo}
      </DialogTitle>

      <DialogContent sx={{ p: 2, pb: 0 }}>
        <SalesDisplay
          formState={formState}
          mode="view"
          onPrintDeliveryNote={handlePrintDeliveryNote}
          onPrintShippingSlip={handlePrintShippingSlip}
        />
      </DialogContent>

      <DialogActions sx={{ p: 2, pt: 0 }}>
        <Button onClick={onClose} variant="contained">
          閉じる
        </Button>
      </DialogActions>
    </Dialog>
  );
};
