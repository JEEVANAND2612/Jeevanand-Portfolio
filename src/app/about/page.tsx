import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  HStack,
  Image,
  Link,
} from "@chakra-ui/react";

export default function About() {
  return (
    <Box minH="80vh" bg="teal.50" py="24">
      {/* Heading */}
      <VStack gap="3" mb="16">
        <Heading size="2xl">About Me</Heading>
        <Box w="60px" h="3px" bg="teal.500" borderRadius="full" />
      </VStack>

      {/* Content */}
      <Container maxW="6xl">
        <HStack
          align="flex-start"
          gap="16"
          flexDir={{ base: "column", lg: "row" }}
        >
          {/* Image */}
          <Box flex="1" display="flex" justifyContent="center" bg="teal.50">
            <Image
              src="/JEEVA.img.png"   // replace with your image
              alt="Profile"
              borderRadius="lg"
              maxW="280px"
              maxH="480px"
              boxShadow="md"
            />
          </Box>

          {/* Text */}
          <VStack align="flex-start" gap="5" flex="2" >
            <Text fontSize="lg" color="gray.700" >
              I am a{" "}
              <Text as="span" color="teal.500" fontWeight="semibold" >
                Frontend Developer
              </Text>{" "}
              with hands-on experience in building modern, 
              responsive web applications. I recently completed my{" "}
              <Text as="span" color="teal.500" fontWeight="semibold" >
                Bachelor of Engineering in Computer Science
              </Text>{" "}
              from{" "}
              <Text as="span" color="teal.500" fontWeight="semibold">
                Knowledge Institute of Technology
              </Text>
              . I worked as a{" "}
              <Text as="span" color="teal.500" fontWeight="semibold">
                Front-End Developer at Zenteiq Aitech
              </Text>
              , where I contributed to real-world, production-ready web applications.
            </Text>

           <Text fontSize="lg" color="gray.700">
              During my time at Zenteiq Aitech, I built scalable and reusable UI components
              using{" "}
              <Text as="span" color="teal.500" fontWeight="semibold">
                Next.js, TypeScript, and Chakra UI
              </Text>
              . I worked closely with backend and design teams to implement complete UI
              workflows, including user profile modules, while ensuring responsiveness and
              performance across devices.
            </Text>

          <Text fontSize="lg" color="gray.700">
            I have a strong foundation in{" "}
            <Text as="span" color="teal.500" fontWeight="semibold">
              HTML, CSS, JavaScript, React, and Next.js
            </Text>
            , with a focus on clean UI design, component-driven architecture, and
            maintainable code. I enjoy optimizing user experience and translating design
            concepts into functional interfaces.
          </Text>

          </VStack>
        </HStack>
      </Container>
    </Box>
  );
}
