// Đổi phiên bản qua phát hành để mỗi bản có bộ nhớ đệm riêng.
const release=/*release*/{"version":23,"notes":["Đọc dự án, sơ đồ và PCB KiCad 2D, 3D ngay trên máy.","Chọn thư mục, xử lý trùng tên và tìm lại trong File đã lưu.","Chọn Tiết kiệm RAM, Cân bằng hoặc Chất lượng cao.","Cải thiện bắt điểm, tra cứu linh kiện, OCR tiếng Việt và PDF sang Word.","Nhận dạng tệp chia sẻ ngay cả khi ứng dụng gửi làm mất phần mở rộng."]}/*end*/;
const cacheName='dafile-mobile-'+release.version+'-23001';
const list=['./','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-180.png'];
const url=f=>new URL(f,self.registration.scope).href;
const paths=list.map(url);
async function complete(c){
 return (await Promise.all(paths.map(k=>c.match(k)))).every(Boolean)
}
// Mỗi bản có cacheName riêng. Ghi ngay từng phản hồi để trình duyệt
// có thể nhận những tệp tiếp theo dù trang HTML lớn và mạng chậm.
async function checkCache23(c){
 const home=await c.match(paths[0]);
 const html=await home.text();
 if(!html.includes('id="mobileInstall"')||!html.includes('id="releaseInfo" type="application/json">'+JSON.stringify(release)+'</script>')||!html.includes('</body></html>'))throw Error('Phiên bản ứng dụng không khớp');
 const manifest=await (await c.match(paths[1])).json();
 if(manifest.display!=='standalone'||manifest.name!=='ĐaFile')throw Error('Sai thông tin cài đặt');
 for(const k of paths.slice(2)){
  const r=await c.match(k);
  if(!r?.headers.get('content-type')?.includes('image/png'))throw Error('Thiếu biểu tượng');
  const b=new DataView(await r.arrayBuffer());
  // Chữ ký PNG và khối cuối IEND.
  if(b.byteLength<32||b.getUint32(0)!==0x89504e47||b.getUint32(4)!==0x0d0a1a0a||b.getUint32(b.byteLength-8)!==0x49454e44)throw Error('Biểu tượng bị hỏng');
 }
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(cacheName);
 // Nếu trình duyệt đăng ký lại cùng bản, giữ nguyên dữ liệu đang dùng.
 if(await complete(c)){
  let ready=false;
  try{await checkCache23(c);ready=true}catch{}
  if(ready)return self.skipWaiting();
 }
 try{
  const writes=await Promise.allSettled(paths.map(async k=>{
   const r=await fetch(new Request(k,{cache:'no-store',redirect:'error'}));
   if(!r.ok)throw Error('Thiếu tệp ứng dụng');
   await c.put(k,r);
  }));
  const failed=writes.find(w=>w.status==='rejected');
  if(failed)throw failed.reason;
  if(!await complete(c))throw Error('Chưa tải đủ ĐaFile');
  await checkCache23(c);
 }catch(error){
  // Không chạm vào bản đang chạy. Lần sau có thể tải lại trọn vẹn.
  await caches.delete(cacheName);
  throw error;
 }
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim();
 const clients=await self.clients.matchAll({type:'window'});
 for(const client of clients)client.postMessage({kind:'dafile-release',version:release.version});
 const keys=await caches.keys();
 await Promise.all(keys.filter(k=>/^dafile-mobile-\d+(-\d+)?$/.test(k)&&k!==cacheName&&Number(k.split('-')[2])<=release.version).map(k=>caches.delete(k)))
})()));
self.addEventListener('message',e=>{
 if(!['offline','version'].includes(e.data)||!e.ports[0])return;
 e.waitUntil((async()=>{
  let offline=false;
  try{offline=await complete(await caches.open(cacheName))}catch{}
  e.ports[0].postMessage(e.data==='offline'?offline:{...release,offline});
 })())
});
self.addEventListener('fetch',e=>{
 const req=e.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==location.origin)return;
 u.search='';u.hash='';
 const k=u.href===url('index.html')?url('./'):u.href;
 if(!paths.includes(k))return;
 e.respondWith((async()=>{
  const c=await caches.open(cacheName);
  const hit=await c.match(k);
  if(hit)return hit;
  return fetch(req)
 })())
});
