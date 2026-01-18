import {
  Box,
  Heading,
  Text,
  VStack,
  SimpleGrid,
  Stack,
  Wrap,
  WrapItem,
  Tag,
} from "@chakra-ui/react";

const skillsData = [
  {
    title: "Programming Languages",
    skills: ["Python"],
  },
 
  {
    title: "Web Development",
    skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Tailwind CSS" ,"FastAPI"],
  },
    
  {
    title: "Cloud & Docs",
    skills: ["Git", "GitHub", "GitHub Actions", "LaTeX"],
  },
  
];

export default function Skills() {
  return (
    <Box minH="92vh" bg="teal.50" py="24" px={8} justifyContent="center">
      {/* Heading */}
      <VStack gap={7} mb={16}>
        <Heading size="3xl">Technical Skills</Heading>
        <Box w="50px" h="2px" bg="teal.500" />
        <Text color="gray.600" fontSize="xl">
          Click on any skill to see where I've used it in my projects
        </Text>
      </VStack>

      {/* Skills Layout */}
     <Box maxW="1200px" mx="auto">
  <SimpleGrid columns={{ base: 1 }} gap={16}>
    {skillsData.map((category) => (
      <Stack key={category.title} gap={4}>
        <Heading size="lg" color="teal.500">
          {category.title}
        </Heading>

        <Wrap>
          {category.skills.map((skill) => (
            <WrapItem key={skill}>
              <Box
                px={4}
                py={1.5}
                fontSize="sm"
                borderRadius="full"
                bg="teal.50"
                border="1px solid"
                borderColor="teal.200"
                color="teal.600"
                cursor="pointer"
                _hover={{ bg: "teal.100" }}
              >
                {skill}
              </Box>
            </WrapItem>
          ))}
        </Wrap>
      </Stack>
    ))}
  </SimpleGrid>
</Box>


    </Box>
  );
}
