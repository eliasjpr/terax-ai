import { HighlightStyle, StreamLanguage } from "@codemirror/language";
import type { Extension } from "@codemirror/state";
import { highlightTree } from "@lezer/highlight";
import { describe, expect, it } from "vitest";
import { ayuMirage, azuDark, jellybeans } from "@/core/editor/cmThemes";
import { crystal } from "@/core/editor/crystalMode";

function styleOf(theme: Extension): HighlightStyle {
  const found = (theme as unknown[])
    .flat(5)
    .find(
      (part) => (part as { value?: unknown }).value instanceof HighlightStyle,
    );
  if (!found) throw new Error("no highlight style");
  return (found as { value: HighlightStyle }).value;
}

function paint(theme: Extension, code: string): Record<string, string> {
  const style = styleOf(theme);
  const rules = style.module?.getRules() ?? "";
  const out: Record<string, string> = {};
  const tree = StreamLanguage.define(crystal).parser.parse(code);
  highlightTree(tree, style, (from, to, classes) => {
    const name = classes.split(" ")[0];
    const color = new RegExp(`\\.${name} \\{[^}]*?color: ([^;]+);`).exec(rules);
    out[code.slice(from, to)] = color?.[1] ?? "";
  });
  return out;
}

const CODE = `# note
def greet(name : String)
  @count = 42
  puts "hi"
  name.upcase
  return nil if :sym
end`;

describe("editor themes on Crystal code", () => {
  it.each([
    [
      "azu-dark",
      azuDark,
      "#ffb86b",
      "#ffe08a",
      "#6fe3dd",
      "#a5e6ad",
      "#c9b0ff",
    ],
    [
      "ayu-mirage",
      ayuMirage,
      "#ffa659",
      "#ffcd66",
      "#73d0ff",
      "#d5ff80",
      "#d5ff80",
    ],
    [
      "jellybeans",
      jellybeans,
      "#8197bf",
      "#fad07a",
      "#ffb964",
      "#99ad6a",
      "#7697d6",
    ],
  ] as const)(
    "paints %s",
    (_, theme, keyword, method, type, string, symbol) => {
      expect(paint(theme, CODE)).toMatchObject({
        def: keyword,
        greet: method,
        String: type,
        '"hi"': string,
        ":sym": symbol,
      });
    },
  );
});
