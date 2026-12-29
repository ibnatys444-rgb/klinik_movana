const ACT={
 role:r=>{
  if(r==='Pasien'){const sel=$('#demoPid');if(sel){db.currentPid=+sel.value;save();}}
  go(MENU[r][0][0]);
 },
 out:()=>{location.href=ROOT+'index.html'},
 re:id=>go('buat',+id),
 cancel:id=>ask('Batalkan janji?','Janji '+esc(P(J(id).pid).n)+' akan dibatalkan.','Ya, batalkan',()=>{J(id).s='Batal';save();render();toast('Janji dibatalkan')},1),
 in:id=>ask('Konfirmasi check-in',esc(P(J(id).pid).n)+' sudah hadir?','Ya, check-in',()=>{J(id).s='Menunggu';save();render();toast('Check-in berhasil. Nomor antrean A-'+String(+id+1).padStart(3,'0'))}),
 noshow:id=>ask('Konfirmasi No-show','Tandai '+esc(P(J(id).pid).n)+' sebagai tidak hadir?','Ya, No-show',()=>{J(id).s='No-show';save();render();toast('Status No-show disimpan')},1),
 done:id=>{J(id).s='Selesai';save();render();toast('Layanan selesai')},
 nilai:id=>go('fnilai',+id),plan:id=>go('fplan',+id),lihat:id=>go('progres',+id),catat:id=>go('fsesi',+id),
 tutup:id=>ask('Tutup program?','Program '+esc(P(id).n)+' akan diakhiri.','Ya, tutup program',()=>{P(id).plan.tutup='Selesai';save();render();toast('Program ditutup')},1),
 addex:()=>{const d=$('#dlg');d.innerHTML=`<h2>Tambah latihan</h2><form id="fEx" class="grid">${field('Nama latihan','n','required')}${field('Instruksi','i','required')}${field('Repetisi','r','required min="1" value="10"','number')}${field('Set','s','required min="1" value="2"','number')}${field('Kali per hari','f','required min="1" value="2"','number')}<div class="row end"><button type="button" onclick="dlg.close()">Batal</button><button class="p">Simpan</button></div></form>`;d.showModal()},
 // Aksi Portal Pasien
 ptDetail:id=>go('p_rincian',+id),
 ptPraSesi:id=>go('p_pra_sesi',+id),
 ptResched:id=>go('p_jadwal_ulang',+id),
 ptCancel:id=>go('p_batal',+id),
 ptHadir:id=>{
  const j=J(id);if(!j)return;
  j.hadir=true;save();render();
  toast('Kehadiran dikonfirmasi. Sampai jumpa di sesi Anda.');
 },
 ptSlot:t=>{
  selSlot=t;
  document.querySelectorAll('.pt-slot').forEach(el=>{
   if(!el.disabled)el.classList.toggle('sel',el.dataset.id===t);
  });
  const inp=document.querySelector('#fPtResched input[name="jam"]');
  if(inp)inp.value=t;
 },
 ptPainTick:v=>{
  const n=+v;selPain=n;formErr='';
  const sl=$('#ptPain');if(sl)sl.value=n;
  const box=$('#ptPainBox');if(box){box.classList.add('on');box.innerHTML=`<b>${n}</b>`;}
  document.querySelectorAll('.pt-tick').forEach(el=>el.classList.toggle('on',+el.dataset.id===n));
 }
};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.go)go(d.go);else if(d.act)ACT[d.act](d.id);else if(d.f){filter=d.f;render()}});
document.addEventListener('input',e=>{
 if(e.target.id=='q'){q=e.target.value;const at=e.target.selectionStart;render();$('#q').focus();$('#q').setSelectionRange(at,at)}
 if(e.target.id=='ptPain'){
  selPain=+e.target.value;formErr='';
  const box=$('#ptPainBox');
  if(box){box.classList.add('on');box.innerHTML=`<b>${selPain}</b>`;}
  document.querySelectorAll('.pt-tick').forEach(el=>el.classList.toggle('on',+el.dataset.id===selPain));
 }
 const f=e.target.form;
 if(f?.id=='fJanji'&&['tgl','th','r'].includes(e.target.name)){
  const {tgl,th,r,jam}=f.elements;
  const free=['08.00','09.00','10.00','11.00','13.00','14.00','15.00'].filter(t=>!db.j.some(j=>j.id!==arg&&!['Batal','No-show'].includes(j.s)&&j.tgl==tgl.value&&j.jam==t&&(j.th==th.value||j.r==r.value)));
  jam.innerHTML='<option value="">Pilih</option>'+(tgl.value&&th.value&&r.value?free.map(t=>`<option>${t}</option>`).join(''):'')}
});
document.addEventListener('change',e=>{
 if(e.target.id=='ptResDate'){
  const ta=document.querySelector('#fPtResched textarea[name="alasan"]');
  const oldVal=ta?ta.value:'';
  filter=e.target.value;formErr='';render();
  const ta2=document.querySelector('#fPtResched textarea[name="alasan"]');if(ta2)ta2.value=oldVal;
 }
 if(e.target.id=='demoPid'){db.currentPid=+e.target.value;save();}
});
document.addEventListener('submit',e=>{
 e.preventDefault();const f=e.target,fd=new FormData(f),v=Object.fromEntries(fd);
 if(f.id=='fEx'){ex.push(`${v.n} (${v.r} repetisi, ${v.s} set, ${v.f}x/hari): ${v.i}`);$('#exl').innerHTML=ex.map(t=>`<li>${esc(t)}</li>`).join('');$('#dlg').close();return}
 if(f.id=='fJanji'){
  let pid=arg!=null?J(arg).pid:v.pid;
  if(v.nama){pid=db.p.length;db.p.push({id:pid,n:v.nama,tel:v.tel,lahir:v.lahir,jk:v.jk,kn:v.kn||v.dnama,kt:v.kt||v.dtelp,goal:v.goal||'-',nilai:null,plan:null,sesi:[]})}
  const data={pid:+pid,tgl:v.tgl,jam:v.jam,th:v.th,r:v.r,s:'Terjadwal'};
  arg!=null?Object.assign(J(arg),data):db.j.push({id:db.j.length,...data});
  save();go('jadwal');toast('Janji tersimpan')}
 if(f.id=='fNilai'){P(arg).nilai={...v,perlu:v.perlu=='1'};save();go('nilai');toast('Penilaian awal disimpan')}
 if(f.id=='fPlan'){const iv=fd.getAll('iv');if(!iv.length)return toast('Pilih minimal satu jenis intervensi');P(arg).plan={...v,total:+v.total,iv};save();go('program');toast('Rencana terapi disimpan')}
 if(f.id=='fSesi'){P(arg).sesi.push({...v,a:+v.a,b:+v.b,ex:[...ex]});save();go('catatan');toast('Catatan sesi disimpan')}
 // Submit Portal Pasien
 if(f.id=='fPtBatal'){
  const alasan=String(v.alasan||'').trim();
  if(alasan.length<5){
   formErr='Alasan pembatalan wajib diisi minimal 5 karakter.';
   render();
   const ta=document.querySelector('#fPtBatal textarea[name="alasan"]');if(ta){ta.value=v.alasan||'';ta.focus();}
   return
  }
  formErr='';
  const j=J(+v.jid);if(j){
   j.s='Batal';j.alasanBatal=alasan;
   db.notif.unshift({id:Date.now(),pid:j.pid,title:'Janji dibatalkan',status:'Dibatalkan',lines:[`Sesi ${fmtDateShort(j.tgl)} · ${fmtJamRange(j).replace(' - ','–')} telah dibatalkan.`,'Alasan: '+alasan],read:false});
   save();
  }
  go('p_janji_batal');return
 }
 if(f.id=='fPtResched'){
  if(!v.jam){
   formErr='Pilih jam yang tersedia terlebih dahulu.';
   render();
   const ta=document.querySelector('#fPtResched textarea[name="alasan"]');if(ta)ta.value=v.alasan||'';
   return
  }
  formErr='';
  const j=J(+v.jid);if(j){
   j.pendingReschedule={tgl:v.tgl,jam:v.jam,alasan:String(v.alasan||'').trim()};
   db.notif.unshift({id:Date.now(),pid:j.pid,title:'Permintaan jadwal ulang dikirim',status:'Menunggu keputusan',lines:[`Pengajuan baru: ${fmtDateLong(v.tgl)} · ${v.jam}`,'Janji lama tetap berlaku sampai disetujui klinik.'],read:false});
   save();
  }
  go('p_permintaan_terkirim');return
 }
 if(f.id=='fPtPraSesi'){
  if(selPain===null){
   formErr='Pilih skala nyeri 0–10 sebelum mengirim.';
   render();
   const ta=document.querySelector('#fPtPraSesi textarea[name="catatan"]');if(ta)ta.value=v.catatan||'';
   return
  }
  formErr='';
  const j=J(+v.jid);if(j){
   const now=new Date();
   const ts=`${now.getDate()} ${BLN[now.getMonth()]} ${now.getFullYear()}, ${String(now.getHours()).padStart(2,'0')}.${String(now.getMinutes()).padStart(2,'0')} WIB`;
   j.praSesi={nyeri:selPain,catatan:String(v.catatan||'').trim(),dikirim:ts,locked:false};
   save();
  }
  go('p_laporan_terkirim');return
 }
});
if(page==='p_notif'){
 const p=CP();let changed=false;
 db.notif.forEach(n=>{if(n.pid==p.id&&!n.read){n.read=true;changed=true}});
 if(changed)save();
}
if(page==='p_pra_sesi'){
 const j=ptFindAppt(arg);
 if(j&&j.praSesi&&!j.praSesi.locked)selPain=j.praSesi.nyeri;
}
const need={fnilai:P,fplan:P,progres:P,fsesi:P}[page];
if((need&&!need(arg))||(page=='fplan'&&!P(arg).nilai)||(page=='fsesi'&&!P(arg).plan))go({fnilai:'nilai',fplan:'program',progres:'catatan',fsesi:'catatan'}[page]);
else{render();let t;try{t=sessionStorage.getItem('toast');sessionStorage.removeItem('toast')}catch(e){}if(t)toast(t)}
