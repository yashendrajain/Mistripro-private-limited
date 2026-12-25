// Live Google reviews through Places API (New). Nothing is stored or cached.
// Set GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID in Vercel environment variables.
module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ ok: false });
  }
  const place = process.env.GOOGLE_PLACE_ID || '';
  if (!/^[A-Za-z0-9_-]{10,300}$/.test(place)) {
    return res.status(200).json({});
  }
  const result = { writeUrl: `https://search.google.com/local/writereview?placeid=${place}` };
  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) return res.status(200).json(result);
  try {
    const r = await fetch(`https://places.googleapis.com/v1/places/${place}`, {
      headers: {
        'X-Goog-Api-Key': key,
        'X-Goog-FieldMask': 'rating,userRatingCount,googleMapsUri,reviews',
      },
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) return res.status(200).json(result);
    const data = await r.json();
    const reviews = Array.isArray(data.reviews)
      ? data.reviews.map((item) => {
          const who = item.authorAttribution || {};
          return {
            author: who.displayName || 'Google user',
            authorUrl: who.uri || '',
            photo: who.photoUri || '',
            rating: item.rating || 0,
            when: item.relativePublishTimeDescription || '',
            text: (item.text && item.text.text) || '',
            reportUrl: item.flagContentUri || '',
          };
        })
      : [];
    result.rating = data.rating;
    result.count = data.userRatingCount;
    result.mapsUrl = data.googleMapsUri || '';
    result.reviews = reviews;
    return res.status(200).json(result);
  } catch {
    return res.status(200).json(result);
  }
};
