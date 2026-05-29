# DMI Centre — Kenya Diabetes Management & Information Centre

Official website for the DMI Centre, a not-for-profit medical charity established in 1999 in Nairobi, Kenya. The site serves as an information hub, virtual clinic presence, and community outreach platform for diabetes management across 39 counties in Kenya.

---

## Tech Stack

| Category | Technology |
|---|---|
| Framework | React 18, Vite 6 |
| Styling | Tailwind CSS 3, Shadcn/ui, Radix UI |
| Routing | React Router DOM 6 |
| State / Data | TanStack Query (React Query) |
| Forms | React Hook Form + Zod |
| Animations | Framer Motion |
| Maps | React Leaflet |
| Charts | Recharts |
| PDF Generation | jsPDF + html2canvas |
| Payments | Stripe |
| Backend | Base44 (auth + API) |
| Type Checking | TypeScript |
| Linting | ESLint 9 |

---

## Getting Started

### Prerequisites

- Node.js v18 or higher
- npm

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env` file in the project root with the following variables:

```env
VITE_BASE44_APP_ID=your_app_id
VITE_BASE44_FUNCTIONS_VERSION=your_functions_version
VITE_BASE44_APP_BASE_URL=your_api_base_url
```

### Development

```bash
npm run dev
```

Starts the dev server at `http://localhost:5173` with hot module replacement.

### Production Build

```bash
npm run build
```

Output is placed in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

### Linting

```bash
# Check for linting issues
npm run lint

# Auto-fix linting issues
npm run lint:fix
```

### Type Checking

```bash
npm run typecheck
```

---

## Project Structure

```
src/
├── components/
│   ├── about/        # About page sections (Directors, StaffTeam, Volunteers, Achievements)
│   ├── layout/       # Header, Footer, Navigation
│   ├── shared/       # Reusable components (CTABanner, PageHero, StatsRow, WaveDivider)
│   └── ui/           # Shadcn/ui component library
├── pages/
│   ├── Home.jsx
│   ├── AboutUs.jsx
│   ├── Activities.jsx
│   ├── ActivityDetail.jsx
│   ├── AboutDiabetes.jsx
│   ├── Projects.jsx
│   ├── Tender.jsx
│   ├── Opportunities.jsx
│   └── Contact.jsx
├── hooks/            # Custom React hooks
├── lib/              # Auth context, query client, app config, utilities
├── utils/            # General utility functions
├── App.jsx           # Root component and router
├── main.jsx          # Entry point
└── index.css         # Global styles and Tailwind imports
public/               # Static assets (images, logos, robots.txt, sitemap.xml)
```

---

## Pages

| Page | Description |
|---|---|
| Home | Hero, services overview, real-time work-hours status, stats, CTA |
| About Us | Mission/vision/values (EPIC C), team, achievements, history |
| Activities | Community programs and events |
| About Diabetes | Educational content on types, prevention, and management |
| Projects | Current initiatives including CDiC (Changing Diabetes in Children) |
| Tender | Procurement and tender information |
| Opportunities | Job postings and volunteer positions |
| Contact | Contact form, office location, and hours |

---

## Key Features

- Fully responsive layout (mobile, tablet, desktop)
- Dark mode support
- SEO-optimized with Open Graph, Twitter Cards, and JSON-LD structured data
- Interactive map of DMI locations
- PDF export from page content
- Form validation with Zod schemas
- Toast notifications
- Image carousels and Framer Motion animations
- Stripe payment integration

---

## License

Private — DMI Centre. All rights reserved.
