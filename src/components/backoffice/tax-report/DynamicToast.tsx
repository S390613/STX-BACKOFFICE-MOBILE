import { toast } from "react-hot-toast";
import { useEffect, useRef } from "react";
import { useMediaQuery, useTheme } from "@mui/material";

export const useLongLoadingToast = (loading: boolean) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const toastId = useRef<string | null>(null);

  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    let messageTimer: NodeJS.Timeout | null = null;

    if (loading) {
      timer = setTimeout(() => {
        const messages = [
          "Hold on... your report is being generated.",
          "Still working... this might take a bit longer.",
          "Almost done! Finalizing your report.",
        ];

        let index = 0;

        const showToast = (message: string) => {
          toast.custom(
            (t) => (
              <div
                style={{
                  background: "#3AA29F",
                  color: "white",
                  padding: "12px 24px",
                  borderRadius: "8px",
                  fontSize: "16px",
                  fontWeight: 500,
                  boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
                  minWidth: "320px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: t.visible ? 1 : 0,
                  transform: t.visible
                    ? "translateY(0) scale(1)"
                    : "translateY(-10px) scale(0.95)",
                  transition: "all 0.3s ease",
                }}
              >
                {message}
              </div>
            ),
            {
              id: toastId.current || undefined,
              duration: Infinity,
              position: isMobile ? "top-center" : "bottom-left",
            }
          );
        };

        // Create the toast initially
        toastId.current = toast.custom(
          (t) => (
            <div
              style={{
                background: "#3AA29F",
                color: "white",
                padding: "12px 24px",
                borderRadius: "8px",
                fontSize: "16px",
                fontWeight: 500,
                boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
                minWidth: "320px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                opacity: t.visible ? 1 : 0,
                transform: t.visible
                  ? "translateY(0) scale(1)"
                  : "translateY(-10px) scale(0.95)",
                transition: "all 0.3s ease",
              }}
            >
              {messages[index]}
            </div>
          ),
          {
            duration: Infinity,
            position: isMobile ? "top-center" : "bottom-left",
          }
        );

        // Update toast message every 10 seconds — stop after last message
        messageTimer = setInterval(() => {
          if (index < messages.length - 1) {
            index++;
            showToast(messages[index]);
          } else {
            // Stop updating once the last message is shown
            if (messageTimer) clearInterval(messageTimer);
          }
        }, 10000);
      }, 5000);
    }

    return () => {
      if (timer) clearTimeout(timer);
      if (messageTimer) clearInterval(messageTimer);
      if (toastId.current) {
        toast.dismiss(toastId.current);
        toastId.current = null;
      }
    };
  }, [loading]);
};
