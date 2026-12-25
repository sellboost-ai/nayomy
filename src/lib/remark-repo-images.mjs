/**
 * Catalog pages render READMEs from other repos. Astro treats a relative image
 * in them as a local file and fails the whole build when it doesn't exist, so
 * point those at the source repo (frontmatter `repo`, relative to `path`).
 */
export function remarkRepoImages() {
  return (tree, file) => {
    const { repo, path = '' } = file.data.astro?.frontmatter ?? {};
    if (!repo) return;

    const images = [];
    const definitions = [];
    const imageRefs = new Set();
    const walk = (node) => {
      if (node.type === 'image') images.push(node);
      else if (node.type === 'definition') definitions.push(node);
      else if (node.type === 'imageReference') imageRefs.add(node.identifier);
      node.children?.forEach(walk);
    };
    walk(tree);

    const root = `https://raw.githubusercontent.com/${repo}/HEAD/`;
    for (const node of [...images, ...definitions.filter((d) => imageRefs.has(d.identifier))]) {
      if (!node.url || URL.canParse(node.url) || node.url.startsWith('//')) continue;
      // A leading slash means the repo root on GitHub, not this site.
      node.url = node.url.startsWith('/')
        ? new URL(node.url.slice(1), root).href
        : new URL(node.url, new URL(path, root)).href;
    }
  };
}
