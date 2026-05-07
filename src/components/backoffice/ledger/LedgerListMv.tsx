import { useState } from "react";
import { Box, Typography, Card, CardContent, IconButton } from "@mui/material";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { ledgerService } from "services/ledger";
import LedgerOptionsTableMv from "./LedgerOptionsTableMv";
import { useSelector } from "store";
import { makeStringNew } from "utils/date";
import { add, sub } from "date-fns";
import { useSegment } from "contexts/GlobalState";
import { BackofficeTabButton } from "../BackofficeTabButton";

const LedgerCard = ({ title, amount, type, color, onClick }: any) => {
  return (
    <Card
      variant="outlined"
      sx={{
        mb: 1.5,
        cursor: "pointer",
        borderRadius: "8px",
        border: "1px solid #CCD0DE",
      }}
      onClick={onClick}
    >
      <CardContent
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          p: 1.5,
          pb: "12px !important",
        }}
      >
        <Box>
          <Typography
            variant="subtitle1"
            sx={{
              fontFamily: "Roboto",
              fontSize: "16px",
              fontWeight: 500,
            }}
          >
            {title}
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: color === "#0CA750" ? "#0CA750" : "#E11A1E",
              fontFamily: "Roboto",
              fontSize: "14px",
              fontWeight: 400,
            }}
          >
            {amount}{" "}
            <Typography
              component="span"
              variant="caption"
              sx={{ fontWeight: 500 }}
            >
              {type}
            </Typography>
          </Typography>
        </Box>
        <ArrowForwardIosIcon sx={{ width: "14px", color: "#707070" }} />
      </CardContent>
    </Card>
  );
};

const LedgerListMv = () => {
  const [showWithMargin, setShowWithMargin] = useState(false);
  const [selectedOption, setSelectedOption] = useState<any>(null);
  const { setShowSegment } = useSegment();

  const { party } = useSelector((state) => state.auth);

  const body = {
    clientCode: party,
    fromDate: makeStringNew(sub(new Date(), { months: 1 }), "yyyy-MM-dd"),
    toDate: makeStringNew(add(new Date(), { days: 5 }), "yyyy-MM-dd"),
  };

  const { data: withoutMarginData } =
    ledgerService.useWithoutMarginReportQuery(body);
  const { data: mtfLedgerData } = ledgerService.useMtfLedgerReportQuery(body);

  const getTotalBalance = (summary?: {
    closing_balance?: number | string;
    unbilled_charged?: number | string;
  }) => {
    const closing = Number(summary?.closing_balance ?? 0);
    const unbilled = Number(summary?.unbilled_charged ?? 0);
    return closing - unbilled;
  };

  const ledgerData = [
    {
      Selected: "1",
      title: "Normal Ledger Balance",
      amount: withoutMarginData?.summary
        ? `₹${Math.abs(getTotalBalance(withoutMarginData.summary)).toFixed(2)}`
        : "₹0.00",
      type: withoutMarginData?.summary
        ? getTotalBalance(withoutMarginData.summary) >= 0
          ? "Cr"
          : "Dr"
        : "Cr",
      color: withoutMarginData?.summary
        ? getTotalBalance(withoutMarginData.summary) >= 0
          ? "#0CA750"
          : "#E11A1E"
        : "#0CA750",
    },
    {
      Selected: "2",
      title: "MTF Ledger Balance",
      amount: mtfLedgerData?.summary
        ? `₹${Math.abs(
            Number(mtfLedgerData.summary.closing_balance ?? 0),
          ).toFixed(2)}`
        : "₹0.00",
      type: mtfLedgerData?.summary
        ? getTotalBalance(mtfLedgerData.summary) >= 0
          ? "Cr"
          : "Dr"
        : "Cr",
      color: mtfLedgerData?.summary
        ? getTotalBalance(mtfLedgerData.summary) >= 0
          ? "#0CA750"
          : "#E11A1E"
        : "#0CA750",
    },
  ];

  const handleClick = (Selected: any) => {
    setSelectedOption(Selected);
    setShowWithMargin(true);
    if (Selected.title === "MTF Ledger Balance") {
      setShowSegment(false);
    } else {
      setShowSegment(true);
    }
  };

  if (showWithMargin && selectedOption) {
    return (
      <>
        <BackofficeTabButton title="Client Ledger" />
        <LedgerOptionsTableMv Selected={selectedOption} />;
      </>
    );
  }

  return (
    <>
      <BackofficeTabButton title="Client Ledger" />
      <Box sx={{ maxWidth: 580, margin: "auto", py: 0.3, px: 0 }}>
        {ledgerData.map((item, idx) => (
          <LedgerCard
            key={idx}
            title={item.title}
            amount={item.amount}
            type={item.type}
            color={item.color}
            onClick={() => handleClick(item)}
          />
        ))}
        {/* Note below the box */}
        <Typography
          sx={{
            color: "#000",
            fontFamily: "Roboto",
            fontSize: "13px",
            fontStyle: "normal",
            fontWeight: 400,
            lineHeight: "normal",
          }}
        >
          Note: All balances shown include unbilled charges
        </Typography>
      </Box>
    </>
  );
};

export default LedgerListMv;
