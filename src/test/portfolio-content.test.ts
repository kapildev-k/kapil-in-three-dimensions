import { describe, expect, it } from "vitest";
import { contact, getProject, projects, timeline } from "@/content/portfolio";

describe("Portfolio content", () => {
  it("shows the current role at Intuitive Objects Service Pvt. Ltd.", () => {
    const current = timeline.find((e) => e.period.includes("Present"));
    expect(current?.org).toBe("Intuitive Objects Service Pvt. Ltd.");
    expect(current?.title).toBe("Junior Software Engineer");
    expect(current?.period).toBe("Feb 2025 – Present");
  });

  it("uses the real contact channels", () => {
    expect(contact.email).toBe("kapilkochi@gmail.com");
    expect(contact.github).toBe("https://github.com/kapildev-k");
    expect(contact.linkedin).toBe("https://www.linkedin.com/in/kapildev-k-69ab1a26b");
  });

  it("gives every project card a working detail page", () => {
    for (const p of projects) {
      expect(getProject(p.slug)?.title).toBe(p.title);
    }
  });
});
