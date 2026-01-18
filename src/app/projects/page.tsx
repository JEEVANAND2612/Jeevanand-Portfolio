import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  SimpleGrid,
  Badge,
  Button,
  HStack,
  Link,
} from "@chakra-ui/react";

export default function Projects() {
  const projects = [
    {
      title: "SciREX Chat-Bot",
      description:
        "A Next.js web app that lets users chat with an assistant while fetching security vulnerability data from the NVD API. Includes clean chat UI, sidebar, user profile features, and Redux state management.",
      tags: ["Next.js", "Redux", "NVD API", "Chat UI", "Security"],
      github: "https://github.com/JEEVANAND2612",
    },
    {
      title: "Contact Management Application",
      description:
        "A full-stack MERN application with add, edit, delete, and search functionalities, built with a responsive and intuitive UI.",
      tags: ["React", "MongoDB", "Express", "Node.js", "CRUD"],
      github: "https://github.com/JEEVANAND2612",
    },
    {
      title: "Netflix Clone",
      description:
        "A streaming platform prototype similar to Netflix with movie browsing, search functionality, adaptive playback, and subscription-based accounts.",
      tags: ["React", "UI/UX", "Streaming"],
      github: "https://github.com/JEEVANAND2612",
    },
    {
      title: "Online Attendance System",
      description:
        "Python-based offline attendance system with user login and local storage to efficiently track participant presence.",
      tags: ["Python", "Offline System", "Authentication"],
      github: "https://github.com/JEEVANAND2612",
    },
    {
      title: "Drowsiness Detection System",
      description:
        "Computer vision project that detects drowsiness using facial landmarks and eye-blink detection from webcam feeds to improve safety.",
      tags: ["Python", "OpenCV", "Computer Vision", "Safety"],
      github: "https://github.com/JEEVANAND2612",
    },
  ];

  return (
    <Box minH="92vh" bg="teal.50" py="6">
      {/* Heading */}
      <VStack gap="1" mb="16">
        <Heading size="2xl">Projects</Heading>
        <Box w="70px" h="3px" bg="teal.500" borderRadius="full" />
      </VStack>

      {/* Projects Grid */}
      
      <Container maxW="6xl">
        <SimpleGrid columns={{ base: 1, md: 3 }} gap="10">
          {projects.map((project, index) => (
            <Box
              key={index}
              bg="white"
              p="6"
              borderRadius="lg"
              boxShadow="md"
              borderTop="4px solid"
              borderColor="teal.400"
              animation={`fadeUp 0.6s ease ${index * 0.15}s both`}
              transition="transform 0.3s ease, box-shadow 0.3s ease"
              _hover={{
                transform: "translateY(-9px)",
                boxShadow: "xl",
              }}
            >
              <VStack align="flex-start" gap="4">
                {/* Title */}
                <Heading size="md">{project.title}</Heading>

                {/* Description */}
                <Text fontSize="lg" color="gray.600">
                  {project.description}
                </Text>

                {/* Tags */}
                <HStack gap="2" wrap="wrap">
                  {project.tags.map((tag, i) => (
                    <Badge
                      key={i}
                      colorScheme="teal"
                      variant="subtle"
                      px="3"
                      py="1"
                      borderRadius="full"
                    >
                      {tag}
                    </Badge>
                  ))}
                </HStack>

                {/* Buttons */}
                <HStack pt="4">
                  <Button bg="teal" size="sm">
                    View Details
                  </Button>
                  <Link href={project.github} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" colorScheme="teal" size="sm">
                      GitHub
                    </Button>
                  </Link>


                </HStack>
              </VStack>
            </Box>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
