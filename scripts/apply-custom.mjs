import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const profilePath = path.join(root, 'custom', 'profile.json');
const profile = JSON.parse(fs.readFileSync(profilePath, 'utf8'));

if (!profile.userName || !profile.profileImage) {
  throw new Error('custom/profile.json must contain userName and profileImage');
}
if (!Array.isArray(profile.site) || !Array.isArray(profile.links)) {
  throw new Error('custom/profile.json must contain site[] and links[]');
}

const env = {
  VITE_TITLE: profile.title,
  VITE_KEYWORDS: profile.keywords,
  VITE_DESCRIPTION: profile.description,
  VITE_APP_USER_NAME: profile.userName,
  VITE_APP_FOOTER_NAME: profile.footerName ?? profile.userName,
  VITE_APP_FOOTER_YEAR: profile.footerYear ?? '2026',
  VITE_APP_FOOTER_LINK: profile.footerLink ?? 'https://54875644.xyz/?54875644',
  VITE_APP_ALT_NAME: profile.altName ?? '',
  VITE_APP_ALT_PROFILE_IMAGE_URL: profile.altProfileImage ?? '',
  VITE_APP_ALT_FAVICON: profile.altFavicon ?? '',
  VITE_APP_ALT_TITLE: profile.altTitle ?? '',
  VITE_APP_ALT_KEYWORDS: profile.altKeywords ?? '',
  VITE_APP_ALT_DESCRIPTION: profile.altDescription ?? '',
  VITE_APP_ALT_FOOTER_NAME: profile.altFooterName ?? profile.userName,
  VITE_APP_ALT_FOOTER_LINK: profile.altFooterLink ?? 'https://54875644.xyz',
  VITE_APP_PROFILE_IMAGE_URL: profile.profileImage,
  VITE_FAVICON: profile.favicon ?? profile.profileImage,
  VITE_APP_ICP_NUMBER: profile.icp ?? '',
  VITE_APP_POLICE_NUMBER: profile.police ?? '',
  // Do not send this site's traffic to the upstream project's Umami instance.
  VITE_UMAMI_SCRIPT: '/noop.js',
  VITE_UMAMI_WEBSITE_ID: ''
};

const quote = (value) => '"' + String(value)
  .replaceAll('\\', '\\\\')
  .replaceAll('"', '\\"')
  .replaceAll('\n', '\\n') + '"';

const lines = Object.entries(env).map(([key, value]) => `${key} = ${quote(value)}`);
fs.writeFileSync(path.join(root, '.env.local'), lines.join('\n') + '\n');

fs.writeFileSync(
  path.join(root, 'src', 'config', 'site.json'),
  JSON.stringify(profile.site, null, 2) + '\n'
);
fs.writeFileSync(
  path.join(root, 'src', 'config', 'links.json'),
  JSON.stringify(profile.links, null, 2) + '\n'
);

console.log(`Applied custom profile for ${profile.userName}`);
console.log(`Avatar: ${profile.profileImage}`);
