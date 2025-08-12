import { MainLayout } from "@/components/layout/MainLayout";
import SimpleWasmTest from "@/components/test/SimpleWasmTest";
import { Box } from "@mui/material";

export default function Home() {
  return (
    <Box>
      <SimpleWasmTest />
      <MainLayout />
    </Box>
  );
}
