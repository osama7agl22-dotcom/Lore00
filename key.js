// المفتاح الخاص محفوظ في الجوال نفسه، وما يطلع منه
const DB=self.LoreKey=(()=>{const name='lore-key:'+new URL('./',self.location).pathname;
const open=()=>new Promise((y,n)=>{const r=indexedDB.open(name,1);r.onupgradeneeded=()=>r.result.createObjectStore('k');r.onsuccess=()=>y(r.result);r.onerror=()=>n(r.error)});
const tx=async(m,f)=>{const d=await open();try{return await new Promise((y,n)=>{const t=d.transaction('k',m),q=f(t.objectStore('k'));t.oncomplete=()=>y(q.result);t.onerror=t.onabort=()=>n(t.error)})}finally{d.close()}};
const C={name:'ECDH',namedCurve:'P-256'},te=new TextEncoder;
// d.bin = مفتاح عام مؤقت 65 + رقم 12 + محتوى مضغوط ومشفّر
const unseal=async(priv,buf)=>{const b=new Uint8Array(buf),e=await crypto.subtle.importKey('raw',b.slice(0,65),C,false,[]);
const s=await crypto.subtle.deriveBits({name:'ECDH',public:e},priv,256),h=await crypto.subtle.importKey('raw',s,'HKDF',false,['deriveKey']);
const k=await crypto.subtle.deriveKey({name:'HKDF',hash:'SHA-256',salt:b.slice(0,65),info:te.encode('lore-v1')},h,{name:'AES-GCM',length:256},false,['decrypt']);
const p=await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(65,77)},k,b.slice(77));
return JSON.parse(await new Response(new Blob([p]).stream().pipeThrough(new DecompressionStream('gzip'))).text())};
const pass=async(w,salt,use)=>crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:900000},await crypto.subtle.importKey('raw',te.encode(w.normalize('NFKC').trim().replace(/\s+/g,' ')),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,[use]);
return{get:()=>tx('readonly',s=>s.get('p')),put:k=>tx('readwrite',s=>s.put(k,'p')),del:()=>tx('readwrite',s=>s.delete('p')),unseal,pass,C}})();
