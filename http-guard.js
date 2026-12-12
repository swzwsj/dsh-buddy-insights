export function allowedRequest(req){
  const host=req.headers.host || '';
  const peer=req.socket.remoteAddress;
  if(!['127.0.0.1','::1','::ffff:127.0.0.1'].includes(peer) || !/^127\.0\.0\.1:\d+$/.test(host))return false;
  const origin=req.headers.origin;
  if(origin && origin!=='http://'+host && origin!=='dsh-app://app')return false;
  if(req.headers['sec-fetch-site']==='cross-site' && origin!=='dsh-app://app')return false;
  // Desktop's custom-scheme bridge omits Origin. An explicit custom header
  // still requires browser preflight; external origins receive no CORS grant.
  return req.method==='GET' || req.headers['x-buddy-panel']==='1';
}
