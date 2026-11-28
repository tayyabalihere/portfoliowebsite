# Personal software engineering portfolio

A responsive, single-page portfolio using the reference palette: `#FF6D29`, `#453027`, `#161316`, `#BABABA`, and `#FFFFFF`.

## Run locally

No build or package installation is required. Open `index.html` directly, or serve this directory:

```sh
python -m http.server 4173 --bind 127.0.0.1
```

Visit http://127.0.0.1:4173.

## Personalize

- Edit `content.js` for the personal profile, skills, three project slots, professional links, email, resume URL, and exploration content.
- Replace the contextual draft paragraphs in `index.html` with accurate education, experience, services, credentials, availability, recommendations, and media.
- Add a genuine portrait and project screenshots when available. Current monogram and CSS project artwork are illustrative, not project evidence.
- Add a current CV PDF and set `resume` to its relative URL (for example `assets/resume.pdf`).
- Project case study descriptions are in `content.js`. Fill them with the role, process, choices, challenges, and outcomes of one real featured project.
- Add actual screenshots and captions to the project details rendering and gallery when provided. `screenshots` is reserved for that next content integration.
- Update document metadata and remove draft labels only when genuine material is complete.
- Leave unavailable links as `null`; the UI will explain missing content instead of publishing fake links.

Project filters, accessible native project dialogs, mobile navigation, section navigation, and disclosure panels work without dependencies. Resume/contact controls explain their pending status until configured. Contact uses the document's permitted mailto option; no backend or message submission is simulated.

## Requirement coverage

See `REQUIREMENTS.md` for the complete mapping of all 28 PDF content points and remaining launch requirements. A styled content slot does **not** satisfy a requirement for genuine evidence. Three actual projects, at least one real case study, current CV, and functional contact information are needed before submission.

## Publish when content is complete

1. Create a public GitHub repository and push the full source and this README.
2. Import the repository through Vercel or Netlify's Git integration.
3. Use no build command and publish the repository root. `netlify.toml` provides the Netlify configuration.
4. Verify the deployment reflects the latest commit.
5. Test the repository and website URLs in an incognito window, including mobile layout, navigation, images, contact, project links, and CV.
6. Submit both public URLs according to the instructor's deadline.

No repository, hosting account, or public deployment has been created for this draft.

## Assets & attribution

Original CSS illustrations and layout. Palette inspired by the user-supplied Arounda branding reference. Do not reuse the agency's name, contact information, or branding as personal credentials. DM Sans and Manrope are loaded from Google Fonts; system sans-serif fallbacks keep the site usable offline. Neue Montreal is not bundled because no licensed font file was supplied.

## Portrait and hero update

The landing section uses the user-provided portrait of Tayyab Ali with its background removed using the built-in ImageGen tool. The original user photograph is preserved outside the project. `assets/tayyab-portrait.png` is the transparent website asset. The earlier generated 3D illustration is retained as an unused design asset. The landing page follows the user-provided rounded dark/orange composition with a Software Engineer headline.

Latest landing revision uses the exact second attached cutout, copied without edits to `assets/tayyab-hero-cutout.png`. Reference composition styles are isolated in `landing.css`; original decorative glass bolts are in `assets/glass-bolt.svg`. All seven main single-page content sections remain intact.

## Final local handoff

The page ends with a responsive footer after Beyond the Projects. It includes the supplied logo, section navigation, GitHub profile, Symmetric Code link, copyright, and back-to-top control. Empty contact/testimonial panels were replaced by this footer. CV and email actions remain hidden until real data is supplied.

Final checks: JavaScript syntax; local asset/certificate links; unique HTML IDs; section anchors; mobile footer rendering; navigation and Second Spark dialog; three course certificates; no observed browser console errors.

Remaining content before course submission: current CV and professional email, confirmed skill profile, real featured case-study implementation/role/outcome details, and any leadership details. Public portfolio source repository and Git-connected Vercel/Netlify deployment have not been created. The standalone gallery section was removed at the user's request; project media remains in project dialogs.
