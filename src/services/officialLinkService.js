import { OFFICIAL_RESOURCES } from '../data/helpContent.js';
import { SCHEMES } from '../data/schemes.js';

const OFFICIAL_HOSTS = new Set(
  [
    ...SCHEMES.map((scheme) => scheme.officialUrl),
    ...OFFICIAL_RESOURCES.map((resource) => resource.url),
  ].map((url) => new URL(url).hostname.toLowerCase())
);

export function isApprovedOfficialUrl(value) {
  if (typeof value !== 'string') {
    return false;
  }

  try {
    const url = new URL(value);
    return (
      url.protocol === 'https:' &&
      !url.username &&
      !url.password &&
      OFFICIAL_HOSTS.has(url.hostname.toLowerCase())
    );
  } catch {
    return false;
  }
}
