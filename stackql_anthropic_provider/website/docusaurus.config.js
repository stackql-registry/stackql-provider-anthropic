import {themes as prismThemes} from 'prism-react-renderer';
import { createConfig, withStructuredData } from './.shared-config/index.js';
import { providerName, providerTitle } from './provider.js';

// withStructuredData: JSON-LD via @stackql/docusaurus-plugin-structured-data
// (the shared config README, "Structured data"). The landing page's front
// matter carries softwareApplication: true (headerContent1.txt).
const config = withStructuredData(createConfig({
  providerName,
  providerTitle,
  prismThemes,
  overrides: {
    future: {
      v4: true,
      faster: true,
    },
  },
}), { providerName, providerTitle });

// Both Anthropic microsites are mastered in the stackql-provider-anthropic
// monorepo - the shared config's providerRepo derivation
// (stackql-provider-<name-sans-underscores>) doesn't apply here.
config.projectName = 'stackql-provider-anthropic';
config.presets[0][1].docs.editUrl =
  'https://github.com/stackql-registry/stackql-provider-anthropic/edit/main/stackql_anthropic_provider/website/';

// Answer engine optimisation: llms.txt / llms-full.txt and Markdown
// companion files for the docs, via @stackql/docusaurus-plugin-aeo. The
// shared config does not wire it yet; the registration follows
// stackql-deploy-rs.
config.plugins = [
  ...(config.plugins || []),
  [
    '@stackql/docusaurus-plugin-aeo',
    {
      llmsTxt: {
        header: 'The StackQL anthropic provider: SQL access to the Anthropic API - Claude inference and token counting, models, message batches, files, skills, agents, deployments, environments, sessions, memory stores, user profiles and vaults.',
        instanceSections: {
          'docusaurus-plugin-content-docs@default': { title: 'Documentation', order: 1 },
        },
      },
    },
  ],
  // The stackql-deploy template menu on resource pages, beside the Ask AI
  // button at the right of the breadcrumb row (desktop only). It provides
  // the breadcrumb row and renders the AEO plugin's Ask AI button in it, so
  // it is listed after that plugin (the build fails otherwise).
  '@stackql/docusaurus-plugin-stackql-deploy-template',
];

// Use the locally vendored registry-branded logos (STACKQL>> | REGISTRY)
// instead of the shared config's hotlinked main-site wordmark -
// self-contained assets, no cross-origin fetch. global.css swaps in the
// -mobile variants below 996px.
const registryLogo = {
  alt: 'StackQL',
  href: '/',
  src: 'img/stackql-registry-logo.svg',
  srcDark: 'img/stackql-registry-logo-white.svg',
};
config.themeConfig.navbar.logo = { ...registryLogo };
config.themeConfig.footer.logo = { ...registryLogo };

// Date-stamp every doc page ("Last updated on ..."), matching the main
// stackql.io site. The shared config ships showLastUpdateTime: false, and
// .shared-config is wiped and re-cloned on every build (vendor-config), so
// the flip must live here post-createConfig. Timestamps come from git
// history; the docs tree is committed after every regen, so pages stamp
// with their last regeneration date.
config.presets[0][1].docs.showLastUpdateTime = true;

// URL form. Keep the Docusaurus default (pages emitted as <route>/index.html)
// regardless of the shared config's trailingSlash setting, so GitHub Pages
// serves both /services/x/y and /services/x/y/. A trailingSlash: false site
// emits <route>.html instead, which returns 404 for the trailing-slash URL.
delete config.trailingSlash;

export default config;
