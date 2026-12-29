import { Box, Button, Container, Flex, SimpleGrid, Text, useColorMode, useDisclosure } from "@chakra-ui/react";
import React, { useMemo, useState } from "react";
import projects from "../lib/projects";
import Project from "./Project";
import ProjectDetails from "./ProjectDetails.jsx";
import { useMixpanel } from "../hooks/use-mixpanel.js";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "web", label: "Web" },
  { key: "mobile", label: "Mobile" },
];

const matchesFilter = (project, filterKey) => {
  if (filterKey === "all") return true;
  if (Array.isArray(project.categories)) {
    return project.categories.includes(filterKey);
  }
  return (project.category || "").toLowerCase().includes(filterKey);
};

const Projects = () => {
  const { isOpen: isDetailsOpen, onOpen: onDetailsOpen, onClose: onDetailsClose } = useDisclosure();
  const [current, setCurrent] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const { colorMode } = useColorMode();
  const isLight = colorMode === "light";
  const { track } = useMixpanel();

  const counts = useMemo(() => ({
    all: projects.length,
    web: projects.filter((p) => matchesFilter(p, "web")).length,
    mobile: projects.filter((p) => matchesFilter(p, "mobile")).length,
  }), []);

  const filteredProjects = useMemo(
    () => projects.filter((project) => matchesFilter(project, activeFilter)),
    [activeFilter]
  );

  const handleFilterChange = (key) => {
    setActiveFilter(key);
    track(`Filtered projects - ${key}`);
  };

  const handleOpen = (project) => {
    track(`Viewed project - ${project.title}`);
    setCurrent(project);
    onDetailsOpen();
  };

  return (
    <>
      <Container maxW="6xl" mb={{ base: 8, md: 10 }}>
        <Flex
          align={{ base: "flex-start", sm: "center" }}
          justify="space-between"
          direction={{ base: "column", sm: "row" }}
          gap="4"
        >
          <Flex
            role="tablist"
            aria-label="Filter projects by platform"
            gap="3"
            wrap="wrap"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.key;
              return (
                <Button
                  key={filter.key}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(filter.key)}
                  rounded="full"
                  size={{ base: "sm", md: "md" }}
                  px="6"
                  fontWeight="medium"
                  variant={isActive ? "solid" : "outline"}
                  borderColor={
                    isActive
                      ? "transparent"
                      : isLight
                      ? "blackAlpha.300"
                      : "whiteAlpha.300"
                  }
                  backgroundColor={
                    isActive
                      ? isLight
                        ? "gray.800"
                        : "gray.200"
                      : "transparent"
                  }
                  color={
                    isActive
                      ? isLight
                        ? "#fff"
                        : "gray.900"
                      : isLight
                      ? "gray.800"
                      : "gray.200"
                  }
                  _hover={{
                    backgroundColor: isActive
                      ? isLight
                        ? "gray.700"
                        : "gray.50"
                      : isLight
                      ? "blackAlpha.50"
                      : "whiteAlpha.100",
                  }}
                >
                  {filter.label}
                  <Box
                    as="span"
                    ml="2"
                    fontSize="xs"
                    opacity={isActive ? 0.8 : 0.6}
                  >
                    {counts[filter.key]}
                  </Box>
                </Button>
              );
            })}
          </Flex>
          <Text fontSize="sm" opacity="0.65">
            Showing {filteredProjects.length}{" "}
            {filteredProjects.length === 1 ? "project" : "projects"}
          </Text>
        </Flex>
      </Container>

      <Container maxW="full" overflow="hidden" px={{ base: 0, md: 8 }}>
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={{ base: 6, lg: 12 }} overflow="hidden">
          {filteredProjects.map((project) => (
            <Project
              key={project.id}
              project={project}
              viewMode={activeFilter === "mobile" ? "mobile" : "web"}
              onClick={() => handleOpen(project)}
            />
          ))}
        </SimpleGrid>
      </Container>

      <ProjectDetails
        project={current}
        initialView={activeFilter === "mobile" ? "mobile" : "web"}
        isOpen={isDetailsOpen}
        onClose={onDetailsClose}
      />
    </>
  );
};

export default Projects;
