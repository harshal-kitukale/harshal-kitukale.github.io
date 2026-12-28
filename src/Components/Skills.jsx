import { Box, Center, Flex, Heading, SimpleGrid, Text, useColorModeValue } from "@chakra-ui/react";
import {
  SiAmazonaws,
  SiAwslambda,
  SiBabel,
  SiChai,
  SiChakraui,
  SiCodepen,
  SiCss3,
  SiExpress,
  SiFigma,
  SiFirebase,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJest,
  SiJira,
  SiJsonwebtokens,
  SiMocha,
  SiMongodb,
  SiMui,
  SiNextdotjs,
  SiNodedotjs,
  SiNpm,
  SiPostgresql,
  SiPostman,
  SiReact,
  SiRedux,
  SiSass,
  SiSequelize,
  SiSocketdotio,
  SiSonarqube,
  SiStorybook,
  SiTailwindcss,
  SiTestinglibrary,
  SiTypescript,
  SiVercel,
  SiWebpack,
} from "react-icons/si";
import {
  FiActivity,
  FiCheckCircle,
  FiCode,
  FiCpu,
  FiDatabase,
  FiFileText,
  FiGitBranch,
  FiGrid,
  FiLock,
  FiMessageSquare,
  FiPackage,
  FiRadio,
  FiRepeat,
  FiServer,
  FiShare2,
  FiTerminal,
} from "react-icons/fi";
import Fade from "../Helper/Fade";

const groups = [
  {
    title: "Languages & Frontend",
    note: "Responsive design, UI/UX implementation and micro-frontends",
    skills: [
      ["JavaScript (ES6+)", SiJavascript, "#e6ae00"],
      ["TypeScript", SiTypescript, "#3178c6"],
      ["React.js", SiReact, "#10abc8"],
      ["Next.js", SiNextdotjs],
      ["HTML5", SiHtml5, "#e34f26"],
      ["CSS3", SiCss3, "#1572b6"],
      ["SCSS", SiSass, "#cc6699"],
      ["Redux Toolkit", SiRedux, "#764abc"],
      ["Context API", SiReact, "#10abc8"],
      ["Material UI", SiMui, "#007fff"],
      ["Tailwind CSS", SiTailwindcss, "#069bb0"],
      ["Chakra UI", SiChakraui, "#38b2ac"],
      ["AG Grid", FiGrid],
      ["Storybook", SiStorybook, "#ff4785"],
    ],
  },
  {
    title: "Backend & Databases",
    note: "",
    skills: [
      ["Node.js", SiNodedotjs, "#43853d"],
      ["Express.js", SiExpress],
      ["RESTful APIs", FiServer],
      ["WebSockets", FiRadio],
      ["Socket.IO", SiSocketdotio],
      ["JWT", SiJsonwebtokens, "#b33596"],
      ["OAuth 2.0", FiLock],
      ["Firebase APIs & Auth", SiFirebase, "#f59e0b"],
      ["SQL", FiDatabase],
      ["PostgreSQL", SiPostgresql, "#4169a1"],
      ["MongoDB", SiMongodb, "#429942"],
      ["Sequelize", SiSequelize, "#3287c5"],
      ["Mongoose", FiDatabase, "#a11b22"],
      ["JSON Server", FiCode],
    ],
  },
  {
    title: "Cloud, DevOps & AI",
    note: "Serverless architecture",
    skills: [
      ["AWS Lambda", SiAwslambda, "#ed8100"],
      ["AWS SAM", SiAmazonaws, "#ed8100"],
      ["Amazon API Gateway", FiShare2],
      ["Amazon CloudWatch", FiActivity],
      ["AWS CodePipeline", FiGitBranch],
      ["CI/CD", FiRepeat],
      ["Vercel", SiVercel],
      ["Amazon Bedrock", FiCpu],
      ["GitHub Copilot", SiGithub],
      ["Kiro", FiTerminal],
      ["Prompt Engineering", FiMessageSquare],
      ["AI Document Extraction", FiFileText],
    ],
  },
  {
    title: "Developer Tools & Testing",
    note: "Unit testing, Agile, Scrum, sprint planning, code review and cross-functional collaboration",
    skills: [
      ["Git", SiGit, "#f05032"],
      ["GitHub", SiGithub],
      ["npm", SiNpm, "#cb3837"],
      ["Webpack", SiWebpack, "#3182ce"],
      ["Parcel", FiPackage],
      ["Babel", SiBabel, "#e3b900"],
      ["Postman", SiPostman, "#ff6c37"],
      ["SonarQube", SiSonarqube, "#428dc5"],
      ["Jest", SiJest, "#99425b"],
      ["React Testing Library", SiTestinglibrary, "#e33e33"],
      ["Mocha", SiMocha, "#936746"],
      ["Chai", SiChai, "#a30701"],
      ["Sinon", FiCheckCircle],
      ["Atlassian Jira", SiJira, "#2684ff"],
      ["CodePen", SiCodepen],
      ["Figma", SiFigma, "#f24e1e"],
    ],
  },
];

export default function Skills() {
  const shadow = useColorModeValue("lg", "dark-lg");
  const surface = useColorModeValue("white", "gray.700");
  const accent = useColorModeValue("#2b6cb0", "#90cdf4");

  return (
    <Center m="auto" pt={100} w="95%" id="skills" flexDirection="column">
      <Heading textAlign="center">
        <Fade bottom>Tech Stack and Developer Tools</Fade>
      </Heading>
      <SimpleGrid columns={{ base: 1, lg: 2 }} gap={6} mt={12} w="100%" maxW="1200px">
        {groups.map(({ title, skills, note }) => (
          <Box key={title} borderRadius="12px" p={{ base: 4, md: 6 }} textAlign="center" shadow={shadow}>
            <Fade bottom>
              <Heading as="h3" size="md" mb={6}>{title}</Heading>
              <SimpleGrid columns={{ base: 2, sm: 3, md: 4 }} gap={4}>
                {skills.map(([name, Icon, color]) => (
                  <Flex
                    key={name}
                    className="skills-card"
                    direction="column"
                    align="center"
                    justify="center"
                    minH="104px"
                    p={2}
                    gap={2}
                    bg={surface}
                    borderRadius="8px"
                    shadow={shadow}
                    transition="transform 0.2s"
                    _hover={{ transform: "scale(1.05)" }}
                  >
                    <Icon className="skills-card-img" size={36} color={color || accent} aria-hidden="true" />
                    <Text className="skills-card-name" fontSize="sm" lineHeight="short" overflowWrap="anywhere">
                      {name}
                    </Text>
                  </Flex>
                ))}
              </SimpleGrid>
              {note && <Text mt={5} fontSize="sm">{note}</Text>}
            </Fade>
          </Box>
        ))}
      </SimpleGrid>
    </Center>
  );
}
