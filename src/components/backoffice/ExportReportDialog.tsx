import {
  Box,
  Dialog,
  DialogContent,
  IconButton,
  Typography,
  CircularProgress,
  useTheme,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import Image from "next/image";

type ExportReportDialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle: string;
  downloadingFormat: "pdf" | "xls" | null;
  onDownloadPdf?: () => void;
  onDownloadXls?: () => void;
};

export const ExportReportDialog = ({
  open,
  onClose,
  title,
  subtitle,
  downloadingFormat,
  onDownloadPdf,
  onDownloadXls,
}: ExportReportDialogProps) => {
  const theme = useTheme();
  const dark = theme.palette.mode === "dark";

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="xs"
      PaperProps={{ sx: { borderRadius: "12px" } }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          px: 1.5,
          pt: 1.5,
        }}
      >
        <Box>
          <Typography
            sx={{
              fontFamily: "Roboto",
              fontSize: "16px",
              fontWeight: 500,
              color: dark ? "#EEEEEE" : "#191919",
            }}
          >
            {title}
          </Typography>
          <Typography
            sx={{
              fontFamily: "Roboto",
              fontSize: "12px",
              color: dark ? "#ABABAB" : "#71797E",
              mt: 0.5,
            }}
          >
            {subtitle}
          </Typography>
        </Box>
        <IconButton size="small" onClick={onClose}>
          <CloseIcon fontSize="medium" sx={{ color: "#707070" }} />
        </IconButton>
      </Box>
      <DialogContent sx={{ p: 1.5 }}>
        {onDownloadPdf && (
          <Box
            onClick={() => downloadingFormat === null && onDownloadPdf()}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              p: 1.5,
              border: `1px solid ${dark ? "#494958" : "#EDF1FE"}`,
              borderRadius: "10px",
              mb: onDownloadXls ? 1.5 : 0,
              cursor: "pointer",
            }}
          >
            {downloadingFormat === "pdf" ? (
              <CircularProgress size={20} />
            ) : (
              <Box
                sx={{
                  border: "1px solid #EDF1FE",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  borderRadius: "7px",
                  backgroundColor: dark ? "#232337" : "#fff",
                  height: "28px",
                  width: "28px",
                }}
              >
                <Image src="/ledger/pdf.svg" alt="PDF" width={20} height={20} />
              </Box>
            )}
            <Typography
              sx={{
                fontFamily: "Roboto",
                fontSize: "14px",
                color: "#191919",
                fontWeight: 500,
              }}
            >
              Download as PDF
            </Typography>
          </Box>
        )}
        {onDownloadXls && (
          <Box
            onClick={() => downloadingFormat === null && onDownloadXls()}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              p: 1.5,
              border: `1px solid ${dark ? "#494958" : "#EDF1FE"}`,
              borderRadius: "10px",
              cursor: "pointer",
            }}
          >
            {downloadingFormat === "xls" ? (
              <CircularProgress size={20} />
            ) : (
              <Image
                src="/ledger/xl_icon_light.svg"
                alt="Excel"
                width={28}
                height={28}
              />
            )}
            <Typography
              sx={{
                fontFamily: "Roboto",
                fontSize: "14px",
                color: "#191919",
                fontWeight: 500,
              }}
            >
              Download as Excel
            </Typography>
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
};
