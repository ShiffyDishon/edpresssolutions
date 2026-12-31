# ED Press Solutions

The Estie Dishon publishing studio website is a responsive, single-page React site built with
Vite, TypeScript, and Tailwind CSS v4.

## Run locally

```bash
npm install
npm run dev
```

Create and type-check the production build with:

```bash
npm run build
```

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and deploys the site to GitHub Pages
whenever changes are pushed to `main`. In the repository's **Settings > Pages**, choose
**GitHub Actions** as the build and deployment source.

The custom domain `edpresssolutions.com` is configured in `public/CNAME`. Keep the domain
registered at GoDaddy and configure its DNS there with GitHub Pages' required records. Preserve
existing MX and TXT records used by email.

## Page content

- The **Trusted by Publishers & Authors** section combines publisher and organization logos with
  an editorial introduction to Estie's work with 150+ individual clients.
- The **Selected Work** section displays authentic portfolio images and opens project-specific
  galleries. Project details and the two category values are maintained in
  `src/data/portfolioProjects.ts`; the full older portfolio PDF remains linked from the section.
- **Client recommendations** are maintained in `src/components/Testimonial.tsx`.
- The contact form sends inquiries to `estie@edpresssolutions.com` through FormSubmit's free AJAX
  endpoint using the recipient-specific hash. FormSubmit may send a one-time activation email to
  the recipient before the first inquiry is delivered. The service receives the form fields;
  visitors are asked not to send confidential manuscript material.

## Updating content

- Add or update publisher-logo entries in the `clientOrganizations` array in
  `src/components/ClientOrganizations.tsx`. Keep logo image files in
  `public/images/client-logos/`. Only add an organization name when it has been verified; entries
  without a name use neutral alt text.
- Portfolio images are in `public/images/portfolio/`. Add verified project details and image paths
  in `src/data/portfolioProjects.ts`. Use a real cover when available; projects without one use
  their supplied interior sample as the card image. Preserve each source image's proportions.
- Keep recommendations and their attributions in `src/components/Testimonial.tsx` faithful to
  their supplied wording.
- The inquiry endpoint is defined in `src/components/Contact.tsx`. Keep the destination address in
  sync with the public contact email when changing it.

## Main project files

- `src/App.tsx` assembles the page sections.
- `src/components/` contains the site sections and navigation.
- `src/index.css` contains the shared design system and responsive section styling.
- `public/images/` contains the brand mark, client logos, and portfolio sample images.
