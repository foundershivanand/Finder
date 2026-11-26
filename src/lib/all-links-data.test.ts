import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { ALL_ECOSYSTEM_LINKS, getExternalEcosystemLinks } from "./all-links-data.ts";

describe("Finder Ecosystem Links", () => {
  it("contains all 9 canonical ecosystem URLs", () => {
    assert.equal(ALL_ECOSYSTEM_LINKS.length, 9);
    const urls = ALL_ECOSYSTEM_LINKS.map((item) => item.url);

    assert.ok(urls.includes("https://project-manage-z6u.pages.dev/"));
    assert.ok(urls.includes("https://reusable-dpy.pages.dev/"));
    assert.ok(urls.includes("https://launchpilot.foundershivanand.workers.dev/"));
    assert.ok(urls.includes("https://finder-d17.pages.dev/"));
    assert.ok(urls.includes("https://skillforge-i9b.pages.dev/"));
    assert.ok(urls.includes("https://content-os.foundershivanand.workers.dev/"));
    assert.ok(urls.includes("https://second-brain-web-d8x.pages.dev/"));
    assert.ok(urls.includes("https://setup-factory.pages.dev/"));
    assert.ok(urls.includes("https://mentor-api.foundershivanand.workers.dev/"));
  });

  it("excludes Finder from external links returned for the modal", () => {
    const external = getExternalEcosystemLinks();
    assert.equal(external.length, 8);
    const urls = external.map((item) => item.url);
    assert.ok(!urls.includes("https://finder-d17.pages.dev/"));
  });
});
