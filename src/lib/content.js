// Content that the owner edits from /admin: blog posts and client reviews.
// Until something is saved from the admin panel, the built-in lists below are used.
import { posts as seedPosts } from "@/data/blog";
import { reviews as seedReviews } from "@/data/reviews";
import { getJson, setJson } from "@/lib/store";

const POSTS_KEY = "ls24:posts";
const REVIEWS_KEY = "ls24:reviews";

const byDateDesc = (a, b) => String(b.date).localeCompare(String(a.date));

/* ---------------- blog ---------------- */
export async function getPosts({ fresh = false } = {}) {
  const stored = await getJson(POSTS_KEY, { fresh });
  const list = Array.isArray(stored) ? stored : seedPosts;
  return [...list].sort(byDateDesc);
}
export async function getPost(slug) {
  return (await getPosts()).find((p) => p.slug === slug) || null;
}
export async function getRelatedPosts(slug, count = 3) {
  const all = await getPosts();
  const me = all.find((p) => p.slug === slug);
  const others = all.filter((p) => p.slug !== slug);
  const same = others.filter((p) => me && p.category === me.category);
  return [...same, ...others.filter((p) => !same.includes(p))].slice(0, count);
}
export async function savePosts(list) {
  await setJson(POSTS_KEY, list);
}

/* ---------------- reviews ---------------- */
export async function getReviews({ fresh = false } = {}) {
  const stored = await getJson(REVIEWS_KEY, { fresh });
  return Array.isArray(stored) ? stored : seedReviews;
}
export async function saveReviews(list) {
  await setJson(REVIEWS_KEY, list);
}
