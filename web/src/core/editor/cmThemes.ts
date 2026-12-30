import type { Extension } from "@codemirror/state";
import { tags as t } from "@lezer/highlight";
import { type CreateThemeOptions, createTheme } from "@uiw/codemirror-themes";

// Syntax palette shared by every locally-defined theme. The editor renders as
// glass over the app surface, so `background`/`selection`/`caret` here are
// overridden by buildSharedExtensions() — only the syntax colors really land.
export type Palette = {
  mode: "light" | "dark";
  bg: string;
  fg: string;
  caret: string;
  selection: string;
  lineHighlight: string;
  gutterFg: string;
  comment: string;
  keyword: string;
  boldKeyword?: boolean;
  string: string;
  number: string;
  /** Booleans / language constants / atoms. Falls back to `number`. */
  constant?: string;
  func: string;
  variable: string;
  property: string;
  type: string;
  operator: string;
  tag: string;
  tagBracket?: string;
  attr: string;
  attrValue?: string;
  heading: string;
  link: string;
  invalid: string;
  /** Finer tokens, on top of the shared ones. */
  extra?: CreateThemeOptions["styles"];
};

function build(p: Palette): Extension {
  return createTheme({
    theme: p.mode,
    settings: {
      background: p.bg,
      foreground: p.fg,
      caret: p.caret,
      selection: p.selection,
      selectionMatch: p.selection,
      lineHighlight: p.lineHighlight,
      gutterBackground: p.bg,
      gutterForeground: p.gutterFg,
    },
    styles: [
      {
        tag: [t.comment, t.lineComment, t.blockComment, t.docComment],
        color: p.comment,
        fontStyle: "italic",
      },
      {
        tag: [
          t.keyword,
          t.modifier,
          t.controlKeyword,
          t.operatorKeyword,
          t.moduleKeyword,
          t.self,
        ],
        color: p.keyword,
        ...(p.boldKeyword ? { fontWeight: "bold" } : {}),
      },
      {
        tag: [t.string, t.special(t.string), t.regexp, t.character],
        color: p.string,
      },
      { tag: [t.number], color: p.number },
      {
        tag: [t.bool, t.null, t.atom, t.constant(t.name)],
        color: p.constant ?? p.number,
      },
      {
        tag: [
          t.function(t.variableName),
          t.function(t.propertyName),
          t.labelName,
          t.macroName,
        ],
        color: p.func,
      },
      {
        tag: [
          t.definition(t.variableName),
          t.variableName,
          t.local(t.variableName),
        ],
        color: p.variable,
      },
      { tag: [t.propertyName, t.special(t.propertyName)], color: p.property },
      {
        tag: [t.typeName, t.className, t.namespace, t.changed, t.annotation],
        color: p.type,
      },
      {
        tag: [
          t.operator,
          t.punctuation,
          t.separator,
          t.bracket,
          t.derefOperator,
        ],
        color: p.operator,
      },
      { tag: [t.tagName], color: p.tag },
      { tag: [t.angleBracket], color: p.tagBracket ?? p.tag },
      { tag: [t.attributeName], color: p.attr },
      { tag: [t.attributeValue], color: p.attrValue ?? p.attr },
      { tag: [t.heading], color: p.heading, fontWeight: "bold" },
      { tag: [t.link, t.url], color: p.link, textDecoration: "underline" },
      { tag: [t.emphasis], fontStyle: "italic" },
      { tag: [t.strong], fontWeight: "bold" },
      { tag: [t.invalid], color: p.invalid },
      { tag: [t.meta, t.processingInstruction], color: p.comment },
      ...(p.extra ?? []),
    ],
  });
}

export const kanagawa = build({
  mode: "dark",
  bg: "#1f1f28",
  fg: "#dcd7ba",
  caret: "#c8c093",
  selection: "#223249",
  lineHighlight: "#2a2a37",
  gutterFg: "#54546d",
  comment: "#727169",
  keyword: "#957fb8",
  boldKeyword: true,
  string: "#98bb6c",
  number: "#d27e99",
  constant: "#ffa066",
  func: "#7e9cd8",
  variable: "#dcd7ba",
  property: "#e6c384",
  type: "#7aa89f",
  operator: "#c0a36e",
  tag: "#7aa89f",
  tagBracket: "#9cabca",
  attr: "#957fb8",
  attrValue: "#98bb6c",
  heading: "#7e9cd8",
  link: "#7fb4ca",
  invalid: "#e82424",
});

export const kanagawaLotus = build({
  mode: "light",
  bg: "#f2ecbc",
  fg: "#545464",
  caret: "#43436c",
  selection: "#dcd5ac",
  lineHighlight: "#e5ddb0",
  gutterFg: "#8a8980",
  comment: "#8a8980",
  keyword: "#624c83",
  boldKeyword: true,
  string: "#6f894e",
  number: "#b35b79",
  constant: "#cc6d00",
  func: "#4d699b",
  variable: "#545464",
  property: "#836f4a",
  type: "#597b75",
  operator: "#5a5a72",
  tag: "#c84053",
  attr: "#4d699b",
  heading: "#4d699b",
  link: "#4e8ca2",
  invalid: "#c84053",
});

export const kanagawaDragon = build({
  mode: "dark",
  bg: "#181616",
  fg: "#c5c9c5",
  caret: "#c5c9c5",
  selection: "#223249",
  lineHighlight: "#282727",
  gutterFg: "#54544f",
  comment: "#737c73",
  keyword: "#957fb8",
  boldKeyword: true,
  string: "#87a987",
  number: "#a292a3",
  constant: "#b6927b",
  func: "#8ba4b0",
  variable: "#c5c9c5",
  property: "#c4b28a",
  type: "#8ea4a2",
  operator: "#c4746e",
  tag: "#c4746e",
  attr: "#8ba4b0",
  heading: "#8ba4b0",
  link: "#8ea4a2",
  invalid: "#e46876",
});

export const everforestDark = build({
  mode: "dark",
  bg: "#2d353b",
  fg: "#d3c6aa",
  caret: "#d3c6aa",
  selection: "#4c3743",
  lineHighlight: "#343f44",
  gutterFg: "#7a8478",
  comment: "#859289",
  keyword: "#e67e80",
  string: "#a7c080",
  number: "#d699b6",
  func: "#a7c080",
  variable: "#d3c6aa",
  property: "#83c092",
  type: "#dbbc7f",
  operator: "#e69875",
  tag: "#e67e80",
  attr: "#dbbc7f",
  heading: "#a7c080",
  link: "#7fbbb3",
  invalid: "#e67e80",
});

export const everforestLight = build({
  mode: "light",
  bg: "#fdf6e3",
  fg: "#5c6a72",
  caret: "#5c6a72",
  selection: "#e6e2cc",
  lineHighlight: "#efebd4",
  gutterFg: "#a6b0a0",
  comment: "#939f91",
  keyword: "#f85552",
  string: "#8da101",
  number: "#df69ba",
  func: "#8da101",
  variable: "#5c6a72",
  property: "#35a77c",
  type: "#dfa000",
  operator: "#f57d26",
  tag: "#f85552",
  attr: "#dfa000",
  heading: "#8da101",
  link: "#3a94c5",
  invalid: "#f85552",
});

export const dracula = build({
  mode: "dark",
  bg: "#282a36",
  fg: "#f8f8f2",
  caret: "#f8f8f0",
  selection: "#44475a",
  lineHighlight: "#343746",
  gutterFg: "#6272a4",
  comment: "#6272a4",
  keyword: "#ff79c6",
  string: "#f1fa8c",
  number: "#bd93f9",
  func: "#50fa7b",
  variable: "#f8f8f2",
  property: "#8be9fd",
  type: "#8be9fd",
  operator: "#ff79c6",
  tag: "#ff79c6",
  attr: "#50fa7b",
  heading: "#bd93f9",
  link: "#8be9fd",
  invalid: "#ff5555",
});

export const solarizedDark = build({
  mode: "dark",
  bg: "#002b36",
  fg: "#839496",
  caret: "#839496",
  selection: "#073642",
  lineHighlight: "#073642",
  gutterFg: "#586e75",
  comment: "#586e75",
  keyword: "#859900",
  string: "#2aa198",
  number: "#d33682",
  func: "#268bd2",
  variable: "#839496",
  property: "#268bd2",
  type: "#b58900",
  operator: "#859900",
  tag: "#268bd2",
  attr: "#93a1a1",
  heading: "#cb4b16",
  link: "#6c71c4",
  invalid: "#dc322f",
});

export const solarizedLight = build({
  mode: "light",
  bg: "#fdf6e3",
  fg: "#657b83",
  caret: "#657b83",
  selection: "#eee8d5",
  lineHighlight: "#eee8d5",
  gutterFg: "#93a1a1",
  comment: "#93a1a1",
  keyword: "#859900",
  string: "#2aa198",
  number: "#d33682",
  func: "#268bd2",
  variable: "#657b83",
  property: "#268bd2",
  type: "#b58900",
  operator: "#859900",
  tag: "#268bd2",
  attr: "#586e75",
  heading: "#cb4b16",
  link: "#6c71c4",
  invalid: "#dc322f",
});

export const catppuccinMochaPalette: Palette = {
  mode: "dark",
  bg: "#1e1e2e",
  fg: "#cdd6f4",
  caret: "#f5e0dc",
  selection: "#45475a",
  lineHighlight: "#313244",
  gutterFg: "#6c7086",
  comment: "#a6adc8",
  keyword: "#cba6f7",
  string: "#a6e3a1",
  number: "#fab387",
  func: "#89b4fa",
  variable: "#cdd6f4",
  property: "#89b4fa",
  type: "#f9e2af",
  operator: "#89dceb",
  tag: "#f38ba8",
  attr: "#fab387",
  heading: "#f38ba8",
  link: "#89b4fa",
  invalid: "#f38ba8",
};

export const catppuccinMocha = build(catppuccinMochaPalette);

export const catppuccinLatte = build({
  mode: "light",
  bg: "#eff1f5",
  fg: "#4c4f69",
  caret: "#dc8a78",
  selection: "#ccced7",
  lineHighlight: "#e6e9ef",
  gutterFg: "#8c8fa1",
  comment: "#8c8fa1",
  keyword: "#8839ef",
  string: "#40a02b",
  number: "#fe640b",
  func: "#1e66f5",
  variable: "#4c4f69",
  property: "#1e66f5",
  type: "#df8e1d",
  operator: "#04a5e5",
  tag: "#d20f39",
  attr: "#fe640b",
  heading: "#d20f39",
  link: "#1e66f5",
  invalid: "#d20f39",
});

export const rosePine = build({
  mode: "dark",
  bg: "#191724",
  fg: "#e0def4",
  caret: "#e0def4",
  selection: "#403d52",
  lineHighlight: "#1f1d2e",
  gutterFg: "#6e6a86",
  comment: "#6e6a86",
  keyword: "#31748f",
  string: "#f6c177",
  number: "#ebbcba",
  func: "#ebbcba",
  variable: "#e0def4",
  property: "#9ccfd8",
  type: "#9ccfd8",
  operator: "#908caa",
  tag: "#9ccfd8",
  attr: "#ebbcba",
  heading: "#c4a7e7",
  link: "#c4a7e7",
  invalid: "#eb6f92",
});

export const rosePineDawn = build({
  mode: "light",
  bg: "#faf4ed",
  fg: "#575279",
  caret: "#575279",
  selection: "#dfdad9",
  lineHighlight: "#f2e9e1",
  gutterFg: "#9893a5",
  comment: "#9893a5",
  keyword: "#286983",
  string: "#ea9d34",
  number: "#d7827e",
  func: "#d7827e",
  variable: "#575279",
  property: "#56949f",
  type: "#56949f",
  operator: "#797593",
  tag: "#56949f",
  attr: "#d7827e",
  heading: "#907aa9",
  link: "#907aa9",
  invalid: "#b4637a",
});

// The code examples on azutoolkit.org.
export const azuDark = build({
  mode: "dark",
  bg: "#0e0e0e",
  fg: "#dedede",
  caret: "#3dd2cc",
  selection: "#1b4543",
  lineHighlight: "#1c1c1c",
  gutterFg: "#8e8e8a",
  comment: "#8e8e8a",
  keyword: "#ffb86b",
  string: "#a5e6ad",
  number: "#f7a8c4",
  constant: "#c9b0ff",
  func: "#ffe08a",
  variable: "#dedede",
  property: "#dedede",
  type: "#6fe3dd",
  operator: "#dedede",
  tag: "#ffb86b",
  attr: "#93c8ff",
  attrValue: "#a5e6ad",
  heading: "#6fe3dd",
  link: "#8fe9e4",
  invalid: "#ff9483",
  extra: [
    { tag: t.definition(t.variableName), color: "#ffe08a" },
    { tag: t.macroName, color: "#ff9e8a" },
    {
      tag: [t.standard(t.variableName), t.standard(t.atom), t.bool, t.null],
      color: "#ffb86b",
    },
    { tag: t.local(t.atom), color: "#dedede" },
    { tag: t.local(t.propertyName), color: "#93c8ff" },
  ],
});

// Syntax colors of ayu-theme/vscode-ayu (mirage).
export const ayuMirage = build({
  mode: "dark",
  bg: "#1f2430",
  fg: "#cccac2",
  caret: "#ffcc66",
  selection: "#274364",
  lineHighlight: "#1a1f29",
  gutterFg: "#6e7c8f",
  comment: "#6e7c8f",
  keyword: "#ffa659",
  string: "#d5ff80",
  number: "#dfbfff",
  func: "#ffcd66",
  variable: "#cccac2",
  property: "#cccac2",
  type: "#73d0ff",
  operator: "#f29e74",
  tag: "#5ccfe6",
  tagBracket: "#5ccfe680",
  attr: "#ffcd66",
  attrValue: "#d5ff80",
  heading: "#d5ff80",
  link: "#5ccfe6",
  invalid: "#ff6666",
  extra: [
    { tag: [t.punctuation, t.separator, t.bracket], color: "#cccac2" },
    { tag: [t.regexp, t.escape], color: "#95e6cb" },
    { tag: t.annotation, color: "#d9be98" },
    { tag: [t.macroName, t.standard(t.variableName)], color: "#f28779" },
    { tag: t.self, color: "#5ccfe6", fontStyle: "italic" },
    { tag: t.atom, color: "#d5ff80" },
    { tag: [t.standard(t.atom), t.bool, t.null], color: "#dfbfff" },
    { tag: t.local(t.atom), color: "#cccac2" },
    { tag: t.local(t.propertyName), color: "#f28779" },
  ],
});

// Syntax colors of nanotech/jellybeans.vim.
export const jellybeans = build({
  mode: "dark",
  bg: "#121212",
  fg: "#e8e8d3",
  caret: "#ffa560",
  selection: "#474e91",
  lineHighlight: "#1c1c1c",
  gutterFg: "#605958",
  comment: "#888888",
  keyword: "#8197bf",
  string: "#99ad6a",
  number: "#cf6a4c",
  func: "#fad07a",
  variable: "#e8e8d3",
  property: "#e8e8d3",
  type: "#ffb964",
  operator: "#8fbfdc",
  tag: "#8197bf",
  attr: "#ffb964",
  attrValue: "#99ad6a",
  heading: "#70b950",
  link: "#8fbfdc",
  invalid: "#e27373",
  extra: [
    { tag: [t.punctuation, t.separator, t.bracket], color: "#668799" },
    { tag: t.regexp, color: "#dd0093" },
    { tag: t.escape, color: "#799d6a" },
    {
      tag: [t.annotation, t.macroName, t.standard(t.variableName)],
      color: "#8fbfdc",
    },
    { tag: t.atom, color: "#7697d6" },
    {
      tag: [t.self, t.standard(t.atom), t.bool, t.null],
      color: "#cf6a4c",
    },
    { tag: t.local(t.atom), color: "#e8e8d3" },
    { tag: t.local(t.propertyName), color: "#c6b6fe" },
  ],
});
