# PontLook Brand and Design Tokens

## Logo

Use the 9-node Signal Orange mark. Five satellite nodes represent disconnected buyers/providers. Four bridged core nodes represent PontLook's structured connection role.

```xml
<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
  <circle cx="100" cy="30" r="14" fill="#FF5500"/>
  <circle cx="56" cy="68" r="14" fill="#FF5500"/>
  <circle cx="144" cy="68" r="14" fill="#FF5500"/>
  <circle cx="22" cy="108" r="14" fill="#FF5500"/>
  <circle cx="100" cy="175" r="14" fill="#FF5500"/>
  <path d="M 48 134 L 92 94 M 106 94 L 136 134 M 148 134 L 176 98" stroke="#FF5500" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="54" cy="138" r="22" fill="#FF5500"/>
  <circle cx="99" cy="96" r="22" fill="#FF5500"/>
  <circle cx="140" cy="138" r="21" fill="#FF5500"/>
  <circle cx="175" cy="96" r="21" fill="#FF5500"/>
</svg>
```

## Palette

- Signal Orange: `#FF5500`
- Primary Royal Cobalt: `#2451BF` / `#0052FF`
- Secondary Blues: `#3D7BFF` / `#7FB8FF`
- Pitch Obsidian: `#020617`
- Deep Slate: `#0F172A`
- Warm Off-White: `#FAFAFA` / `#F8FAFC`
- Light Hairline: `#E2E8F0`
- Dark Hairline: `#1E293B`

Orange is an action and emphasis color, not a background wash. Use one accent per view. On dark surfaces, preserve white/silver text and sparse orange highlights.

## Typography

- English headings: Poppins or Inter, 600-800 weight, tight tracking.
- English body: Inter, 400-500 weight.
- Arabic: Cairo across headings and body with RTL.
- Labels, numbers, and regulator badges: JetBrains Mono, 10-13 px, uppercase as appropriate.

## Voice

Use five pillars:

1. Evidence over hype
2. Already-done tense in direct sales messaging
3. Diamond, not the dig
4. Direct and economical language
5. Culturally fluent English/Arabic and GCC timing awareness

Core phrases:

- "Stop chasing companies. Start talking to companies that already need training."
- "The Diamond, Not the Dig."
- "#NoRetainerNoRisk"

Do not treat these as mandatory claims in pages unless the approved copy and context support them.

## Layout

- Editorial light sections and dense dark sections
- Intentional asymmetry, roughly 0.85/1.15 or 0.8/1.2
- 1120-1200 px content max width
- 24 px minimum gutter
- 80-112 px section rhythm
- 1 px hairline borders
- Pill CTAs and restrained card radii
- Mobile checks at 320, 360, 390, 768, 900, 1024, 1280, and 1440 px

## RTL

- Set `dir="rtl"` for Arabic pages.
- Use logical CSS properties: `inset-inline-*`, `margin-inline-*`, `padding-inline-*`, `border-inline-*`.
- Mirror arrows and directional icons.
- Do not mirror logos or media controls.
- Use Cairo for DOM and canvas text.
- Preserve Western digits for prices and metrics unless the source explicitly requires otherwise.
