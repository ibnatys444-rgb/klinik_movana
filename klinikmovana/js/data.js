const $=s=>document.querySelector(s),KEY='movana2';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const NAMES=['Sari Wulandari','Andi Pratama','Budi Hartono','Maya Putri','Rizky Saputra','Nina Lestari','Dimas Nugroho','Intan Permata','Fajar Hidayat','Rina Oktavia'];
const HARI=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
const BLN=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const BLN_S=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
function fmtDateLong(iso){if(!iso)return'-';const d=new Date(iso+'T00:00:00');return isNaN(d)?iso:`${HARI[d.getDay()]}, ${d.getDate()} ${BLN[d.getMonth()]} ${d.getFullYear()}`}
function fmtDateMed(iso){if(!iso)return'-';const d=new Date(iso+'T00:00:00');return isNaN(d)?iso:`${d.getDate()} ${BLN[d.getMonth()]} ${d.getFullYear()}`}
function fmtDateShort(iso){if(!iso)return'-';const d=new Date(iso+'T00:00:00');return isNaN(d)?iso:`${d.getDate()} ${BLN_S[d.getMonth()]} ${d.getFullYear()}`}
function fmtJamRange(j){if(j.jamEnd)return j.jam+' - '+j.jamEnd;const h=parseInt(String(j.jam||'09').split('.')[0],10);return j.jam+' - '+String(h+1).padStart(2,'0')+'.00'}
function shortTh(name){return String(name||'').split(' ')[0]}
function parseEx(str){
 const m=String(str||'').match(/^(.+?)\s*\(([^)]+)\)\s*:?\s*(.*)$/);
 if(!m)return{name:String(str||''),meta:'',note:''};
 return{name:m[1].trim(),meta:m[2].replace(/,\s*/g,' · ').replace(/repetisi,\s*/i,'repetisi × '),note:m[3].trim()};
}
const seed=()=>({
 currentPid:0,
 p:NAMES.map((n,i)=>({
  id:i,n,
  tel:'0812-3456-78'+(10+i),
  goal:i===0?'Terapi Nyeri Lutut':['Nyeri punggung bawah','Cedera lutut','Nyeri bahu','Nyeri leher'][i%4],
  nilai:i<3?{area:i===0?'Lutut kanan':'Lumbal',nyeri:i===0?6:5,batas:i===0?'Nyeri saat naik tangga':'Sulit membungkuk',perlu:true}:null,
  plan:i===0?{
   judul:'Rehabilitasi Nyeri Lutut',
   tujuan:'Menurunkan nyeri dari skala 6 ke 2 dan meningkatkan kemampuan berjalan.',
   total:10,frek:'2x/minggu',target:'Berjalan tanpa nyeri naik tangga',
   iv:['Terapi manual','Terapi latihan']
  }:i===1?{
   judul:'Rehabilitasi Nyeri Lutut',
   tujuan:'Meningkatkan stabilitas lutut dan mengurangi nyeri saat berjalan.',
   total:8,frek:'2x/minggu',target:'Dapat berjalan 30 menit tanpa keluhan',
   iv:['Terapi latihan']
  }:null,
  sesi:i===0?[
   {tgl:'2026-11-02',aksi:'Evaluasi & terapi manual',a:6,b:5,ringkas:'Pasien mulai beradaptasi dengan terapi.',ex:[]},
   {tgl:'2026-11-05',aksi:'Terapi manual & kompres hangat',a:6,b:4,ringkas:'Rentang gerak lutut membaik.',ex:[]},
   {tgl:'2026-11-09',aksi:'Terapi latihan dasar',a:5,b:4,ringkas:'Stabilitas sendi meningkat.',ex:[]},
   {tgl:'2026-11-12',aksi:'Penguatan otot paha',a:4,b:3,ringkas:'Nyeri berkurang saat berjalan datar.',ex:[]},
   {tgl:'2026-11-19',aksi:'Terapi latihan & evaluasi',a:4,b:2,ringkas:'Nyeri lutut berkurang dan berjalan lebih nyaman. Lanjutkan latihan sesuai instruksi.',ex:[
    'Ekstensi lutut duduk (10 repetisi × 2 set, 2x/hari): Luruskan lutut, tahan 5 detik.',
    'Peregangan berdiri (8 repetisi × 2 set, 1x/hari): Regangkan tubuh secara perlahan.'
   ]}
  ]:i===1?[
   {tgl:'2026-11-19',aksi:'Terapi manual awal',a:6,b:4,ringkas:'Nyeri lutut berkurang dan berjalan lebih nyaman. Latihan rumah belum diberikan.',ex:[]}
  ]:[]
 })),
 j:[
  {id:0,pid:0,tgl:'2026-11-22',jam:'14.00',jamEnd:'15.00',th:'Ibnaty Salsabila',r:'Ruang Terapi 2',layanan:'Terapi Nyeri Lutut',s:'Terjadwal',praSesi:null},
  {id:1,pid:0,tgl:'2026-11-12',jam:'10.00',jamEnd:'11.00',th:'Ibnaty Salsabila',r:'Ruang Terapi 2',layanan:'Terapi Nyeri Lutut',s:'Selesai'},
  {id:2,pid:0,tgl:'2026-11-09',jam:'10.00',jamEnd:'11.00',th:'Ibnaty Salsabila',r:'Ruang Terapi 2',layanan:'Terapi Nyeri Lutut',s:'Selesai'},
  {id:3,pid:0,tgl:'2026-11-05',jam:'09.00',jamEnd:'10.00',th:'Ibnaty Salsabila',r:'Ruang Terapi 2',layanan:'Terapi Nyeri Lutut',s:'Selesai'},
  {id:4,pid:0,tgl:'2026-11-02',jam:'09.00',jamEnd:'10.00',th:'Ibnaty Salsabila',r:'Ruang Terapi 2',layanan:'Terapi Nyeri Lutut',s:'Selesai'},
  {id:5,pid:1,tgl:'2026-11-22',jam:'14.00',jamEnd:'15.00',th:'Ibnaty Salsabila',r:'Ruang Terapi 2',layanan:'Terapi Nyeri Lutut',s:'Menunggu',praSesi:{nyeri:2,catatan:'Lutut sedikit nyeri saat naik tangga.',dikirim:'22 November 2026, 13.30 WIB',locked:true}},
  {id:6,pid:2,tgl:'2026-12-10',jam:'08.00',jamEnd:'09.00',th:'Dewi',r:'Ruang Terapi 1',layanan:'Terapi Bahu',s:'Terjadwal'},
  {id:7,pid:3,tgl:'2026-12-10',jam:'09.00',jamEnd:'10.00',th:'Rani',r:'Ruang Terapi 3',layanan:'Terapi Leher',s:'Terjadwal'},
  {id:8,pid:4,tgl:'2026-11-20',jam:'13.00',jamEnd:'14.00',th:'Dewi',r:'Ruang Terapi 2',layanan:'Terapi Punggung',s:'Terjadwal'},
  {id:9,pid:5,tgl:'2026-11-20',jam:'15.00',jamEnd:'16.00',th:'Rani',r:'Ruang Terapi 1',layanan:'Terapi Lutut',s:'Terjadwal'}
 ],
 notif:[
  {id:1,pid:0,title:'Jadwal ulang disetujui',status:'Disetujui',lines:['Jadwal baru: Selasa, 24 Nov 2026 · 09.00–10.00','Ruangan: Ruang Terapi 2','Terapis: Ibnaty Salsabila'],read:false},
  {id:2,pid:0,title:'Jadwal ulang ditolak',status:'Ditolak',lines:['Slot yang diajukan sudah terisi, silahkan ajukan ulang jadwal lainnya.','Jadwal lama tetap berlaku.'],read:false}
 ]
});
let db;try{db=JSON.parse(localStorage.getItem(KEY))}catch(e){}
db=db||seed();
if(!Array.isArray(db.notif))db.notif=[];
if(typeof db.currentPid!=='number')db.currentPid=0;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){}};
const P=id=>db.p.find(x=>x.id==id),J=id=>db.j.find(x=>x.id==id),CP=()=>P(db.currentPid)||db.p[0];
