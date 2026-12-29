/* Pilihan yang sedang aktif */
const pilih = {jadwal:jadwal[1], antrean:{nama:'Sari Wulandari',jam:'10.30',terapis:'Dewi',ruang:'Ruang Terapi 1',status:'Menunggu'}, penilaian:penilaian[0], rencana:rencana[5], program:program[0],
  alasan:'', tglBaru:'', jamBaru:'', tutup:{nama:'Andini Putri',capai:'Target tercapai',kondisi:'Pergerakan bahu membaik',lanjut:'Latihan mandiri di rumah',status:'Selesai'}};

/* ===== Helper ===== */
const go = h => { closeModal(); if (h === PAGE) return render(); simpan(); location.href = url(h); };
const tgl = iso => iso ? new Date(iso+'T00:00').toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'}) : '';
const badge = (t, c='') => `<span class="badge ${c}">${esc(t)}</span>`;
const warnaStatus = s => ({'Menunggu':'wait','No-show':'red','Dihentikan':'stop','Selesai':'done'}[s] || '');
const btn = (label, act, cls='', arg='') => `<button type="button" class="btn ${cls}" data-act="${act}" data-arg="${arg}">${label}</button>`;
const link = (label, to, cls='') => `<a class="btn ${cls}" href="#${to}">${label}</a>`;
const info = rows => `<dl class="info">${rows.map(([k,v]) => `<dt>${k}</dt><dd>: ${v}</dd>`).join('')}</dl>`;
const cols = rows => `<div class="cols">${rows.map(([k,v]) => `<div><small>${k}</small>${esc(v)}</div>`).join('')}</div>`;
const card = (title, body, cls='') => `<div class="card ${cls}">${title ? `<h3>${title}</h3>` : ''}${body}</div>`;
const field = (label, name, type='text', val='', attr='') =>
  `<div class="field"><label>${label}</label>${type==='area'
    ? `<textarea name="${name}" ${attr}>${esc(val)}</textarea>`
    : `<input type="${type}" name="${name}" value="${esc(val)}" ${attr}>`}</div>`;
const select = (label, name, opts, placeholder) =>
  `<div class="field"><label>${label}</label><select name="${name}" required><option value="">${placeholder}</option>${opts.map(o=>`<option>${o}</option>`).join('')}</select></div>`;
const table = (heads, rows, total, customPager) => {
  const pager = total ? customPager || `<div class="pager"><span>Menampilkan 1–10 dari ${total}</span><span>10 baris per halaman &nbsp;<button disabled>‹</button> <button class="on">1</button> <button>2</button> <button>3</button> <button>›</button></span></div>` : '';
  return `<div class="table-card"><table><thead><tr>${heads.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table>${pager}</div>`;
};
const search = ph => `<div class="field"><input class="search" type="search" placeholder="${ph}"></div>`;
const chips = list => `<div class="chips">${list.map(([l,f],i)=>`<button class="chip ${i?'':'on'}" data-filter="${f}">${l}</button>`).join('')}</div>`;
const slider = val => { const nilai = Math.max(0,Math.min(10,Number(val)||0)); return `<div class="pain"><div class="pain-track"><input class="pain-range" type="range" name="nyeri" min="0" max="10" value="${nilai}" style="--range-progress:${nilai*10}%">
  <div class="scale">${[...Array(11).keys()].map(n=>`<span style="--tick-position:${n*10}%" class="${n<=nilai?'passed':''} ${n===nilai?'current':''}">${n}</span>`).join('')}</div><small class="muted scale-caption">0 = tidak nyeri, 10 = sangat nyeri</small></div>
  <div class="pain-box"><span id="nyeriVal">${val}</span><small id="nyeriTxt">${level(val)}</small></div></div>`;
};
function level(n){ return n==0 ? 'Tidak nyeri' : n<=3 ? 'Ringan' : n<=6 ? 'Sedang' : 'Berat'; }

function layout(role, active, title, body, {back, sub, extra='', className=''} = {}){
  const menu = role === 'Resepsionis'
    ? [['Jadwal Terapi','janji'],['Antrean','antrean'],['Data Pasien','pasien']]
    : [['Penilaian Awal','penilaian'],['Program Terapi','program'],['Catatan Sesi','catatan']];
  return `<div class="layout ${className}"><aside class="sidebar"><div class="brand">Klinik Movana</div>
    ${menu.map(([l,h])=>`<a class="nav ${h===active?'active':''}" href="#${h}">${l}</a>`).join('')}
    <a class="nav logout" href="#masuk">Keluar</a></aside>
    <main><div class="topbar"><div><div class="title">${back?`<a class="back" href="#${back}" style="text-decoration:none;color:inherit">←</a>`:''}<h1>${title}</h1></div>
    ${sub?`<p class="subtitle">${sub}</p>`:''}</div><div class="user">👤 ${role}${extra}</div></div>${body}</main></div>`;
}
const R = (...a) => layout('Resepsionis', ...a);
const T = (...a) => layout('Terapis', ...a);

/* ===== Modal ===== */
function modal(html){ $('#modal').innerHTML = `<div class="overlay"><div class="dialog"><button class="x" data-act="tutupModal">×</button>${html}</div></div>`; }
function closeModal(){ $('#modal').innerHTML = ''; }
const confirmBox = (icon, title, text, buttons, cls='') => modal(`<div class="icon ${cls}">${icon}</div><h2>${title}</h2><p class="muted" style="margin-top:8px">${text}</p><div class="actions">${buttons}</div>`);

const dataPasien = a => card('👤 Data Pasien', info([['Nama Lengkap',esc(a.nama)],['Nomor Telepon','081234567890'],['Jenis Kelamin','Perempuan'],['Tanggal Lahir','12/08/2004 (22 tahun)'],['Kontak Darurat','-']]));
const jadwalKartu = (a, status) => card('📅 Jadwal Terapi', info([['Tanggal','20/11/2026'],['Jam Janji',a.jam],['Terapis',a.terapis],['Ruangan',a.ruang], ...(status?[['Status Pelayanan',badge(a.status,warnaStatus(a.status))],['Status Kehadiran','-']]:[])]));
const jadwalSaatIni = () => {
  const jadwalAktif = pilih.jadwal || {};
  const waktu = rincianWaktuJadwal(jadwalAktif);
  const antreanAktif = waktu && antrean.find(a => a.nama === jadwalAktif.nama && a.tanggal === waktu.tanggal && a.jam === waktu.jam);
  const [jamMulai, menitMulai] = (waktu?.jam || '').split('.');
  const jam = waktu
    ? `${String(jamMulai).padStart(2,'0')}.${menitMulai} – ${String((Number(jamMulai)+1)%24).padStart(2,'0')}.${menitMulai} WIB`
    : '-';
  const tanggal = waktu
    ? new Date(`${waktu.tanggal}T00:00:00`).toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})
    : jadwalAktif.waktu || 'Belum ada';
  return card('Jadwal Saat Ini', `<div class="grid2">
    ${info([['Tanggal',esc(tanggal)],['Terapis',esc(jadwalAktif.terapis || jadwalAktif.th || antreanAktif?.terapis || '-')]])}
    ${info([['Jam',esc(jam)],['Ruangan',esc(jadwalAktif.ruang || jadwalAktif.r || antreanAktif?.ruang || 'Ruang Terapi 2')]])}
  </div>`);
};

const pages = {
  masuk: () => `<div class="login"><div class="card"><h2>Klinik Movana</h2><p class="muted">Masuk sebagai</p>${link('Resepsionis','janji','primary')}${link('Terapis','penilaian')}</div></div>`
};


function slotButtons(aktif){
  return ['08.00','09.00','10.00','11.00','13.00'].map((j,i)=>`<button type="button" class="btn slot ${j===aktif?'primary':''}" data-act="slot" data-arg="${j}" ${i<2?'disabled':''}>${j}</button>`).join('');
}
function listLatihan(edit){
  return latihan.map((l,i)=>`<div class="exercise"><div><b>${esc(l.nama)}</b><br><span class="muted">${esc(l.desk)}</span></div>
    <div class="row">⟳ ${esc(l.rep)} &nbsp; ≋ ${esc(l.set)} &nbsp; 📅 ${esc(l.frek)} ${edit?btn('✎','latihanBaru','sm',i)+btn('🗑','hapusLatihan','sm',i):''}</div></div>`).join('');
}
function detailSesi(s){
  const d = {3:['16 Nov 2026',5,4],2:['14 Nov 2026',6,5],1:['12 Nov 2026',7,6]}[s];
  return card(`Detail Sesi ke-${s}`, `<div class="row between mb">${cols([['Tanggal Sesi',d[0]],['Tindakan yang Dilakukan','Terapi manual dan penguatan inti']])}${link('✎ Ubah Catatan','catat','sm')}</div>
    <div class="note">Sebelum terapi: <b>${d[1]}/10</b> ${badge(level(d[1]))} &nbsp; Sesudah terapi: <b>${d[2]}/10</b> ${badge(level(d[2]))}</div>
    <div class="card"><h3>Ringkasan Progress</h3><p class="muted">Dibagikan terapis · 16 November 2026</p><p>Skala nyeri menurun, mobilitas membaik, dan pasien lebih nyaman saat beraktivitas. Lanjutkan latihan sesuai instruksi.</p></div><h3>Latihan Rumah</h3>${listLatihan(false)}`);
}

