// Đổi phiên bản qua phát hành để mỗi bản có bộ nhớ đệm riêng.
const release=/*release*/{"version":21,"notes":["Xem PCB 3D từ Altium PcbDoc và Proteus PDSPrj, LYT. Chuyển qua lại giữa 2D và 3D.","Ưu tiên mô hình nhúng, ghi rõ linh kiện dựng gần đúng. Bật tắt từng lớp, đổi màu bo và xem hai mặt.","Lưu góc nhìn PCB thành ảnh, xuất PDF hoặc in ngay trên thiết bị. Mở STL nhị phân và ASCII trong thẻ Đọc file. Tự giảm chi tiết khi xoay mạch, thu hồi RAM và quay về 2D khi quá tải."]}/*end*/;
const cacheName='dafile-mobile-'+release.version+'-21002';
const list=['./','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-180.png'];
const url=f=>new URL(f,self.registration.scope).href;
const paths=list.map(url);
async function complete(c){
 return (await Promise.all(paths.map(k=>c.match(k)))).every(Boolean)
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 // Kiểm tra cả trang và tài nguyên trước khi thay bản ngoại tuyến đang dùng.
 const c=await caches.open(cacheName);
 const responses=await Promise.all(paths.map(k=>fetch(new Request(k,{cache:'no-store',redirect:'error'}))));
 if(responses.some(r=>!r.ok))throw Error('Thiếu tệp ứng dụng');
 const html=await responses[0].clone().text();
 if(!html.includes('id="mobileInstall"')||!html.includes('id="releaseInfo" type="application/json">'+JSON.stringify(release)+'</script>')||!html.includes('</body></html>'))throw Error('Phiên bản ứng dụng không khớp');
 const manifest=await responses[1].clone().json();
 if(manifest.display!=='standalone'||manifest.name!=='ĐaFile')throw Error('Sai thông tin cài đặt');
 for(const r of responses.slice(2))if(!r.headers.get('content-type')?.includes('image/png'))throw Error('Thiếu biểu tượng');
 await Promise.all(paths.map((k,i)=>c.put(k,responses[i])));
 if(!await complete(c))throw Error('Chưa tải đủ ĐaFile');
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
