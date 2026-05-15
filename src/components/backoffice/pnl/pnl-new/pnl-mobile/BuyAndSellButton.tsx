import { Box, Button } from "@mui/material";
import { useState } from "react";
import toast from "react-hot-toast";
import { searchScripISIN } from "services/search";
import { useSelector } from "store";

type Props = {
  getBuySellParams: any;
};

export const BuyAndSellButton = ({ getBuySellParams }: Props) => {
  const { party } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);

  const isNotEquity =
    getBuySellParams?.tags?.includes("Future") ||
    getBuySellParams?.tags?.includes("Option");

  const baseUrl = "supperevo://app/order_entry";

  const [fetchBulkISIN] = searchScripISIN.useLazySearchByISINQuery();

  const [fetchScripSymbolExpiry] =
    searchScripISIN.useLazySearchScripSymbolExpiryQuery();

  const buildUrl = (action: "BUY" | "SELL", data: any) => {
    const params = new URLSearchParams({
      exchange: data?.exchange || "",
      segment: data?.segment || "",
      order_action: action,
      isin: data?.isin_code || getBuySellParams?.Isin || "",
      scrip_id: String(data?.token || ""),
    });

    return `${baseUrl}?${params.toString()}`;
  };

  const handleOrder = async (action: "BUY" | "SELL") => {
    setLoading(true);
    try {
      let response;

      if (isNotEquity) {
        if (!getBuySellParams?.symbol) {
          toast.error("Invalid symbol");
          return;
        }

        response = await fetchScripSymbolExpiry({
          symbol: getBuySellParams?.symbol || "",
          expiry_date: getBuySellParams?.expiry_date || "",
          instr: getBuySellParams?.inst_type || "",
          option_type: getBuySellParams?.option_type || "",
          strike_price: getBuySellParams?.strike_price || "",
          clientId: party,
        }).unwrap();
      } else {
        const isin = getBuySellParams?.Isin?.trim();

        if (!isin) {
          toast.error("Invalid ISIN");
          return;
        }

        response = await fetchBulkISIN({
          isin,
          clientId: party,
        }).unwrap();
      }
      const firstItem = response?.data?.[0];

      if (!firstItem) {
        toast.error("No scrip found");
        return;
      }

      const url = buildUrl(action, firstItem);

      window.open(url, "_self");
    } catch (error) {
      console.error("Order API error:", error);
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ display: "flex", gap: 1 }}>
      <Button
        variant="contained"
        fullWidth
        onClick={() => handleOrder("BUY")}
        disabled={getBuySellParams?.segmentflag === true || loading}
        sx={{
          mt: 1.5,
          mb: 1.5,
          textTransform: "uppercase",
          fontSize: 14,
          fontWeight: 500,
          color: "#fff",
          backgroundColor: "#0CA750",
          py: 1,
          "&:hover": {
            backgroundColor: "#0CA750",
          },
        }}
      >
        Buy More
      </Button>

      <Button
        variant="contained"
        fullWidth
        onClick={() => handleOrder("SELL")}
        disabled={getBuySellParams?.segmentflag === true || loading}
        sx={{
          mt: 1.5,
          mb: 1.5,
          textTransform: "uppercase",
          fontSize: 14,
          fontWeight: 500,
          color: "#fff",
          backgroundColor: "#FF5630",
          py: 1,
          "&:hover": {
            backgroundColor: "#FF5630",
          },
        }}
      >
        Sell
      </Button>
    </Box>
  );
};
