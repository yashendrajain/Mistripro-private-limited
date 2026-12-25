"""Live Google reviews through Places API (New). Nothing is stored or cached.

Set GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID on the server.
"""
import json, os, re
from http.server import BaseHTTPRequestHandler
from urllib.request import Request, urlopen

def fetch():
    place = os.getenv('GOOGLE_PLACE_ID', '')
    if not re.fullmatch(r'[A-Za-z0-9_-]{10,300}', place):
        return {}
    result = {'writeUrl': 'https://search.google.com/local/writereview?placeid=' + place}
    key = os.getenv('GOOGLE_PLACES_API_KEY')
    if not key:
        return result
    req = Request('https://places.googleapis.com/v1/places/' + place,
        headers={'X-Goog-Api-Key': key, 'X-Goog-FieldMask': 'rating,userRatingCount,googleMapsUri,reviews'})
    try:
        with urlopen(req, timeout=8) as response:
            data = json.load(response)
    except (OSError, ValueError):
        return result
    rows = []
    for r in data.get('reviews', []):
        who = r.get('authorAttribution', {})
        rows.append({'author': who.get('displayName', 'Google user'), 'authorUrl': who.get('uri', ''),
                     'photo': who.get('photoUri', ''), 'rating': r.get('rating', 0),
                     'when': r.get('relativePublishTimeDescription', ''),
                     'text': r.get('text', {}).get('text', ''), 'reportUrl': r.get('flagContentUri', '')})
    result.update(rating=data.get('rating'), count=data.get('userRatingCount'),
                  mapsUrl=data.get('googleMapsUri', ''), reviews=rows)
    return result

class handler(BaseHTTPRequestHandler):
    def do_GET(self):
        body = json.dumps(fetch()).encode()
        self.send_response(200)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        self.wfile.write(body)
