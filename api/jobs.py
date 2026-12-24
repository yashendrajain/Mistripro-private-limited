"""Public project board. Publish approved, non-personal briefs in api/jobs.json."""
from http.server import BaseHTTPRequestHandler
import json
from pathlib import Path

class handler(BaseHTTPRequestHandler):
    def do_GET(self):
        data = Path(__file__).with_name('jobs.json')
        rows = json.loads(data.read_text()) if data.exists() else []
        body = json.dumps([{k:row[k] for k in ('id','trade','area','description')} for row in rows]).encode()
        self.send_response(200)
        self.send_header('Content-Type','application/json')
        self.end_headers()
        self.wfile.write(body)
