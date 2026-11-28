// Picks a category icon from the award title so each card is recognisable at a glance.
const ICON_KEYWORDS = [
  { icon: 'lightbulb', keywords: ['innovat', 'invent', 'technolog'] },
  { icon: 'heart', keywords: ['communit', 'volunteer', 'charity'] },
  { icon: 'palette', keywords: ['creative', 'art', 'music', 'film'] },
  { icon: 'leaf', keywords: ['sustainab', 'environment', 'green', 'climate'] },
  { icon: 'trophy', keywords: ['sport', 'athlet'] },
  { icon: 'mortarboard', keywords: ['educat', 'teach', 'mentor'] },
  { icon: 'play', keywords: ['digital', 'media', 'creator'] },
];

export function awardIconFor(title) {
  const lowerTitle = title.toLowerCase();
  const match = ICON_KEYWORDS.find(({ keywords }) =>
    keywords.some((keyword) => lowerTitle.includes(keyword)),
  );
  return match ? match.icon : 'award';
}
