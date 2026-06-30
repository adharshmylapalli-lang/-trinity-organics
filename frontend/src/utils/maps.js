/**
 * Shared utility functions for Google Maps URLs and address extraction.
 */

/**
 * Converts any Google Maps URL (standard link, place link, coordinates, or iframe embed)
 * into a valid Google Maps embed URL, or returns the input if it's already an embed link.
 * If a standard link or place name is provided, it formats it as:
 * https://maps.google.com/maps?q=<QUERY>&t=&z=15&ie=UTF8&iwloc=&output=embed
 *
 * @param {string} inputUrl - The raw input Maps URL, place name, or iframe string.
 * @returns {string} The formatted embed URL.
 */
export function convertMapsUrl(inputUrl) {
  if (!inputUrl) return '';
  let url = inputUrl.trim();

  // 1. If it contains an iframe tag, extract the src attribute
  if (url.includes('<iframe')) {
    const match = url.match(/src="([^"]+)"/);
    if (match && match[1]) {
      url = match[1];
    }
  }

  // 2. If it is already an embed URL, return it directly
  if (url.includes('/embed') || url.includes('pb=')) {
    return url;
  }

  // 3. Otherwise, it is a standard link or place name. Extract the query parameter
  let query = '';

  // Match /maps/place/Place+Name
  const placeMatch = url.match(/\/maps\/place\/([^/]+)/);
  if (placeMatch && placeMatch[1]) {
    query = decodeURIComponent(placeMatch[1]).replace(/\+/g, ' ');
    if (query.includes('@')) {
      query = query.split('@')[0];
    }
  } else {
    // Match q=Query
    const qMatch = url.match(/[?&]q=([^&]+)/);
    if (qMatch && qMatch[1]) {
      query = decodeURIComponent(qMatch[1]).replace(/\+/g, ' ');
    } else {
      // Match coordinates @lat,lng
      const coordsMatch = url.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
      if (coordsMatch && coordsMatch[1] && coordsMatch[2]) {
        query = `${coordsMatch[1]},${coordsMatch[2]}`;
      } else {
        // Fallback: If it is not a URL, it is a plain place name.
        // If it is a URL we didn't match, we still treat the whole URL as query.
        query = url;
      }
    }
  }

  return `https://maps.google.com/maps?q=${encodeURIComponent(query.trim())}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
}

/**
 * Returns both the redirect link URL and the embed URL.
 * Ensures the redirection link targets the standard maps pin redirection URL.
 *
 * @param {string} inputUrl - The raw input maps link or embed string.
 * @returns {{linkUrl: string, embedUrl: string}} The converted URLs.
 */
export function getMapsUrls(inputUrl) {
  if (!inputUrl) return { linkUrl: '', embedUrl: '' };

  const embedUrl = convertMapsUrl(inputUrl);
  let linkUrl = inputUrl.trim();

  // If input was iframe, clean linkUrl to be the src
  if (linkUrl.includes('<iframe')) {
    const match = linkUrl.match(/src="([^"]+)"/);
    if (match && match[1]) {
      linkUrl = match[1];
    }
  }

  // Extract query from embed URL to form a clean search/coordinates link URL
  const qMatch = embedUrl.match(/[?&]q=([^&]+)/);
  if (qMatch && qMatch[1]) {
    const query = decodeURIComponent(qMatch[1]);
    if (!query.startsWith('http://') && !query.startsWith('https://')) {
      linkUrl = `https://www.google.com/maps?q=${encodeURIComponent(query)}`;
    }
  }

  return { linkUrl, embedUrl };
}
