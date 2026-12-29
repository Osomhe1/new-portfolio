import {
  Badge,
  Box,
  Button,
  Container,
  Flex,
  Grid,
  IconButton,
  Tag,
  Text,
  Wrap,
  WrapItem,
  useColorMode,
} from "@chakra-ui/react";
import { FiGithub, FiX } from "react-icons/fi";
import { FaAppStoreIos, FaGooglePlay } from "react-icons/fa";
import { RiExternalLinkLine, RiGlobalLine, RiSmartphoneLine } from "react-icons/ri";
import { MotionBox, MotionImage } from "./motion";
import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { useKey } from "react-use";
import { useMixpanel } from "../hooks/use-mixpanel.js";

const getLinkIcon = (type) => {
  switch (type) {
    case "playstore":
      return <FaGooglePlay />;
    case "appstore":
      return <FaAppStoreIos />;
    case "github":
      return <FiGithub />;
    case "web":
      return <RiGlobalLine />;
    default:
      return <RiExternalLinkLine />;
  }
};

const ProjectDetails = ({ project, initialView = "web", isOpen, onClose }) => {
  const { colorMode } = useColorMode();
  const isDark = colorMode === "dark";
  const { track } = useMixpanel();
  const rootRef = useRef(null);
  const [previewMode, setPreviewMode] = useState(initialView);
  useKey("Escape", onClose);

  const hasDualPreviews = Boolean(
    project && project.mobileImage && project.mobileImage !== project.image
  );

  useEffect(() => {
    if (isOpen && project) {
      if (initialView === "mobile" && project.mobileImage) {
        setPreviewMode("mobile");
      } else {
        setPreviewMode("web");
      }
    }
  }, [isOpen, project, initialView]);

  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflowY = "auto";
    return () => {
      document.body.style.overflowY = "auto";
    };
  }, [isOpen]);

  const animations = {
    variants: {
      in: {
        background: isDark ? "rgba(12, 14, 16, 0.992)" : "rgba(255, 255, 255, .98)",
      },
      out: {
        background: isDark ? "rgba(0, 0, 0, 0)" : "rgba(255, 255, 255, 0)",
      },
    },
    animate: "in",
    exit: "out",
    initial: "out",
  };

  const handleVisit = (url, label) => {
    if (!url) return;
    window.open(url, "_blank", "noopener,noreferrer");
    track(`Visited project - ${project.title}${label ? ` (${label})` : ""}`);
  };

  const resolvedLinks = project
    ? Array.isArray(project.links) && project.links.length > 0
      ? project.links
      : project.link
      ? [{ label: "Visit", url: project.link, type: "external" }]
      : []
    : [];

  const activeImage = project
    ? previewMode === "mobile" && project.mobileImage
      ? project.mobileImage
      : project.image
    : "";

  return (
    <>
      <AnimatePresence>
        {isOpen && !!project && (
          <MotionBox
            ref={rootRef}
            position="fixed"
            top="0"
            left="0"
            width="100%"
            height="100vh"
            zIndex="10"
            overflowY="auto"
            {...animations}
          >
            <Container
              minH="full"
              display="flex"
              flexDirection="column"
              py={{ base: 10, md: 12 }}
              pb={{ base: 24, md: 16 }}
              maxW="760px"
            >
              <Flex w="full">
                <Grid w="full" alignItems="center" gridTemplateColumns={{ base: "1fr", md: "1fr" }}>
                  {hasDualPreviews && (
                    <Flex justify="center" mb="4">
                      <Flex
                        p="1"
                        rounded="full"
                        border="1px solid"
                        borderColor={isDark ? "whiteAlpha.200" : "blackAlpha.200"}
                        bg={isDark ? "whiteAlpha.100" : "blackAlpha.50"}
                        gap="1"
                      >
                        <Button
                          size="xs"
                          px="4"
                          rounded="full"
                          leftIcon={<RiGlobalLine />}
                          onClick={() => setPreviewMode("web")}
                          variant={previewMode === "web" ? "solid" : "ghost"}
                          bg={
                            previewMode === "web"
                              ? isDark
                                ? "gray.200"
                                : "gray.800"
                              : "transparent"
                          }
                          color={
                            previewMode === "web"
                              ? isDark
                                ? "gray.900"
                                : "#fff"
                              : isDark
                              ? "gray.200"
                              : "gray.700"
                          }
                          _hover={{
                            bg:
                              previewMode === "web"
                                ? isDark
                                  ? "gray.100"
                                  : "gray.700"
                                : isDark
                                ? "whiteAlpha.200"
                                : "blackAlpha.100",
                          }}
                        >
                          Web View
                        </Button>
                        <Button
                          size="xs"
                          px="4"
                          rounded="full"
                          leftIcon={<RiSmartphoneLine />}
                          onClick={() => setPreviewMode("mobile")}
                          variant={previewMode === "mobile" ? "solid" : "ghost"}
                          bg={
                            previewMode === "mobile"
                              ? isDark
                                ? "gray.200"
                                : "gray.800"
                              : "transparent"
                          }
                          color={
                            previewMode === "mobile"
                              ? isDark
                                ? "gray.900"
                                : "#fff"
                              : isDark
                              ? "gray.200"
                              : "gray.700"
                          }
                          _hover={{
                            bg:
                              previewMode === "mobile"
                                ? isDark
                                  ? "gray.100"
                                  : "gray.700"
                                : isDark
                                ? "whiteAlpha.200"
                                : "blackAlpha.100",
                          }}
                        >
                          Mobile App
                        </Button>
                      </Flex>
                    </Flex>
                  )}

                  <MotionBox layoutId={`project-${project.id}`} w="full">
                    <MotionImage
                      layoutId={`project-image-${project.id}`}
                      src={activeImage}
                      alt={`${project.title} (${previewMode})`}
                      objectFit="cover"
                      rounded="lg"
                      w="full"
                      border="1px solid"
                      borderColor={isDark ? "whiteAlpha.200" : "blackAlpha.100"}
                    />
                  </MotionBox>

                  <MotionBox
                    animate={{ opacity: 1, transition: { duration: 0.15 } }}
                    initial={{ opacity: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    <Box
                      position="fixed"
                      px="8"
                      zIndex="20"
                      top={{ base: "initial", md: "2.5rem" }}
                      right={{ base: "0", md: "3rem" }}
                      left={{ base: "0", md: "initial" }}
                      bottom={{ base: "1.5rem", md: "initial" }}
                    >
                      <Button
                        variant="solid"
                        leftIcon={<FiX size="22" />}
                        rounded="full"
                        onClick={onClose}
                        aria-label="close"
                        w="full"
                      >
                        Close
                      </Button>
                    </Box>

                    <Flex
                      direction="column"
                      align="flex-start"
                      py={{ base: 8, md: 8 }}
                      px={{ base: 2, md: 10 }}
                    >
                      <Flex
                        align={{ base: "flex-start", sm: "center" }}
                        justify="space-between"
                        direction={{ base: "column", sm: "row" }}
                        gap="4"
                        w="full"
                      >
                        <Box>
                          <Flex align="center" gap="2" wrap="wrap">
                            <Text
                              fontSize="xs"
                              fontWeight="semibold"
                              color="GrayText"
                              textTransform="uppercase"
                              lineHeight="1"
                            >
                              {project.category}
                            </Text>
                            {project.status && (
                              <Badge
                                fontSize="0.65rem"
                                px="2"
                                py="0.5"
                                rounded="full"
                                colorScheme="orange"
                                variant="subtle"
                              >
                                {project.status}
                              </Badge>
                            )}
                          </Flex>
                          <Text fontSize={{ base: "xl", md: "2xl" }} fontWeight="semibold" mt="1.5">
                            {project.title}
                          </Text>
                        </Box>

                        <Wrap spacing="2.5" align="center">
                          {!!project.github && (
                            <WrapItem>
                              <IconButton
                                as="a"
                                icon={<FiGithub />}
                                href={project.github}
                                rounded="full"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="github"
                              />
                            </WrapItem>
                          )}
                          {resolvedLinks.map((item, idx) => {
                            const isPrimary = idx === 0;
                            return (
                              <WrapItem key={`${item.url}-${idx}`}>
                                <Button
                                  onClick={() => handleVisit(item.url, item.label)}
                                  leftIcon={getLinkIcon(item.type)}
                                  rightIcon={<RiExternalLinkLine />}
                                  rounded="full"
                                  px="4"
                                  size={{ base: "sm", md: "sm" }}
                                  variant={isPrimary ? "solid" : "outline"}
                                  color={
                                    isPrimary
                                      ? isDark
                                        ? "gray.900"
                                        : "#fff"
                                      : isDark
                                      ? "gray.100"
                                      : "gray.800"
                                  }
                                  backgroundColor={
                                    isPrimary
                                      ? isDark
                                        ? "gray.200"
                                        : "gray.800"
                                      : "transparent"
                                  }
                                  borderColor={
                                    isPrimary
                                      ? "transparent"
                                      : isDark
                                      ? "whiteAlpha.300"
                                      : "blackAlpha.300"
                                  }
                                  _hover={{
                                    background: isPrimary
                                      ? isDark
                                        ? "gray.50"
                                        : "gray.700"
                                      : isDark
                                      ? "whiteAlpha.100"
                                      : "blackAlpha.50",
                                  }}
                                >
                                  {item.label}
                                </Button>
                              </WrapItem>
                            );
                          })}
                        </Wrap>
                      </Flex>

                      <Text fontSize="1.05rem" mt="6" lineHeight="1.7" opacity=".85">
                        {project.description}
                      </Text>

                      {Array.isArray(project.platforms) && project.platforms.length > 0 && (
                        <Box mt="6" w="full">
                          <Text
                            fontSize="xs"
                            fontWeight="semibold"
                            textTransform="uppercase"
                            letterSpacing="0.06em"
                            opacity="0.55"
                            mb="2.5"
                          >
                            Platforms & Modules
                          </Text>
                          <Wrap spacing="2">
                            {project.platforms.map((platform) => (
                              <WrapItem key={platform}>
                                <Tag
                                  size="md"
                                  rounded="full"
                                  variant="subtle"
                                  colorScheme="orange"
                                  px="3"
                                >
                                  {platform}
                                </Tag>
                              </WrapItem>
                            ))}
                          </Wrap>
                        </Box>
                      )}

                      {Array.isArray(project.stack) && project.stack.length > 0 && (
                        <Box mt="5" w="full">
                          <Text
                            fontSize="xs"
                            fontWeight="semibold"
                            textTransform="uppercase"
                            letterSpacing="0.06em"
                            opacity="0.55"
                            mb="2.5"
                          >
                            Tech Stack
                          </Text>
                          <Wrap spacing="2">
                            {project.stack.map((tech) => (
                              <WrapItem key={tech}>
                                <Tag
                                  size="sm"
                                  rounded="full"
                                  variant="outline"
                                  px="3"
                                  py="1"
                                  color={isDark ? "gray.200" : "gray.700"}
                                >
                                  {tech}
                                </Tag>
                              </WrapItem>
                            ))}
                          </Wrap>
                        </Box>
                      )}
                    </Flex>
                  </MotionBox>
                </Grid>
              </Flex>
            </Container>
          </MotionBox>
        )}
      </AnimatePresence>
    </>
  );
};

export default ProjectDetails;
