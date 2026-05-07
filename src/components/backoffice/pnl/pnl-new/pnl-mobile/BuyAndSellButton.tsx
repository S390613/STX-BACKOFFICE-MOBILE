import { Box, Button } from "@mui/material";
import toast from "react-hot-toast";
import { searchScripISIN } from "services/search";
import { useSelector } from "store";

type Props = {
  isin: string;
};

export const BuyAndSellButton = ({ isin }: Props) => {
  const { party } = useSelector((state) => state.auth);

  const baseUrl = "https://stoxkart.go.link/order-entry";

  const [fetchBulkISIN] = searchScripISIN.useLazySearchByISINQuery();

  const buildUrl = (action: string, data: any) => {
    const params = new URLSearchParams({
      exchange: data?.exchange || "",
      segment: data?.segment || "",
      order_action: action,
      isin: data?.isin_code || isin,
      scrip_id: data?.token || "",
    });

    return `${baseUrl}?${params.toString()}`;
  };

  const handleOrder = async (action: "BUY" | "SELL") => {
    try {
      const res = await fetchBulkISIN({
        isin,
        clientId: party,
      }).unwrap();

      const firstItem = res?.data?.[0];
      if (!firstItem) return toast.error("Something went wrong");

      const url = buildUrl(action, firstItem);

      window.location.href = url;
    } catch (err) {
      toast.error("Something went wrong");
      console.error("API error:", err);
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
      <Button
        variant="contained"
        fullWidth
        onClick={() => handleOrder("BUY")}
        sx={{
          mt: 1.5,
          mb: 1.5,
          textTransform: "uppercase",
          fontSize: "14px",
          fontWeight: 500,
          color: "#fff",
          backgroundColor: "#0CA750",
          py: 1,
          "&:hover": { backgroundColor: "#0CA750" },
        }}
      >
        Buy More
      </Button>

      <Button
        variant="contained"
        fullWidth
        onClick={() => handleOrder("SELL")}
        sx={{
          mt: 1.5,
          mb: 1.5,
          textTransform: "uppercase",
          fontSize: "14px",
          fontWeight: 500,
          color: "#fff",
          backgroundColor: "#FF5630",
          py: 1,
          "&:hover": { backgroundColor: "#FF5630" },
        }}
      >
        Sell
      </Button>
    </Box>
  );
};
