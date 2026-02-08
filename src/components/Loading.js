import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Typography from "@mui/material/Typography";

export default function Loading() {
  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#212121",
        color: "white",
      }}
    >
      <CircularProgress />
      <Typography sx={{ marginTop: "16px" }}>
        Loading...
      </Typography>
    </Box>
  );
}
