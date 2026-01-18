"use client";
import {
   Box,
  VStack,
  Heading,
  Container,
  Flex,
  HStack,
  Spacer,
  Text,
} from "@chakra-ui/react";

export default function Experience(){
    return(
        <Box 
          minH="93vh"
          display="flex"
          alignItems="center"
          justifyContent="center"
          px={4}
          bg="teal.50"
        >
  <VStack gap="16" align="stretch" w="100%" maxW="4xl">
    {/* Heading */}
    <VStack gap="3">
      <Heading size="4xl" textAlign="center">
        Experience
      </Heading>
      <Box w="60px" h="3px" bg="teal.500" borderRadius="full" />
    </VStack>

    {/* Experience Item */}
    <Flex align="flex-start" w="100%">
      {/* Left Content */}
      <HStack align="flex-start" gap="6">
        <Box
          w="10px"
          h="10px"
          bg="teal.500"
          borderRadius="full"
          mt="2"
        />

        <VStack align="flex-start" gap="2">
          <Text fontWeight="bold" fontSize="2xl">
            Front-End Developer
          </Text>

          <Text color="teal.500" fontSize="xl" fontWeight="medium">
            Zenteiq Aitech, Indian Institute of Science (IISc)
          </Text>

          <VStack align="flex-start" gap="1" pt="2">
            <Text fontSize="lg" color="gray.600">
              •  Built responsive UI using Next.js, TypeScript and Chakra UI.
            </Text>
            <Text fontSize="lg" color="gray.600">
              •  Developed reusable UI components and scalable architecture.
              </Text>
            <Text fontSize="lg" color="gray.600">
              •  Implemented User Profile module with complete UI workflow.
            </Text>
            <Text fontSize="lg" color="gray.600">
              • Ensured mobile responsiveness and improved overall UX.
            </Text>
            <Text fontSize="lg" color="gray.600">
              •  Worked with backend + design teams for production-ready features.
            </Text>
          </VStack>
        </VStack>
      </HStack>

      <Spacer />

      {/* Right Time */}
      <Text fontSize="md" color="teal.500" fontWeight="medium">
        June 2025 – November 2025
      </Text>
    </Flex>
  </VStack>
</Box>

    );
}
