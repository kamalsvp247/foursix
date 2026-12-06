// Builds a static UI preview; the actual app API is not enabled.
const fs = require('node:fs');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const app = process.argv[2];
if (!['client','admin','superaffiliate'].includes(app)) throw Error('Invalid app');
const root = path.resolve(__dirname,'..',app);
const url = new URL(process.env.PREVIEW_API_URL || 'http://localhost:5300');
if (url.protocol !== 'https:' && url.hostname !== 'localhost') throw Error('HTTPS preview API required');
const env = {...process.env,VITE_API_KEY_Base_URL:url.origin,VITE_PREMIUM_API_KEY:''};
for (const args of [['ci','--include=dev'],['run','build']]) {
  const result = spawnSync('npm',args,{cwd:root,env,stdio:'inherit'});
  if (result.status !== 0) process.exit(result.status || 1);
}
const file = path.join(root,'dist','index.html');
let html = fs.readFileSync(file,'utf8');
const csp = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self' "+url.origin+"; frame-src 'none'; object-src 'none'; form-action 'none'; base-uri 'self'";
html = html.replace(/<head[^>]*>/i, m=>m+'\n<meta http-equiv="Content-Security-Policy" content="'+csp+'">\n<meta name="robots" content="noindex,nofollow">');
html = html.replace(/<body[^>]*>/i,m=>m+'\n<div role="status" style="position:fixed;top:0;left:0;right:0;z-index:2147483647;background:#202b39;color:white;font:14px sans-serif;padding:8px;text-align:center">UI preview only — do not enter real credentials or payment details. Transactions and API are disabled.</div>');
fs.writeFileSync(file,html);
