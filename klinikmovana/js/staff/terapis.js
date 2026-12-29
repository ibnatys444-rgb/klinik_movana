const versiTerapiAwal = {versi:1,tanggal:'2026-11-02',jumlahSesi:8,target:'Nyeri turun dari skala 6 ke 2',alasan:''};
const hitungSesiProgram = p => {
  const cocok = String(p.sesi || '').match(/(\d+)\s+dari\s+(\d+)/i);
  const selesaiTersimpan = Number(p.sesiSelesai);
  const totalTersimpan = Number(p.totalSesi);
  const selesai = p.sesiSelesai != null && Number.isFinite(selesaiTersimpan) ? selesaiTersimpan : Number(cocok?.[1] || 0);
  const jumlahSesi = p.totalSesi != null && Number.isFinite(totalTersimpan) && totalTersimpan > 0
    ? totalTersimpan
    : Number(cocok?.[2]) || versiTerapiAwal.jumlahSesi;
  return {selesai:Math.max(0,selesai),jumlahSesi};
};
const versiTerapiAktif = p => p.riwayatRencana?.[p.riwayatRencana.length-1] || {
  ...versiTerapiAwal,
  jumlahSesi:hitungSesiProgram(p).jumlahSesi
};
const detailPenutupanProgram = p => {
  const detail = p.penutupan || (pilih.tutup?.nama === p.nama ? pilih.tutup : {
    nama:p.nama,capai:'Belum dicatat',kondisi:'Belum dicatat',lanjut:'Belum dicatat',status:p.status,alasan:''
  });
  p.penutupan = detail;
  pilih.tutup = {...detail,nama:p.nama,status:p.status};
  return pilih.tutup;
};

let tanggalPenilaian = '';
let tanggalPenilaianDipilih = false;
let cariPenilaian = '';
let filterStatusPenilaian = '';
let halamanPenilaian = 1;
let tanggalFilterRencana = '';
const tujuanContohPenilaian = {
  'Alya Rahma':'Konsultasi terapi',
  'Aini Rana Salsabil':'Sakit kaki',
  'Rizky Saputra':'Cedera lutut',
  'Nina Lestari':'Cedera pergelangan kaki',
  'Dimas Nugroho':'Nyeri bahu kronis',
  'Intan Permata':'Pemulihan pasca fraktur',
  'Fajar Hidayat':'Skoliosis ringan',
  'Rina Oktavia':'Nyeri sendi lutut'
};
const hasilPenilaianLengkap = p => !!(p?.hasil && String(p.hasil.area||'').trim() && p.hasil.nyeri!==undefined && String(p.hasil.batas||'').trim() && String(p.hasil.butuh||'').trim());
const ringkasanProgramSesi = (nama, tujuan, terapis, programNama, selesai, total) => `<section class="session-patient-summary">
  <div class="session-patient-identity"><span class="session-patient-avatar" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"></circle><path d="M4 21a8 8 0 0 1 16 0z"></path></svg></span><strong>${esc(nama)}</strong></div>
  <div class="session-patient-details"><div><span>Tujuan Kunjungan</span><b>${esc(tujuan||'Belum dicatat')}</b></div><div><span>Terapis</span><b>${esc(terapis||'Belum ditentukan')}</b></div><div><span>Program Terapi</span><b>${esc(programNama||'Belum dibuat')}</b></div><div><span>Progress Sesi</span><b>${Number(selesai||0)} / ${Number(total||0)} Sesi</b></div></div>
</section>`;
const grafikSesi = sesi => {
  if (!sesi.length) return '<p class="muted">Grafik tersedia setelah catatan sesi pertama disimpan.</p>';
  const left=46,right=650,top=18,bottom=174,step=sesi.length>1?(right-left)/(sesi.length-1):0;
  const x=i=>left+i*step, y=n=>bottom-(Math.max(0,Math.min(10,Number(n)||0))/10)*(bottom-top);
  const before=sesi.map((s,i)=>`${x(i)},${y(s.nyeriSebelum)}`).join(' '), after=sesi.map((s,i)=>`${x(i)},${y(s.nyeriSesudah)}`).join(' ');
  return `<svg class="session-progress-chart" viewBox="0 0 760 226" role="img" aria-label="Grafik skala nyeri dari ${sesi.length} sesi">
    ${[0,2,4,6,8,10].map(n=>`<line x1="${left}" x2="${right}" y1="${y(n)}" y2="${y(n)}"/><text x="18" y="${y(n)+4}">${n}</text>`).join('')}
    <polyline class="pain-before-line" points="${before}"/><polyline class="pain-after-line" points="${after}"/>
    ${sesi.map((s,i)=>`<circle class="pain-before-dot" cx="${x(i)}" cy="${y(s.nyeriSebelum)}" r="5"/><circle class="pain-after-dot" cx="${x(i)}" cy="${y(s.nyeriSesudah)}" r="5"/><text class="chart-session-label" x="${x(i)}" y="198">Sesi ${s.nomor}</text><text class="chart-date-label" x="${x(i)}" y="214">${esc(tgl(s.tanggal))}</text>`).join('')}
  </svg><div class="session-chart-legend"><span><i class="before"></i>Sebelum Terapi</span><span><i class="after"></i>Sesudah Terapi</span></div>`;
};
const detailProgressSesi = sesi => `<section class="card progress-session-detail"><div class="row between"><h3>Detail Sesi ke-${sesi.nomor}</h3></div>
  <div class="progress-session-meta"><div><span>Tanggal Sesi</span><b>${esc(tgl(sesi.tanggal))}</b></div><div><span>Tindakan yang Dilakukan</span><b>${esc(sesi.tindakan||'Belum dicatat')}</b></div></div>
  <div class="progress-pain-comparison"><div>Skala Nyeri Sebelum Terapi <b>${sesi.nyeriSebelum}/10</b> ${badge(level(sesi.nyeriSebelum),'soft')}</div><div>Skala Nyeri Sesudah Terapi <b>${sesi.nyeriSesudah}/10</b> ${badge(level(sesi.nyeriSesudah),'soft')}</div></div>
  <section class="progress-note"><h3>Ringkasan Progress</h3><p>${esc(sesi.ringkas||'Belum ada ringkasan progress untuk sesi ini.')}</p></section>
  <section class="progress-homework"><h3>Latihan Rumah</h3>${(sesi.latihan?.length?sesi.latihan:latihan).map(l=>`<div><b>${esc(l.nama)}</b><p>${esc(l.desk||'Ikuti latihan sesuai arahan terapis.')}</p><small>${esc(l.rep||'')} ${l.set?`· ${esc(l.set)}`:''} ${l.frek?`· ${esc(l.frek)}`:''}</small></div>`).join('')}</section>
</section>`;
const tampilanProgressSesi = ({nama,tujuan,terapis,namaProgram,total,sesi,index,aksi,arg}) => {
  const pilihan=sesi[Math.max(0,Math.min(sesi.length-1,Number(index??sesi.length-1)))];
  return `${ringkasanProgramSesi(nama,tujuan,terapis,namaProgram,sesi.length,total)}
    <div class="progress-overview"><section class="card"><h3>Perkembangan Skala Nyeri</h3>${grafikSesi(sesi)}</section><section class="card progress-overview-summary"><h3>Ringkasan Progress</h3><small class="muted">${pilihan?`Sesi terakhir: ${esc(tgl(pilihan.tanggal))}`:'Belum ada sesi tercatat'}</small><p>${pilihan?esc(pilihan.ringkas||'Catatan sesi tersimpan dan perkembangan pasien tercatat.'):'Catatan perkembangan akan tampil setelah sesi disimpan.'}</p></section></div>
    <div class="progress-session-layout"><section class="card progress-session-list"><h3>Daftar Sesi (${sesi.length})</h3>${sesi.length?sesi.slice().reverse().map(s=>`<button type="button" class="progress-session-button ${pilihan?.nomor===s.nomor?'active':''}" data-act="pilihCatatanSesi" data-arg="${s.nomor-1}"><b>Sesi ke-${s.nomor}</b><span>${esc(tgl(s.tanggal))}</span><i aria-hidden="true">›</i></button>`).join(''):'<p class="muted">Belum ada catatan sesi.</p>'}</section><div>${pilihan?detailProgressSesi(pilihan):'<section class="card muted">Belum ada detail sesi untuk ditampilkan.</section>'}</div></div>
    <div class="actions">${link('Kembali ke Catatan Sesi','catatan')}${btn('Catat Sesi Berikutnya',aksi,'primary',arg)}</div>`;
};
const formCatatSesi = ({nama,tujuan,terapis,namaProgram,selesai,total,nyeriSebelum,catatanPra,tindakan,aksiRiwayat,argRiwayat,aksiSimpan,argSimpan}) => {
  const now=new Date(), hariIni=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
  const nyeriSesudah=Math.max(0,Number(nyeriSebelum||0)-1);
  const tindakanAwal=tindakan||'Terapi manual dan latihan gerak sesuai kondisi pasien.';
  const ringkasanAwal='Pasien dapat melakukan latihan dengan lebih nyaman setelah terapi.';
  const ringkasan=info([['Pasien',nama],['Tanggal Sesi',`<span id="ringkasanTanggal">${esc(tgl(hariIni))}</span>`],['Tindakan',`<span id="ringkasanTindakan">${esc(tindakanAwal)}</span>`],['Nyeri Sebelum',`${Number(nyeriSebelum||0)}/10`],['Nyeri Sesudah',`<span id="sesudah">${nyeriSesudah}</span>/10`]]);
  return T('catatan','Catat Sesi Terapi',`${ringkasanProgramSesi(nama,tujuan,terapis,namaProgram,selesai,total)}
    <div class="catat-session-layout"><div class="catat-session-main">
      ${card('',`<div class="row between"><h3 class="session-history-title"><span aria-hidden="true">◷</span> Riwayat Sesi Sebelumnya</h3>${btn('Lihat Sesi Sebelumnya',aksiRiwayat,'',argRiwayat)}</div>`,'session-history-card')}
      <form id="fSesi">${card('',`<h3 class="session-form-title"><span aria-hidden="true">✎</span> Catatan Sesi Terapi</h3>
        <div class="grid2">${field('Tanggal Sesi *','tanggal','date',hariIni,'required')}${field('Tindakan yang Dilakukan *','tindakan','text',tindakanAwal,'required')}</div>
        <div class="grid2 session-pain-row"><section class="card tint session-pre-note"><h3>Laporan Pra-Sesi ${badge('Diisi pasien')}</h3><div class="pre-pain-score"><span>Skala nyeri sebelum terapi</span><b>${Number(nyeriSebelum||0)}/10</b></div><p>Catatan pasien</p><p class="muted">${esc(catatanPra||'Pasien menyampaikan kondisi keluhan sebelum sesi terapi.')}</p></section>
          <section class="card session-post-pain"><label class="req">Skala nyeri sesudah terapi *</label>${slider(nyeriSesudah)}<div class="pain-endpoints"><span>Tidak nyeri</span><span>Sangat nyeri</span></div></section></div>
        <section class="card session-progress-note"><h3>Ringkasan progress</h3><p class="muted">Catatan perkembangan pasien setelah sesi terapi.</p>${field('','ringkas','area',ringkasanAwal)}</section>
        <section class="card session-homework"><div class="row between"><h3>Latihan Rumah</h3>${btn('+ Tambah Latihan','latihanBaru','', '')}</div><div id="daftarLatihan">${listLatihan(true)}</div></section>`)}
        <div class="actions session-form-actions">${link('Batal','catatan')}<button class="btn primary">Simpan Catatan Sesi</button></div>
      </form></div>
      <aside class="catat-session-sidebar">${card('Panduan Skala Nyeri (0–10)','<p>Pilih nilai sesuai tingkat nyeri pasien setelah terapi.</p><ul><li>0 = Tidak nyeri</li><li>10 = Sangat nyeri</li></ul>','tint')}${card('Ringkasan Catatan Sesi',ringkasan)}</aside>
    </div>`,{back:'catatan'});
};

function rincianJadwalTerapis(j) {
  const normalisasiTanggal = nilai => {
    const teks = String(nilai || '').trim();
    let cocok = teks.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (cocok) return teks;
    cocok = teks.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
    if (cocok) return `${cocok[3]}-${String(cocok[2]).padStart(2,'0')}-${String(cocok[1]).padStart(2,'0')}`;
    cocok = teks.match(/^(\d{1,2})\s+([A-Za-z]{3})\s+(\d{4})$/);
    const bulan = {Jan:'01',Feb:'02',Mar:'03',Apr:'04',Mei:'05',Jun:'06',Jul:'07',Agu:'08',Sep:'09',Okt:'10',Nov:'11',Des:'12'};
    return cocok && bulan[cocok[2]] ? `${cocok[3]}-${bulan[cocok[2]]}-${String(cocok[1]).padStart(2,'0')}` : '';
  };
  const tanggal = normalisasiTanggal(j.tanggal || j.tgl);
  const jamTerpisah = String(j.jam || '').match(/\d{1,2}[.:]\d{2}/)?.[0]?.replace(':','.');
  if (tanggal && jamTerpisah) return {tanggal,jam:jamTerpisah};
  const match = String(j.waktu || '').match(/(\d{1,2})\s+([A-Za-z]{3})\s+(\d{4}).*?(\d{1,2}[.:]\d{2})/);
  if (!match) return null;
  const tanggalWaktu = normalisasiTanggal(`${match[1]} ${match[2]} ${match[3]}`);
  return tanggalWaktu ? {tanggal:tanggalWaktu,jam:match[4].replace(':','.')} : null;
}

function rentangJamPenilaian(jam, jamAkhir) {
  if (jamAkhir) return `${jam} - ${jamAkhir}`;
  const match = String(jam || '').match(/^(\d{1,2})\.(\d{2})$/);
  if (!match) return jam || '-';
  let menit = Number(match[2]) + 30, jamSelesai = Number(match[1]);
  if (menit >= 60) { menit -= 60; jamSelesai++; }
  return `${jam} - ${String(jamSelesai).padStart(2,'0')}.${String(menit).padStart(2,'0')}`;
}

function sinkronkanPenilaianTerapis() {
  for (const j of jadwal) {
    if (!j.nama || j.s === 'Batal' || j.s === 'No-show') continue;
    const waktu = rincianJadwalTerapis(j);
    if (!waktu) continue;
    const profil = db.p.find(p => p.n === j.nama || (j.telp && p.tel === j.telp));
    let item = penilaian.find(p => p.nama === j.nama);
    if (!item) {
      item = {nama:j.nama,tujuan:j.tujuan || profil?.goal || tujuanContohPenilaian[j.nama] || 'Konsultasi terapi',jam:rentangJamPenilaian(waktu.jam,j.jamEnd),sudah:false};
      penilaian.push(item);
    }
    item.tanggal = waktu.tanggal;
    item.jam = rentangJamPenilaian(waktu.jam,j.jamEnd);
    item.terapis = j.terapis || j.th || item.terapis || '';
    if (j.tujuan || !item.tujuan || item.tujuan === 'Belum diisi') item.tujuan = j.tujuan || profil?.goal || tujuanContohPenilaian[j.nama] || 'Konsultasi terapi';
    item.telp = j.telp || profil?.tel || item.telp || '';
  }
  for (const item of penilaian) {
    if (!item.tujuan || item.tujuan === 'Belum diisi') item.tujuan = tujuanContohPenilaian[item.nama] || 'Konsultasi terapi';
  }
}

function sinkronkanRencanaTerapis() {
  sinkronkanPenilaianTerapis();
  for (const p of penilaian) {
    if (!hasilPenilaianLengkap(p) || p.hasil.butuh !== 'Perlu program terapi (beberapa sesi)') continue;
    let item = rencana.find(r => r.nama === p.nama);
    if (!item) {
      item = {nama:p.nama,tujuan:p.tujuan || 'Konsultasi terapi',tgl:p.tanggal ? tgl(p.tanggal) : 'Belum ada',ada:!!p.rencanaAda};
      rencana.push(item);
    } else {
      if (p.tujuan) item.tujuan = p.tujuan;
      if (p.tanggal) item.tgl = tgl(p.tanggal);
      if (p.rencanaAda) item.ada = true;
    }
  }
}

function tanggalIsoRencana(item) {
  return rincianJadwalTerapis({tgl:item.tanggal||item.tgl,jam:'00.00'})?.tanggal || '';
}

Object.assign(pages, {
  /* --- Terapis --- */
  penilaian: () => {
    sinkronkanPenilaianTerapis();
    if (!tanggalPenilaianDipilih) {
      const jumlahPerTanggal = new Map();
      for (const p of penilaian) if (p.tanggal) jumlahPerTanggal.set(p.tanggal,(jumlahPerTanggal.get(p.tanggal)||0)+1);
      const tanggalTerisi = [...jumlahPerTanggal].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]))[0]?.[0];
      const hariIni = new Date();
      const isoHariIni = `${hariIni.getFullYear()}-${String(hariIni.getMonth()+1).padStart(2,'0')}-${String(hariIni.getDate()).padStart(2,'0')}`;
      tanggalPenilaian = tanggalTerisi || isoHariIni;
      if (!tanggalTerisi) {
        for (const p of penilaian) if (!p.tanggal) p.tanggal = tanggalPenilaian;
      }
    }
    const tanggalIni = penilaian.map((p,i)=>({p,i})).filter(({p})=>!tanggalPenilaian || p.tanggal===tanggalPenilaian);
    const cocokCari = ({p}) => `${p.nama} ${p.tujuan} ${p.telp||''}`.toLowerCase().includes(cariPenilaian.toLowerCase());
    const hasil = tanggalIni.filter(cocokCari).filter(({p})=>!filterStatusPenilaian || (filterStatusPenilaian==='Sudah Dinilai')===hasilPenilaianLengkap(p));
    const jumlahHalaman = Math.max(1,Math.ceil(hasil.length/10));
    halamanPenilaian = Math.min(halamanPenilaian,jumlahHalaman);
    const awal = (halamanPenilaian-1)*10;
    const baris = hasil.slice(awal,awal+10).map(({p,i},offset)=>{const sudah=hasilPenilaianLengkap(p);return `<tr><td>${awal+offset+1}</td><td>${esc(p.nama)}</td><td>${esc(p.tujuan||'Belum diisi')}</td><td>${esc(p.jam||'-')}</td>
      <td>${sudah?badge('Sudah Dinilai','done'):badge('Belum Dinilai')}</td><td>${btn(sudah?'Lihat Penilaian':'Catat Penilaian','nilai','sm',i)}</td></tr>`;});
    const tombolHalaman = Array.from({length:jumlahHalaman},(_,i)=>`<button type="button" class="${halamanPenilaian===i+1?'on':''}" data-page-penilaian="${i+1}">${i+1}</button>`).join('');
    const footer = `<div class="pager"><span>${hasil.length?`${awal+1}&ndash;${Math.min(awal+10,hasil.length)}`:'0'} dari ${hasil.length} pasien</span><span class="nilai-pager-controls">10 baris per halaman &nbsp; Halaman ${halamanPenilaian} dari ${jumlahHalaman} <button type="button" data-page-penilaian="${halamanPenilaian-1}" ${halamanPenilaian===1?'disabled':''}>&lsaquo;</button>${tombolHalaman}<button type="button" data-page-penilaian="${halamanPenilaian+1}" ${halamanPenilaian===jumlahHalaman?'disabled':''}>&rsaquo;</button></span></div>`;
    const daftar = table(['No.','Nama Pasien','Tujuan Kunjungan','Jadwal Terapi','Status','Aksi'],baris).replace('</table></div>',`</table>${footer}</div>`);
    return T('penilaian','Penilaian Awal', `
      <div class="penilaian-list-controls"><input id="cariPenilaian" class="search" type="search" value="${esc(cariPenilaian)}" placeholder="Cari nama pasien..."><div class="field"><input id="tanggalPenilaian" type="date" value="${tanggalPenilaian}"></div></div>
      <div class="chips">${[['','Semua'],['Belum Dinilai','Belum Dinilai'],['Sudah Dinilai','Sudah Dinilai']].map(([value,label])=>`<button type="button" class="chip ${filterStatusPenilaian===value?'on':''}" data-filter-penilaian="${value}">${label} (${tanggalIni.filter(({p})=>!value||(value==='Sudah Dinilai')===hasilPenilaianLengkap(p)).length})</button>`).join('')}</div>
      ${daftar}`, {sub:'Pilih pasien yang akan dilakukan penilaian awal.', className:'penilaian-list-page'});
  },

  nilai: () => {
    sinkronkanPenilaianTerapis();
    const p = pilih.penilaian, h = p.hasil || {};
    const inisial = p.nama.split(/\s+/).map(n=>n[0]).join('').slice(0,2).toUpperCase();
    const opsiKebutuhan = [
      ['Perlu program terapi (beberapa sesi)','Pasien akan menjalani rangkaian terapi lanjutan.'],
      ['Cukup 1 kali kunjungan','Penanganan dapat diselesaikan dalam satu kali sesi kunjungan.']
    ];
    return T('penilaian','Penilaian Awal', `<div class="nilai-layout">
      <form id="fNilai" class="nilai-form">
        <section class="card tint nilai-pasien">
          <div class="nilai-identitas"><span class="nilai-avatar" aria-hidden="true">${esc(inisial)}</span><strong>${esc(p.nama)}</strong></div>
          <div class="nilai-tujuan"><span>Tujuan Kunjungan</span><p>${esc(p.tujuan || 'Belum dicatat')}</p></div>
        </section>
        ${card('', field('Area Keluhan *','area','text',h.area,'required placeholder="Tuliskan area keluhan pasien..."'),'nilai-section')}
        ${card('', `<label class="req">Kondisi nyeri saat ini (0-10)</label>${slider(h.nyeri ?? 2)}<p class="nilai-hint">Geser untuk memilih. 0 = tidak nyeri, 10 = sangat nyeri.</p>`,'nilai-section')}
        ${card('', field('Keterbatasan Aktivitas *','batas','text',h.batas,'required placeholder="Tuliskan aktivitas yang terbatas..."'),'nilai-section')}
        ${card('', field('Catatan Hasil Pemeriksaan','periksa','text',h.periksa,'placeholder="Tuliskan hasil pemeriksaan awal..."'),'nilai-section')}
        ${card('', `<label class="req">Kebutuhan Terapi</label><div class="nilai-opsi">${opsiKebutuhan.map(([judul,deskripsi])=>`<label class="option"><input type="radio" name="butuh" value="${esc(judul)}" required ${h.butuh===judul?'checked':''}><span><b>${esc(judul)}</b><small>${esc(deskripsi)}</small></span></label>`).join('')}</div>`,'nilai-section')}
        <div class="actions nilai-actions"><button class="btn primary">Simpan Penilaian</button></div>
      </form>
      <aside class="card tint nilai-panduan"><h2>Panduan Penilaian Awal</h2>
        <section><h3>Skala Nyeri (0-10)</h3><p>Pilih nilai yang sesuai dengan tingkat nyeri pasien saat ini.</p><ul><li>0 = Tidak nyeri</li><li>10 = Sangat nyeri</li></ul></section>
        <section><h3>Kebutuhan Terapi</h3><p>Perlu program terapi: jika pasien memerlukan beberapa sesi terapi lanjutan.</p><p>Cukup 1 kali kunjungan: jika penanganan dapat diselesaikan dalam satu sesi.</p></section>
      </aside>
    </div>`, {back:'penilaian', className:'nilai-page'});
  },

  program: () => T('program','Program', [
    ['<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4h6M9 3h6v3H9zM7 5H5v16h14V5h-2M8 11h8M8 15h5"/><path d="M15 17l2 2 4-4"/></svg>','Rencana Terapi','Buat rencana program terapi baru berdasarkan hasil penilaian awal pasien.','rencana'],
    ['<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="17" rx="2"/><path d="M8 9l1.5 1.5L12 8M14 10h3M8 15l1.5 1.5L12 14M14 16h3"/></svg>','Evaluasi dan Penyesuaian Program','Tinjau program terapi pasien dan sesuaikan target atau jumlah sesi.','evaluasi'],
    ['<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21V4m1 1h11l-2 4 2 4H7"/></svg>','Tutup Program','Akhiri program terapi pasien dengan status selesai atau dihentikan.','tutup']
  ].map(([ic,t,d,to])=>`<div class="card menu"><div class="row"><span class="icon" style="margin:0">${ic}</span><div><h2>${t}</h2><p class="muted">${d}</p></div></div>${link('Pilih',to,'primary')}</div>`).join(''), {className:'program-page'}),

  rencana: () => { sinkronkanRencanaTerapis(); const memenuhiSyarat=r=>{const p=penilaian.find(x=>x.nama===r.nama);return hasilPenilaianLengkap(p)&&p.hasil.butuh==='Perlu program terapi (beberapa sesi)';}, kandidat=rencana.filter(memenuhiSyarat), semuaTanggal=tanggalFilterRencana?kandidat.filter(r=>tanggalIsoRencana(r)===tanggalFilterRencana):kandidat, total=semuaTanggal.length, sudahAda=r=>{const p=penilaian.find(x=>x.nama===r.nama);return !!(r.detail||p?.rencanaData);}, perluRencana=semuaTanggal.filter(r=>!sudahAda(r)).length, n=semuaTanggal.filter(sudahAda).length; return T('program','Rencana Terapi', `
    <div class="grid2">${search('Cari nama pasien...')}<div class="field"><input id="tanggalFilterRencana" type="date" value="${tanggalFilterRencana}"></div></div>
    ${chips([[`Semua (${total})`,''],[`Perlu Rencana (${perluRencana})`,'Perlu Rencana'],[`Sudah Ada Rencana (${n})`,'Berlangsung']])}
    ${table(['No.','Nama Lengkap','Tujuan Kunjungan','Tanggal Penilaian Awal','Status Rencana','Aksi'], semuaTanggal.map((r,i)=>{const hasPlan=sudahAda(r), action=hasPlan?btn('Lihat Rencana','buatRencana','sm',rencana.indexOf(r)):btn('Buat Rencana','buatRencana','sm',rencana.indexOf(r)); return `<tr><td>${i+1}</td><td>${esc(r.nama)}</td><td>${esc(r.tujuan||'Konsultasi terapi')}</td><td>${esc(r.tgl||'Belum ada')}</td><td>${badge(hasPlan?'Berlangsung':'Perlu Rencana',hasPlan?'done':'')}</td><td>${action}</td></tr>`}), `${total} pasien`)}`,
    {back:'program', sub:'Kelola rencana terapi berdasarkan hasil penilaian awal pasien.'}); },

  buatRencana: () => { const r = pilih.rencana, p=penilaian.find(x=>x.nama===r.nama), h=p?.hasil||{}, plan=r.detail||p?.rencanaData||{}; if(!hasilPenilaianLengkap(p)||p.hasil.butuh!=='Perlu program terapi (beberapa sesi)') return T('program','Buat Rencana Terapi', `${card('Pasien Belum Memenuhi Syarat Program','Rencana lanjutan hanya tersedia setelah Penilaian Awal lengkap dan pasien membutuhkan beberapa sesi terapi.','tint')}<div class="actions">${link('Kembali ke Rencana','rencana')}${p?btn('Buka Penilaian Awal','nilai','primary',penilaian.indexOf(p)):link('Buka Penilaian Awal','penilaian')}</div>`, {back:'rencana',sub:'Pilih pasien dengan penilaian lengkap yang membutuhkan terapi lanjutan.'}); return T('program','Buat Rencana Terapi', `
    <div class="rencana-form-content">
      ${card('Informasi Pasien', cols([['Nama Lengkap',r.nama],['Tujuan Kunjungan',r.tujuan],['Terapis',p?.terapis||'-'],['Tanggal Penilaian',r.tgl]]),'tint rencana-pasien-card')}
      ${card('Hasil Penilaian Awal', info([['Area keluhan',esc(h.area)],['Skala nyeri (0-10)',`${esc(h.nyeri)}/10 (${level(h.nyeri)})`],['Keterbatasan aktivitas',esc(h.batas)],['Catatan hasil pemeriksaan',esc(h.periksa||'Tidak ada catatan')],['Kebutuhan terapi',esc(h.butuh)]]),'rencana-hasil-card')}
      <form id="fRencana" class="rencana-form">
        <div class="rencana-form-grid">
          <section class="card rencana-field-card"><div class="grid2">
            ${field('Tujuan Terapi *','tujuan','area',plan.tujuan||'Mengurangi keluhan pasien dan meningkatkan kemampuan beraktivitas','required')}
            ${field('Jumlah Sesi Direncanakan *','sesi','number',plan.sesi||6,'required min="1"')}
            <div class="field"><label>Frekuensi Terapi *</label><select name="frek" required><option value="">Pilih frekuensi</option>${['1x per minggu','2x per minggu','3x per minggu'].map(o=>`<option ${plan.frek===o?'selected':''}>${o}</option>`).join('')}</select></div>
            ${field('Target Evaluasi Setelah Sejumlah Sesi *','target','area',plan.target||'Pasien mampu beraktivitas dengan keluhan yang berkurang setelah program terapi','required')}</div>
            <label class="req">Jenis Intervensi Terapi</label><div class="grid2 rencana-jenis">${['Terapi Manual','Elektroterapi','Terapi Latihan','Edukasi Postur','Terapi Panas / Dingin','Lainnya'].map(o=>`<label class="option"><input type="checkbox" name="jenis" value="${o}" ${(plan.jenis||['Terapi Manual','Terapi Latihan']).includes(o)?'checked':''}>${o}</label>`).join('')}</div>
          </section>
          <section class="card rencana-catatan-card">${field('Catatan Rencana (Opsional)','cat','area',plan.cat||'')}</section>
        </div>
        <div class="row between rencana-form-actions"><span class="muted">Rencana terapi tersimpan mengikuti data penilaian pasien.</span><div class="row">${link('Batal','rencana')}<button class="btn primary">${r.ada?'Perbarui Rencana':'Simpan Rencana Terapi'}</button></div></div>
      </form>
    </div>`, {back:'rencana', sub:'Susun rencana terapi berdasarkan hasil penilaian awal pasien.', className:'rencana-form-page'}); },

  evaluasi: () => T('program','Evaluasi Rencana Terapi', `<h3 class="mb">Pilih pasien</h3>
    ${table(['Pasien','Program','Sesi'], program.map((p,i)=>({p,i})).sort((a,b)=>a.p.nama.localeCompare(b.p.nama,'id')).map(({p,i})=>{const sesi=hitungSesiProgram(p);return `<tr class="click" data-act="eval" data-arg="${i}"><td>${p.nama}</td><td>${p.prog}</td><td>${sesi.selesai} dari ${sesi.jumlahSesi}</td></tr>`;}), '126 pasien')}
    <p class="muted">Pilih pasien untuk melihat ringkasan progress seluruh sesi.</p>`, {back:'program'}),

  ringkasan: () => { const p = pilih.program, progres = hitungSesiProgram(p), versi = versiTerapiAktif(p), selesai = progres.selesai, sisa = Math.max(0, versi.jumlahSesi - selesai);
    const riwayat = p.riwayatSesi?.length
      ? p.riwayatSesi.slice(0,selesai).map((s,i)=>`<tr><td>${esc(s.nomor||i+1)}</td><td>${esc(s.tanggal? tgl(s.tanggal):'-')}</td><td>${esc(s.nyeriSebelum??'-')} → ${esc(s.nyeriSesudah??'-')}</td></tr>`)
      : [['2',6,5],['5',5,5],['9',3,6],['12',4,4]].slice(0,selesai).map(([d,sebelum,sesudah],i)=>`<tr><td>${i+1}</td><td>${d} Nov 2026</td><td>${sebelum} → ${sesudah}</td></tr>`);
    return T('program','Ringkasan Progress dan Penyesuaian Rencana', `
    ${card('Data Pasien', `<div class="grid2">${info([['Pasien',p.nama],['Sesi',selesai+' dari '+versi.jumlahSesi]])}${info([['Program',p.prog]])}</div>`)}
    <div class="grid2"><div>${card('Rencana Terapi', `${cols([['Target',versi.target],['Jumlah Sesi',versi.jumlahSesi+' sesi']])}<div class="row between" style="margin-top:14px"><b>${selesai} dari ${versi.jumlahSesi} sesi selesai</b><span>${sisa} sesi tersisa</span></div><div class="progress">${[...Array(versi.jumlahSesi).keys()].map(i=>`<i class="${i<selesai?'on':''}"></i>`).join('')}</div>`)}
    ${card('Riwayat Sesi', table(['Sesi','Tanggal','Skala Nyeri (sebelum → sesudah)'], riwayat))}</div>
    <form id="fSesuaikan"><h3 class="mb">Sesuaikan Rencana</h3><label for="sesiBaru">Jumlah sesi baru *</label><div class="session-count-control">${btn('-','step','',-1)}<input type="number" name="sesi" id="sesiBaru" value="${versi.jumlahSesi}" min="${Math.max(4,selesai)}" required style="width:80px;max-width:80px;box-sizing:border-box;text-align:center">${btn('+','step','',1)}</div>
    ${field('Target baru *','target','text','','required placeholder="Contoh: Nyeri berkurang hingga skala 2"')}${field('Tanggal perubahan *','tanggal','date','','required')}<small class="muted field-hint">Contoh: tanggal saat rencana diperbarui.</small>${field('Alasan perubahan *','alasan','area','','required placeholder="Contoh: Target belum tercapai karena pasien masih merasakan nyeri."')}
    <p class="muted">Perubahan disimpan sebagai versi baru. Versi lama tetap tersimpan.</p><div class="actions">${link('Batal','evaluasi')}<button class="btn primary">Simpan perubahan</button></div></form></div>`, {back:'evaluasi'}); },

  versi: () => {
    const p = pilih.program, daftar = p.riwayatRencana?.length ? p.riwayatRencana : [versiTerapiAktif(p)], aktif = daftar[daftar.length-1];
    const sebelumnya = daftar[daftar.length-2] || aktif;
    const riwayat = daftar.slice(0,-1);
    return T('program','Rencana Terapi Diperbarui', `
      ${card(`Rencana Aktif - Versi ${aktif.versi}`, `<div class="versi-active-grid">
        <div><small>Pasien</small><span>${esc(p.nama)}</span></div>
        <div><small>Jumlah Sesi</small><span>${sebelumnya.jumlahSesi} menjadi ${aktif.jumlahSesi} sesi</span></div>
        <div><small>Target</small><span>${esc(aktif.target)}</span></div>
        <div><small>Status</small>${badge('Aktif')}</div>
        <div><small>Tanggal perubahan</small><b>${tgl(aktif.tanggal)}</b></div>
        <div><small>Alasan perubahan</small><b>${esc(aktif.alasan || 'Rencana awal')}</b></div>
      </div>`,'tint')}
      ${card('Riwayat Versi', table(['Versi','Tanggal','Jumlah Sesi','Alasan Perubahan','Status','Aksi'], riwayat.length
        ? riwayat.map((v,i)=>`<tr><td>Versi ${v.versi}</td><td>${tgl(v.tanggal)}</td><td>${v.jumlahSesi}</td><td>${esc(v.alasan || 'Rencana awal')}</td><td>${badge('Arsip')}</td><td>${btn('Lihat detail','lihatVersi','sm',i)}</td></tr>`)
        : ['<tr><td colspan="6" class="muted">Belum ada versi sebelumnya.</td></tr>']))}`, {back:'ringkasan',className:'versi-page'});
  },
  versiDetail: () => {
    const p = pilih.program, v = p.riwayatRencana[pilih.versiDetail];
    const tanggalDibuat = new Date(v.tanggal+'T00:00').toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});
    const namaProgram = p.prog.replace(/^Rehabilitasi\s+/i,'');
    return T('program',`Detail Versi ${v.versi}`, card(`Rencana Terapi ${namaProgram} - Versi ${v.versi}`, `<div class="versi-detail-grid">
      <div><small>Tanggal Dibuat</small><span>${tanggalDibuat}</span></div>
      <div><small>Jumlah Sesi</small><span>${v.jumlahSesi} sesi</span></div>
      <div><small>Target</small><span>${esc(v.target)}</span></div>
      <div><small>Status</small>${badge('Arsip')}</div>
    </div>`), {back:'versi',className:'versi-page'});
  },

  tutup: () => T('program','Tutup Program', `<h3 class="mb">Pilih pasien</h3>
    ${table(['Pasien','Program','Sesi','Status'], program.map((p,i)=>`<tr class="click" data-act="pilihTutup" data-arg="${i}"><td>${p.nama}</td><td>${p.prog}</td><td>${p.sesi}</td><td>${badge(p.status, p.status==='Dihentikan'?'stop':p.status==='Selesai'?'done':'')}</td></tr>`), '126 pasien')}
    <p class="muted">Pilih pasien untuk menutup program.</p>`, {back:'program'}),

  formTutup: () => { const p = pilih.program;
    if (p.status === 'Dihentikan' || p.status === 'Selesai') {
      detailPenutupanProgram(p);
      return pages.ditutup();
    }
    return T('program','Tutup Program', `
    ${card('Data Pasien', `<div class="grid2">${info([['Pasien',p.nama],['Sesi',p.sesi+' sesi']])}${info([['Program',p.prog],['Status Program',badge(p.status,warnaStatus(p.status))]])}</div>`)}
    <form id="fTutup">${card('', field('Pencapaian target *','capai','text','','required placeholder="Target tercapai: nyeri berkurang dari skala 6 menjadi 2"')+field('Kondisi akhir pasien *','kondisi','text','','required placeholder="Pergerakan lutut membaik"')+field('Catatan lanjutan *','lanjut','area','','required placeholder="Latihan mandiri di rumah"'))}
    ${card('', `<label>Status penutupan *</label><div class="close-status-options" role="radiogroup" aria-label="Status penutupan">${['Selesai','Dihentikan'].map(s=>`<label class="close-status-option"><input type="radio" name="status" value="${s}" required>${s}</label>`).join('')}</div>
    <div id="alasanPenutupan" class="field" hidden><label for="alasanTutup">Keterangan Alasan</label><input id="alasanTutup" type="text" name="alasan" disabled placeholder="Tuliskan alasan program dihentikan"></div>`)}
    <div class="actions">${link('Batal','tutup')}<button class="btn primary">Simpan Status</button></div></form>`, {back:'tutup'}); },

  ditutup: () => { const t = pilih.tutup, tanggalDitutup = t.tanggal
    ? new Date(`${t.tanggal}T00:00:00`).toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})
    : '16 November 2026'; return T('program','Program Ditutup', `
    ${card('Program Tertutup', cols([['Pasien',t.nama],['Pencapaian Target',t.capai],['Kondisi Akhir',t.kondisi],['Catatan Lanjutan',t.lanjut], ...(t.status==='Dihentikan'?[['Keterangan Alasan',t.alasan]]:[])]))}
    <div class="note">ⓘ &nbsp;Sesi baru tidak dapat ditambahkan karena program sudah ditutup.</div>
    ${card('Status Program', `${badge(t.status, t.status==='Dihentikan'?'stop':'done')}<p style="margin-top:20px">Ditutup pada ${tanggalDitutup}</p>`)}`, {back:'tutup'}); },

  catatan: () => {
    const aktif = program.filter(p=>p.rencanaData);
    const statis = catatan.filter(([nama])=>!aktif.some(p=>p.nama===nama));
    const rows = [
      ...statis.map(row=>{const [nama,namaProgram,selesai,total,tanggal]=row;return {nama,namaProgram,selesai,total,tanggal,tanggalText:tanggal||'',status:!tanggal?'Belum Mulai':selesai>=total?'Selesai':'Berlangsung',programIndex:-1,dummyIndex:catatan.indexOf(row)};}),
      ...aktif.map(p=>{const tanggal=p.riwayatSesi?.at(-1)?.tanggal||'';return {nama:p.nama,namaProgram:p.prog,selesai:Number(p.sesiSelesai||0),total:Number(p.totalSesi||p.rencanaData.sesi||0),tanggal,tanggalText:tanggal?tgl(tanggal):'',status:p.status==='Selesai'?'Selesai':p.sesiSelesai?'Berlangsung':'Belum Mulai',programIndex:program.indexOf(p)};})
    ];
    const berlanjut=rows.filter(r=>r.status==='Berlangsung').length, selesai=rows.filter(r=>r.status==='Selesai').length, belum=rows.filter(r=>r.status==='Belum Mulai').length;
    const tanggalOptions=[...new Set(rows.map(r=>r.tanggalText).filter(Boolean))], programOptions=[...new Set(rows.map(r=>r.namaProgram).filter(Boolean))];
    const baris=rows.map((r,i)=>`<tr data-status="${esc(r.status)}" data-tanggal="${esc(r.tanggalText)}" data-program="${esc(r.namaProgram)}"><td>${i+1}.</td><td>${esc(r.nama)}</td><td>${esc(r.namaProgram)}</td><td>${r.selesai} / ${r.total} Sesi</td><td>${r.tanggal?esc(tgl(r.tanggal)):r.status==='Belum Mulai'?'<span class="muted">Belum ada sesi</span>':'-'}</td><td>${r.programIndex>=0?`${btn('Lihat Progress','lihatProgressProgram','sm',r.programIndex)} ${btn('Catat Sesi','catatProgram','primary sm',r.programIndex)}`:`${btn('Lihat Progress','lihatProgressDummy','sm',r.dummyIndex)} ${btn('Catat Sesi','catatDummy','primary sm',r.dummyIndex)}`}</td></tr>`);
    return T('catatan','Catatan Sesi', `${search('Cari nama lengkap pasien...')}
      <div class="row mb"><select id="filterTanggalCatatan" style="width:auto"><option value="">Semua Tanggal</option>${tanggalOptions.map(t=>`<option value="${esc(t)}">${esc(t)}</option>`).join('')}</select><select id="filterProgramCatatan" style="width:auto"><option value="">Semua Program Terapi</option>${programOptions.map(p=>`<option value="${esc(p)}">${esc(p)}</option>`).join('')}</select></div>
      ${chips([[`Semua (${rows.length})`,''],[`Berlangsung (${berlanjut})`,'Berlangsung'],[`Selesai (${selesai})`,'Selesai'],[`Belum Mulai (${belum})`,'Belum Mulai']])}
      ${table(['No.','Nama Lengkap Pasien','Program Terapi','Progress Sesi','Jadwal / Tanggal Terakhir','Aksi'],baris,`${rows.length} pasien`)}`,
      {sub:'Catat dan pantau sesi terapi pasien berdasarkan program terapi aktif.'});
  },

  progress: () => {
    const p=pilih.program;
    if (Number.isInteger(pilih.catatanDummy)) {
      const row=catatan[pilih.catatanDummy], sesi=row?.[7]||[];
      return T('catatan','Lihat Progress Sesi',tampilanProgressSesi({nama:row[0],tujuan:row[8],terapis:row[9],namaProgram:row[1],total:row[3],sesi,index:pilih.sesiAktif,aksi:'catatDummy',arg:pilih.catatanDummy}),{back:'catatan',sub:'Riwayat catatan sesi dan perkembangan terapi pasien.'});
    }
    if (p?.rencanaData) {
      const sesi=p.riwayatSesi||[], total=Number(p.totalSesi||p.rencanaData.sesi||0);
      return T('catatan','Lihat Progress Sesi',tampilanProgressSesi({nama:p.nama,tujuan:p.tujuanKunjungan,terapis:p.terapis,namaProgram:p.prog,total,sesi,index:pilih.sesiAktif,aksi:'catatProgram',arg:program.indexOf(p)}),{back:'catatan',sub:'Riwayat catatan sesi dan perkembangan terapi pasien.'});
    }
    return T('catatan','Lihat Progress Sesi', `
    ${card('Sari Wulandari', `<div class="grid2">${info([['Tujuan Kunjungan','Nyeri punggung bawah'],['Jumlah Sesi','10 Sesi']])}${info([['Program Terapi','Terapi Nyeri Punggung Bawah'],['Progress Sesi','3 / 10 Sesi (30%)']])}</div>`,'tint')}
    <div class="with-side">${card('Perkembangan Skala Nyeri', `<svg viewBox="0 0 400 150" width="100%" role="img" aria-label="Grafik skala nyeri 3 sesi">
      <g stroke="#d3dcda">${[20,44,68,92,116].map(y=>`<path d="M30 ${y}H390"/>`).join('')}</g>
      <g font-size="10" fill="#6b7673">${[10,8,6,4,0].map((v,i)=>`<text x="8" y="${24+i*24}">${v}</text>`).join('')}${['Sesi 1','Sesi 2','Sesi 3'].map((s,i)=>`<text x="${55+i*140}" y="140">${s}</text>`).join('')}</g>
      <polyline points="70,56 210,68 350,80" fill="none" stroke="#0f6e61" stroke-width="2"/><polyline points="70,68 210,80 350,92" fill="none" stroke="#0f6e61" stroke-width="2"/>
      ${[[70,56],[210,68],[350,80]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#0f6e61"/><circle cx="${x}" cy="${y+12}" r="5" fill="#fff" stroke="#0f6e61" stroke-width="2"/>`).join('')}</svg>
      <p class="muted">Sebelum Terapi &nbsp; | &nbsp; Sesudah Terapi</p>`) }
    ${card('Ringkasan Progress','<p class="muted">Dibagikan terapis - 16 November 2026</p><p>Skala nyeri menurun, mobilitas membaik, dan pasien lebih nyaman saat beraktivitas.</p>')}</div>
    <div class="with-side" style="grid-template-columns:200px minmax(0,1fr)">${card('Daftar Sesi (3)', [[3,16],[2,14],[1,12]].map(([s,d],i)=>`<button class="chip sesi ${i?'':'on'}" data-act="sesi" data-arg="${s}" style="display:block;width:100%;text-align:left;margin-bottom:8px">Sesi ke-${s}<br><small>${d} Nov 2026</small></button>`).join(''))}
    <div id="detailSesi">${detailSesi(3)}</div></div>`, {back:'catatan', sub:'Riwayat catatan sesi dan perkembangan terapi pasien.'});
  },

  catat: () => {
    const p=pilih.program;
    if (Number.isInteger(pilih.catatanDummy)) {
      const row=catatan[pilih.catatanDummy];
      return formCatatSesi({nama:row[0],tujuan:row[8],terapis:row[9],namaProgram:row[1],selesai:row[2],total:row[3],nyeriSebelum:row[5],catatanPra:row[6],tindakan:'Terapi manual dan latihan gerak sesuai kondisi pasien.',aksiRiwayat:'lihatProgressDummy',argRiwayat:pilih.catatanDummy,aksiSimpan:'catatDummy',argSimpan:pilih.catatanDummy});
    }
    if (p?.rencanaData) {
      const sebelumnya=p.riwayatSesi?.at(-1), nyeriSebelum=sebelumnya?.nyeriSesudah??p.hasilAwal?.nyeri??0;
      const intervensi=Array.isArray(p.rencanaData.jenis)?p.rencanaData.jenis.join(' dan '):'Terapi manual dan latihan gerak sesuai kondisi pasien.';
      return formCatatSesi({nama:p.nama,tujuan:p.tujuanKunjungan,terapis:p.terapis,namaProgram:p.prog,selesai:p.sesiSelesai,total:p.totalSesi,nyeriSebelum,catatanPra:p.hasilAwal?.batas||p.hasilAwal?.area||p.tujuanKunjungan,tindakan:intervensi,aksiRiwayat:'lihatProgressProgram',argRiwayat:program.indexOf(p),aksiSimpan:'catatProgram',argSimpan:program.indexOf(p)});
    }
    pilih.catatanDummy=0;
    const row=catatan[0];
    return formCatatSesi({nama:row[0],tujuan:row[8],terapis:row[9],namaProgram:row[1],selesai:row[2],total:row[3],nyeriSebelum:row[5],catatanPra:row[6],tindakan:'Terapi manual dan latihan gerak sesuai kondisi pasien.',aksiRiwayat:'lihatProgressDummy',argRiwayat:0,aksiSimpan:'catatDummy',argSimpan:0});
  }});

document.addEventListener('click', e => {
  const filter = e.target.closest('[data-filter-penilaian]');
  if (filter) {
    filterStatusPenilaian = filter.dataset.filterPenilaian;
    halamanPenilaian = 1;
    render();
    return;
  }
  const page = e.target.closest('[data-page-penilaian]');
  if (page && !page.disabled) {
    halamanPenilaian = Number(page.dataset.pagePenilaian);
    render();
  }
});

document.addEventListener('input', e => {
  if (e.target.id !== 'cariPenilaian') return;
  const posisi = e.target.selectionStart;
  cariPenilaian = e.target.value;
  halamanPenilaian = 1;
  render();
  const input = $('#cariPenilaian');
  input?.focus();
  if (input && posisi !== null) input.setSelectionRange(posisi, posisi);
});

document.addEventListener('change', e => {
  if (e.target.id === 'tanggalFilterRencana') {
    tanggalFilterRencana = e.target.value;
    render();
    return;
  }
  if (e.target.id === 'tanggalPenilaian') {
    tanggalPenilaian = e.target.value;
    tanggalPenilaianDipilih = true;
    halamanPenilaian = 1;
    render();
  }
});
