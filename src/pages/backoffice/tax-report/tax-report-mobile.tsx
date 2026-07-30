
import Image from "next/image";
import { Box, Typography, Button } from "@mui/material";

export function TaxReportMobile() {
  return (
    <h1>.Tax mobile working</h1>
  );
}
   /*Box
      sx={{
        p: "20px",
        minHeight: "100vh",
        backgroundColor: "#ffffff",
      }}
    >
     
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 4,
        }}
      >
        <Typography
          sx={{
            fontSize: "16px",
            fontWeight: 500,
          }}
        >
          {"< Back"}
        </Typography>

        <Typography
          sx={{
            fontSize: "16px",
            fontWeight: 600,
          }}
        >
          Home
        </Typography>

        
        <Box sx={{ width: 40 }} />
      </Box>

      
      <Typography
        sx={{
          fontSize: "20px",
          fontWeight: 600,
          mb: 1,
        }}
      >
        Download Tax Report
      </Typography>

      <Typography
        sx={{
          fontSize: "13px",
          color: "#666",
          mb: 4,
        }}
      >
        Select the Financial Year and quarter range to download your report.
      </Typography>

      
      <Typography
        sx={{
          fontSize: "14px",
          fontWeight: 600,
          mb: 2,
        }}
      >
        Financial Year
      </Typography>

      <Box
        sx={{
          border: "1px solid #ddd",
          borderRadius: "8px",
          padding: "14px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 4,
        }}
      >
        <Typography>2025-2026</Typography>

        <Image
          src="/tax-report/down-arrow.svg"
          width={12}
          height={12}
          alt="arrow"
        />
      </Box>

     
      <Box
        sx={{
          display: "flex",
          gap: 2,
          mb: 4,
        }}
      >
      
        <Box sx={{ flex: 1 }}>
          <Typography
            sx={{
              fontSize: "14px",
              fontWeight: 600,
              mb: 1,
            }}
          >
            From
          </Typography>

          <Box
            sx={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "14px",
            }}
          >
            <Typography>Q1</Typography>
          </Box>
        </Box>

        <Box sx={{ flex: 1 }}>
          <Typography
            sx={{
              fontSize: "14px",
              fontWeight: 600,
              mb: 1,
            }}
          >
            To
          </Typography>

          <Box
            sx={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "14px",
            }}
          >
            <Typography>Q4</Typography>
          </Box>
        </Box>
      </Box>

     
      <Button
        fullWidth
        variant="contained"
        sx={{
          backgroundColor: "#008f6b",
          color: "#fff",
          py: 1.5,
          borderRadius: "8px",
          textTransform: "none",
          "&:hover": {
            backgroundColor: "#00775a",
          },
        }}
      >
        <Image
          src="/tax-report/download.svg"
          width={18}
          height={18}
          alt="download"
          style={{ marginRight: "8px" }}
        />
        Download Report
      </Button>
    </Box>
  );
}

            
                
                



