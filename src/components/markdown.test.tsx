import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Markdown } from "./markdown.tsx";

const render = (text: string) => renderToStaticMarkup(<Markdown>{text}</Markdown>);

describe("Markdown", () => {
  it("renders formatting", () => {
    const html = render("Es **-11** en bloqueo:\n\n- uno\n- dos");

    expect(html).toContain("<strong>-11</strong>");
    expect(html).toContain("<li>uno</li>");
  });

  it("renders tables, which frame data answers rely on", () => {
    const html = render("| Mov | Startup |\n|---|---|\n| 2HP | 8 |");

    expect(html).toContain("<table>");
    expect(html).toContain("<td>2HP</td>");
  });

  it("opens links in a new tab without leaking the opener", () => {
    const html = render("[wiki](https://wiki.supercombo.gg)");

    expect(html).toContain('href="https://wiki.supercombo.gg"');
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noopener noreferrer"');
  });

  it("never renders HTML or script links written by the model", () => {
    const html = render('<script>alert(1)</script><img src=x onerror="alert(1)">\n\n[x](javascript:alert(1))');

    expect(html).not.toContain("<script");
    expect(html).not.toContain("<img");
    expect(html).not.toContain("javascript:");
  });
});
