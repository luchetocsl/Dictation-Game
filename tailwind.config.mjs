import { neutral } from "tailwindcss/colors";

export default {
	content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
	theme: {
		container: {
			center: true,
			padding: "2rem",
			screens: {
				"2xl": "1400px",
			},
		},
		extend: {
			keyframes: {
				wobble: {
					"0%": { transform: "scale(1)" },
					"50%": { transform: "scale(1.05)" },
					"100%": { transform: "scale(1)" },
				},
				"wobble-active": {
					"0%": { transform: "scale(1)", opacity: "0.3" },
					"50%": { transform: "scale(1.2)", opacity: "0.1" },
					"100%": { transform: "scale(1)", opacity: "0.3" },
				},
			},
			animation: {
				wobble: "wobble 2s ease-in-out infinite",
				"wobble-active": "wobble-active 1s ease-in-out infinite",
			},
			colors: {
				primary: neutral[800],
				"primary-foreground": neutral[100],
				secondary: neutral[100],
				"secondary-foreground": neutral[800],
				muted: neutral[200],
				"muted-foreground": neutral[600],
				accent: neutral[300],
				"accent-foreground": neutral[800],
				destructive: "#ef4444", // Tailwind red-500
				"destructive-foreground": neutral[100],
				border: neutral[200],
				input: neutral[200],
				ring: neutral[300],
				background: neutral[50],
				foreground: neutral[800],
				card: neutral[100],
				"card-foreground": neutral[800],
				popover: neutral[100],
				"popover-foreground": neutral[800],
			},
		},
	},
	darkMode: "class",
};
