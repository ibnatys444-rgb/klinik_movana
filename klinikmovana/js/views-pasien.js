const ICO={
 back:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>',
 bell:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',
 out:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
 eye:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
 door:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 4h3a2 2 0 0 1 2 2v14"/><path d="M2 20h3"/><path d="M13 20h9"/><path d="M10 12v.01"/><path d="M13 4.562v16.157a1 1 0 0 1-1.242.97L5 20V5.562a2 2 0 0 1 1.515-1.94l4-1A2 2 0 0 1 13 4.561Z"/></svg>',
 send:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
 check:'<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
 cal:(s=20)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="m9 16 2 2 4-4"/></svg>`,
 clip:(s=20)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11v6"/><path d="M9 14h6"/></svg>`,
 clipEmpty:`<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#0A564D" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v5"/><path d="M10 21H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M11 11v4"/><path d="M9 13h4"/><circle cx="17" cy="17" r="4"/><path d="M17 15.2V17l1.2.8"/></svg>`,
 dumbbell:(s=20)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 6.5h11"/><path d="M6.5 17.5h11"/><rect x="3" y="8" width="3.5" height="8" rx="1"/><rect x="17.5" y="8" width="3.5" height="8" rx="1"/><line x1="6.5" y1="12" x2="17.5" y2="12"/></svg>`
};

function ptUnreadCount(){
 const p=CP();
 return db.notif.filter(n=>n.pid==p.id&&!n.read).length;
}
function ptHead(title,{back=null,bell=false,logout=false,sub=null}={}){
 const unread=bell?ptUnreadCount():0;
 const subtitle=sub===true?`Klinik Movana · ${shortTh(CP().n)}`:sub;
 return `<header class="pt-head ${back?'is-sub':'is-main'}">
  <div class="pt-head-l">
   ${back?`<button type="button" class="pt-icon-btn" data-go="${back}" aria-label="Kembali">${ICO.back}</button>`:''}
   <div class="pt-head-txt">
    <h1>${esc(title)}</h1>
    ${subtitle?`<span class="pt-head-sub">${esc(subtitle)}</span>`:''}
   </div>
  </div>
  <div class="pt-head-r">
   ${logout?`<button type="button" class="pt-icon-btn" data-act="out" aria-label="Keluar" title="Keluar ke halaman masuk">${ICO.out}</button>`:''}
   ${bell?`<button type="button" class="pt-icon-btn" data-go="p_notif" aria-label="Notifikasi" title="Notifikasi">${ICO.bell}${unread?`<span class="pt-dot">${unread>9?'9+':unread}</span>`:''}</button>`:''}
  </div>
 </header>`;
}
function ptNav(active){
 const items=[
  ['p_janji','Janji',ICO.cal(20)],
  ['p_terapi','Terapi',ICO.clip(20)],
  ['p_progress','Progress',ICO.dumbbell(20)]
 ];
 return `<nav class="pt-bnav" aria-label="Navigasi pasien">${items.map(([k,l,ico])=>`<button type="button" data-go="${k}" class="${active===k?'on':''}">${ico}<span>${l}</span></button>`).join('')}</nav>`;
}
function ptStatusBadge(s){
 if(s==='Dijadwalkan'||s==='Terjadwal')return`<span class="pt-badge pt-b-cream">Dijadwalkan</span>`;
 if(s==='Menunggu')return`<span class="pt-badge pt-b-teal-out">Menunggu</span>`;
 if(s==='Menunggu keputusan')return`<span class="pt-badge pt-b-teal-out">Menunggu keputusan</span>`;
 if(s==='Terkirim')return`<span class="pt-badge pt-b-teal-out">Terkirim</span>`;
 if(s==='Selesai'||s==='Berlangsung'||s==='Disetujui')return`<span class="pt-badge pt-b-solid">${esc(s)}</span>`;
 if(s==='Ditolak'||s==='Dibatalkan'||s==='Batal')return`<span class="pt-badge pt-b-red-out">${s==='Batal'?'Dibatalkan':esc(s)}</span>`;
 if(s==='No-show')return`<span class="pt-badge pt-b-red-out">No-show</span>`;
 return`<span class="pt-badge pt-b-cream">${esc(s)}</span>`;
}
function ptUpcoming(){
 const p=CP();
 return db.j.filter(j=>j.pid==p.id&&['Terjadwal','Menunggu'].includes(j.s)).sort((a,b)=>(a.tgl+a.jam).localeCompare(b.tgl+b.jam));
}
function ptFindAppt(aid){
 const p=CP();
 if(aid!=null){const found=J(aid);if(found&&found.pid==p.id)return found;}
 return ptUpcoming()[0]||db.j.filter(j=>j.pid==p.id).sort((a,b)=>(b.tgl+b.jam).localeCompare(a.tgl+a.jam))[0]||null;
}

Object.assign(V,{
 // 1. Janji Temu (empty & populated)
 p_janji(){
  const list=ptUpcoming();
  const top=`<div class="pt-subbar"><span class="pt-kicker">DAFTAR JANJI MENDATANG</span><button type="button" class="pt-pill-btn" data-go="p_riwayat">Riwayat kunjungan</button></div>`;
  if(!list.length){
   return ptHead('Janji Temu',{bell:true,logout:true,sub:true})+`<div class="pt-body">${top}<div class="pt-empty">${ICO.cal(44).replace('stroke="currentColor"','stroke="#0A564D"')}<p class="pt-empty-title">Belum ada janji temu</p><p class="pt-empty-sub">Janji temu Anda akan muncul di sini setelah dijadwalkan oleh klinik.</p></div></div>`+ptNav('p_janji');
  }
  const cards=list.map(j=>{
   const layanan=j.layanan||CP().goal||'Sesi Terapi';
   const labelStatus=j.pendingReschedule?'Menunggu keputusan':j.s;
   return `<div class="pt-card">
    <div class="pt-card-top">
     <div>
      <div class="pt-date">${esc(fmtDateMed(j.tgl))}</div>
      <div class="pt-meta">${esc(fmtJamRange(j))} · ${esc(shortTh(j.th))}</div>
     </div>
     <button type="button" class="pt-detail-link" data-act="ptDetail" data-id="${j.id}">${ICO.eye}<span>Lihat detail</span></button>
    </div>
    <span class="pt-room">${ICO.door} ${esc(j.r)}</span>
    <div class="pt-service">${esc(layanan)}</div>
    <button type="button" class="pt-btn pt-btn-pri" data-act="ptPraSesi" data-id="${j.id}">${ICO.send}<span>${j.praSesi?'Lihat Laporan Pra-Sesi':'Kirim Laporan Pra-Sesi'}</span></button>
    <button type="button" class="pt-btn pt-btn-out" data-act="ptHadir" data-id="${j.id}">${j.hadir?'Kehadiran dikonfirmasi ✓':'Hadir sesuai jadwal'}</button>
    <div class="pt-btn-row">
     <button type="button" class="pt-btn pt-btn-out" data-act="ptResched" data-id="${j.id}">Jadwal Ulang</button>
     <button type="button" class="pt-btn pt-btn-red-out" data-act="ptCancel" data-id="${j.id}">Batalkan</button>
    </div>
    <div class="pt-card-foot">${ptStatusBadge(labelStatus)}</div>
   </div>`;
  }).join('');
  return ptHead('Janji Temu',{bell:true,logout:true,sub:true})+`<div class="pt-body">${top}${cards}</div>`+ptNav('p_janji');
 },

 // 2. Rincian Janji
 p_rincian(){
  const j=ptFindAppt(arg);
  if(!j)return ptHead('Rincian Janji',{back:'p_janji'})+`<div class="pt-body"><div class="pt-empty"><p class="pt-empty-title">Janji tidak ditemukan</p></div></div>`;
  const layanan=j.layanan||CP().goal||'Sesi Terapi';
  const rows=[
   ['Layanan',layanan],
   ['Tanggal',fmtDateLong(j.tgl)],
   ['Jam',fmtJamRange(j)],
   ['Ruangan',j.r],
   ['Terapis',j.th]
  ];
  return ptHead('Rincian Janji',{back:'p_janji'})+`<div class="pt-body">
   <div class="pt-kv">${rows.map(([k,v])=>`<div class="pt-kv-row"><span class="pt-kv-k">${esc(k)}</span><span class="pt-kv-v">${esc(v)}</span></div>`).join('')}</div>
   <div class="pt-notice">Jadwal ulang dapat diajukan paling lambat H-1 sebelum sesi.</div>
  </div>
  <div class="pt-foot">
   <button type="button" class="pt-btn pt-btn-pri" data-act="ptResched" data-id="${j.id}">Jadwal ulang</button>
   <button type="button" class="pt-btn pt-btn-red-out" data-act="ptCancel" data-id="${j.id}">Batalkan janji</button>
  </div>`;
 },

 // 3. Batalkan Janji
 p_batal(){
  const j=ptFindAppt(arg);
  if(!j)return ptHead('Batalkan Janji',{back:'p_janji'})+`<div class="pt-body"><div class="pt-empty"><p class="pt-empty-title">Janji tidak ditemukan</p></div></div>`;
  const layanan=j.layanan||CP().goal||'Sesi Terapi';
  return ptHead('Batalkan Janji',{back:'p_janji'})+`<form id="fPtBatal" style="flex:1;display:flex;flex-direction:column" novalidate>
   <input type="hidden" name="jid" value="${j.id}">
   <div class="pt-body">
    <div class="pt-card" style="gap:4px">
     <div class="pt-date">Sesi ${esc(layanan)}</div>
     <div class="pt-meta">${esc(fmtDateLong(j.tgl))}, ${esc(fmtJamRange(j))}</div>
     <div class="pt-meta">Ruang: ${esc(j.r)}</div>
     <div class="pt-meta">Terapis: ${esc(j.th)}</div>
    </div>
    <label class="pt-field">Alasan pembatalan
     <textarea name="alasan" placeholder="Tulis alasan Anda..."></textarea>
     ${formErr?`<span class="pt-err">${esc(formErr)}</span>`:''}
     <span class="pt-helper">Alasan wajib diisi, minimal 5 karakter.</span>
    </label>
    <div class="pt-notice">Slot terapis akan dibebaskan dan klinik diberi tahu.</div>
   </div>
   <div class="pt-foot">
    <button type="submit" class="pt-btn pt-btn-red">Kirim</button>
    <button type="button" class="pt-btn pt-btn-out" data-go="p_janji">Kembali</button>
   </div>
  </form>`;
 },

 // 4. Jadwal Ulang
 p_jadwal_ulang(){
  const j=ptFindAppt(arg);
  if(!j)return ptHead('Jadwal Ulang',{back:'p_janji'})+`<div class="pt-body"><div class="pt-empty"><p class="pt-empty-title">Janji tidak ditemukan</p></div></div>`;
  const curDate=filter&&/^\d{4}-\d{2}-\d{2}$/.test(filter)?filter:'2026-12-10';
  const slots=['08.00','09.00','10.00','11.00','13.00'];
  const taken=slots.filter(t=>db.j.some(x=>x.id!==j.id&&!['Batal','No-show'].includes(x.s)&&x.tgl===curDate&&x.jam===t));
  if(taken.includes(selSlot))selSlot=slots.find(t=>!taken.includes(t))||'';
  return ptHead('Jadwal Ulang',{back:'p_janji'})+`<form id="fPtResched" style="flex:1;display:flex;flex-direction:column" novalidate>
   <input type="hidden" name="jid" value="${j.id}">
   <input type="hidden" name="jam" value="${esc(selSlot)}">
   <div class="pt-body">
    <div class="pt-notice">Pengajuan ini diperiksa klinik. Janji lama tetap berlaku sampai disetujui.</div>
    <label class="pt-field">Tanggal
     <div class="pt-date-box">
      <span>${esc(curDate.split('-').reverse().join('/'))}</span>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#141D1B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><rect x="7" y="14" width="2" height="2" fill="#141D1B" stroke="none"/><rect x="11" y="14" width="2" height="2" fill="#141D1B" stroke="none"/><rect x="15" y="14" width="2" height="2" fill="#141D1B" stroke="none"/></svg>
      <input type="date" name="tgl" id="ptResDate" value="${curDate}" min="2026-01-01" required onclick="try{this.showPicker&&this.showPicker()}catch(e){}">
     </div>
    </label>
    <div class="pt-field">Pilih Jam
     <div class="pt-slots">${slots.map(t=>{
      const off=taken.includes(t);
      const sel=!off&&selSlot===t;
      return `<button type="button" class="pt-slot ${off?'off':sel?'sel':''}" ${off?'disabled':''} data-act="ptSlot" data-id="${t}">${t}</button>`;
     }).join('')}</div>
    </div>
    <label class="pt-field">Alasan jadwal ulang
     <textarea name="alasan" placeholder="Tulis alasan Anda..."></textarea>
     ${formErr?`<span class="pt-err">${esc(formErr)}</span>`:''}
     <span class="pt-helper">Batas waktu pengajuan: 24 jam sebelum sesi.</span>
    </label>
   </div>
   <div class="pt-foot">
    <button type="submit" class="pt-btn pt-btn-pri">Kirim</button>
    <button type="button" class="pt-btn pt-btn-out" data-go="p_janji">Kembali</button>
   </div>
  </form>`;
 },

 // 5. Janji Dibatalkan (confirmation)
 p_janji_batal(){
  return ptHead('Janji Dibatalkan',{back:'p_janji'})+`<div class="pt-body center">
   <div class="pt-status-icon red">${ICO.check}</div>
   <h2 class="pt-status-title">Janji berhasil dibatalkan</h2>
   <p class="pt-status-sub">Alasan dan riwayat tersimpan. Resepsionis sudah diberi tahu.</p>
   ${ptStatusBadge('Dibatalkan')}
  </div>
  <div class="pt-foot">
   <button type="button" class="pt-btn pt-btn-pri" data-go="p_janji">Kembali ke daftar janji</button>
  </div>`;
 },

 // 6. Permintaan Terkirim (confirmation)
 p_permintaan_terkirim(){
  return ptHead('Permintaan Terkirim',{back:'p_janji'})+`<div class="pt-body center">
   <div class="pt-status-icon teal">${ICO.check}</div>
   <h2 class="pt-status-title">Permintaan jadwal ulang terkirim</h2>
   <p class="pt-status-sub">Klinik memeriksa slot dan jadwal terapis. Hasilnya dikirim lewat notifikasi.</p>
   ${ptStatusBadge('Menunggu keputusan')}
  </div>
  <div class="pt-foot">
   <button type="button" class="pt-btn pt-btn-pri" data-go="p_janji">Kembali ke daftar janji</button>
  </div>`;
 },

 // 7. Notifikasi
 p_notif(){
  const p=CP();
  const list=db.notif.filter(n=>n.pid==p.id);
  return ptHead('Notifikasi',{back:'p_janji'})+`<div class="pt-body">
   ${list.length?list.map(n=>`<div class="pt-card" style="gap:6px">
    <div class="pt-card-top" style="align-items:center">
     <div style="font-size:14px;font-weight:700;color:#141D1B">${esc(n.title)}</div>
     ${ptStatusBadge(n.status)}
    </div>
    ${(n.lines||[]).map(l=>`<div class="pt-meta">${esc(l)}</div>`).join('')}
   </div>`).join(''):`<div class="pt-empty"><p class="pt-empty-title">Belum ada notifikasi</p><p class="pt-empty-sub">Pemberitahuan mengenai jadwal terapi Anda akan muncul di sini.</p></div>`}
  </div>
  <div class="pt-foot">
   <button type="button" class="pt-btn pt-btn-pri" data-go="p_janji">Lihat janji saya</button>
  </div>`+ptNav('p_janji');
 },

 // 8. Riwayat Kunjungan
 p_riwayat(){
  const p=CP();
  const list=db.j.filter(j=>j.pid==p.id).sort((a,b)=>(b.tgl+b.jam).localeCompare(a.tgl+a.jam));
  return ptHead('Riwayat Kunjungan',{back:'p_janji'})+`<div class="pt-body">
   <div class="pt-meta">${list.length} kunjungan · Terbaru lebih dulu</div>
   ${list.length?list.map(j=>`<div class="pt-visit">
    <div>
     <div class="pt-date">${esc(fmtDateShort(j.tgl))}</div>
     <div class="pt-meta">${esc(fmtJamRange(j).replace(' - ','–'))} · Terapis: ${esc(shortTh(j.th))}</div>
    </div>
    ${ptStatusBadge(j.s)}
   </div>`).join(''):`<div class="pt-empty"><p class="pt-empty-title">Belum ada riwayat kunjungan</p></div>`}
  </div>
  <div class="pt-foot">
   <button type="button" class="pt-btn pt-btn-out" data-go="p_janji">Kembali</button>
  </div>`;
 },

 // 9. Rencana Terapi (populated & empty)
 p_terapi(){
  const p=CP();
  if(!p.plan){
   return ptHead('Rencana Terapi',{bell:true,logout:true,sub:true})+`<div class="pt-body"><div class="pt-empty">${ICO.clipEmpty}<p class="pt-empty-title">Belum ada rencana terapi</p><p class="pt-empty-sub">Rencana terapi akan tampil di sini setelah disusun oleh klinik.</p></div></div>`+ptNav('p_terapi');
  }
  const done=Math.min(p.sesi.length,p.plan.total);
  const rem=Math.max(p.plan.total-done,0);
  const judul=p.plan.judul||('Rehabilitasi '+p.goal);
  const status=p.plan.tutup?'Selesai':'Berlangsung';
  const segs=Array.from({length:p.plan.total},(_,i)=>`<span class="pt-seg ${i<done?'on':''}"></span>`).join('');
  return ptHead('Rencana Terapi',{bell:true,logout:true,sub:true})+`<div class="pt-body">
   <div class="pt-card">
    <div class="pt-card-top" style="align-items:center">
     <div style="font-size:15px;font-weight:700;color:#141D1B">${esc(judul)}</div>
     ${ptStatusBadge(status)}
    </div>
    <div class="pt-meta">${esc(p.plan.tujuan)}</div>
    <div class="pt-metrics">
     <div class="pt-metric"><b>${p.plan.total}</b><span>Sesi</span></div>
     <div class="pt-metric"><b>${done}</b><span>Selesai</span></div>
     <div class="pt-metric"><b>${esc(String(p.plan.frek).replace(' per minggu','/minggu'))}</b><span>Frekuensi</span></div>
    </div>
    <div class="pt-segs" role="progressbar" aria-valuenow="${done}" aria-valuemin="0" aria-valuemax="${p.plan.total}">${segs}</div>
    <div class="pt-prog-foot"><span>${done} dari ${p.plan.total} sesi selesai</span><span>${rem} sesi tersisa</span></div>
   </div>
  </div>`+ptNav('p_terapi');
 },

 // 10. Laporan Pra-Sesi (unselected / selected / locked read-only)
 p_pra_sesi(){
  const j=ptFindAppt(arg);
  if(!j)return ptHead('Laporan Pra-Sesi',{back:'p_janji'})+`<div class="pt-body"><div class="pt-empty"><p class="pt-empty-title">Tidak ada janji aktif</p></div></div>`;
  const locked=j.praSesi&&(j.praSesi.locked||['Menunggu','Selesai'].includes(j.s));
  if(locked){
   const rep=j.praSesi;
   return ptHead('Laporan Pra-Sesi',{back:'p_janji'})+`<div class="pt-body">
    <div class="pt-card" style="gap:4px">
     <div class="pt-date" style="font-size:14px">Janji terdekat</div>
     <div class="pt-meta">${esc(fmtDateLong(j.tgl).replace(BLN.find(b=>fmtDateLong(j.tgl).includes(b))||'',x=>x.slice(0,3)))} · ${esc(fmtJamRange(j).replace(' - ','–'))}</div>
     <div class="pt-meta">Terapis: ${esc(j.th)}</div>
    </div>
    <div class="pt-notice">Sesi sudah dimulai. Laporan tidak dapat diubah lagi.</div>
    <div class="pt-card" style="gap:8px">
     <div class="pt-meta">Skala nyeri</div>
     <div style="font-size:22px;font-weight:700;color:#141D1B">${rep.nyeri}/10</div>
     <div class="pt-meta" style="margin-top:4px">Catatan kondisi</div>
     <div style="font-size:13px;color:#141D1B">${esc(rep.catatan||'Tidak ada catatan.')}</div>
     <div class="pt-meta" style="margin-top:4px">Dikirim ${esc(rep.dikirim)}</div>
    </div>
   </div>
   <div class="pt-foot">
    <button type="button" class="pt-btn pt-btn-out" data-go="p_janji">Kembali</button>
   </div>`;
  }
  const hasVal=selPain!==null;
  return ptHead('Laporan Pra-Sesi',{back:'p_janji'})+`<form id="fPtPraSesi" style="flex:1;display:flex;flex-direction:column" novalidate>
   <input type="hidden" name="jid" value="${j.id}">
   <div class="pt-body">
    <div class="pt-notice pt-notice-row">
     <div>
      <div style="font-weight:600;color:#4A3F2B">${esc(fmtDateLong(j.tgl).replace(BLN.find(b=>fmtDateLong(j.tgl).includes(b))||'',x=>x.slice(0,3)))} · ${esc(fmtJamRange(j).replace(' - ','–'))}</div>
      <div>${esc(j.th)}</div>
     </div>
     <b style="white-space:nowrap;font-size:11px">Terisi otomatis</b>
    </div>
    <div class="pt-card" style="gap:8px">
     <div style="font-size:13px;font-weight:700;color:#141D1B">Kondisi nyeri saat ini (0–10)</div>
     <div class="pt-pain-wrap">
      <div class="pt-pain-track">
       <input type="range" id="ptPain" name="nyeri" min="0" max="10" step="1" value="${hasVal?selPain:0}">
       <div class="pt-ticks">${Array.from({length:11},(_,i)=>`<button type="button" class="pt-tick ${hasVal&&selPain===i?'on':''}" data-act="ptPainTick" data-id="${i}" aria-label="Pilih skala nyeri ${i}"><i class="pt-tick-bar"></i><span>${i}</span></button>`).join('')}</div>
      </div>
      <div class="pt-pain-box ${hasVal?'on':''}" id="ptPainBox">
       <b>${hasVal?selPain:'—'}</b>
       ${hasVal?'':'<span>Belum dipilih</span>'}
      </div>
     </div>
     <span class="pt-helper">Geser untuk memilih. 0 = tidak nyeri, 10 = sangat nyeri.</span>
     ${formErr?`<span class="pt-err">${esc(formErr)}</span>`:''}
    </div>
    <label class="pt-field">Catatan kondisi (opsional)
     <textarea name="catatan" placeholder="Ceritakan kondisi Anda hari ini...">${esc(j.praSesi?.catatan||'')}</textarea>
    </label>
   </div>
   <div class="pt-foot">
    <button type="submit" class="pt-btn pt-btn-pri">Kirim</button>
   </div>
  </form>`;
 },

 // 11. Laporan Terkirim
 p_laporan_terkirim(){
  return ptHead('Laporan Terkirim')+`<div class="pt-body center">
   <div class="pt-status-icon teal">${ICO.check}</div>
   <h2 class="pt-status-title">Laporan terkirim</h2>
   <p class="pt-status-sub">Terapis dapat melihat laporan Anda sebelum sesi.</p>
   ${ptStatusBadge('Terkirim')}
  </div>
  <div class="pt-foot">
   <button type="button" class="pt-btn pt-btn-pri" data-go="p_janji">Selesai</button>
  </div>`;
 },

 // 12. Progress dan Latihan Rumah (with exercises / without exercises / empty)
 p_progress(){
  const p=CP();
  if(!p.plan){
   return ptHead('Progress dan Latihan Rumah',{bell:true,logout:true,sub:true})+`<div class="pt-body"><div class="pt-empty">${ICO.clipEmpty}<p class="pt-empty-title">Belum ada program terapi</p><p class="pt-empty-sub">Status dan progress akan tampil di sini setelah program terapi dimulai.</p></div></div>`+ptNav('p_progress');
  }
  const last=p.sesi[p.sesi.length-1]||null;
  const exList=last&&Array.isArray(last.ex)?last.ex:[];
  const judul=p.plan.judul||('Rehabilitasi '+p.goal);
  const status=p.plan.tutup?'Selesai':'Berlangsung';
  const sesiDate=last?fmtDateShort(last.tgl):'-';
  const sesiLong=last?fmtDateMed(last.tgl):'-';
  return ptHead('Progress dan Latihan Rumah',{bell:true,logout:true,sub:true})+`<div class="pt-body">
   <div class="pt-subbar">
    <span class="pt-meta" style="font-weight:700;color:#0B3B35">${esc(judul)}</span>
    ${ptStatusBadge(status)}
   </div>
   <div class="pt-subbar">
    <b style="font-size:15px;color:#141D1B">Latihan rumah</b>
    <span class="pt-meta">Sesi ${esc(sesiDate)}</span>
   </div>
   ${exList.length?exList.map(raw=>{
    const e=parseEx(raw);
    return `<div class="pt-card" style="gap:4px">
     <div class="pt-ex-title">${esc(e.name)}</div>
     ${e.meta?`<div class="pt-ex-meta">${esc(e.meta)}</div>`:''}
     ${e.note?`<div class="pt-ex-note">${esc(e.note)}</div>`:''}
    </div>`;
   }).join(''):`<div class="pt-card dashed">
    <div style="font-size:14px;font-weight:700;color:#141D1B">Belum ada latihan rumah</div>
    <div class="pt-meta">Latihan muncul setelah terapis memberi instruksi pada sesi terakhir.</div>
   </div>`}
   <div class="pt-card" style="gap:6px">
    <div class="pt-sum-title">${exList.length?'Ringkasan progress':'Ringkasan perkembangan'}</div>
    <div class="pt-sum-date">Dibagikan terapis · ${esc(sesiLong)}</div>
    <div class="pt-sum-text">${esc(last?.ringkas||'Belum ada ringkasan perkembangan dari terapis.')}</div>
   </div>
  </div>`+ptNav('p_progress');
 }
});
