import { Badge, Box, Flex, Text } from "@chakra-ui/react";
import { motion, usePresence } from "framer-motion";
import { MotionBox, MotionImage } from "./motion";

const Project = ({ project, viewMode = "web", onClick }) => {
  const [isPresent, safeToRemove] = usePresence();
  const isMobilePreview = viewMode === "mobile" && Boolean(project.mobileImage);
  const displayImage = isMobilePreview ? project.mobileImage : project.image;
  const displayPosition = isMobilePreview
    ? "top center"
    : project.imagePosition || "top center";

  const props = {
    layout: true,
    style: {
      position: isPresent ? "static" : "absolute",
    },
    initial: "out",
    whileTap: "tapped",
    animate: isPresent ? "in" : "out",
    exit: "out",
    variants: {
      in: {
        y: 0,
        opacity: 1,
        transition: {
          type: "spring",
          duration: 0.8,
        },
      },
      out: { y: 20, opacity: 0 },
      tapped: { scale: 0.98, opacity: 0.5, transition: { duration: 0.1 } },
    },
    onAnimationComplete: () => !isPresent && safeToRemove(),
    transition: { type: "spring", stiffness: 500, damping: 50, mass: 1 },
    onClick: () => onClick(),
  };

  const card = {
    rest: { opacity: 0, y: 10 },
    hover: { opacity: 1, y: 0 },
  };

  return (
    <>
      <motion.div {...props}>
        <Box
          position="relative"
          overflow="hidden"
          rounded={{ base: "sm", md: "lg" }}
          border="1px solid"
          borderColor="whiteAlpha.200"
        >
          <MotionBox layoutId={`project-${project.id}`} w="full" h={{ base: "230px", md: "270px" }}>
            <MotionImage
              layoutId={`project-image-${project.id}`}
              src={displayImage}
              alt={project.title}
              loading="lazy"
              w="full"
              h="full"
              zIndex="1"
              rounded={{ base: "sm", md: "lg" }}
              objectFit="cover"
              objectPosition={displayPosition}
            />
          </MotionBox>
          <MotionBox
            cursor="pointer"
            px="2"
            py="6"
            width="full"
            height="full"
            display="flex"
            alignItems="flex-end"
            whileHover="hover"
            initial="rest"
            animate="rest"
            variants={card}
            zIndex="2"
            position="absolute"
            inset="0"
            background="linear-gradient(to top, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 60%)"
          >
            <MotionBox
              display="flex"
              width="calc(100% - 2.5rem)"
              maxWidth="330px"
              backgroundColor="orange.800"
              color="white"
              py="3"
              px="4"
              position="absolute"
              bottom="32px"
              left="50%"
              transform="translateX(-50%)"
              rounded="lg"
              style={{ backdropFilter: "blur(6px)" }}
            >
              <Box alignItems="start" width="full">
                <Flex align="center" justify="space-between" gap="2">
                  <Text fontSize="xs" fontWeight="medium" textTransform="uppercase" lineHeight="1.2">
                    {project.category}
                  </Text>
                  {project.status && (
                    <Badge
                      fontSize="0.62rem"
                      px="1.5"
                      py="0.5"
                      rounded="full"
                      bg="whiteAlpha.200"
                      color="white"
                      textTransform="uppercase"
                    >
                      {project.status.split("·")[0].trim()}
                    </Badge>
                  )}
                </Flex>
                <Text fontSize="md" lineHeight="1.3" fontWeight="semibold" mt="1" noOfLines={1}>
                  {project.title}
                </Text>
              </Box>
            </MotionBox>
          </MotionBox>
        </Box>
      </motion.div>
    </>
  );
};

export default Project;
