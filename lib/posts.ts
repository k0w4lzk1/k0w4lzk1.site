import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode, { type Options as PrettyCodeOptions } from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";
import { visit } from "unist-util-visit";
import { toString as hastToString } from "hast-util-to-string";
import type { Root, Element } from "hast";

export type PostMeta = {
  slug: string;
  title: string;
  image?: string;
  description?: string;
  date: string;
  read?: number;
  CTF?: string;
  tags?: string[];
};

export type Heading = {
  depth: 2 | 3;
  id: string;
  text: string;
};

export type Post = PostMeta & {
  html: string;
  headings: Heading[];
};

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

function readRaw(filename: string) {
  const slug = filename.replace(/\.mdx?$/, "");
  const raw = fs.readFileSync(path.join(POSTS_DIR, filename), "utf8");
  const { data, content } = matter(raw);
  const meta: PostMeta = {
    slug,
    title: String(data.title ?? slug),
    image: data.image ? String(data.image) : undefined,
    description: data.description ? String(data.description) : undefined,
    date: String(data.date ?? ""),
    read: typeof data.read === "number" ? data.read : undefined,
    CTF: data.CTF ? String(data.CTF) : undefined,
    tags: Array.isArray(data.tags) ? (data.tags as string[]) : undefined,
  };
  return { meta, content };
}

function listFiles(): string[] {
  return fs.readdirSync(POSTS_DIR).filter((f) => /\.mdx?$/.test(f));
}

export function getAllPosts(): PostMeta[] {
  return listFiles()
    .map((f) => readRaw(f).meta)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getLatestPosts(n = 2): PostMeta[] {
  return getAllPosts().slice(0, n);
}

const prettyCodeOptions: PrettyCodeOptions = {
  theme: "github-dark-dimmed",
  keepBackground: true,
  defaultLang: "plaintext",
};

function collectHeadings(): [(tree: Root) => void, Heading[]] {
  const headings: Heading[] = [];
  const transformer = (tree: Root) => {
    visit(tree, "element", (node: Element) => {
      if (node.tagName !== "h2" && node.tagName !== "h3") return;
      const id = (node.properties?.id as string | undefined) ?? "";
      if (!id) return;
      const text = hastToString(node).trim();
      headings.push({
        depth: node.tagName === "h2" ? 2 : 3,
        id,
        text,
      });
    });
  };
  return [transformer, headings];
}

export async function getPost(slug: string): Promise<Post | null> {
  const files = listFiles();
  const match = files.find((f) => f.replace(/\.mdx?$/, "") === slug);
  if (!match) return null;
  const { meta, content } = readRaw(match);

  const [headingCollector, headings] = collectHeadings();

  const processed = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeSlug)
    .use(() => headingCollector)
    .use(rehypePrettyCode, prettyCodeOptions)
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(content);

  return { ...meta, html: String(processed), headings };
}
