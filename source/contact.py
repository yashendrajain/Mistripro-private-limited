"""Fixed-destination support form. No application-side message storage."""
import os, re, json
from http.server import BaseHTTPRequestHandler
from urllib.request import Request, urlopen

ADDRESS = 'support@mistriproind.com'
FIELDS = {'name','email','message','topic','website','Trade','Locality','Preferred date','Preferred time','Crew size','Experience','Organisation','City','Meeting purpose'}

def deliver(data):
    if not isinstance(data,dict) or set(data)-FIELDS or data.get('website'):
        return 400
    if any(not isinstance(v,str) or len(v) > (1200 if k=='message' else 160)
           or ('\n' in v or '\r' in v) and k!='message' for k,v in data.items()):
        return 400
    data={k:v.strip() for k,v in data.items() if v.strip()}
    if not all(data.get(k) for k in ('name','topic','message','email')):
        return 400
    if not re.fullmatch(r"[a-zA-Z0-9._+%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}",data['email']):
        return 400
    key=os.getenv('RESEND_API_KEY')
    if not key:
        return 503
    payload={'from':'MistriPro <'+ADDRESS+'>','to':[ADDRESS],'reply_to':data['email'],
             'subject':'MistriPro enquiry • '+data['topic'],
             'text':'\n\n'.join(k+': '+v for k,v in data.items())}
    req=Request('https://api.resend.com/emails',json.dumps(payload).encode(),
        {'Content-Type':'application/json','Authorization':'Bearer '+key,'User-Agent':'MistriPro/1'})
    try:
        with urlopen(req,timeout=9) as response:
            return 200 if json.load(response).get('id') else 502
    except (OSError,ValueError,AttributeError):
        return 502

def receive(server):
    if server.path!='/api/contact':return 404
    if server.headers.get('Origin') not in ('https://www.mistriproind.com','https://mistriproind.com',
        'http://localhost:'+str(server.server.server_port),'http://127.0.0.1:'+str(server.server.server_port)):return 403
    if server.headers.get_content_type()!='application/json':return 415
    try:
        n=int(server.headers.get('Content-Length','0'))
        if not 0<n<=12288:return 413
        return deliver(json.loads(server.rfile.read(n)))
    except ValueError:return 400

class handler(BaseHTTPRequestHandler):
    def do_POST(self):
        code=receive(self)
        self.send_response(code)
        self.send_header('Content-Type','application/json')
        self.send_header('Cache-Control','no-store')
        self.end_headers()
        self.wfile.write(json.dumps({'ok':code==200}).encode())
