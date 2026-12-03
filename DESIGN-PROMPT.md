# Wedding Reception Invitation Website — Build Prompt

Create a short, elegant, mobile-first Indian wedding reception invitation website for **Devashish & Sneha** in a **Pastel Botanical Romance** style.

## Experience and page flow
1. Start with a full-screen, realistic envelope on a warm ivory paper-texture background. Add a blush wax seal with the `D ✦ S` monogram.
2. On **Open invitation**, animate the wax seal away, lift the envelope flap with a 3D hinge, and slide the invitation card upward from inside the envelope. Then smoothly reveal the website. Respect `prefers-reduced-motion`.
3. Hero: show the couple's supplied wedding photograph as the main portrait, names **Devashish & Sneha**, the heading **Reception Celebration**, and the date.
4. Reception details: show date, reception time and dinner time in a clean, compact layout.
5. Venue: show **Damini Lawns**, **Kondwa-Dhawade, Pune, Maharashtra, India**, with a clear **Get Directions** link using the supplied Google Maps URL.
6. Footer: a short thank-you message, couple names, date and `#DevashishWedsSneha`.

## Confirmed event content
- Couple: Devashish & Sneha
- Monogram: D ✦ S
- Hashtag: #DevashishWedsSneha
- Event: Reception Celebration
- Date: Wednesday, 09 December 2026
- Reception: 6:30 PM onwards
- Dinner: 7:30 PM onwards
- Venue: Damini Lawns
- Address: Kondwa-Dhawade, Pune, Maharashtra, India
- Google Maps: https://maps.app.goo.gl/FShWgFJngTF2Nqte7

## Visual direction
- Warm Ivory `#FAF8F2`, Soft Blush `#EBD9D8`, Dusty Rose `#C99D9B`, Sage `#A7B39F`, Muted Olive `#7E8B76`, Champagne Gold `#C6AE83`, Soft Lavender `#E5DFF0`, Warm Taupe `#82776D`, Deep Charcoal `#393630`.
- Typography: Cormorant Garamond or Playfair Display for elegant headings, Great Vibes for restrained script accents, DM Sans or Lato for body text.
- Add subtle botanical/watercolour florals, fine champagne-gold borders and a light paper texture. Keep generous whitespace and simple, readable content.
- Use gentle scroll reveals and polished transitions, not excessive animation.

## Technical requirements
- Next.js, React, TypeScript, Tailwind CSS and Framer Motion.
- Responsive on mobile, tablet and desktop; accessible buttons and links; keyboard focus states; reduced-motion support.
- Keep all event content centralised in `config/wedding.ts`.
- Use the supplied couple photo at `public/wedding-couple.jpg`; do not replace it with stock photography.
- Keep the venue directions URL exactly as supplied.
- Do not invent additional event details, RSVP links, family names or contact numbers.
- Keep the finished page concise: envelope, hero, details, venue and footer only.
