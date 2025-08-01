import { Box } from "@mui/material";
import { SalesKeySection } from "./SalesKeySection";
import { SalesHeaderSection } from "./SalesHeaderSection";
import { SalesDetailSection } from "./SalesDetailSection";
import { SalesFooterSection } from "./SalesFooterSection";
import type { SalesDetailItemType, SalesEntryFormState } from "../types";

export interface SalesDisplayProps {
  formState: SalesEntryFormState;
  mode?: "edit" | "view";
  onKeyFieldChange?: (field: string, value: string) => void;
  onHeaderFieldChange?: (field: string, value: string) => void;
  onDetailItemChange?: (
    index: number,
    field: keyof SalesDetailItemType,
    value: any
  ) => void;
  onAddItem?: () => void;
  onRemoveItem?: (index: number) => void;
  onStockInquiry?: (productId: string) => void;
  onStockAllocation?: (index: number) => void;
  onDisplay?: () => void;
  onRegister?: () => void;
  onReset?: () => void;
  onPrintDeliveryNote?: () => void;
  onPrintShippingSlip?: () => void;
}

export const SalesDisplay = ({
  formState,
  mode = "edit",
  onKeyFieldChange = () => {},
  onHeaderFieldChange = () => {},
  onDetailItemChange = () => {},
  onAddItem = () => {},
  onRemoveItem = () => {},
  onStockInquiry = () => {},
  onStockAllocation = () => {},
  onDisplay = () => {},
  onRegister = () => {},
  onReset = () => {},
  onPrintDeliveryNote = () => {},
  onPrintShippingSlip = () => {},
}: SalesDisplayProps) => {
  const readOnly = mode === "view";

  return (
    <Box>
      <SalesKeySection
        slipNo={formState.keyData.slipNo}
        customerId={formState.keyData.customerId}
        slipDate={formState.keyData.slipDate}
        slipType={formState.keyData.slipType}
        onFieldChange={onKeyFieldChange}
        onDisplay={onDisplay}
        isDisplayed={formState.isDisplayed}
        readOnly={readOnly}
      />

      {(formState.isDisplayed || readOnly) && (
        <>
          <SalesHeaderSection
            salesDate={formState.headerData.salesDate}
            billingDeadline={formState.headerData.billingDeadline}
            monthlyDeadline={formState.headerData.monthlyDeadline}
            inputPersonCode={formState.headerData.inputPersonCode}
            inputPersonName={formState.headerData.inputPersonName}
            salesPersonCode={formState.headerData.salesPersonCode}
            salesPersonName={formState.headerData.salesPersonName}
            departmentCode={formState.headerData.departmentCode}
            departmentName={formState.headerData.departmentName}
            directDeliveryCode={formState.headerData.directDeliveryCode}
            directDeliveryName={formState.headerData.directDeliveryName}
            requester={formState.headerData.requester}
            tel={formState.headerData.tel}
            expectedArrival={formState.headerData.expectedArrival}
            memo={formState.headerData.memo}
            confidential={formState.headerData.confidential}
            createdAt={formState.headerData.createdAt}
            updatedAt={formState.headerData.updatedAt}
            onFieldChange={onHeaderFieldChange}
            disabled={false}
            readOnly={readOnly}
          />

          <SalesDetailSection
            items={formState.detailItems}
            onItemChange={onDetailItemChange}
            onAddItem={onAddItem}
            onRemoveItem={onRemoveItem}
            onStockInquiry={onStockInquiry}
            onStockAllocation={onStockAllocation}
            disabled={false}
            readOnly={readOnly}
          />

          <SalesFooterSection
            items={formState.detailItems}
            onRegister={onRegister}
            onReset={onReset}
            onPrintDeliveryNote={onPrintDeliveryNote}
            onPrintShippingSlip={onPrintShippingSlip}
            loading={formState.loading}
            message={formState.message}
            readOnly={readOnly}
          />
        </>
      )}
    </Box>
  );
};
