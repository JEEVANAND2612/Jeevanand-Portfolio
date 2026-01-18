"use client";

import {
  Box,
  Flex,
  Heading,
  Text,
  HStack,
  Link,
  Button,
} from "@chakra-ui/react";


export default function Hero() {
  return (
    <Flex
      as="section"
      h="calc(100vh - 64px)"
      w="100%"
      overflow="hidden"
      direction={{ base: "column", md: "row" }} // stack on mobile, side-by-side on md+
    >
    
      <Flex
        flex="1"
        bg="teal.50"
        color="black"
        direction="column"
        align="center"
        justify="center"
        px={{ base: 4, md: 8 }}
        textAlign="center"
      >
        <Heading
          as="h1"
          fontSize={{ base: "3xl", md: "5xl" }}
          fontWeight="bold"
        >
          JEEVANAND
        </Heading>
        <Text
        fontSize={{ base: "xl", md: "2xl" }}
          mt={4}
          color="teal.500">
          Front-End Developer
        </Text>
        <Text
          fontSize={{ base: "md", md: "lg" }}
          color="gray.600"
          mt={2}
          maxW="600px"
        >
          Passionate about building intuitive and responsive user interfaces, with expertise in modern front-end frameworks, component-driven development, and performance-optimized web applications.
        </Text>
          <HStack gap={4} mt={6}>
            <Link
            href="/projects">
            <Button
              bg="teal.500"
              color="white"
              _hover={{ bg: "teal.600" }}
            >
              View Projects
            </Button>
            </Link>

     <Link
            href="/Jeevanand_Resume.pdf"
            download
            _hover={{ textDecoration: "none" }}
          >
            <Button
              variant="outline"
              colorScheme="teal"
            >
              Download Resume
            </Button>
          </Link>
  </HStack>
      </Flex>

   
    </Flex>
  );
}
