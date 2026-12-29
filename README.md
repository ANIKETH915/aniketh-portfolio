# Aniketh M. Shringeshwar

**Java Full Stack Developer from Dombivli, India**

This is the code of my portfolio site. It has my projects, internships, skills, certificates and resume in one place.

[**Open the site**](https://aniketh-portfolio-alpha.vercel.app) · [LinkedIn](https://www.linkedin.com/in/aniketh-shringeshwar123/) · [GitHub](https://github.com/ANIKETH915) · [Resume (PDF)](public/resume/Aniketh_M_Shringeshwar_Resume.pdf)

![Home page of the portfolio](.github/preview.webp)

## Projects on the site

Each one has its own page with screenshots, how it works, and the problems I ran into. Six of them also have a video of about two minutes.

| Project | What it is | Built with | Links |
| --- | --- | --- | --- |
| **Virtual Banking System** | Practice bank with transfers, PIN and a virtual card | Spring Boot, PostgreSQL, JavaScript | [Demo](https://virtual-banking-system-beta.vercel.app/) · [Code](https://github.com/ANIKETH915/virtual_banking_system) |
| **TradeFlow** | Practice stock trading with virtual cash | Spring Boot, React, PostgreSQL, WebSocket | [Demo](https://tradeflow-hazel-seven.vercel.app/) · [Code](https://github.com/ANIKETH915/tradeflow) |
| **Grand Azure** | Hotel front desk, in the browser and on the desktop | Spring Boot, React, Java Swing, PostgreSQL | [Demo](https://grand-azure-sigma.vercel.app/) · [Code](https://github.com/ANIKETH915/grand-azure) |
| **Game Forge** | Five desktop games with one account | Java Swing, Spring Boot, MySQL | Private code |
| **Student Grade Tracker** | Marks, Excel import and class results | Spring Boot, Vaadin, PostgreSQL | [Code](https://github.com/ANIKETH915/CodeAlpha_Student_grade_tracker) |
| **OcuVision AI** | Grades eye photos for diabetic retinopathy (student project, not a medical tool) | PyTorch, Flask, React | Not public yet |
| **DigiDine** | Canteen ordering with live order status | React, Node.js, Firebase | [Code](https://github.com/ANIKETH915/digidine-canteen-system) |
| **University Academic AI** | Finds repeated questions in old exam papers | FastAPI, ChromaDB, React | [Code](https://github.com/ANIKETH915/University-Academic-AI) |
| **Insurance Risk & Claim Prediction** | Driver risk score and claim check | Python, Node.js, React, MongoDB | [Demo](https://car-insurance-risk-and-claim-predicti.netlify.app) · [Code](https://github.com/ANIKETH915/Car-Insurance-Risk-and-Claim-Prediction) |
| **Agrove** (team project) | Farm diary with crop advice | React, Tailwind CSS | [Demo](https://agrove-six.vercel.app/) · [Code](https://github.com/Devendra194/Agrove1) |

## What's in the site

- A paper plane that moves along the navbar as you scroll from section to section
- A moving glass background, drawn with WebGL in a separate worker so it doesn't block scrolling
- Small things to try on some project pages, like sending the same ₹500 twice
- GitHub activity loaded live from my account
- A contact form that sends me an email
- Works on phone, tablet and laptop, with a keyboard, and with reduced motion turned on

## Built with

React 19, Vite 8, plain CSS and WebGL2. Email goes through EmailJS and the demo videos and certificate images are on Cloudinary. The icons are from Lucide and React Icons.

## Run it on your computer

You need Node.js 22.13 or newer.

```bash
git clone https://github.com/ANIKETH915/aniketh-portfolio.git
cd aniketh-portfolio
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site for development |
| `npm run build` | Makes the production files in `dist/` |
| `npm run preview` | Opens the production build |
| `npm run lint` | Checks the code |

### Contact form

The site runs without this step, only the form won't send. To turn it on, copy `.env.example` to `.env` and add your EmailJS keys:

```text
VITE_EMAILJS_SERVICE_ID
VITE_EMAILJS_TEMPLATE_ID
VITE_EMAILJS_PUBLIC_KEY
```

Add the same three as environment variables on the hosting. `.env` is ignored by Git.

## Folders

```text
public/              Portrait, fonts, resume
src/
  assets/images/     Screenshots and artwork
  components/
    background/      Glass background and the paper plane
    layout/          Navbar, footer, skyline
    sections/        One folder per section, with its own CSS
    ui/              Section heading, lazy loading, image viewer
  data/              Text and links for projects, skills, certificates, marks
  hooks/  lib/       Shared code
  pages/Home.jsx     Order of the sections
  services/          Sending the contact form
  styles/            Base styles and glass colours
```

To change a project, start with `src/data/projectsData.js`. If a demo goes offline, set its `live` to `null` and the button goes away.

## Contact

Looking for a Java developer, or have a question about a project? Write to me from the [contact section](https://aniketh-portfolio-alpha.vercel.app/#contact) or on [LinkedIn](https://www.linkedin.com/in/aniketh-shringeshwar123/).

<sub>The font is a subset of Mona Sans, under the [SIL Open Font License](public/fonts/OFL.txt).</sub>
