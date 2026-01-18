"use client";

import { Box, Text } from "@chakra-ui/react";

export default function Footer() {
  return (
    <Box bg="gray.800" color="gray.200" py={6} textAlign="center" >
      <Text color="black">© {new Date().getFullYear()} My Portfolio. All rights reserved.</Text>
    </Box>
  );
}
