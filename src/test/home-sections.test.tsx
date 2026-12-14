import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeAll, describe, expect, it, vi } from "vitest";
import AboutAuthor from "@/components/AboutAuthor";
import WanderedMap from "@/components/WanderedMap";
import { allPosts, mapPins } from "@/data/posts";

const slugs = allPosts.map((p) => p.slug);

beforeAll(() => {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
  );
});

describe("WanderedMap", () => {
  it("lists every location of every post, linked to its story", () => {
    render(<WanderedMap />, { wrapper: MemoryRouter });

    expect(mapPins).toHaveLength(allPosts.flatMap((p) => p.locations ?? []).length);
    for (const pin of mapPins) {
      expect(
        screen.getByRole("link", { name: new RegExp(pin.name) })
      ).toHaveAttribute("href", `/post/${pin.slug}`);
    }
  });
});

describe("margin notes and photos", () => {
  it("each sit beside exactly one paragraph of their post", () => {
    for (const post of allPosts) {
      const paragraphs = post.content.split("\n\n");
      const anchors = [
        ...(post.marginNotes ?? []).map((n) => n.on),
        ...(post.photos ?? []).map((p) => p.after),
      ];
      for (const anchor of anchors) {
        expect(
          paragraphs.filter((p) => p.includes(anchor)),
          `${post.slug}: "${anchor}"`
        ).toHaveLength(1);
      }
    }
  });
});

describe("AboutAuthor", () => {
  it("only links to posts that exist", () => {
    render(<AboutAuthor />, { wrapper: MemoryRouter });

    const links = screen.getAllByRole("link");
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      expect(slugs).toContain(link.getAttribute("href")?.replace("/post/", ""));
    }
  });
});
