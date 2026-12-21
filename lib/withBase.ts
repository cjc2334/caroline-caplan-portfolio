// Next.js adds the base path to links automatically, but not to plain image
// paths like "/images/headshot.jpg". Wrap those in withBase() when rendering.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const withBase = (path: string) =>
  path.startsWith("/") ? `${basePath}${path}` : path;
