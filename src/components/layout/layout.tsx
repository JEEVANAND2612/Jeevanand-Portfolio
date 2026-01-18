// src/app/layout.tsx
import { ReactNode } from "react";
import { Providers } from "@/components/Providers";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Box, Flex } from "@chakra-ui/react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {/* Layout wrapper */}
          <Flex
            direction="column"
            minH="100vh"
            bg="gray.50" // optional background
          >
            {/* Navbar — always on top */}
            <Navbar />

            {/* Main content area — responsive */}
            <Box
              as="main"
              flex="1"
              w="100%"
              px={{ base: 4, md: 8, lg: 16 }}   // responsive horizontal padding
              py={{ base: 4, md: 8 }}           // responsive vertical padding
            >
              {children}
            </Box>

            {/* Footer */}
            <Footer />
          </Flex>
        </Providers>
      </body>
    </html>
  );
}

