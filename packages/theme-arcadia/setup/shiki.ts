import { defineShikiSetup } from "@slidev/types";
import vitesseLight from "@shikijs/themes/vitesse-light";
import vitesseDark from "@shikijs/themes/vitesse-dark";
import zfl from "./zfl.tmLanguage.json";
import tla from "./tla.tmLanguage.json";

// ZFL/ZDL and TLA+ grammars so ```zfl / ```tla blocks highlight.
// ZFL/ZDL blocks use the ZenWave palette on a black background (see .zfl-code in theme.css);
// every other language keeps vitesse.
const zflRules = [
  { scope: "source.zfl", settings: { foreground: "#E8E8E8" } },
  { scope: ["comment.block.zfl", "comment.line.double-slash.zfl"], settings: { foreground: "#5FCF5F", fontStyle: "italic" } },
  { scope: "storage.type.annotation.zfl", settings: { foreground: "#F0E05A" } },
  { scope: "keyword.control.zfl", settings: { foreground: "#F26B3A" } },
  { scope: "entity.name.class.zfl", settings: { foreground: "#FFFFFF", fontStyle: "bold" } },
  { scope: ["variable.other.field.zfl", "variable.parameter.zfl"], settings: { foreground: "#C39BFF" } },
  { scope: "support.type.builtin.zfl", settings: { foreground: "#FFFFFF", fontStyle: "bold" } },
  { scope: "entity.name.type.zfl", settings: { foreground: "#6CB6FF" } },
  { scope: "constant.other.enum.zfl", settings: { foreground: "#FFFFFF" } },
  { scope: "keyword.other.validation.zfl", settings: { foreground: "#B8D94A" } },
  { scope: "constant.numeric.zfl", settings: { foreground: "#79C0FF" } },
  { scope: "string.quoted.double.zfl", settings: { foreground: "#F0A868" } },
  { scope: "entity.name.function.zfl", settings: { foreground: "#4FD1C5" } },
];

const withZfl = (base: any, name: string) => ({ ...base, name, tokenColors: [...(base.tokenColors || []), ...zflRules] });

export default defineShikiSetup(() => ({
  themes: {
    light: withZfl(vitesseLight, "arcadia-light"),
    dark: withZfl(vitesseDark, "arcadia-dark"),
  },
  langs: ["java", "kotlin", "typescript", "js", "json", "yaml", "bash", "md", "mermaid", zfl as any, tla as any],
  transformers: [
    {
      name: "arcadia:zfl-dark-bg",
      pre(node) {
        const lang = (this.options as any).lang;
        if (lang === "zfl" || lang === "zdl") this.addClassToHast(node, "zfl-code");
        if (lang === "yaml" || lang === "yml") this.addClassToHast(node, "dark-code");
      },
    },
  ],
}));
