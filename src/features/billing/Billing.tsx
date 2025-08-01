import { Container, Grid, Tabs, Tab, Box } from "@mui/material";
import { useState } from "react";
import { BillingInquiry } from "../billing-inquiry/BillingInquiry";
import { BillingInvoice } from "../billing-invoice/BillingInvoice";
import { BillingUpdate } from "../billing-update/BillingUpdate";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const TabPanel = (props: TabPanelProps) => {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`billing-tabpanel-${index}`}
      aria-labelledby={`billing-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
};

export default function Billing() {
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  return (
    <Container maxWidth="xl">
      <Grid container spacing={2}>
        <Grid size={12}>
          <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
            <Tabs
              value={tabValue}
              onChange={handleTabChange}
              aria-label="請求業務タブ"
            >
              <Tab
                label="請求照会"
                id="billing-tab-0"
                aria-controls="billing-tabpanel-0"
              />
              <Tab
                label="請求書発行"
                id="billing-tab-1"
                aria-controls="billing-tabpanel-1"
              />
              <Tab
                label="売上締次更新"
                id="billing-tab-2"
                aria-controls="billing-tabpanel-2"
              />
            </Tabs>
          </Box>

          <TabPanel value={tabValue} index={0}>
            <BillingInquiry />
          </TabPanel>

          <TabPanel value={tabValue} index={1}>
            <BillingInvoice />
          </TabPanel>

          <TabPanel value={tabValue} index={2}>
            <BillingUpdate />
          </TabPanel>
        </Grid>
      </Grid>
    </Container>
  );
}
