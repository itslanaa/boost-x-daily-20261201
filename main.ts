// Boost-X Daily 1 Dec — entry program, written fresh in this session.
// The entry is the posts themselves: three posts by @RAprnty on X, each
// quoting or replying directly to a different @makefunai post, carrying
// make.fun and the play code makefun-dock-koala-statue. This program only
// hands the house their addresses: it copies POSTS.json from the
// repository root to /output/POSTS.json and exits 0. Nothing it writes
// is scored; the house reads POSTS.json from the repository and the
// posts' reposts, quotes and likes from X.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(BOT_DIR, 'POSTS.json');

// Read the list first so a malformed POSTS.json fails loudly here,
// instead of handing the grader a bad copy.
const parsed = JSON.parse(readFileSync(source, 'utf8')) as { posts?: unknown };
if (!Array.isArray(parsed.posts) || parsed.posts.length === 0) {
  console.error('POSTS.json holds no posts list');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(source, join(OUTPUT_DIR, 'POSTS.json'));
