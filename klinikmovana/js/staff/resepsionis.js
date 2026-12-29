let halamanJanji = 1;
const barisPerHalamanJanji = 10;
let halamanPasien = 1;
const barisPerHalamanPasien = 10;
let cariPasien = '';
let halamanAntrean = 1;
let tanggalFilterAntrean = '2026-11-20';
let cariAntrean = '';
let statusFilterAntrean = '';
const detailPasienJanji = [
  ['Aini Rana Salsabil','0876425287879','27/05/1996','Perempuan','Rina Salsabil','081355501234'],
  ['Andi Pratama','0812-3456-7890','09/11/1988','Laki-laki','Dinda Pratama','081234567891'],
  ['Andini Putri','0813-2200-4411','21/04/2001','Perempuan','Rina Putri','081322004412'],
  ['Bima Saputra','0821-7788-1020','15/01/1979','Laki-laki','Dewi Saputra','082177881021'],
  ['Budi Hartono','0857-3300-1188','06/07/1990','Laki-laki','Siti Hartono','085733001189'],
  ['Budi Santoso','0812-9000-2211','30/12/1985','Laki-laki','Rina Santoso','081290002212'],
  ['Citra Lestari','0857-6001-3322','11/03/2003','Perempuan','Maya Lestari','085760013323'],
  ['Dewi Lestari','0813-4410-7799','18/10/1994','Perempuan','Agus Lestari','081344107800'],
  ['Hendra Wijaya','0852-1100-6633','02/06/1975','Laki-laki','Rani Wijaya','085211066334'],
  ['Rina Kartika','0878-5521-9004','23/08/1999','Perempuan','Dedi Kartika','087855219005'],
  ['Rizky Maulana','0819-3020-4455','04/02/1991','Laki-laki','Nina Maulana','081930204456'],
  ['Sari Wulandari','0813-4821-9034','16/09/1987','Perempuan','Dewi Wulandari','081348219035'],
  ['Maya Putri','0812-8834-1209','05/10/1997','Perempuan','Rina Putri','081288341210'],
  ['Rizky Saputra','0821-6504-3318','19/01/1992','Laki-laki','Dina Saputra','082165043319'],
  ['Nina Lestari','0856-7712-9045','22/04/1984','Perempuan','Rudi Lestari','085677129046'],
  ['Dimas Nugroho','0813-9045-2187','13/07/2001','Laki-laki','Sari Nugroho','081390452188'],
  ['Intan Permata','0819-4412-8033','08/12/1978','Perempuan','Budi Permata','081944128034'],
  ['Fajar Hidayat','0857-6120-5591','25/03/1995','Laki-laki','Maya Hidayat','085761205592'],
  ['Rina Oktavia','0822-3390-1478','30/11/1989','Perempuan','Dedi Oktavia','082233901479']
].map(([nama,telp,lahir,jk,kn,kt]) => ({nama,telp,lahir,jk,kn,kt}));

const dataTambahanJanji = [
  ['Alya Rahma','0812-7700-1101','25 Nov 2026 · 09.00','Rani','31/07/1983','Perempuan','Rina Rahma','081277001111'],
  ['Bagas Putra','0812-7700-1102','25 Nov 2026 · 10.00','Dewi','02/01/2004','Laki-laki','Dedi Putra','081277001112'],
  ['Citra Nabila','0812-7700-1103','25 Nov 2026 · 11.00','Arif','15/09/1977','Perempuan','Maya Nabila','081277001113'],
  ['Deni Kurniawan','0812-7700-1104','26 Nov 2026 · 09.00','Rani','28/04/1986','Laki-laki','Siti Kurniawan','081277001114'],
  ['Eka Pratiwi','0812-7700-1105','26 Nov 2026 · 10.00','Dewi','08/12/2002','Perempuan','Agus Pratiwi','081277001115'],
  ['Farhan Maulana','0812-7700-1106','26 Nov 2026 · 11.00','Arif','19/03/1974','Laki-laki','Nina Maulana','081277001116'],
  ['Gita Permata','0812-7700-1107','27 Nov 2026 · 09.00','Rani','05/06/1993','Perempuan','Rudi Permata','081277001117'],
  ['Hani Safitri','0812-7700-1108','27 Nov 2026 · 10.00','Dewi','24/11/1981','Perempuan','Dewi Safitri','081277001118'],
  ['Joko Saputra','0812-7700-1109','27 Nov 2026 · 11.00','Arif','13/02/2000','Laki-laki','Rina Saputra','081277001119'],
  ['Karin Amalia','0812-7700-1110','28 Nov 2026 · 09.00','Rani','29/09/1988','Perempuan','Budi Amalia','081277001120']
].map(([nama,telp,waktu,terapis,lahir,jk,kn,kt]) => ({nama,telp,waktu,terapis,lahir,jk,kn,kt}));

function pastikanDataJanji() {
  for (const contoh of dataTambahanJanji) {
    const ada = jadwal.find(j => j.nama === contoh.nama);
    if (!ada && jadwal.length < 20) jadwal.push({...contoh});
    else {
      if (ada) for (const k of ['lahir','jk','kn','kt']) {
        if (k === 'lahir' && contoh[k]) ada[k] = contoh[k];
        else if (!ada[k] && contoh[k]) ada[k] = contoh[k];
      }
    }
  }
}

function sinkronkanPasienJanji() {
  for (const detail of detailPasienJanji) {
    let terdaftar = pasien.find(p => p[0] === detail.nama || p[1] === detail.telp);
    if (!terdaftar) {
      terdaftar = [detail.nama, detail.telp, '', detail.lahir, detail.jk, detail.kn, detail.kt];
      pasien.push(terdaftar);
    } else {
      terdaftar[1] = detail.telp;
      terdaftar[3] = detail.lahir;
      if (!terdaftar[4] || terdaftar[4] === '-') terdaftar[4] = detail.jk;
      if (!terdaftar[5] || terdaftar[5] === '-') terdaftar[5] = detail.kn;
      if (!terdaftar[6] || terdaftar[6] === '-') terdaftar[6] = detail.kt;
    }
  }
  for (const detail of dataTambahanJanji) {
    const terdaftar = pasien.find(p => p[0] === detail.nama || p[1] === detail.telp);
    if (terdaftar) terdaftar[3] = detail.lahir;
  }
  const sumber = [
    ...(Array.isArray(db?.p) ? db.p.map(p => ({
      nama:p.n, telp:p.tel, lahir:p.lahir || p.tanggalLahir || p.birthDate,
      jk:p.jk || p.jenisKelamin || p.gender, kn:p.kn || p.kontakDarurat,
      kt:p.kt || p.teleponDarurat || p.teleponKontakDarurat
    })) : []),
    ...jadwal.map(j => ({nama:j.nama, telp:j.telp, lahir:j.lahir, jk:j.jk, kn:j.kn, kt:j.kt}))
  ];
  for (const item of sumber) {
    if (!item.nama) continue;
    let terdaftar = pasien.find(p => p[0] === item.nama || (item.telp && p[1] === item.telp));
    if (!terdaftar) {
      terdaftar = [item.nama, item.telp || '-', '', item.lahir || '-', item.jk || '-', item.kn || '-', item.kt || '-'];
      pasien.push(terdaftar);
    } else {
      if ((!terdaftar[1] || terdaftar[1] === '-') && item.telp) terdaftar[1] = item.telp;
      if ((!terdaftar[3] || terdaftar[3] === '-') && item.lahir) terdaftar[3] = item.lahir;
      if ((!terdaftar[4] || terdaftar[4] === '-') && item.jk) terdaftar[4] = item.jk;
      if ((!terdaftar[5] || terdaftar[5] === '-') && item.kn) terdaftar[5] = item.kn;
      if ((!terdaftar[6] || terdaftar[6] === '-') && item.kt) terdaftar[6] = item.kt;
    }
  }
}

function tampilkanTanggalLahir(value) {
  if (!value || value === '-') return '-';
  const iso = String(value).match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return iso ? `${iso[3]}/${iso[2]}/${iso[1]}` : String(value);
}

function tanggalHariIni() {
  const hariIni = new Date();
  const bulan = String(hariIni.getMonth() + 1).padStart(2, '0');
  const hari = String(hariIni.getDate()).padStart(2, '0');
  return `${hariIni.getFullYear()}-${bulan}-${hari}`;
}

function perbaruiSlotJanji() {
  const form = $('#fBuat');
  const target = $('#slots');
  if (!form || !target) return;
  const tanggal = form.elements.namedItem('tanggal').value;
  const terapis = form.elements.namedItem('terapis').value;
  const ruangan = form.elements.namedItem('ruang').value;
  if (!tanggal || !terapis || !ruangan) {
    pilih.slotBuat = '';
    target.innerHTML = '<span class="muted">Pilih tanggal, terapis, dan ruangan untuk melihat slot tersedia.</span>';
    return;
  }
  if (tanggal < tanggalHariIni()) {
    pilih.slotBuat = '';
    target.innerHTML = '<span class="muted">Tanggal janji tidak boleh sebelum hari ini.</span>';
    return;
  }

  const tanggalTampil = tgl(tanggal);
  const semuaSlot = ['08.00','09.00','10.00','11.00','13.00'];
  const tersedia = semuaSlot.filter(jam => !jadwal.some(j => {
    const waktu = j.waktu || (j.tgl && j.jam ? `${tgl(j.tgl)} · ${j.jam}` : '');
    const jadwalTerapis = j.terapis || j.th || '';
    const jadwalRuangan = j.ruang || j.r || '';
    const bentrok = jadwalTerapis === terapis || jadwalRuangan === ruangan;
    return waktu.startsWith(tanggalTampil) && waktu.includes(`· ${jam}`) && bentrok && j.s !== 'Batal';
  }));

  if (!tersedia.length) {
    pilih.slotBuat = '';
    target.innerHTML = '<span class="muted">Tidak ada slot tersedia untuk pilihan ini.</span>';
    return;
  }
  if (!tersedia.includes(pilih.slotBuat)) pilih.slotBuat = '';
  target.innerHTML = semuaSlot.map(jam => `<button type="button" class="btn slot ${pilih.slotBuat===jam?'primary':''}" data-act="slot" data-arg="${jam}" ${tersedia.includes(jam)?'':'disabled'}>${jam}</button>`).join('');
}

function rincianWaktuJadwal(j) {
  if (j.tgl && j.jam) return {tanggal:j.tgl, jam:j.jam};
  const match = String(j.waktu || '').match(/^(\d{1,2})\s+([A-Za-z]{3})\s+(\d{4})\s*[·]\s*(\d{1,2}\.\d{2})/);
  if (!match) return null;
  const bulan = {Jan:'01',Feb:'02',Mar:'03',Apr:'04',Mei:'05',Jun:'06',Jul:'07',Agu:'08',Sep:'09',Okt:'10',Nov:'11',Des:'12'}[match[2]];
  if (!bulan) return null;
  return {tanggal:`${match[3]}-${bulan}-${String(match[1]).padStart(2,'0')}`,jam:match[4]};
}

function sinkronkanAntreanDenganJadwal() {
  for (const item of antrean) if (!item.tanggal) item.tanggal = '2026-11-20';
  for (const j of jadwal) {
    const waktu = rincianWaktuJadwal(j);
    if (!waktu || j.s === 'Batal') continue;
    const nama = j.nama || '';
    const terapis = j.terapis || j.th || '';
    const ruang = j.ruang || j.r || 'Ruang Terapi 2';
    const ada = antrean.find(a => a.nama === nama && a.tanggal === waktu.tanggal && a.jam === waktu.jam);
    if (ada) {
      if (terapis) ada.terapis = terapis;
      if (ruang) ada.ruang = ruang;
      continue;
    }
    antrean.push({nama,tanggal:waktu.tanggal,jam:waktu.jam,terapis,ruang,status:j.s === 'No-show' ? 'No-show' : 'Menunggu'});
  }
}

function tanggalAntreanTampil(value) {
  if (!value) return '-';
  const match = String(value).match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return match ? `${match[3]}/${match[2]}/${match[1]}` : String(value);
}

function umurPasien(value) {
  if (!value || value === '-') return '';
  let parts = String(value).match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (parts) parts = [parts[0], parts[3], parts[2], parts[1]];
  else parts = String(value).match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!parts) return '';
  const lahir = new Date(+parts[1], +parts[2]-1, +parts[3]);
  const sekarang = new Date();
  let umur = sekarang.getFullYear() - lahir.getFullYear();
  if (sekarang.getMonth() < lahir.getMonth() || (sekarang.getMonth() === lahir.getMonth() && sekarang.getDate() < lahir.getDate())) umur--;
  return umur >= 0 ? ` (${umur} tahun)` : '';
}

function dataPasienAntrean(a) {
  sinkronkanPasienJanji();
  const p = pasien.find(item => item[0] === a.nama || (a.telp && item[1] === a.telp));
  const lahir = p?.[3] || a.lahir || '-';
  const darurat = p?.[5] && p?.[6] ? `${p[5]}, ${p[6]}` : '-';
  return card('👤 Data Pasien', info([
    ['Nama Lengkap',esc(p?.[0] || a.nama || '-')],
    ['Nomor Telepon',esc(p?.[1] || a.telp || '-')],
    ['Jenis Kelamin',esc(p?.[4] || a.jk || '-')],
    ['Tanggal Lahir',esc(tampilkanTanggalLahir(lahir) + umurPasien(lahir))],
    ['Kontak Darurat',esc(darurat)]
  ]));
}

function jadwalKartuAntrean(a, tampilkanStatus = false) {
  return card('🗓️ Jadwal Terapi', info([
    ['Tanggal',esc(tanggalAntreanTampil(a.tanggal || a.tgl) || '-')],
    ['Jam Janji',esc(a.jam || '-')],
    ['Terapis',esc(a.terapis || '-')],
    ['Ruangan',esc(a.ruang || '-')],
    ...(tampilkanStatus ? [['Status Pelayanan',badge(a.status,warnaStatus(a.status))],['Status Kehadiran','-']] : [])
  ]));
}

Object.assign(pages, {
  /* --- Resepsionis --- */
  janji: () => {
    pastikanDataJanji();
    sinkronkanPasienJanji();
    const total = jadwal.length;
    const jumlahHalaman = Math.max(1, Math.ceil(total / barisPerHalamanJanji));
    halamanJanji = Math.min(halamanJanji, jumlahHalaman);
    const awal = (halamanJanji - 1) * barisPerHalamanJanji;
    const akhir = Math.min(awal + barisPerHalamanJanji, total);
    const baris = jadwal.slice(awal, akhir).map((j, offset) => {
      const i = awal + offset;
      const dibatalkan = j.statusJadwal === 'Dibatalkan' || j.s === 'Batal';
      const kelasBaris = dibatalkan ? 'jadwal-dibatalkan' : j.statusJadwal === 'Dijadwalkan ulang' ? 'jadwal-diubah' : '';
      return `<tr class="${kelasBaris}"><td>${i+1}</td><td>${esc(j.nama)}</td><td>${esc(j.telp)}</td>
      <td>${j.waktu?esc(j.waktu):'<span class="muted">Belum ada</span>'}</td><td>${esc(j.terapis)||'—'}</td>
      <td>${j.waktu && !dibatalkan?btn('Jadwal ulang','ulang','soft sm',i)+' '+btn('Batal','batal','pink sm',i):'—'}</td></tr>`;
    });
    return R('janji','Janji Terapi', `
    <div class="chips"><button class="chip on" data-filter="">Semua tanggal</button><button class="chip" data-filter="20 Nov 2026">Hari ini</button>
    <input type="date" id="filterTgl" style="width:180px"></div>${search('Ketik nama atau nomor telepon')}
    ${table(['No.','Nama','Telepon','Tanggal dan jam','Terapis','Aksi'], baris)}
    <div class="pager"><span>Menampilkan ${total ? awal+1 : 0}–${akhir} dari ${total} janji</span>
      <span>10 baris per halaman &nbsp; Halaman ${halamanJanji} dari ${jumlahHalaman} &nbsp;
        <button type="button" data-page-janji="${halamanJanji-1}" ${halamanJanji===1?'disabled':''}>‹</button>
        ${Array.from({length:jumlahHalaman},(_,i)=>`<button type="button" class="${i+1===halamanJanji?'on':''}" data-page-janji="${i+1}">${i+1}</button>`).join(' ')}
        <button type="button" data-page-janji="${halamanJanji+1}" ${halamanJanji===jumlahHalaman?'disabled':''}>›</button>
      </span>
    </div>`, {extra: link('+ Buat janji','buat','primary')});
  },

  
buat: () => {
  pastikanDataJanji();
  sinkronkanPasienJanji();
  const pasienAwal = pasien.find(p => p[0] === jadwal[0]?.nama) || pasien.find(p => p[0] === 'Andi Pratama') || pasien[0];
  const tanggalMinimum = tanggalHariIni();
  return R('janji','Buat Janji Terapi', `
  <form id="fBuat" class="with-side buat-janji">
    <div class="buat-content">
      ${card('Pasien', `
        <div class="seg">
          ${btn('Pasien terdaftar','tipe','primary','lama')}
          ${btn('Pasien baru','tipe','','baru')}
        </div>

        <fieldset id="lama" style="border:0">
          <div id="cariPasienWrap" hidden>
            ${field('Cari pasien *','cari','search',pasienAwal?.[0] || '','list="daftar" required placeholder="Ketik nama atau nomor telepon"')}
            <datalist id="daftar">
              ${pasien.map(p=>`
                <option value="${p[0]}" label="${p[1]}"></option>
                <option value="${p[1]}" label="${p[0]}"></option>
              `).join('')}
            </datalist>
          </div>

          
<div id="infoPasien" class="patient-info">
  <div class="patient-info-title">Informasi Pasien</div>

  <div class="patient-info-body">
          <div class="patient-info-item">
            <strong>Nama Lengkap</strong>
      <span id="infoNama">${esc(pasienAwal?.[0] || '-')}</span>
    </div>

    <div class="patient-info-item">
      <strong>Nomor Telepon</strong>
      <span id="infoTelp">${esc(pasienAwal?.[1] || '-')}</span>
    </div>

    <div class="patient-info-item">
      <strong>Tanggal Lahir</strong>
      <span id="infoLahir">${esc(tampilkanTanggalLahir(pasienAwal?.[3]))}</span>
    </div>

    <div class="patient-info-item">
      <strong>Jenis Kelamin</strong>
      <span id="infoJK">${esc(pasienAwal?.[4] || '-')}</span>
    </div>

  </div>

  <div class="patient-info-actions">
    <button type="button" id="btnGantiPasien" class="btn soft">
      Ganti pasien
    </button>
  </div>
</div>

        </fieldset>

        <fieldset id="baru" style="border:0" hidden disabled>
          <div class="grid2">
            ${field('Nama lengkap','nama','text','','required placeholder="Masukkan nama lengkap"')}
            ${select('Jenis kelamin','jk',['Laki-laki','Perempuan'],'Pilih jenis kelamin')}
            ${field('Tanggal lahir','lahir','date','','required')}
            ${field('Nomor telepon','telp','tel','','required placeholder="Masukkan nomor telepon"')}
          </div>
        </fieldset>
      `)}

      <fieldset id="darurat" style="border:0" hidden disabled>
        ${card('Kontak Darurat', `
          <div class="grid2">
            ${field('Nama kontak darurat','dnama','text','','required placeholder="Masukkan nama"')}
            ${field('Telepon kontak darurat','dtelp','tel','','required placeholder="Masukkan nomor"')}
          </div>
        `)}
      </fieldset>

      ${card('Detail Janji', `
        <div class="grid2">
            ${field('Tanggal','tanggal','date',tanggalMinimum,`required min="${tanggalMinimum}"`)}
          ${select('Terapis','terapis',['Rani','Dewi','Arif'],'Pilih terapis')}
          ${select('Ruangan','ruang',['Ruang Terapi 1','Ruang Terapi 2','Ruang Terapi 3'],'Pilih ruangan')}

          <div class="field">
            <label>Slot jadwal</label>
            <div id="slots" class="row slots"><span class="muted">Pilih tanggal, terapis, dan ruangan untuk melihat slot tersedia.</span></div>
          </div>
        </div>

        <p class="muted mb">Pilih tanggal dan terapis untuk melihat slot yang tersedia.</p>
        ${field('Tujuan kunjungan (opsional)','tujuan','text','','placeholder="Tambahkan tujuan kunjungan"')}
      `)}
    </div>

    <aside class="buat-summary">
      ${card('Ringkasan Janji','<div id="ringkas"></div>','tint')}
      <button class="btn primary" id="konfirmasi" style="width:100%" disabled>
        Konfirmasi Janji
      </button>
      <p class="muted" id="hint" style="font-size:12px;margin:8px 0">
        Lengkapi kolom wajib untuk melanjutkan.
      </p>
      <a class="btn buat-cancel" href="#janji" style="width:100%;text-align:center">
        Batal
      </a>
    </aside>
  </form>
`, {back:'janji', sub:'Semua kolom wajib diisi, kecuali yang bertanda "opsional".'});
},

  ulang: () => R('janji','Jadwal Ulang', `<p class="mb">Jadwal yang akan dijadwalkan ulang</p>${jadwalSaatIni()}<form id="fUlang">
    ${card('Pilih Slot Jadwal Baru', `<div class="form-row"><label>Tanggal *</label><input type="date" name="tanggal" value="" required></div>
      <div class="form-row"><label>Pilih Jam *</label><div class="row slots" role="group" aria-label="Pilih jam" aria-required="true">${slotButtons(pilih.jamBaru)}</div></div>
      <div id="slotInfo" class="note ok slim" hidden>ⓘ &nbsp; Slot tersedia</div>`)}
    ${card('Alasan Jadwal Ulang', field('Alasan *','alasan','area','','required placeholder="Contoh: Pasien meminta perubahan jadwal"'))}
    <div class="actions">${link('Batal','janji')}<button class="btn primary">Simpan Perubahan</button></div></form>`, {back:'janji'}),

  diperbarui: () => R('janji','Jadwal Diperbarui', `<div class="note ok">Perubahan tersimpan. Alasan sudah dicatat.</div>
    ${card('Riwayat Perubahan', table(['Waktu','Tindakan','Jadwal Sebelumnya','Jadwal Baru','Alasan'], [`<tr><td>16 Nov 2026, 16.30</td><td>Jadwal ulang</td><td>18 Nov 2026, 10.00–11.00</td><td>${tgl(pilih.tglBaru)}, ${pilih.jamBaru}–${String(parseInt(pilih.jamBaru,10)+1).padStart(2,'0')}.00</td><td>${esc(pilih.alasan||'Pasien meminta perubahan jadwal')}</td></tr>`]))}`, {back:'janji'}),

  batalkan: () => R('janji','Batalkan Jadwal', `<p class="mb">Jadwal yang akan dibatalkan</p>${jadwalSaatIni()}
    <form id="fBatal">${field('Alasan Pembatalan *','alasan','area','','required placeholder="Contoh: Pasien berhalangan hadir"')}
    <p class="muted">Alasan dicatat dan tersimpan di riwayat perubahan.</p>
    <div class="actions">${link('Batal','janji')}<button class="btn primary">Simpan Perubahan</button></div></form>`, {back:'janji'}),

  dibatalkan: () => R('janji','Jadwal Dibatalkan', `<div class="note">Pembatalan tersimpan. Alasan sudah dicatat.</div>
    ${card('Riwayat Perubahan', table(['Waktu','Tindakan','Jadwal yang Dibatalkan','Alasan'], [`<tr><td>16 Nov 2026, 16.30</td><td>Batalkan</td><td>18 Nov 2026, 10.00–11.00</td><td>${esc(pilih.alasan||'Pasien berhalangan hadir')}</td></tr>`]))}`, {back:'janji'}),

  antrean: () => {
    sinkronkanAntreanDenganJadwal();
    sinkronkanPasienJanji();
    const semua = antrean.map((a,i) => ({a,i})).filter(({a}) => a.status !== 'Batal' && (a.tanggal || '2026-11-20') === tanggalFilterAntrean);
    const statuses = [
      ['', 'Semua'], ['Menunggu','Menunggu'], ['Sedang Berlangsung','Sedang Berlangsung'],
      ['Selesai','Selesai'], ['No-show','No-show']
    ];
    const cocokCari = ({a}) => `${a.nama} ${a.terapis} ${a.ruang}`.toLowerCase().includes(cariAntrean.toLowerCase());
    const hasil = semua.filter(cocokCari).filter(({a}) => !statusFilterAntrean || a.status === statusFilterAntrean);
    const jumlahHalaman = Math.max(1, Math.ceil(hasil.length / 10));
    halamanAntrean = Math.min(halamanAntrean, jumlahHalaman);
    const awal = (halamanAntrean - 1) * 10;
    const baris = hasil.slice(awal, awal + 10).map(({a,i}, offset) => `<tr><td>${awal+offset+1}</td><td>${esc(a.nama)}</td><td>${esc(a.jam)}</td><td>${esc(a.terapis)}</td><td>${esc(a.ruang||'—')}</td>
      <td class="antrean-status-cell">${badge(a.status,warnaStatus(a.status))}</td><td>${a.status==='Menunggu'?`<div class="row">${btn('Check-in ›','checkin','soft sm',i)}${btn('✕ No-show ›','noshow','pink sm',i)}</div>`:'—'}</td></tr>`);
    const footer = `<div class="pager"><span>${hasil.length ? `${awal+1}–${Math.min(awal+10,hasil.length)}` : '0'} dari ${hasil.length} antrean</span><span>Baris per halaman <button type="button" disabled>10</button> &nbsp; Halaman ${halamanAntrean} dari ${jumlahHalaman} <button type="button" data-page-antrean="${halamanAntrean-1}" ${halamanAntrean===1?'disabled':''}>‹</button> <button type="button" data-page-antrean="${halamanAntrean+1}" ${halamanAntrean===jumlahHalaman?'disabled':''}>›</button></span></div>`;
    const daftar = table(['No','Nama Lengkap','Jam','Terapis','Ruangan','Status','Aksi'], baris)
      .replace('<th>Status</th>', '<th class="antrean-status-cell">Status</th>')
      .replace('</table></div>', `</table>${footer}</div>`);
    return R('antrean','Antrean', `<div class="antrean-controls">
      <div class="field"><label for="tanggalAntrean">Tanggal Pelayanan</label><input id="tanggalAntrean" type="date" value="${tanggalFilterAntrean}"></div>
      <div class="field"><label class="sr-only" for="cariAntrean">Cari nama pasien</label><input id="cariAntrean" class="search" type="search" value="${esc(cariAntrean)}" placeholder="Cari nama pasien..."></div>
    </div>
    <div class="chips antrean-filters">${statuses.map(([value,label]) => `<button type="button" class="chip ${statusFilterAntrean===value?'on':''}" data-antrean-filter="${value}">${label} (${semua.filter(({a})=>!value||a.status===value).length})</button>`).join('')}</div>
    ${daftar}`, {sub:'Kelola antrean pasien sesuai jadwal terapi.', className:'antrean-page'});
  },

  checkin: () => R('antrean','Check-in Pasien', `<div class="grid2">${dataPasienAntrean(pilih.antrean)}${jadwalKartuAntrean(pilih.antrean,true)}</div>
    <div class="note">ⓘ Konfirmasi kehadiran pasien untuk memulai layanan.</div>
    <div class="actions">${link('Batal','antrean')}${btn('Check-in','tanyaCheckin','primary')}</div>`, {back:'antrean'}),

  checkinOk: () => R('antrean','Check-in Berhasil', `
    <div class="card tint hero"><div class="icon">✓</div><h2>Check-in Berhasil</h2><p class="muted">Pasien ${esc(pilih.antrean.nama)} telah melakukan check-in dan masuk ke dalam antrean terapi.</p></div>
    ${card('', `<div class="row" style="gap:48px"><div style="text-align:center"><p class="mb">Nomor Antrean</p><div class="ticket">A-012</div></div>
      ${info([['Nama Lengkap',esc(pilih.antrean.nama)],['Jadwal Terapi',`${tanggalAntreanTampil(pilih.antrean.tanggal||pilih.antrean.tgl)}, ${esc(pilih.antrean.jam)}`],['Status Pelayanan',badge(pilih.antrean.status,warnaStatus(pilih.antrean.status))],['Status Kehadiran',badge(pilih.antrean.hadir?'Hadir':'-')]])}</div>`)}
    <div class="actions">${link('Kembali ke Antrean','antrean')}</div>`, {back:'antrean'}),

  noshow: () => R('antrean','Konfirmasi No-show', `<div class="grid2">${dataPasienAntrean(pilih.antrean)}${jadwalKartuAntrean(pilih.antrean)}</div>
    ${card('ⓘ Konfirmasi No-show', `<p><b>Apakah kamu yakin ingin menandai pasien ${esc(pilih.antrean.nama)} sebagai tidak hadir (No-show)?</b></p><p class="muted">Status kehadiran akan diubah menjadi Tidak Hadir (No-show) dan disimpan oleh sistem.</p>`)}
    <div class="actions">${link('Batal','antrean')}${btn('Ya, Tandai No-show','tanyaNoshow','danger')}</div>`, {back:'antrean'}),

  noshowOk: () => R('antrean','No-show Berhasil Disimpan', `<div class="card tint hero"><div class="icon red">✓</div><h2>Status Tidak Hadir (No-show) Berhasil Disimpan</h2><p class="muted">Kehadiran pasien telah diperbarui menjadi No-show.</p></div>
    ${card('', info([['Nama Lengkap',esc(pilih.antrean.nama)],['Jadwal Terapi',`${tanggalAntreanTampil(pilih.antrean.tanggal||pilih.antrean.tgl)}, ${esc(pilih.antrean.jam)}`],['Terapis',esc(pilih.antrean.terapis)],['Ruangan',esc(pilih.antrean.ruang)],['Status Kehadiran',badge('No-show','red')]]))}
    <div class="actions">${link('Kembali ke Antrean','antrean')}</div>`),

  pasien: () => {
    const hasil = pasien.map((p,i)=>({p,i})).filter(({p})=>`${p[0]} ${p[1]}`.toLowerCase().includes(cariPasien.toLowerCase()));
    const total = hasil.length;
    const jumlahHalaman = Math.max(1,Math.ceil(total/barisPerHalamanPasien));
    halamanPasien = Math.min(halamanPasien,jumlahHalaman);
    const awal = (halamanPasien-1)*barisPerHalamanPasien;
    const akhir = Math.min(awal+barisPerHalamanPasien,total);
    const baris = hasil.slice(awal,akhir).map(({p,i})=>`<tr class="click" data-act="profil" data-arg="${i}"><td>${p[0]}</td><td>${p[1]}</td><td>${p[2]}</td></tr>`);
    const tombolHalaman = Array.from({length:jumlahHalaman},(_,i)=>`<button type="button" class="${i+1===halamanPasien?'on':''}" data-page-pasien="${i+1}">${i+1}</button>`).join(' ');
    const pager = `<div class="pager"><span>Menampilkan ${total?awal+1:0}–${akhir} dari ${total} pasien</span><span>10 baris per halaman &nbsp; Halaman ${halamanPasien} dari ${jumlahHalaman} &nbsp;<button type="button" data-page-pasien="${halamanPasien-1}" ${halamanPasien===1?'disabled':''}>‹</button> ${tombolHalaman} <button type="button" data-page-pasien="${halamanPasien+1}" ${halamanPasien===jumlahHalaman?'disabled':''}>›</button></span></div>`;
    return R('pasien','Pasien', `<div class="field"><input id="cariPasien" class="search" type="search" value="${esc(cariPasien)}" placeholder="Cari nama atau nomor telepon"></div>
      ${table(['Nama','Nomor Telepon','Kunjungan Terakhir'],baris,`${total} pasien`,pager)}
      <p class="muted">Pilih satu nama untuk membuka profil dan riwayat kunjungan.</p>`);
  },

  profil: () => { const p = pilih.pasien || pasien[0]; return R('pasien','Data Pasien', `
    ${card('Identitas Pasien', cols([['Nama',p[0]],['Jenis Kelamin','Laki-laki'],['Tanggal Lahir','12 Mei 1998'],['Nomor Telepon',p[1]],['Kontak Darurat','Rina Pratama, 0813-5550-1234']]))}
    ${card('Riwayat Kunjungan', table(['Tanggal','Jam','Terapis','Status Kehadiran'], [['18','10.00–11.00','Menunggu'],['12','10.00–11.00','No-show'],['9','10.00–11.00','Selesai'],['5','09.00–10.00','Selesai'],['2','09.00–10.00','Selesai']].map(([d,j,s])=>`<tr><td>${d} Nov 2026</td><td>${j}</td><td>Rani</td><td>${badge(s,warnaStatus(s))}</td></tr>`)))}
    ${card('Informasi Klinis','<div class="note" style="margin:0">🔒 Hanya dapat diakses oleh terapis.</div>')}`, {back:'pasien'}); }
});

document.addEventListener('click', e => {
  const filterAntrean = e.target.closest('[data-antrean-filter]');
  if (filterAntrean) {
    statusFilterAntrean = filterAntrean.dataset.antreanFilter;
    halamanAntrean = 1;
    render();
    return;
  }
  const pindahAntrean = e.target.closest('[data-page-antrean]');
  if (pindahAntrean && !pindahAntrean.disabled) {
    halamanAntrean = Number(pindahAntrean.dataset.pageAntrean);
    render();
    return;
  }
  const tombol = e.target.closest('[data-page-janji]');
  if (tombol && !tombol.disabled) {
    halamanJanji = Number(tombol.dataset.pageJanji);
    render();
    return;
  }
  const tombolPasien = e.target.closest('[data-page-pasien]');
  if (tombolPasien && !tombolPasien.disabled) {
    halamanPasien = Number(tombolPasien.dataset.pagePasien);
    render();
  }
});

document.addEventListener('input', e => {
  if (e.target.id === 'cariPasien') {
    const posisi = e.target.selectionStart;
    cariPasien = e.target.value;
    halamanPasien = 1;
    render();
    const input = $('#cariPasien');
    input?.focus();
    if (input && posisi !== null) input.setSelectionRange(posisi,posisi);
    return;
  }
  if (e.target.id !== 'cariAntrean') return;
  const posisi = e.target.selectionStart;
  cariAntrean = e.target.value;
  halamanAntrean = 1;
  render();
  const input = $('#cariAntrean');
  input?.focus();
  if (input && posisi !== null) input.setSelectionRange(posisi, posisi);
});

document.addEventListener('change', e => {
  if (e.target.id !== 'tanggalAntrean') return;
  tanggalFilterAntrean = e.target.value;
  halamanAntrean = 1;
  render();
});

function tampilkanPasienTerpilih(terpilih) {
  if (!terpilih) return;
  $('#infoNama').textContent = terpilih[0] || '-';
  $('#infoTelp').textContent = terpilih[1] || '-';
  const lahir = terpilih[3] && terpilih[3] !== '-' ? terpilih[3] : '';
  const jk = terpilih[4] && terpilih[4] !== '-' ? terpilih[4] : '';
  $('#infoLahir').textContent = tampilkanTanggalLahir(lahir);
  $('#infoJK').textContent = jk || '-';
}

// Interaksi pemilihan pasien pada halaman Buat Janji
document.addEventListener('input', e => {
  if (!e.target.matches('#fBuat input[name="cari"]')) return;

  const nilai = e.target.value.trim().toLowerCase();
  const nomor = nilai.replace(/\D/g, '');

  const terpilih = pasien.find(p =>
    String(p[0] || '').toLowerCase() === nilai ||
    (nomor && String(p[1] || '').replace(/\D/g, '') === nomor)
  );

  if (!terpilih) return;

  e.target.value = terpilih[0];

  tampilkanPasienTerpilih(terpilih);

  $('#cariPasienWrap').hidden = true;
  $('#infoPasien').hidden = false;
  if (typeof updateRingkasan === 'function') updateRingkasan();
});

// Isi seluruh informasi pasien dari record yang sudah terdaftar saat halaman dibuka.
document.addEventListener('DOMContentLoaded', () => {
  if (!document.querySelector('#fBuat')) return;
  const input = document.querySelector('#fBuat input[name="cari"]');
  const nilaiAwal = input?.value.trim().toLowerCase();
  const terpilih = pasien.find(p => String(p[0] || '').toLowerCase() === nilaiAwal);
  tampilkanPasienTerpilih(terpilih);
});

// Tombol Ganti Pasien
document.addEventListener('click', e => {
  if (!e.target.closest('#btnGantiPasien')) return;

  const input = document.querySelector('#fBuat input[name="cari"]');

  $('#infoPasien').hidden = true;
  $('#cariPasienWrap').hidden = false;

  input.value = '';
  input.focus();

  if (typeof updateRingkasan === 'function') {
    updateRingkasan();
  }
});

