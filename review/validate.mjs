const grades = new Set(['NO_MATCH', 'LOW', 'MODERATE', 'HIGH', 'VERY_HIGH']);
const features = values => Array.isArray(values) &&
  values.every(value => typeof value === 'string' && value.trim().length > 0);

// Fixture boundary only. An image supplied by URL needs a separate fetch check.
export function validate(image, result) {
  if (!image?.trim() || !image.includes('<svg') || !image.includes('</svg>')) {
    throw Error('Missing fixture imagery');
  }
  if (!result || !Number.isFinite(result.score) || result.score < 0 ||
      result.score > 100 || !grades.has(result.grade) ||
      !features(result.matchedFeatures) || !features(result.missingFeatures)) {
    throw Error('Malformed comparison');
  }
  return {status: 'review', result};
}
