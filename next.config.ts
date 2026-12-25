import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // isomorphic-dompurify pulls in jsdom, which reads a bundled .css asset from disk at
  // runtime. Bundling it breaks server page-data collection (ENOENT default-stylesheet.css),
  // so keep it external and require it from node_modules instead.
  serverExternalPackages: ['isomorphic-dompurify', 'jsdom'],
  // /og reads its drawings from disk at request time, so ship them with that function.
  outputFileTracingIncludes: { '/og': ['./public/art/og/*.png'] },
  // The raw lab files used to live in /lab/. Netlify answered /lab/foo with foo.html, which hid
  // the real lab pages, so the files moved to /lab-files/. Send old file links to the pages.
  async redirects() {
    return [
      { source: '/lab/:id(dissection-lab|harness-replay|prompt-creator).html', destination: '/lab/:id', permanent: true },
      { source: '/lab/what_happens_after_send_thai_steps.html', destination: '/lab/after-send-walkthrough', permanent: true },
    ];
  },
};

export default nextConfig;
