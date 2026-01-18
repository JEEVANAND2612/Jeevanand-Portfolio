"use client";
import {
   Box,
  VStack,
  Heading,
  Badge,
  Flex,
  HStack,
  Spacer,
  Text,
} from "@chakra-ui/react";

export default function Education(){
    return(
        <Box 
          minH="93vh"
          display="flex"
          alignItems="center"
          justifyContent="center"
          px={4}
          bg="teal.50"
        >
              <VStack gap="10" align="stretch" w="100%" maxW="2xl">
                {/* Heading */}
                <VStack gap="2">
                  <Heading size="4xl" textAlign="center">
                    Education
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
                      <Text fontWeight="bold" fontSize="3xl">
                        Bachelor of Engineering
                      </Text>

                      <Text color="teal.500" fontSize="lg" fontWeight="medium">
                        Knowledge Institute Of Technology, 
                      </Text>

                      <VStack align="flex-start" gap="1" pt="2">
                        <Text fontSize="md" color="gray.600">
                          •  Specialized in computer science engineering.
                        </Text>
                        <Text fontSize="md" color="teal.500">
                          •  CGPA: 7.5
                        </Text>
                      </VStack>
                    </VStack>
                  </HStack>

                  <Spacer />

                  {/* Right Time */}
                <Badge
                        colorScheme="teal"
                        px="3"
                        py="1"
                        borderRadius="full"
                        fontSize="sm"
                        bg="teal.100"
                        >
                          2021-2025
                        </Badge>
                </Flex>
              </VStack>
    </Box>

    );
}
 