@tailwind base;
@tailwind components;
@tailwind utilities;

/* ----------------------------------------------------------- */
/* DEFINITIONS LAYER (CSS Variables) */
/* ----------------------------------------------------------- */
@layer base {

  /* **LIGHT THEME DEFAULTS** */
  :root {
    --background: 210 30% 98%;
    --foreground: 220 40% 10%;

    --card: 0 0% 100%;
    --card-foreground: 220 40% 10%;
    --popover: 0 0% 100%;
    --popover-foreground: 220 40% 10%;

    /* UPDATED: #00646e (Deep Teal) */
    --primary: 185 100% 22%;
    --primary-foreground: 210 40% 98%;
    /* Light text for contrast */

    /* UPDATED: #52bbc0 (Bright Teal) */
    --secondary: 183 47% 54%;
    --secondary-foreground: 220 40% 10%;
    /* Dark text for contrast on lighter teal */

    --muted: 220 30% 95%;
    --muted-foreground: 220 15% 40%;

    /* Accent using the brighter teal */
    --accent: 183 47% 54%;
    --accent-foreground: 220 40% 10%;

    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;

    --border: 220 20% 88%;
    --input: 220 20% 88%;

    /* Ring matches the brighter secondary color for focus visibility */
    --ring: 183 47% 54%;

    --radius: 0.75rem;

    /* Shadows */
    --shadow-medium: 0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
    --shadow-strong: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);

    /* Glow updated to Teal */
    --shadow-glow: 0 0 15px rgba(82, 187, 192, 0.3);

    /* Gradients updated to new colors */
    --gradient-primary: linear-gradient(135deg, hsl(185 100% 22%) 0%, hsl(183 47% 54%) 100%);
    --gradient-accent: linear-gradient(135deg, hsl(183 47% 54%) 0%, hsl(185 60% 35%) 100%);
  }

  /* **DARK THEME OVERRIDES** */
  .dark {
    --background: 220 40% 8%;
    --foreground: 210 40% 98%;
    --card: 220 35% 12%;
    --card-foreground: 210 40% 98%;
    --popover: 220 35% 12%;
    --popover-foreground: 210 40% 98%;

    /* In dark mode, we often use the lighter shade as Primary for visibility, 
       but keeping Brand identity strong here. */
    --primary: 183 47% 54%;
    /* Using the lighter teal (#52bbc0) for dark mode buttons to pop */
    --primary-foreground: 220 40% 10%;

    --secondary: 185 100% 22%;
    /* Darker teal for secondary elements */
    --secondary-foreground: 210 40% 98%;

    --muted: 220 30% 15%;
    --muted-foreground: 220 15% 60%;

    --accent: 185 100% 22%;
    --accent-foreground: 210 40% 98%;

    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 40% 98%;

    --border: 220 30% 18%;
    --input: 220 30% 18%;
    --ring: 183 47% 54%;

    /* Shadows */
    --shadow-medium: 0 10px 15px -3px rgba(0, 0, 0, 0.3), 0 4px 6px -2px rgba(0, 0, 0, 0.2);
    --shadow-strong: 0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 10px 10px -5px rgba(0, 0, 0, 0.3);
    --shadow-glow: 0 0 20px rgba(82, 187, 192, 0.4);
  }
}

/* ----------------------------------------------------------- */
/* GLOBAL STYLES LAYER */
/* ----------------------------------------------------------- */

* {
  @apply border-border;
}

body {
  @apply bg-background text-foreground font-sans antialiased;
}

html {
  @apply scroll-smooth;
}