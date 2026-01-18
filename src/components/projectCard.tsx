"use client";

import { Box, Image, Heading, Text, Link } from "@chakra-ui/react";

interface ProjectProps {
  title: string;
  description: string;
  image: string;
  link: string;
}

export default function ProjectCard({
  title,
  description,
  image,
  link,
}: ProjectProps) {
  return (
    <Box borderWidth="1px" borderRadius="lg" overflow="hidden" shadow="md">
      <Image src={image} alt={title} />
      <Box p={4}>
        <Heading size="md">{title}</Heading>
        <Text mt={2}>{description}</Text>
        <Link
          href={link}
          color="teal.500"
          mt={2}
          display="block"
          target="_blank"
          rel="noopener noreferrer"
        >
          View Project →
        </Link>
      </Box>
    </Box>
  );
}
