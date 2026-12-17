export function resolveLinkedInEmbedUrl(rawInput: string): string | null {
  const trimmed = rawInput.trim();
  if (!trimmed) return null;

  let candidate = trimmed;
  if (trimmed.toLowerCase().includes('<iframe')) {
    const match = trimmed.match(/src\s*=\s*["']([^"']+)["']/i);
    if (!match?.[1]) return null;
    candidate = match[1].trim();
  }

  const urnMatch = candidate.match(/^(urn:li:(?:share|activity|ugcPost):[A-Za-z0-9_-]+)$/i);
  if (urnMatch) {
    return `https://www.linkedin.com/embed/feed/update/${urnMatch[1]}`;
  }

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'https:') return null;
    if (parsed.hostname !== 'www.linkedin.com' && parsed.hostname !== 'linkedin.com') {
      return null;
    }

    if (parsed.pathname.startsWith('/embed/')) {
      parsed.searchParams.delete('collapsed');
      return parsed.toString();
    }

    const postActivityMatch =
      parsed.pathname.match(/-activity-(\d+)/) ||
      parsed.pathname.match(/(urn:li:(?:share|activity|ugcPost):[A-Za-z0-9_-]+)/i);

    if (postActivityMatch?.[1]) {
      const value = postActivityMatch[1];
      const urn = value.startsWith('urn:li:') ? value : `urn:li:activity:${value}`;
      return `https://www.linkedin.com/embed/feed/update/${urn}`;
    }
  } catch {
    return null;
  }

  return null;
}
