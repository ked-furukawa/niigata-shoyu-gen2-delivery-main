import { Container, Grid, Tabs, Tab, Box } from "@mui/material";
import { useState } from "react";
import { SalesEntry } from "../sales-entry/SalesEntry";
import { SalesInquiry } from "../sales-inquiry/SalesInquiry";
import { SalesChecklist } from "../sales-checklist/SalesChecklist";
import { SalesReport } from "../sales-report/SalesReport";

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
      id={`sales-tabpanel-${index}`}
      aria-labelledby={`sales-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
};

export default function Sales() {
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
              aria-label="売上業務タブ"
            >
              <Tab
                label="売上入力"
                id="sales-tab-0"
                aria-controls="sales-tabpanel-0"
              />
              <Tab
                label="売上明細照会"
                id="sales-tab-1"
                aria-controls="sales-tabpanel-1"
              />
              <Tab
                label="売上チェックリスト"
                id="sales-tab-2"
                aria-controls="sales-tabpanel-2"
              />
              <Tab
                label="直送先別売上日報"
                id="sales-tab-3"
                aria-controls="sales-tabpanel-3"
              />
            </Tabs>
          </Box>

          <TabPanel value={tabValue} index={0}>
            <SalesEntry />
          </TabPanel>

          <TabPanel value={tabValue} index={1}>
            <SalesInquiry />
          </TabPanel>

          <TabPanel value={tabValue} index={2}>
            <SalesChecklist />
          </TabPanel>

          <TabPanel value={tabValue} index={3}>
            <SalesReport />
          </TabPanel>
        </Grid>
      </Grid>
    </Container>
  );
}
