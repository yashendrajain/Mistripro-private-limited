"""Local production-output smoke test server. Mail transport is deliberately disabled."""
import json,os,re
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from urllib.parse import urlsplit
root=Path(__file__).resolve().parent.parent
policy=json.loads((root/'vercel.json').read_text())['headers'][0]['headers']
os.chdir(root/'public')
class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
    def end_headers(self):
        for h in policy:self.send_header(h['key'],h['value'])
        super().end_headers()
    def do_GET(self):
        path=urlsplit(self.path).path
        if path=='/api/jobs':
            self.send_response(200)
            self.send_header('Content-Type','application/json')
            self.end_headers()
            self.wfile.write((root/'api/jobs.json').read_bytes())
            return
        if path=='/api/reviews':
            self.send_response(200)
            self.send_header('Content-Type','application/json')
            self.end_headers()
            self.wfile.write(b'{}')
            return
        if re.fullmatch('/[a-z-]+',path):self.path=path+'.html'
        if not Path(self.translate_path(self.path)).exists():
            self.send_response(404)
            self.send_header('Content-Type','text/html;charset=utf-8')
            self.end_headers()
            self.wfile.write(Path('404.html').read_bytes())
            return
        super().do_GET()
    def do_POST(self):self.send_error(503)
ThreadingHTTPServer(('127.0.0.1',8192),Handler).serve_forever()
