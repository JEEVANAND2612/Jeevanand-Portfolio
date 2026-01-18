"use client";

import { Box, Flex, HStack, Link, Text } from "@chakra-ui/react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Education", href: "/Education" },
    { label: "Experience", href: "/Experience" },
    { label: "Skills", href: "/Skills" },
    { label: "Project", href: "/projects" },
    { label: "Contact", href: "/Contact" },
     
  ];

  return (
    <Box
      as="nav"
      px={6}
      py={4}
      shadow="md"
      position="sticky"
      zIndex="1000"
      bg="white"
    >
      <Flex justify="space-between" align="center" maxW="8xl" mx="auto">
        <Text fontSize="28px" fontWeight="bold" color="teal.500">
          Jeevanand
        </Text>

        <HStack gap={2}>
          {navLinks.map((link) => {
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.label}
                as={NextLink}
                href={link.href}
                px={4}
                py={2}
                borderRadius="md"
                fontWeight="medium"
                color={isActive ? "white" : "gray.700"}
                bg={isActive ? "teal.500" : "transparent"}
               _hover={
                  isActive
                    ? {
                        bg: "teal.500",
                        color: "white",
                        
                      }
                    : {
                        bg: "teal.50",
                        color: "teal.300",
                        textDecoration: "none",
                      }
                }
                _focus={{
                  boxShadow: "none",
                  outline: "none",
                }}
              

                transition="all 0.2s ease"
              >
                {link.label}
              </Link>
            );
          })}
        </HStack>
      </Flex>
    </Box>
  );
}
