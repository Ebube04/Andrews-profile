# Andrew's profile

The portfolio site of **Andrew Onyegbule**, a product designer in Lagos, Nigeria. I design products for riders,
recruiters and small businesses across Nigeria, and I build what I design.

## Projects

| Project | What it is | Where |
|---|---|---|
| **Meterz** | Ride booking with loyalty points: rider app, CSO web portal, driver app | [Case study](work/meterz.html) |
| **Kandid** | AI-assisted CV screening for Nigerian HR teams | [Case study](work/kandid.html) |
| **ReLeaf** | Recycling pickup you can book in under three minutes | [Case study](work/releaf.html) |
| **VenueSpot** | Finding and booking event venues | [Case study](work/venuespot.html) · [Figma](https://www.figma.com/design/RW2h2LKfhlMa3vpTw3lVlC/My-Portfolio?node-id=15-448) |
| **Help & Support System** | Support tickets from request to resolved (early stage) | [Case study](work/help-support.html) · [Figma](https://www.figma.com/design/HnJgHGDPduTRRgrN09NmjB/Andrew-s-Portfolio?node-id=2408-5913) |
| **Quarters** | Company asset management: who has which laptop, stock, history and issue reports | [Case study](work/quarters.html) · [Figma](https://www.figma.com/design/HnJgHGDPduTRRgrN09NmjB/Andrew-s-Portfolio?node-id=0-1) |
| **ErrandFlow** | A daily planner for errands and routes across the city | [Case study](work/errandflow.html) · [Figma](https://www.figma.com/design/HnJgHGDPduTRRgrN09NmjB/Andrew-s-Portfolio?node-id=3034-3848) |

## How it's built

Plain HTML, CSS and a little JavaScript. No build step and no dependencies, so it opens anywhere and hosts free.
The style rules the site follows are written down in [TASTE.md](TASTE.md).

```
├── index.html            Homepage: hero, case study cards, About, Contact
├── work/                 One page per case study (Meterz, Kandid, ReLeaf, VenueSpot, ErrandFlow, Help & Support, Quarters)
├── 404.html              Sends lost visitors home
├── css/site.css          All styles; design tokens and project colours at the top
├── js/site.js            Fade-ups on scroll (off with "reduce motion"), back-to-top, footer year
├── images/               Screenshots per project, plus my photo
├── TASTE.md              The design rules the site follows
└── serve.js              Local preview server
```

## Run it locally

You need [Node.js](https://nodejs.org). From this folder:

```
node serve.js
```

Then open http://localhost:8080.

## Before launch

1. **Contact links.** Email and phone are done. Still to do: replace `https://www.linkedin.com/in/your-profile` in every `.html` file.
2. **CV.** Done: `cv/Andrew-Onyegbule-CV.pdf`. The menu link opens it; the "Download resume" button saves it. To update it, replace that file and keep the name.
3. **"To fill in" boxes.** Search for `class="todo"`. Each dashed box is something only I know (research, quotes,
   timelines, results). Replace it with real content or delete it. Never ship invented research.
4. **Check** every link, test on a real Android phone, and run Lighthouse in Chrome.

## Hosting

Free on Netlify (drag this folder onto https://app.netlify.com/drop) or GitHub Pages. Netlify uses `404.html` automatically.

© Andrew Onyegbule. The designs and images are mine; please don't reuse them without asking.
