const PATH={
 login:'index',
 jadwal:'resepsionis/jadwal',buat:'resepsionis/buat-janji',antrean:'resepsionis/antrean',pasien:'resepsionis/data-pasien',
 nilai:'terapis/penilaian-awal',fnilai:'terapis/form-penilaian',program:'terapis/program-terapi',fplan:'terapis/rencana-terapi',catatan:'terapis/catatan-sesi',progres:'terapis/progres-sesi',fsesi:'terapis/catat-sesi',
 p_janji:'pasien/janji',p_rincian:'pasien/rincian-janji',p_batal:'pasien/batalkan-janji',p_jadwal_ulang:'pasien/jadwal-ulang',
 p_janji_batal:'pasien/janji-dibatalkan',p_permintaan_terkirim:'pasien/permintaan-terkirim',
 p_notif:'pasien/notifikasi',p_riwayat:'pasien/riwayat-kunjungan',
 p_terapi:'pasien/rencana-terapi',
 p_pra_sesi:'pasien/laporan-pra-sesi',p_laporan_terkirim:'pasien/laporan-terkirim',
 p_progress:'pasien/progress'
};
const page=document.body.dataset.page,role=document.body.dataset.role||null,ROOT=role?'../../':'';
const id=new URLSearchParams(location.search).get('id');
let arg=id===null?null:+id,filter='Semua',q='',ex=[],leaving=false;
let selSlot='10.00',selPain=null,formErr='';
const V={};
function go(p,a=null){leaving=true;location.href=ROOT+(p=='login'?'index.html':'pages/'+PATH[p]+'.html')+(a!==null?'?id='+a:'')}
function toast(t){if(leaving){try{sessionStorage.setItem('toast',t)}catch(e){}return}const e=$('#toast');e.textContent=t;e.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.display='none',2600)}
const MENU={
 Resepsionis:[['jadwal','Jadwal Terapi'],['antrean','Antrean'],['pasien','Data Pasien']],
 Terapis:[['nilai','Penilaian Awal'],['program','Program Terapi'],['catatan','Catatan Sesi']],
 Pasien:[['p_janji','Janji'],['p_terapi','Terapi'],['p_progress','Progress']]
};
function ask(title,text,yes,fn,danger){const d=$('#dlg');d.innerHTML=`<h2>${title}</h2><p>${text}</p><div class="row end"><button id="no">Batal</button><button id="ok" class="${danger?'d':'p'}">${yes}</button></div>`;$('#no').onclick=()=>d.close();$('#ok').onclick=()=>{d.close();fn()};d.showModal()}
const head=(t,extra='',back)=>`<header><div class="row">${back?`<button data-go="${back}" aria-label="Kembali">←</button>`:''}<h1>${t}</h1></div><div class="row">${extra}<span>👤 ${role}</span></div></header>`;
const btn=(label,act,id,c='')=>`<button class="${c}" data-act="${act}" data-id="${id}">${label}</button>`;
const badge=s=>`<span class="badge ${s}">${s}</span>`;
const table=(h,rows)=>`<div class="tbl"><table><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody id="tb">${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')||`<tr><td colspan="${h.length}">Tidak ada data. Ubah pencarian atau filter.</td></tr>`}</tbody></table></div>`;
const tools=f=>`<div class="row"><input id="q" placeholder="Cari nama pasien..." value="${esc(q)}">${f.map(x=>`<button data-f="${x}" class="${x==filter?'p':''}">${x}</button>`).join('')}</div>`;
const match=n=>n.toLowerCase().includes(q.toLowerCase());
const field=(l,name,extra='',type='text')=>`<label>${l}<input name="${name}" type="${type}" ${extra}></label>`;
const select=(l,name,opts)=>`<label>${l}<select name="${name}" required><option value="">Pilih</option>${opts.map(o=>{const[v,t]=Array.isArray(o)?o:[o,o];return`<option value="${v}">${t}</option>`}).join('')}</select></label>`;
const slider=(l,name,v)=>`<label>${l}: <output>${v}</output><input type="range" name="${name}" min="0" max="10" value="${v}" oninput="this.previousElementSibling.value=this.value"></label>`;

function render(){
 if(role==='Pasien'){
  document.body.classList.add('patient-mode');
  if($('#nav'))$('#nav').style.display='none';
  $('#app').innerHTML=V[page]();
  return;
 }
 if(role){
  const root={buat:'jadwal',fnilai:'nilai',fplan:'program',progres:'catatan',fsesi:'catatan'}[page]||page;
  $('#nav').innerHTML=`<div class="brand">Klinik Movana</div>${MENU[role].map(([k,l])=>`<button data-go="${k}" class="${k==root?'on':''}">${l}</button>`).join('')}<button class="out" data-act="out">Keluar</button>`;
 }else $('#nav').style.display='none';
 $('#app').innerHTML=V[page]();
}
