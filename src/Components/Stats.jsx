import { Box, Flex, Heading, Image, Link, SimpleGrid, Text } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import GitHubCalendar from "react-github-calendar";
import Fade from "../Helper/Fade";

const username = "harshal-kitukale";
const profile = "https://github.com/" + username;
const snapshot = {
  languages: [["JavaScript", 24], ["CSS", 2], ["HTML", 2], ["TypeScript", 1]],
  totals: [["Repositories", 32], ["Stars", 11], ["Forks", 5]],
};

async function loadStats(signal) {
  const repos = [];
  for (let page = 1; ; page++) {
    const response = await fetch(
      `https://api.github.com/users/${username}/repos?type=owner&per_page=100&page=${page}`,
      { signal }
    );
    if (!response.ok) throw new Error("GitHub unavailable");
    const batch = await response.json();
    repos.push(...batch.filter(repo => !repo.fork));
    if (batch.length < 100) break;
  }

  const counts = new Map();
  let stars = 0;
  let forks = 0;
  for (const repo of repos) {
    if (repo.language) counts.set(repo.language, (counts.get(repo.language) || 0) + 1);
    stars += repo.stargazers_count;
    forks += repo.forks_count;
  }
  return {
    languages: [...counts].sort((a, b) => b[1] - a[1]).slice(0, 4),
    totals: [["Repositories", repos.length], ["Stars", stars], ["Forks", forks]],
  };
}

function Card({ id, title, rows }) {
  return (
    <Link id={id} href={profile + "?tab=repositories"} isExternal
      bg="#141321" color="#a9fef7" rounded="md" px={6} py={4}
      display="flex" flexDirection="column" justifyContent="center">
      <Heading as="h3" size="md" color="#fe428e" mb={2}>{title}</Heading>
      {rows.map(([label, count]) => (
        <Flex key={label} justify="space-between" gap={2}>
          <Text>{label}</Text>
          <Text fontWeight="bold" color="#f8d847">{count}</Text>
        </Flex>
      ))}
      {!rows.length && <Text>No languages reported</Text>}
    </Link>
  );
}

export default function Stats() {
  const [stats, setStats] = useState(snapshot);
  const [showStreak, setShowStreak] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    loadStats(controller.signal).then(setStats).catch(() => {
      // Keep the dated snapshot when GitHub is offline or rate-limited.
    });
    return () => controller.abort();
  }, []);

  return (
    <Box mt="130px" textAlign="center">
      <Heading><Fade bottom>GitHub Stats</Fade></Heading>
      <Box className="react-activity-calendar" w="fit-content" maxW="95%" mx="auto" my="50px" overflowX="auto">
        <Link href={profile} isExternal>
          <Fade bottom><GitHubCalendar username={username} /></Fade>
        </Link>
      </Box>
      <SimpleGrid w="90%" maxW="1400px" mx="auto" spacing={5}
        columns={{ base: 1, lg: showStreak ? 3 : 2 }}>
        {showStreak && (
          <Link href={profile} isExternal display="flex" alignItems="center" bg="#141321" rounded="md">
            <Image id="github-streak-stats" w="100%" alt="GitHub contribution streak"
              src={`https://github-readme-streak-stats.herokuapp.com/?user=${username}&theme=radical`}
              onError={() => setShowStreak(false)} />
          </Link>
        )}
        <Card id="github-top-langs" title="Top languages by repository" rows={stats.languages} />
        <Card id="github-stats-card" title="Public repositories" rows={stats.totals} />
      </SimpleGrid>
      <Text mt={3} fontSize="sm">
        {/* Language and repository totals exclude forks of other projects. */}
        {stats === snapshot && " Snapshot from December 29, 2026."}
      </Text>
    </Box>
  );
}
