---
name: linkedin-portfolio-redesign
description: "Use when redesigning or updating a portfolio from LinkedIn profile information. Handles profile research, Angular and Node content gathering, responsive professional UI implementation, content accuracy checks, build validation, and browser review."
argument-hint: "Optional: LinkedIn profile URL and desired portfolio sections"
user-invocable: true
---

# LinkedIn Portfolio Redesign

Use this skill for portfolio projects that should be updated from a person's LinkedIn profile and presented as a polished Angular and Node.js professional portfolio.

## Goals

- Produce a credible, professional portfolio that reflects the person's actual experience.
- Clearly highlight Angular, Node.js, TypeScript, frontend architecture, APIs, testing, and other relevant skills.
- Preserve factual accuracy and never invent employers, roles, dates, metrics, certifications, or projects.
- Keep the implementation accessible, responsive, maintainable, and easy to deploy.

## Workflow

### 1. Establish sources and permissions

Ask for a LinkedIn profile URL when it is not provided. Accept pasted LinkedIn text as an alternative.

Do not claim to read private profile data. Verify what is publicly available. If LinkedIn requires sign-in or blocks automated access:

1. Tell the user the profile cannot be read automatically.
2. Ask the user to paste or upload:
   - Profile headline and summary
   - Work experience with dates and descriptions
   - Education and certifications
   - Skills and endorsements
   - Projects, publications, or volunteering
   - Preferred links, email, GitHub, or resume

### 2. Audit the existing project

Read the project structure, Angular configuration, routing, components, styles, package dependencies, and build scripts. Identify:

- Framework version and standalone component usage
- SSR and prerender configuration
- Existing routes and navigation
- Reusable components and styling conventions
- Static assets and deployment paths
- Backend or API code that actually exists

### 3. Extract and organize portfolio content

Create a source-backed content outline:

- Hero: name, role, headline, location, and concise value proposition
- About: verified summary and career focus
- Experience: roles, organizations, dates, responsibilities, and achievements
- Skills: grouped by frontend, backend, database, cloud, testing, and tooling
- Projects: only confirmed projects or clearly marked portfolio demonstrations
- Education and certifications
- Contact and social links

Separate verified LinkedIn data from user-provided copy. If data is missing or ambiguous, mark it for confirmation instead of guessing.

### 4. Choose the information architecture

Prefer a responsive single-page portfolio with section navigation when it matches the existing Angular app. Use routing if separate pages improve the design or user asks for it.

Use clear navigation for:

- Home
- About
- Profile or Skills
- Experience
- Projects
- Contact

Avoid placeholders such as "Lorem ipsum," "Coming soon," or unverified sample jobs.

### 5. Implement a professional Angular UI

Before editing, inspect existing components and styles. Reuse established patterns when possible.

Follow these design rules:

- Modern portfolio aesthetic with strong typography and restrained color
- Subtle gradients, borders, shadows, and motion; no visual clutter
- Responsive grid and flexible sections for mobile, tablet, and desktop
- Semantic headings and a clear visual hierarchy
- Accessible contrast, keyboard focus, labels, alt text, and reduced-motion support
- Sticky or compact navigation where appropriate
- Current Angular and Node-oriented skill presentation
- No library unless it is already present or necessary for the design
- Preserve the project's current deployment and base-href behavior

Use Angular standalone components and template syntax appropriate to the installed Angular version.

### 6. Add backend capability only when necessary

The portfolio should remain static unless the user asks for server behavior or dynamic data.

If contact functionality is required, prefer an existing provider or a clearly explained integration. Do not add fake form submission behavior or expose secrets. For actual Node/Express work:

- Validate and sanitize input
- Configure CORS deliberately
- Use environment variables for secrets
- Add rate limiting and a spam-prevention approach for public forms
- Define errors and health checks
- Add tests for endpoints

### 7. Validate the work

Run relevant checks:

- `npm run build`
- `npm test` if tests are configured
- Start the app and inspect desktop and mobile layouts
- Test navigation and fallback routes
- Verify linked URLs and asset paths
- Review accessibility basics and console output
- Confirm production/base-href behavior if using GitHub Pages or SSR

Fix build or validation errors related to the change before completion.

### 8. Report changes clearly

Summarize:

- Source information used
- Assumptions or missing profile details
- Components and sections updated
- Dependencies added, if any
- Verified build/test status
- Remaining items that require profile details or user confirmation
