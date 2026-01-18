import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  HStack,
  Link,
  Button,
} from "@chakra-ui/react";

export default function Contact() {
  return (
    <Box minH="80vh" bg="teal.50" py="44" alignItems="center" justifyContent="center">
      {/* Heading */}
      <VStack gap="3" mb="8">
        <Heading size="2xl">Contact</Heading>
        <Box w="60px" h="3px" bg="teal.500" borderRadius="full" />
      </VStack>

      {/* Subtitle */}
      <Text
        textAlign="center"
        color="gray.600"
        maxW="600px"
        mx="auto"
        mb="14"
      >
        I'm open to new opportunities and collaborations in Front-End Development
      </Text>

      {/* Contact Cards */}
      <Container maxW="5xl">
        <HStack
          gap="8"
          
          justify="center"
          flexWrap={{ base: "wrap", md: "nowrap" }}
        >
          {/* Email */}
          <Box
            p="6"
            w="260px"
            textAlign="center"
            bg="teal.50"
            borderRadius="lg"
            boxShadow="md"
          >
            <Text fontWeight="bold" mb="2">
              Email
            </Text>
            <Link
              href="mailto:jeevasenthil2612@gmail.com"
              color="teal.500"
              fontWeight="medium"
            >
              jeevasenthil2612@gmail.com
            </Link>
          </Box>

          {/* LinkedIn */}
          <Box
            p="6"
            w="260px"
            textAlign="center"
            bg="teal.50"
            borderRadius="lg"
            boxShadow="md"
          >
            <Text fontWeight="bold" mb="2">
              LinkedIn
            </Text>
            <Link
              href="https://www.linkedin.com/in/jeevanand-?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              color="teal.500"
              fontWeight="medium"
               target="_blank"
               rel="noopener noreferrer"
            >
              linkedin.com/in/jeevanand
            </Link>
          </Box>

          {/* GitHub */}
          <Box
            p="6"
            w="260px"
            textAlign="center"
            bg="teal.50"
            borderRadius="lg"
            boxShadow="md"
          >
            <Text fontWeight="bold" mb="2">
              GitHub
            </Text>
            <Link
              href="https://github.com/JEEVANAND2612"
              color="teal.500"
              fontWeight="medium"
               target="_blank"
               rel="noopener noreferrer"
            >
              github.com/JEEVANAND2612
            </Link>
          </Box>
        </HStack>
      </Container>

      {/* Button */}
      <Box textAlign="center" mt="14">
        <Link
            href="mailto:jeevasenthil2612@gmail.com?subject=Contact from Portfolio"
            _hover={{ textDecoration: "none" }}
          >
            <Button
              bg="teal.400"
              size="lg"
              px={8}
              borderRadius="md"
              boxShadow="md"
            >
              Send Message
            </Button>
          </Link>


      </Box>
    </Box>
  );
}
