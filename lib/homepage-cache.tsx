export interface HomePageContent {
  title: string;
  greeting: string;
  subtitle: string;
  start: string;
  add: string;
  stats: string;
}

// create name for content stored in Redis
const CACHE_KEY = "homepage:content";

const DEFAULT_CONTENT: HomePageContent = {
  title: "Home",
  greeting: "Welcome to Great Gadgets!",
  subtitle: "We sell devices of all kinds for your gaming or office needs!",
  start: "Get started by visiting our Products page!",
  add: "Add an item to our store in the Add Products page.",
  stats: "Look at some statistics in the Admin page.",
};

export async function getHomePageContent(): Promise<HomePageContent> {
  const client = await import("./redis").then(
    (module) => module.connectRedis()
  );

  // Look for homepage content
  const cached = await client.get(CACHE_KEY);

  // Check if Redis has the content
  if (cached) {
    // Returns it immediately if so
    console.log("Found in cache!");
    return JSON.parse(cached) as HomePageContent;
  }

  // Load default content if not
  const content = DEFAULT_CONTENT;

  // Save in Redis for one hour
  await client.set(CACHE_KEY, JSON.stringify(content), {
    EX: 3600,
  });

  console.log("No cache found.");
  return content;
}

export async function updateHomePageContent(
  content: HomePageContent
): Promise<void> {
  const client = await import("./redis").then(
    (module) => module.connectRedis()
  );

  await client.set(CACHE_KEY, JSON.stringify(content), {
    EX: 3600,
  });
}