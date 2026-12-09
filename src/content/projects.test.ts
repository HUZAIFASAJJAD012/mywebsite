import { describe, expect, it } from "vitest";
import { featuredProjects, projectFilterGroups, projects } from "./projects";
import { gigs } from "./gigs";

describe("project content", () => {
  it("uses unique slugs and valid external URLs", () => {
    expect(new Set(projects.map(({ slug }) => slug)).size).toBe(projects.length);
    for (const project of projects) {
      expect(project.title.length).toBeGreaterThan(0);
      expect(project.responsibilities.length).toBeGreaterThan(0);
      const liveUrl = project.liveUrl;
      if (liveUrl) expect(() => new URL(liveUrl)).not.toThrow();
    }
  });

  it("keeps the verified projects featured on the homepage", () => {
    expect(featuredProjects.map(({ slug }) => slug)).toEqual([
      "al-khalifa-signature",
      "luex-healthcare",
      "hollywood-nutritions",
    ]);
  });

  it("lists the newest projects first: HomePro Qatar, SoftwareForge, Ewindi, Book My Lime, then Luna Ember", () => {
    expect(projects.slice(0, 5)).toEqual([
      expect.objectContaining({ slug: "homepro-qatar", liveUrl: "https://homepro-qatar.com/", coverImage: "/homepro-qatar-cover.jpg", status: "live" }),
      expect.objectContaining({ slug: "softwareforge", liveUrl: "https://softwareforge.agency/", coverImage: "/softwareforge-cover.jpg", status: "live" }),
      expect.objectContaining({ slug: "ewindi", liveUrl: "https://ewindi.com/en", coverImage: "/ewindi-cover.jpg", status: "live" }),
      expect.objectContaining({ slug: "bookmylime", liveUrl: "https://www.bookmylime.com/", coverImage: "/bookmylime-cover.jpg", status: "live" }),
      expect.objectContaining({ slug: "luna-ember", liveUrl: "https://luna-ember-two.vercel.app/", coverImage: "/luna-ember-cover.jpg", status: "live" }),
    ]);
  });

  it("includes the Pigs Can Fly interactive project", () => {
    expect(projects).toContainEqual(expect.objectContaining({
      slug: "pigs-can-fly",
      liveUrl: "https://coin-website-fawn.vercel.app/",
      coverImage: "/project6.png",
      status: "live",
    }));
  });

  it("includes the NAYRO, Kairos, ORBIT and Axtonfunded projects with local covers", () => {
    for (const [slug, liveUrl, coverImage] of [
      ["axtonfunded", "https://starfold.vercel.app/", "/axtonfunded-cover.jpg"],
      ["kairos", "https://site2-ten-virid.vercel.app/", "/kairos-cover.png"],
      ["orbit", "https://website-one-pi-three.vercel.app/", "/orbit-cover.jpg"],
      ["nayro", "https://nayro.shop/", "/nayro-cover.jpg"],
    ]) {
      expect(projects).toContainEqual(expect.objectContaining({ slug, liveUrl, coverImage, status: "live" }));
    }
  });

  it("groups every project into a short list of filters", () => {
    expect(projectFilterGroups.length).toBeLessThanOrEqual(4);
    for (const project of projects) expect(projectFilterGroups).toContain(project.filterGroup);
  });

  it("links every case study only to existing service pages", () => {
    const serviceSlugs = new Set(gigs.map(({ slug }) => slug));
    for (const project of projects) {
      expect(project.seoTitle?.length).toBeGreaterThan(20);
      for (const serviceSlug of project.serviceSlugs ?? []) expect(serviceSlugs.has(serviceSlug)).toBe(true);
    }
  });
});

describe("project search snippets", () => {
  it("has a short description that fits a search snippet", () => {
    for (const project of projects) {
      expect(project.shortDescription.length, project.slug).toBeGreaterThanOrEqual(70);
      expect(project.shortDescription.length, project.slug).toBeLessThanOrEqual(165);
    }
  });
});
