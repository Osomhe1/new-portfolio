import React from "react";
import { Container, Flex, SimpleGrid, Text } from "@chakra-ui/react";
import {
  SiGit,
  SiTailwindcss,
  SiTypescript,
  SiExpo,
  SiRedux,
  SiNodedotjs,
  SiChakraui,
} from "react-icons/si";
import { RiReactjsFill, RiVuejsFill } from "react-icons/ri";
import { TbBrandNextjs } from "react-icons/tb";
import { CgFigma } from "react-icons/cg";

const items = [
  {
    name: "React",
    link: "https://react.dev",
    icon: <RiReactjsFill size="56" />,
  },
  {
    name: "Next.js",
    link: "https://nextjs.org",
    icon: <TbBrandNextjs size="56" />,
  },
  {
    name: "TypeScript",
    link: "https://www.typescriptlang.org",
    icon: <SiTypescript size="50" />,
  },
  {
    name: "React Native",
    link: "https://reactnative.dev",
    icon: <RiReactjsFill size="56" />,
  },
  {
    name: "Expo",
    link: "https://expo.dev",
    icon: <SiExpo size="50" />,
  },
  {
    name: "Tailwind CSS",
    link: "https://tailwindcss.com",
    icon: <SiTailwindcss size="56" />,
  },
  {
    name: "Redux",
    link: "https://redux-toolkit.js.org",
    icon: <SiRedux size="50" />,
  },
  {
    name: "Node.js",
    link: "https://nodejs.org",
    icon: <SiNodedotjs size="52" />,
  },
  {
    name: "Vue.js",
    link: "https://vuejs.org",
    icon: <RiVuejsFill size="54" />,
  },
  {
    name: "Chakra UI",
    link: "https://chakra-ui.com",
    icon: <SiChakraui size="52" />,
  },
  {
    name: "Git",
    link: "https://git-scm.com/",
    icon: <SiGit size="50" />,
  },
  {
    name: "Figma",
    link: "https://www.figma.com/",
    icon: <CgFigma size="50" />,
  },
];

const Technologies = () => {
  return (
    <Container maxW="6xl" py={{ base: "24", md: "36" }}>
      <Text
        fontSize={{ base: "1.7rem", md: "2.2rem" }}
        maxW="550"
        fontWeight="medium"
      >
        A few technologies I&apos;ve been working with recently
      </Text>
      <SimpleGrid
        columns={{ base: 3, sm: 4, md: 6 }}
        spacing={{ base: 8, md: 12 }}
        mt={{ base: 14, md: 20 }}
      >
        {items.map((item) => (
          <Flex
            as="a"
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            key={item.name}
            title={item.name}
            direction="column"
            align="center"
            justify="center"
            gap="3"
            opacity=".85"
            transition="all 0.2s ease"
            _hover={{ opacity: 1, transform: "translateY(-4px)" }}
          >
            {item.icon}
            <Text fontSize="xs" fontWeight="medium" opacity="0.75" textAlign="center">
              {item.name}
            </Text>
          </Flex>
        ))}
      </SimpleGrid>
    </Container>
  );
};

export default Technologies;
