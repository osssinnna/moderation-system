import React from "react";
import { Box, Container, CssBaseline, Typography } from "@mui/material";

const App: React.FC = () => {
  return (
    <>
      <CssBaseline />
      <Box sx={{ minHeight: "100vh", bgcolor: "#f5f5f5", py: 4 }}>
        <Container maxWidth="lg">
          <Typography variant="h4" component="h1" gutterBottom>
            Система модерации
          </Typography>
          <Typography variant="body1">Список объявлений</Typography>
        </Container>
      </Box>
    </>
  );
};

export default App;
