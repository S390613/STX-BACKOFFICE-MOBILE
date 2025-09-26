import React from "react";
import { Box } from "@mui/material";
import { styled } from "@mui/system";

// Custom styled scrollbar wrapper
const ScrollArea = styled(Box)(({ theme }) => ({
    position: "relative",
    overflow: "auto",
    borderRadius: theme.shape.borderRadius,
    scrollbarWidth: "thin",
    scrollbarColor: `${theme.palette.divider} transparent`,

    // Webkit scrollbar styles
    "&::-webkit-scrollbar": {
        width: "10px",
        height: "10px",
    },
    "&::-webkit-scrollbar-thumb": {
        backgroundColor: theme.palette.divider,
        borderRadius: 10,
    },
    "&::-webkit-scrollbar-track": {
        background: "transparent",
    },
}));

// Usage: Just wrap your content with <CustomScrollArea>
const CustomScrollArea = React.forwardRef<HTMLDivElement, React.ComponentProps<typeof ScrollArea>>(
    ({ children, ...props }, ref) => (
        <ScrollArea ref={ref} {...props}>
            {children}
        </ScrollArea>
    )
);

CustomScrollArea.displayName = "CustomScrollArea";

export { CustomScrollArea };
