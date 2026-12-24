"""MistriPro local website and enquiry inbox. No public admin endpoints."""
from source.contact import receive
import argparse, json, sqlite3, os, re, time
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, HTTPServer
from urllib.parse import urlsplit
root = Path(__file__).resolve().parent
os.chdir(root)
parser = argparse.ArgumentParser()
parser.add_argument('--port', type=int, default=8190)
parser.add_argument('--db', type=Path, default=root.parent/'MistriPro-private'/'requests.sqlite3')
parser.add_argument('--inbox',action='store_true')
parser.add_argument('--open-job',nargs=4,metavar=('REQUEST_ID','TRADE','AREA','PUBLIC_DESCRIPTION'))
parser.add_argument('--close-job',type=int)
args=parser.parse_args()
dbpath=args.db.resolve()
if root in dbpath.parents: parser.error('Keep the database outside the website folder')
os.umask(0o077)
dbpath.parent.mkdir(exist_ok=True,parents=True)
db=sqlite3.connect(dbpath)
db.row_factory=sqlite3.Row
db.executescript("""
CREATE TABLE IF NOT EXISTS inbox(id INTEGER PRIMARY KEY, received TEXT DEFAULT CURRENT_TIMESTAMP, topic TEXT, details TEXT);
CREATE TABLE IF NOT EXISTS jobs(id INTEGER PRIMARY KEY REFERENCES inbox(id), trade TEXT, area TEXT, description TEXT);
""")
if args.inbox:
    for row in db.execute('SELECT * FROM inbox ORDER BY id DESC'): print(json.dumps(dict(row),ensure_ascii=False))
    raise SystemExit
if args.open_job:
    ref,trade,area,description=args.open_job
    if not db.execute("SELECT id FROM inbox WHERE id=? AND topic IN ('Project quotation','Contractor enquiry')",(int(ref),)).fetchone(): parser.error('Choose a project request in the inbox')
    with db: db.execute('INSERT OR REPLACE INTO jobs VALUES(?,?,?,?)',(int(ref),trade,area,description))
    raise SystemExit
if args.close_job:
    with db: db.execute('DELETE FROM jobs WHERE id=?',(args.close_job,))
    raise SystemExit
class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
    def setup(self):
        super().setup()
        self.connection.settimeout(8)
    def reply(self,data,status=200):
        raw=json.dumps(data,ensure_ascii=False).encode()
        self.send_response(status)
        self.send_header('Content-Type','application/json')
        self.send_header('Cache-Control','no-store')
        self.send_header('Content-Length',str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)
    def do_GET(self):
        path=urlsplit(self.path).path
        if path=='/api/jobs':
            return self.reply([dict(r) for r in db.execute('SELECT * FROM jobs ORDER BY id DESC')])
        if re.fullmatch(r'/[a-z-]+',path):
            path+='.html'
            self.path=path
        if path!='/' and not re.fullmatch(r'/(assets/)?[a-zA-Z0-9_.-]+\.(html|xml|png|jpg|css|js|webp|svg|woff2|txt)',path):
            return self.send_error(404)
        super().do_GET()
    def do_POST(self):
        code=receive(self)
        self.reply({'ok':code==200},code)
HTTPServer(('127.0.0.1',args.port),Handler).serve_forever()
