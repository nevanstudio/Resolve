# RESOLVE --- Phase 1 Product & Engineering Blueprint

**Document:** `RESOLVE_PHASE_1.md`\
**Project:** Resolve\
**Phase:** 01 --- Product foundation, visual system and frontend
experience\
**Status:** Implementation specification\
**Primary audience:** AI coding agent / frontend developer\
**Framework:** Next.js App Router + TypeScript\
**Design direction:** Experimental, futuristic, precise, warm,
accessible\
**Primary colours:** `#001621` and `#FF4103`

------------------------------------------------------------------------

## 1. Instructions to the implementation agent

You are building **Resolve**, a real product intended to help people
understand everyday problems and identify useful next steps.

Treat this document as the source of truth for Phase 1. Do not replace
the design direction with a generic SaaS template. Do not invent extra
product features that expand the phase. Make thoughtful implementation
decisions where details are not specified, but preserve the product
vision, palette, information hierarchy and interaction requirements
below.

### Required working method

1.  Inspect the existing repository before changing files.
2.  If a Next.js project already exists, preserve its working
    configuration and adapt it. Do not recreate it unnecessarily.
3.  If the repository is empty, scaffold the project using the stack in
    this document.
4.  Implement in small, testable steps. Do not generate the entire
    application in one unreviewable pass.
5.  After each major section, run lint and TypeScript checks and fix
    errors before continuing.
6.  Use reusable components and design tokens. Avoid duplicated markup
    and scattered hardcoded colours.
7.  Use **SVG icons** throughout the interface. Prefer inline SVG
    components or a consistent SVG icon library such as Lucide React,
    which renders SVG. Do not use emoji as icons.
8.  Use custom SVG artwork for abstract product illustrations where
    appropriate. Do not use emoji, random stock illustrations, or
    unrelated decorative images.
9.  Do not claim a control works if it is only a visual placeholder. For
    controls that belong to Phase 2, make their disabled or preview
    state explicit.
10. At the end, provide a concise implementation report: files
    created/changed, commands run, tests passed, known limitations and
    anything requiring human input.

### Scope boundary

Phase 1 is the **complete visual and frontend foundation**. It should
deliver a polished, responsive, navigable product website and a
convincing solver-entry experience.

Do **not** implement the production AI engine, AI model calls, user
authentication, persistent database, file uploads, billing, or account
management in this phase. Those belong to later phases. Build clean
integration boundaries so they can be added without redesigning the
application.

------------------------------------------------------------------------

## 2. Product definition

### Product name

**Resolve**

Use the lowercase wordmark `resolve.` in the interface, with the period
treated as a distinctive brand detail.

### Product promise

**Less confusion. More progress.**

Supporting statement:

> Resolve helps people make sense of everyday problems and turn
> uncertainty into practical next steps.

### What Resolve is

Resolve is a universal problem-solving platform. People should be able
to describe a problem in natural language and receive useful guidance.
The intended product will support two complementary experiences:

-   **Instant Solve:** get an initial answer and actionable plan
    quickly.
-   **Guided Solve:** work through a problem conversationally, answering
    clarifying questions and refining the plan.

Both modes will eventually use a shared problem-solving engine. The user
should be able to move from an instant answer into a guided conversation
without losing the context of their original problem.

### Who it is for

The initial audience is broad: anyone who needs help understanding a
situation, deciding what to do next, learning a process, or breaking a
difficult task into manageable steps.

Example use cases include:

-   Understanding why a laptop or phone is behaving strangely.
-   Planning how to manage a limited budget.
-   Understanding a confusing document or instruction.
-   Writing a professional message.
-   Learning a difficult topic.
-   Planning the first steps of a small project.
-   Working through a practical everyday challenge.

Do not imply that Resolve replaces qualified medical, legal, financial
or other professional advice. The future product must handle high-stakes
topics carefully and communicate uncertainty.

------------------------------------------------------------------------

## 3. Phase 1 goals and deliverables

### Primary goals

1.  Establish a distinctive and coherent brand identity.
2.  Build a high-quality responsive public homepage.
3.  Communicate the product promise within seconds.
4.  Make the two solving modes understandable.
5.  Create a polished problem-entry surface that clearly previews the
    future workflow.
6.  Establish reusable design tokens and UI primitives.
7.  Create maintainable routes and component boundaries for later
    phases.
8.  Meet accessibility, performance and basic SEO expectations.

### Deliverables

-   A working Next.js application.
-   A complete Resolve design system.
-   Responsive marketing homepage.
-   Header and navigation.
-   Hero section with problem-input composition.
-   Instant Solve and Guided Solve mode cards.
-   Problem category section.
-   "How Resolve works" section.
-   Example solution / action-plan preview.
-   Trust, privacy and responsible-use messaging.
-   Footer with relevant links.
-   Responsive mobile navigation.
-   Custom SVG icon and illustration components.
-   Loading, hover, focus, disabled and reduced-motion states where
    relevant.
-   Basic route placeholders for future product destinations, if needed
    for navigation.
-   README updates with local setup and development commands.

### Explicitly out of scope

-   Real AI generation or API requests.
-   Supabase or other database integration.
-   Authentication and user sessions.
-   Real file uploads or image analysis.
-   Saving problems or solutions.
-   Billing, subscriptions or payment processing.
-   Admin dashboard.
-   Analytics integration beyond optional privacy-conscious development
    placeholders.
-   Full Discover content-management system.
-   Production chat history.

The homepage's problem-entry surface can be a designed preview. If it
accepts text in Phase 1, it must not pretend to generate a real answer.
Show a clear "Coming in the next phase" or disabled submission state
rather than faking an AI response.

------------------------------------------------------------------------

## 4. Brand identity and visual direction

### Core palette

The new palette is mandatory. Use these two colours as the brand
anchors:

  -----------------------------------------------------------------------
  Token                   Hex                     Usage
  ----------------------- ----------------------- -----------------------
  Deep ocean              `#001621`               Main background and
                                                  brand foundation

  Signal orange           `#FF4103`               Primary accent,
                                                  important actions and
                                                  highlights
  -----------------------------------------------------------------------

Build a balanced supporting palette around them. Do not make every
surface orange. Orange should be an intentional signal colour.

### Recommended supporting tokens

  Token                 Hex         Usage
  --------------------- ----------- --------------------------------
  Background            `#001621`   Main page background
  Background elevated   `#062330`   Raised sections and navigation
  Surface               `#082B39`   Cards and panels
  Surface elevated      `#0D3543`   Hovered or nested panels
  Border                `#17404D`   Subtle dividers and outlines
  Primary               `#FF4103`   Main action and brand accent
  Primary hover         `#E93800`   Hover state
  Primary soft          `#FF6A3D`   Secondary accent / glow
  Text primary          `#F4F8FA`   Main readable text
  Text secondary        `#B5C5CC`   Supporting text
  Text muted            `#78909A`   Low-emphasis metadata
  Success               `#48C99A`   Positive status
  Warning               `#F4B85C`   Caution status
  Danger                `#F07878`   Error status

Check text contrast for all combinations. Do not use muted text for
essential information. Orange text on the deep background is suitable
for accents, but large blocks of orange text should be avoided.

### Visual personality

Resolve should feel:

-   Futuristic but human.
-   Confident but not intimidating.
-   Experimental but clear.
-   Premium but not over-designed.
-   Calm and focused, with orange used as a decisive visual signal.

Avoid:

-   Generic purple AI gradients.
-   Excessive glassmorphism.
-   Random floating cards with no hierarchy.
-   Overuse of blur and glow.
-   Neon outlines on every element.
-   Excessive rounded pills.
-   Emoji illustrations.
-   Huge decorative graphics that push the actual product below the
    fold.
-   A generic chatbot layout as the entire homepage.

### Signature visual motif

Create a distinctive **Resolve Signal** motif: an abstract
circular/orbital SVG graphic representing a problem becoming clearer.

The motif can combine: - A central point or small core. - Two or three
incomplete orbital paths. - A small orange signal point. - Fine
coordinate marks or subtle radial geometry. - Optional restrained
animated orbit or pulse.

The graphic should be original, lightweight SVG and should work on the
dark ocean background. It is a brand illustration, not a fake AI
assistant avatar.

Use this motif sparingly: hero artwork, small brand accents, and perhaps
the solution-preview section.

### Typography

Use a modern, legible sans-serif family. Prefer the Geist family if
already available through the project setup, otherwise use a similarly
clean variable sans-serif. Use `next/font` for locally optimized fonts
where practical.

Typography hierarchy: - Hero headline: bold, expressive, tight
line-height; responsive size. - Section headings: clear and confident. -
Body copy: comfortable line-height, restrained line length. - Labels and
metadata: compact, high contrast, never too tiny. - Buttons: medium
weight, clear action language.

Avoid using more than two font families.

### Layout principles

-   Desktop content max-width: approximately 1200--1280px.
-   Main reading width: approximately 680--760px.
-   Header height: approximately 76--84px on desktop.
-   Use a consistent spacing scale based on 4px or 8px increments.
-   Prefer strong alignment and deliberate asymmetry over arbitrary
    decoration.
-   Give the hero generous breathing room without making the first
    screen empty.
-   Keep primary actions visible and obvious.
-   Ensure mobile layouts feel intentionally designed, not simply
    compressed desktop layouts.

------------------------------------------------------------------------

## 5. Homepage information architecture

The homepage should tell a coherent story in this order:

1.  Navigation / brand.
2.  Hero: what Resolve does and where to begin.
3.  Problem-entry surface.
4.  Two solving modes.
5.  Common problem categories.
6.  How it works.
7.  Example of a structured solution.
8.  Responsible-use / privacy reassurance.
9.  Final call to action.
10. Footer.

Do not add sections just to make the page longer. Each section must
answer a user question or move the user toward trying Resolve.

------------------------------------------------------------------------

## 6. Detailed homepage specification

### 6.1 Header and navigation

**Purpose:** establish the brand and make the product easy to navigate.

Desktop: - Left: `resolve.` wordmark with a small custom SVG Resolve
mark. - Center or right: "How it works", "Discover" (future
destination), and "About" if an About section/page exists. - Right:
"Sign in" as a quiet text or outlined action, and "Get started" as the
primary orange action if the destination exists. - Keep the header
visually light and avoid a large opaque navigation slab. - A subtle
bottom border may be used.

Mobile: - Wordmark on the left. - Menu button on the right using an SVG
icon. - Menu opens a clear panel or drawer with large tap targets. -
Menu closes on navigation and Escape. - Use accessible button labels and
keyboard focus.

Do not link to non-existent production pages without a sensible
placeholder destination. If routes are not implemented, use section
anchors or visibly marked preview links.

### 6.2 Hero section

**Purpose:** explain Resolve immediately and invite the user to describe
a problem.

Suggested headline:

> Every problem has a\
> **starting point.**

Suggested supporting copy:

> Life gets complicated. Tell us what is happening and get a clearer
> idea of what to do next.

Eyebrow label:

> YOUR PERSONAL PROBLEM-SOLVING SPACE

Composition: - Text should be the primary focus. - Add the Resolve
Signal SVG illustration as a supporting visual, not a competing hero. -
On wide desktop, experiment with a split composition: text and input on
one side, Signal artwork on the other. - On smaller screens, stack the
content and artwork carefully. - Orange should emphasize one key phrase,
small visual signal, or action---not every line.

Hero CTA should lead directly into the problem-entry area.

### 6.3 Problem-entry surface

**Purpose:** show users exactly how to begin.

The input panel should feel like a focused workspace rather than a
generic chat box.

Include: - A multi-line text area. - Placeholder: "Describe what's going
on. What are you trying to figure out?" - A subtle character hint if a
limit is implemented. - Optional attachment icon shown as a
disabled/preview control in Phase 1. - A mode selector or clear mode
cards for Instant Solve and Guided Solve. - A prominent orange action
button labelled "Find a way forward" or "Start solving". - A small note
explaining that the real solving experience is coming in Phase 2.

Phase 1 behaviour: - Text input can accept and display text. - Do not
call an AI provider. - Do not fabricate an answer. - If the submit
button is disabled, explain why with visible supporting text. - If a
clickable preview is implemented, it should open a clearly labelled
demo/preview screen, not pretend to be a real AI response.

### 6.4 Solving mode cards

Two distinct cards:

**Instant Solve** - SVG icon: spark / lightning / target-like custom
icon. - Description: "Get a practical starting answer and a clear action
plan." - Small metadata label: "QUICK GUIDANCE".

**Guided Solve** - SVG icon: conversation / branching path. -
Description: "Work through your situation with questions and clearer
next steps." - Small metadata label: "STEP BY STEP".

Use a clear selected/hover state if the cards are interactive. Do not
use orange borders on both cards at rest. Use orange to indicate
selection or primary emphasis.

### 6.5 Problem categories

Show a concise selection of common areas. Suggested initial categories:

1.  Technology
2.  Money & everyday planning
3.  Writing & communication
4.  Learning & education
5.  Work & career
6.  Home & daily life

Each category card should contain: - A consistent SVG icon. - A short
title. - One sentence explaining the type of help. - A subtle arrow or
hover affordance if it navigates.

These are entry points, not separate products. Keep labels
understandable to a broad audience.

### 6.6 "How it works" section

Use a three-step visual explanation:

**01 --- Tell us what's happening**\
Describe the situation in your own words. You do not need to know the
perfect question.

**02 --- Get clarity**\
Resolve helps break down the situation, identify useful options and
explain what matters.

**03 --- Take your next step**\
Receive a practical plan that you can work through one action at a time.

Use a connected line, numbered SVG markers or simple geometry. Avoid
generic stock illustrations.

### 6.7 Example solution preview

**Purpose:** demonstrate that Resolve produces useful structure, not
just a block of AI text.

Show a designed sample card using a clearly labelled fictional example:

Problem: \> My laptop has become really slow, and I can't afford to
replace it right now.

Example response: - **First, identify the cause.** Check which apps are
using memory and CPU. - **Free up resources.** Review startup apps and
remove unnecessary temporary files. - **Check storage.** Make sure the
system drive has enough free space. - **Decide before spending.**
Identify whether memory, storage or another component is the bottleneck.

Show: - A short summary. - Three or four action steps. - A small
progress indicator in its initial state. - A "Preview example" label.

This is static sample content in Phase 1. Never imply that this
particular example was generated live.

### 6.8 Responsible-use and privacy reassurance

Include concise, honest copy such as:

> Resolve is designed to help you understand situations and identify
> practical next steps. For high-stakes decisions, use qualified
> professional guidance.

Do not claim certifications, guaranteed accuracy, end-to-end encryption
or security features that have not been implemented and verified.

### 6.9 Final CTA

Suggested headline:

> You don't have to figure everything out at once.

Supporting copy:

> Start with what's happening. We'll help you find a useful next step.

CTA: \> Start with your problem

The CTA should scroll to the problem-entry area or route to the future
solver entry page.

### 6.10 Footer

Include: - Resolve wordmark. - Tagline. - Product links that exist. -
Privacy and terms placeholders only if those pages are actually
created. - Copyright year generated dynamically or set appropriately at
build time. - A brief responsible-use note.

Do not add fake social links or fake contact details.

------------------------------------------------------------------------

## 7. SVG icon and illustration requirements

SVG is the required visual asset format for icons and custom
illustrations.

### Icons

Use one consistent icon family. Recommended: **Lucide React**, because
its icons render as SVG and work well with React.

Requirements: - Use SVG icons, not emoji. - Keep stroke width consistent
(typically 1.75--2). - Use consistent sizes: 16, 18, 20, 24 and 32px. -
Use `currentColor` so icons inherit text colour. - Provide accessible
labels for icon-only buttons. - Decorative SVGs should use
`aria-hidden="true"` and `focusable="false"`. - Avoid mixing multiple
unrelated icon styles.

Suggested icons: - Brand / signal: custom SVG. - Instant Solve: `Zap`,
`Sparkles` or a suitable target motif. - Guided Solve: `MessageCircle`
or `MessagesSquare`. - Technology: `Laptop`. - Money: `Wallet`. -
Writing: `FileText`. - Learning: `GraduationCap` or `BookOpen`. - Work:
`BriefcaseBusiness`. - Home: `House`. - Upload preview: `Paperclip` or
`Image`. - Menu: `Menu`. - Close: `X`. - Arrow: `ArrowRight` /
`ArrowUpRight`.

Use icons that are available in the installed version. Do not invent
component exports.

### Custom SVG artwork

Create reusable SVG React components, for example:

-   `ResolveMark`
-   `ResolveSignal`
-   `OrbitDecoration`
-   `StepConnector`

Artwork requirements: - Use `viewBox` and scalable dimensions. - Prefer
simple paths and circles over complex filters. - Keep file size small. -
Use the brand colours and `currentColor` where appropriate. - Avoid
embedded raster images. - Respect reduced-motion preferences. - Do not
animate every orbital element simultaneously.

### Suggested Resolve Signal construction

-   A central small circle.
-   Two incomplete concentric rings.
-   One orange signal node on an outer ring.
-   One thin radial line.
-   Optional faint grid or coordinate points.
-   Use opacity and stroke width to establish depth.
-   Ensure the artwork remains legible at mobile sizes.

------------------------------------------------------------------------

## 8. Motion and interaction system

Motion should make the interface feel considered, not busy.

### Allowed motion

-   Header menu opening and closing.
-   Button hover and pressed states.
-   Small card elevation or border changes.
-   Hero signal node slow orbit or pulse.
-   Section content entering the viewport with a subtle fade/translate.
-   Input focus transition.
-   Smooth scrolling for anchor links.

### Motion limits

-   Prefer 150--250ms for common interface transitions.
-   Avoid large parallax effects.
-   Avoid constant movement that competes with reading.
-   Do not animate large blur layers continuously.
-   Do not use scroll-jacking.
-   Disable or reduce non-essential movement when
    `prefers-reduced-motion: reduce` is active.
-   Ensure animations do not cause layout shifts.

If using Motion, use its current React package API and keep client
components limited to interactive or animated areas. The entire homepage
does not need to become a client component.

------------------------------------------------------------------------

## 9. Responsive behaviour

Design and test at these widths:

  Device class        Reference width
  ----------------- -----------------
  Small mobile                  320px
  Standard mobile               375px
  Large mobile                  430px
  Tablet                        768px
  Laptop                       1024px
  Desktop                      1440px
  Wide desktop                 1920px

Requirements: - No horizontal overflow. - No clipped headlines. - No
tiny tap targets. - Main CTA remains easy to find. - Input panel uses
full available width with sensible padding. - Category cards change from
multi-column to single-column layouts as needed. - Navigation collapses
into an accessible mobile menu. - SVG artwork scales without
distortion. - Maintain comfortable text line lengths. - Do not hide
essential product information on mobile.

Test with browser responsive tools and at least one real mobile browser
if available.

------------------------------------------------------------------------

## 10. Accessibility requirements

Target WCAG 2.2 AA practices where practical.

-   Use semantic landmarks: `header`, `nav`, `main`, `section`,
    `footer`.
-   Maintain logical heading order.
-   Use buttons for actions and links for navigation.
-   Every form control needs a visible or programmatic label.
-   Do not rely on colour alone to communicate state.
-   Ensure keyboard access to navigation and interactive controls.
-   Provide visible focus indicators.
-   Ensure icon-only controls have accessible names.
-   Use sufficient contrast for text and interactive controls.
-   Respect reduced-motion preferences.
-   Keep focus management sensible when mobile navigation opens.
-   Ensure disabled controls are actually disabled and clearly
    explained.

------------------------------------------------------------------------

## 11. SEO and metadata

Set appropriate metadata in the Next.js App Router.

Suggested: - **Title:** `Resolve — Less confusion. More progress.` -
**Description:**
`Make sense of everyday problems and find practical next steps with Resolve.` -
Set a consistent theme colour using the deep ocean brand colour. - Add
Open Graph title, description and a placeholder image only if a real
image asset is created. - Use a favicon / app icon based on the Resolve
Mark SVG. - Use descriptive page headings and meaningful link text. -
Avoid keyword stuffing.

Do not create false review, rating or structured business data.

------------------------------------------------------------------------

## 12. Recommended project structure

Use the existing project structure if it is already established. If
starting from a clean Next.js App Router project with `src/`, use a
structure similar to:

``` text
resolve/
├── public/
│   ├── icons/
│   │   └── resolve-mark.svg
│   └── images/
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── (marketing)/
│   ├── components/
│   │   ├── brand/
│   │   │   ├── resolve-mark.tsx
│   │   │   └── resolve-signal.tsx
│   │   ├── layout/
│   │   │   ├── site-header.tsx
│   │   │   ├── mobile-navigation.tsx
│   │   │   └── site-footer.tsx
│   │   ├── home/
│   │   │   ├── hero-section.tsx
│   │   │   ├── problem-input-preview.tsx
│   │   │   ├── solving-modes.tsx
│   │   │   ├── category-grid.tsx
│   │   │   ├── how-it-works.tsx
│   │   │   ├── solution-preview.tsx
│   │   │   ├── responsible-use.tsx
│   │   │   └── final-cta.tsx
│   │   └── ui/
│   ├── config/
│   │   └── site.ts
│   ├── lib/
│   │   ├── utils.ts
│   │   └── constants.ts
│   └── types/
├── components.json
├── package.json
└── README.md
```

Keep components focused. Avoid making one enormous `page.tsx` file.
Server components should be the default; use client components only
where interaction or browser APIs require them.

------------------------------------------------------------------------

## 13. Recommended dependencies

Inspect `package.json` first and avoid duplicate packages.

Core: - `next` - `react` - `react-dom` - `typescript` - `tailwindcss`

UI and styling: - `lucide-react` --- SVG icon components. - `clsx` ---
conditional class names. - `tailwind-merge` --- merge Tailwind utility
classes. - `class-variance-authority` --- reusable component variants,
if needed. - `shadcn/ui` --- component source generator; it is not a
replacement for understanding the generated components.

Motion: - `motion` --- only if the chosen interactions need it.

Validation: - `zod` --- useful for future forms and structured data.

Do not install Supabase, AI SDK, upload packages, charting packages or
payment libraries during Phase 1 unless there is a specific approved
requirement. They are not needed for the foundation.

------------------------------------------------------------------------

## 14. Design token implementation

Create one source of truth for brand colours and shared styling.

Example CSS variables (adapt to the installed Tailwind version and
shadcn setup):

``` css
@import "tailwindcss";

:root {
  color-scheme: dark;

  --background: #001621;
  --foreground: #F4F8FA;

  --surface: #082B39;
  --surface-elevated: #0D3543;
  --border: #17404D;

  --primary: #FF4103;
  --primary-hover: #E93800;
  --primary-soft: #FF6A3D;

  --muted: #78909A;
  --secondary-text: #B5C5CC;

  --success: #48C99A;
  --warning: #F4B85C;
  --danger: #F07878;

  --radius: 0.875rem;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  min-height: 100vh;
  background: var(--background);
  color: var(--foreground);
}
```

Map tokens into the project's Tailwind and shadcn theme configuration
using the conventions for the installed versions. Do not assume an older
Tailwind configuration format if the project uses a newer CSS-first
setup.

Avoid hardcoding hex values inside individual page components.
Components should consume tokens or semantic utility classes.

------------------------------------------------------------------------

## 15. Quality and performance requirements

-   Use Next.js Server Components by default.
-   Avoid turning the full page into a client component.
-   Keep custom SVG illustrations lightweight.
-   Avoid unnecessary third-party image libraries.
-   Use `next/image` for raster images if any are genuinely needed.
-   Prefer CSS for simple transitions.
-   Avoid large video backgrounds.
-   Avoid excessive blur and filter effects.
-   Prevent layout shift by defining image and artwork dimensions.
-   Keep the dependency list lean.
-   Use semantic HTML and accessible controls.
-   Check the browser console for errors and warnings.
-   Ensure no broken routes or missing assets.
-   Avoid placeholder links that lead nowhere without explanation.

Target a strong Lighthouse result, but do not compromise usability to
chase a score. Aim for good Core Web Vitals and fast initial rendering.

------------------------------------------------------------------------

## 16. Implementation sequence

Complete the work in this order. Do not skip ahead.

### Task 1 --- Repository inspection and setup

-   Inspect repository and current Next.js version.
-   Check scripts, dependencies, Tailwind configuration and existing
    assets.
-   Confirm Node version.
-   Preserve working project setup.
-   Report any blockers before destructive changes.

### Task 2 --- Design tokens and typography

-   Establish palette and semantic tokens.
-   Configure font loading.
-   Set global background, text and selection styles.
-   Verify all text and surface combinations for contrast.
-   Confirm the palette is used consistently.

### Task 3 --- Brand SVGs

-   Create Resolve Mark.
-   Create Resolve Signal illustration.
-   Create small reusable SVG decorations.
-   Verify scalable rendering and accessible treatment.

### Task 4 --- Shared layout

-   Build responsive site header.
-   Build accessible mobile navigation.
-   Build footer.
-   Establish shared content containers and spacing utilities.

### Task 5 --- Hero and problem-entry preview

-   Build headline and supporting copy.
-   Add the Resolve Signal artwork.
-   Build the text-entry visual.
-   Add the two mode cards.
-   Make preview-only functionality explicit.

### Task 6 --- Homepage content sections

-   Category grid.
-   How it works.
-   Example solution preview.
-   Responsible-use statement.
-   Final CTA.

### Task 7 --- Responsive refinement

-   Test all reference widths.
-   Fix overflow and typography issues.
-   Verify menu behaviour and touch target sizes.
-   Check artwork placement on mobile.

### Task 8 --- Accessibility, SEO and quality

-   Add metadata and icon.
-   Check heading hierarchy and landmarks.
-   Test keyboard navigation.
-   Test reduced motion.
-   Run lint, TypeScript and production build.
-   Fix all errors and important warnings.

### Task 9 --- Final review

-   Compare the result against this specification.
-   Remove dead code and unused dependencies.
-   Confirm all links and buttons behave honestly.
-   Provide a completion report and screenshots if the environment
    supports them.

------------------------------------------------------------------------

## 17. Phase 1 acceptance checklist

Phase 1 is complete only when all required items below are satisfied.

### Product and brand

-   [ ] Product name and promise are clear.
-   [ ] Palette uses `#001621` and `#FF4103` as the brand anchors.
-   [ ] Supporting colours are consistent and accessible.
-   [ ] Resolve wordmark and custom SVG mark exist.
-   [ ] No emoji are used as interface icons.

### Homepage

-   [ ] Responsive header and mobile navigation.
-   [ ] Clear hero headline and supporting copy.
-   [ ] Resolve Signal SVG artwork.
-   [ ] Problem-entry visual with honest Phase 1 behaviour.
-   [ ] Instant Solve and Guided Solve explanations.
-   [ ] Common problem categories.
-   [ ] Three-step "How it works" section.
-   [ ] Static example solution preview labelled as an example.
-   [ ] Responsible-use statement.
-   [ ] Final CTA and footer.

### Engineering

-   [ ] Components are separated by responsibility.
-   [ ] Server Components are used by default.
-   [ ] Client components are limited to necessary interactions.
-   [ ] Design tokens are centralized.
-   [ ] SVG icons and illustrations scale correctly.
-   [ ] No unnecessary dependencies.
-   [ ] No secrets or API keys in client code.
-   [ ] No fake AI functionality.

### Quality

-   [ ] No horizontal overflow at 320px and above.
-   [ ] Desktop, tablet and mobile layouts reviewed.
-   [ ] Keyboard navigation works.
-   [ ] Visible focus states exist.
-   [ ] Reduced-motion preference is respected.
-   [ ] Metadata is configured.
-   [ ] No broken links or console errors.
-   [ ] Lint passes.
-   [ ] TypeScript checks pass.
-   [ ] Production build passes.

------------------------------------------------------------------------

## 18. Phase 1 handoff report format

At completion, report:

1.  **What was built** --- summarize the delivered pages and components.
2.  **Files created or modified** --- list important paths.
3.  **Dependencies** --- list packages added and why.
4.  **Visual system** --- confirm palette, typography, SVG icon and
    illustration implementation.
5.  **Responsive testing** --- list viewport widths tested.
6.  **Accessibility** --- summarize keyboard, focus, contrast and
    reduced-motion checks.
7.  **Commands executed** --- lint, typecheck and build results.
8.  **Known limitations** --- especially the features intentionally
    deferred to Phase 2.
9.  **Recommended next step** --- prepare the solver interface and its
    real interaction states in Phase 2.

------------------------------------------------------------------------

## 19. Future-phase integration contracts

Phase 1 must not implement these systems, but the frontend should not
make them difficult to add.

### Phase 2 --- Solver interface

-   Problem submission and mode selection.
-   Input validation.
-   Attachment UI and eventual upload handling.
-   Loading, error and empty states.
-   Solution workspace shell.
-   Responsive conversation layout.

### Phase 3 --- AI engine

-   Provider abstraction.
-   Instant and guided solving.
-   Clarifying questions.
-   Structured output validation.
-   Safety checks and usage limits.
-   Follow-up conversation context.
-   Transition between modes without losing problem context.

### Phase 4 --- Accounts and persistence

-   Supabase authentication.
-   User profiles.
-   Problems, solutions, steps and messages.
-   Row Level Security.
-   Saved solutions and history.

### Phase 5 --- Discover and personalization

-   Curated guides.
-   Search and categories.
-   User preferences.
-   Relevant recommendations.

### Phase 6 --- Production readiness

-   Monitoring and analytics with appropriate privacy.
-   Rate limiting and abuse prevention.
-   Deployment configuration.
-   Security review.
-   User testing and iteration.

------------------------------------------------------------------------

## 20. Final instruction

Build Resolve with care. The first screen should make a person feel that
they have found a calm, capable place to begin solving something---not
that they have opened another generic AI chatbot.

The design should be distinctive because of its composition, typography,
SVG identity, thoughtful interactions and disciplined use of colour. The
product should feel useful before it feels flashy.

**Resolve. Less confusion. More progress.**
