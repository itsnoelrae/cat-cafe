import CustomToaster from "./toaster";

interface ThemeColors {
  // the primary color for accentuation
  primary: string;
  // a lighter color of the primary color
  secondary: string;
  // the background color
  background: string;
  // an accent color to stick out
  accent: string;
  // the text color
  text: string;
}

export const THEMES: Record<string, ThemeColors> = {
  winter: {
    primary: "#607496",
    secondary: "#bdd4f2",
    background: "#ebeff5",
    accent: "#c2b5dc",
    text: "#515d71",
  },
  spring: {
    primary: "#b2638b",
    secondary: "#e6aecb",
    background: "#ebe5f7",
    accent: "#d5f3d7",
    text: "#8a0d6d",
  },
  summer: {
    primary: "#de9149",
    secondary: "#f0d59c",
    background: "#fff5c4",
    accent: "#d46363",
    text: "#a66b4e",
  },
  autumn: {
    primary: "#999e70",
    secondary: "#ced498",
    background: "#f3ece2",
    accent: "#e39a5b",
    text: "#8e6250",
  },
  monochrome: {
    primary: "#686a6e",
    secondary: "#d5d5d5",
    background: "#f5f6f8",
    accent: "#a8abb1",
    text: "#505253",
  },
};

export type ThemeName = keyof typeof THEMES;
export const DEFAULT_THEME: ThemeName = "winter";

export function ThemeProvider({
  theme,
  children,
}: {
  theme: ThemeName | undefined;
  children: React.ReactNode;
}) {
  const colors = THEMES[theme ?? DEFAULT_THEME];
  return (
    <div
      className="text-text contents"
      style={
        {
          "--color-primary": colors.primary,
          "--color-secondary": colors.secondary,
          "--color-background": colors.background,
          "--color-accent": colors.accent,
          "--color-text": colors.text,
        } as React.CSSProperties
      }
    >
      {children}
      <CustomToaster />
    </div>
  );
}
