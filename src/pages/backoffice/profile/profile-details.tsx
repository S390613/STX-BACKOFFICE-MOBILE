  import { Box, Typography } from "@mui/material";

export function ProfileDetails() {
  return (
    <Box
      sx={{
        padding: "20px",
        background: "#fff",
        minHeight: "100vh",
      }}
    >
      
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          mb: 4,
        }}
      >
        <Typography fontSize="25px">←</Typography>

        <Typography
          fontSize="18px"
          fontWeight={600}
        >
          Profile
        </Typography>
      </Box>

    
      <Box
        sx={{
          borderBottom: "1px solid #eee",
          paddingBottom: "20px",
        }}
      >
        <Typography
          fontSize="16px"
          fontWeight={600}
        >
          Personal Details
        </Typography>

        <Typography mt={2}>Name</Typography>
        <Typography color="gray">Raj</Typography>

        <Typography mt={3}>User Type</Typography>
        <Typography color="gray">Trader</Typography>

      
        <Box mt={3}>
          <Typography
            fontSize="16px"
            fontWeight={600}
          >
            Contact Details
          </Typography>

          <Typography mt={2}>Mobile Number</Typography>
          <Typography color="gray">********</Typography>

          <Typography mt={2}>Email-id</Typography>
          <Typography color="gray">xyz@gmail.com</Typography>
        </Box>
      </Box>
    </Box>
  );
}