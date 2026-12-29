/* ===== Aksi tombol (data-act) ===== */
const actions = {
  tutupModal: closeModal,
  ulang: i => { pilih.jadwal = jadwal[i]; pilih.tglBaru = ''; pilih.jamBaru = ''; pilih.alasan = ''; go('ulang'); },
  batal: i => { pilih.jadwal = jadwal[i]; pilih.alasan = ''; go('batalkan'); },
  checkin: i => { pilih.antrean = antrean[i]; go('checkin'); },
  noshow: i => { pilih.antrean = antrean[i]; go('noshow'); },
  profil: i => { pilih.pasien = pasien[i]; go('profil'); },
  nilai: i => { pilih.penilaian = penilaian[i]; go('nilai'); },
  buatRencana: i => {
    pilih.rencana = rencana[i];
    const p = penilaian.find(x=>x.nama===pilih.rencana.nama);
    if (!hasilPenilaianLengkap(p) || p.hasil.butuh !== 'Perlu program terapi (beberapa sesi)') return alert('Rencana lanjutan hanya tersedia untuk pasien dengan Penilaian Awal lengkap yang membutuhkan beberapa sesi terapi.');
    go('buatRencana');
  },
  lihatProgressProgram: i => { delete pilih.catatanDummy; delete pilih.sesiAktif; pilih.program = program[i]; go('progress'); },
  lihatProgressDummy: i => { pilih.catatanDummy = Number(i); delete pilih.sesiAktif; go('progress'); },
  pilihCatatanSesi: i => { pilih.sesiAktif = Number(i); render(); },
  catatProgram: i => { delete pilih.catatanDummy; delete pilih.sesiAktif; pilih.program = program[i]; go('catat'); },
  catatDummy: i => { pilih.catatanDummy = Number(i); delete pilih.sesiAktif; go('catat'); },
  eval: i => { pilih.program = program[i]; go('ringkasan'); },
  lihatVersi: i => { pilih.versiDetail = +i; go('versiDetail'); },
  pilihTutup: i => {
    const p = pilih.program = program[i];
    if (p.status === 'Dihentikan' || p.status === 'Selesai') {
      detailPenutupanProgram(p);
      go('ditutup');
      return;
    }
    go('formTutup');
  },
  step: n => { const el = $('#sesiBaru'); el.value = Math.max(+el.min || 1, +el.value + +n); },
  tanyaCheckin: () => confirmBox('?','Konfirmasi Check-in',`Apakah pasien ${esc(pilih.antrean.nama)} sudah hadir dan akan dilakukan check-in?`, btn('Batal','tutupModal')+btn('Ya, Check-in','yaCheckin','primary')),
  yaCheckin: () => {
    const item = pilih.antrean;
    item.status = 'Sedang Berlangsung';
    item.hadir = true;
    item.waktuCheckin = new Date().toISOString();
    const janji = jadwal.find(j => {
      if (j.nama !== item.nama) return false;
      const waktu = rincianWaktuJadwal(j);
      return waktu && waktu.tanggal === (item.tanggal || item.tgl) && waktu.jam === item.jam;
    });
    if (janji) { janji.s = 'Sedang Berlangsung'; janji.hadir = true; }
    go('checkinOk');
  },
  tanyaNoshow: () => confirmBox('⚠','Konfirmasi No-show',`Apakah pasien ${esc(pilih.antrean.nama)} dinyatakan tidak hadir (No-show)?`, btn('Batal','tutupModal')+btn('Ya, No-show','yaNoshow','danger'),'red'),
  yaNoshow: () => {
    const item = pilih.antrean;
    item.status = 'No-show';
    const janji = jadwal.find(j => {
      if (j.nama !== item.nama) return false;
      const waktu = rincianWaktuJadwal(j);
      return waktu && waktu.tanggal === (item.tanggal || item.tgl) && waktu.jam === item.jam;
    });
    if (janji) janji.s = 'No-show';
    go('noshowOk');
  },
  slot: (j, el) => {
    el.parentElement.querySelectorAll('.slot').forEach(b => b.classList.toggle('primary', b === el));
    pilih.jamBaru = j;
    const slotInfo = $('#slotInfo');
    if (slotInfo) slotInfo.hidden = false;
    if ($('#fBuat')) updateRingkasan();
  },
  tipe: (t, el) => {
    el.parentElement.querySelectorAll('.btn').forEach(b => b.classList.toggle('primary', b === el));
    const baru = t === 'baru';
    for (const [id,on] of [['lama',!baru],['baru',baru],['darurat',baru]]) { $('#'+id).hidden = !on; $('#'+id).disabled = !on; }
    updateRingkasan();
  },
  sesi: (s, el) => { document.querySelectorAll('.sesi').forEach(b => b.classList.toggle('on', b === el)); $('#detailSesi').innerHTML = detailSesi(s); },
  latihanBaru: i => {
    const l = latihan[i] || {nama:'Angkat Tumit Berdiri',desk:'Berdiri tegak sambil berpegangan pada kursi, angkat kedua tumit secara perlahan, kemudian turunkan kembali.',rep:'10 repetisi',set:'2 set',frek:'2x/hari'};
    const sel = (lbl,n,opts,v) => `<div class="field"><label>${lbl}</label><select name="${n}">${opts.map(o=>`<option ${o===v?'selected':''}>${o}</option>`).join('')}</select></div>`;
    modal(`<h2 class="mb">${i===''?'Tambah':'Ubah'} Latihan</h2><form id="fLatihan" data-i="${i}">
      ${field('Nama Latihan *','nama','text',l.nama,'required')}${field('Deskripsi / Instruksi *','desk','area',l.desk,'required')}
      <div class="row">${sel('Jumlah Repetisi','rep',['5 repetisi','8 repetisi','10 repetisi','15 repetisi'],l.rep)}${sel('Jumlah Set','set',['1 set','2 set','3 set'],l.set)}${sel('Frekuensi','frek',['1x/hari','2x/hari','3x/hari'],l.frek)}</div>
      <div class="actions">${btn('Batal','tutupModal')}<button class="btn primary">Simpan</button></div></form>`);
  },
  hapusLatihan: i => { latihan.splice(i,1); $('#daftarLatihan').innerHTML = listLatihan(true); },
  selesai: to => go(to)
};

/* ===== Saat form disimpan ===== */
const sukses = (title, text, to) => confirmBox('✓', title, text, btn('Selesai','selesai','primary',to));
const submits = {
  fBuat: d => {
    const nama = d.nama || d.cari;
    const telp = d.telp || (pasien.find(p=>p[0]===nama)||[])[1] || '-';
    const kn = d.kn || d.dnama;
    const kt = d.kt || d.dtelp;
    const lama = pasien.find(p => p[0] === nama || (d.telp && p[1] === d.telp));
    if (lama) {
      lama[1] = telp;
      if (d.lahir) lama[3] = d.lahir;
      if (d.jk) lama[4] = d.jk;
      if (kn) lama[5] = kn;
      if (kt) lama[6] = kt;
    } else if (d.nama) {
      pasien.unshift([nama, telp, '', d.lahir || '-', d.jk || '-', kn || '-', kt || '-']);
    }
    const tujuan = String(d.tujuan || '').trim() || 'Konsultasi terapi';
    jadwal.unshift({nama, telp, waktu:`${tgl(d.tanggal)} · ${pilih.slotBuat}`, tanggal:d.tanggal, jam:pilih.slotBuat, terapis:d.terapis, ruang:d.ruang, tujuan, status:'Terjadwal', lahir:d.lahir || lama?.[3], jk:d.jk || lama?.[4], kn:kn || lama?.[5], kt:kt || lama?.[6]});
    if (!antrean.some(a => a.nama === nama && a.tanggal === d.tanggal && a.jam === pilih.slotBuat)) {
      antrean.unshift({nama, tanggal:d.tanggal, jam:pilih.slotBuat, terapis:d.terapis, ruang:d.ruang, status:'Menunggu'});
    }
    sukses('Janji Berhasil Disimpan', `${esc(nama)} · ${tgl(d.tanggal)} · ${pilih.slotBuat}`, 'janji');
  },
  fUlang: d => {
    pilih.tglBaru = d.tanggal; pilih.alasan = d.alasan;
    const item = pilih.jadwal, lama = rincianWaktuJadwal(item);
    const antreanLama = lama && antrean.find(a => a.nama === item.nama && a.tanggal === lama.tanggal && a.jam === lama.jam);
    item.waktu = `${tgl(d.tanggal)} · ${pilih.jamBaru}`; item.tgl = d.tanggal; item.jam = pilih.jamBaru;
    item.statusJadwal = 'Dijadwalkan ulang';
    if (antreanLama) Object.assign(antreanLama, {tanggal:d.tanggal,jam:pilih.jamBaru,terapis:item.terapis||item.th,ruang:item.ruang||item.r});
    go('diperbarui');
  },
  fBatal: d => {
    pilih.alasan = d.alasan;
    const item = pilih.jadwal, lama = rincianWaktuJadwal(item);
    const antreanLama = lama && antrean.find(a => a.nama === item.nama && a.tanggal === lama.tanggal && a.jam === lama.jam);
    if (antreanLama) antreanLama.status = 'Batal';
    item.statusJadwal = 'Dibatalkan'; item.s = 'Batal';
    go('dibatalkan');
  },
  fNilai: d => {
    Object.assign(pilih.penilaian, {sudah:true, hasil:d});
    simpan();
    const p = pilih.penilaian;
    const tujuan = String(p.tujuan || '').trim() || 'Konsultasi terapi';
    sukses('Penilaian Awal Berhasil Disimpan', `${esc(p.nama)} - ${esc(tujuan)}<br>Skala nyeri ${esc(d.nyeri)}/10 - ${esc(d.butuh)}`, 'penilaian');
  },
  fRencana: d => {
    if (!d.jenis) return alert('Pilih minimal satu jenis intervensi terapi.');
    const sumberPenilaian = penilaian.find(p=>p.nama===pilih.rencana.nama);
    if (!hasilPenilaianLengkap(sumberPenilaian) || sumberPenilaian.hasil.butuh !== 'Perlu program terapi (beberapa sesi)') return alert('Rencana terapi tidak dapat disimpan karena pasien belum memenuhi syarat program lanjutan.');
    pilih.rencana.ada = true;
    const penilaianPasien = sumberPenilaian;
    if (penilaianPasien) {
      penilaianPasien.rencanaAda = true;
      penilaianPasien.rencanaData = {tujuan:d.tujuan,sesi:d.sesi,frek:d.frek,target:d.target,jenis:d.jenis,cat:d.cat};
    }
    pilih.rencana.detail = {tujuan:d.tujuan,sesi:d.sesi,frek:d.frek,target:d.target,jenis:d.jenis,cat:d.cat};
    let programPasien = program.find(p=>p.nama===pilih.rencana.nama);
    if (!programPasien) {
      programPasien = {nama:pilih.rencana.nama,status:'Aktif',riwayatSesi:[]};
      program.unshift(programPasien);
    }
    Object.assign(programPasien, {
      prog:d.tujuan,
      tujuanKunjungan:pilih.rencana.tujuan,
      tanggalPenilaian:pilih.rencana.tgl,
      terapis:penilaianPasien?.terapis||'',
      rencanaData:{tujuan:d.tujuan,sesi:Number(d.sesi),frek:d.frek,target:d.target,jenis:d.jenis,cat:d.cat},
      hasilAwal:{...(penilaianPasien?.hasil||{})},
      totalSesi:Number(d.sesi),
      sesiSelesai:Number(programPasien.sesiSelesai||0),
      riwayatSesi:programPasien.riwayatSesi||[],
      status:'Aktif'
    });
    programPasien.sesi = `${programPasien.sesiSelesai} dari ${programPasien.totalSesi}`;
    pilih.program = programPasien;
    simpan();
    sukses('Rencana Terapi Berhasil Disimpan', `${pilih.rencana.nama} · ${esc(d.sesi)} sesi · ${d.frek}<br>Program sudah tersedia di Catatan Sesi.`, 'catatan');
  },
  fSesuaikan: d => {
    const p = pilih.program;
    const progres = hitungSesiProgram(p), versiLama = p.riwayatRencana?.length ? p.riwayatRencana : [{...versiTerapiAktif(p)}];
    const jumlahSesi = Number(d.sesi);
    p.riwayatRencana = [...versiLama, {
      versi: versiLama[versiLama.length-1].versi + 1,
      tanggal: d.tanggal,
      jumlahSesi,
      target: d.target,
      alasan: d.alasan
    }];
    p.totalSesi = jumlahSesi;
    p.sesiSelesai = progres.selesai;
    p.sesi = `${progres.selesai} dari ${jumlahSesi}`;
    go('versi');
  },
  fTutup: d => {
    const p = pilih.program;
    const now = new Date();
    const tanggal = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
    p.status = d.status;
    p.penutupan = {nama:p.nama, ...d, tanggal};
    pilih.tutup = p.penutupan;
    go('ditutup');
  },
  fSesi: d => {
    const p = pilih.program;
    if (Number.isInteger(pilih.catatanDummy)) {
      const row = catatan[pilih.catatanDummy];
      if (!row) return alert('Data program sesi tidak ditemukan.');
      const selesai = Number(row[2] || 0), total = Number(row[3] || 0);
      const sesi = {nomor:selesai+1,tanggal:d.tanggal,tindakan:d.tindakan,nyeriSebelum:Number(row[5]||0),nyeriSesudah:Number(d.nyeri),ringkas:d.ringkas||'',latihan:latihan.map(l=>({...l}))};
      row[7] = [...(row[7]||[]),sesi];
      row[2] = Math.min(total, selesai+1);
      row[4] = d.tanggal;
      row[5] = Number(d.nyeri);
      row[6] = d.ringkas || row[6];
      simpan();
      sukses('Catatan Sesi Berhasil Disimpan', `${esc(row[0])} · Sesi ke-${sesi.nomor} dari ${total}<br>Nyeri ${sesi.nyeriSebelum}/10 → ${sesi.nyeriSesudah}/10`, 'catatan');
      return;
    }
    if (!p?.rencanaData) return sukses('Catatan Sesi Berhasil Disimpan', 'Catatan sesi berhasil disimpan.', 'catatan');
    const total = Number(p.totalSesi || p.rencanaData.sesi || 0);
    const nomor = Number(p.sesiSelesai || 0) + 1;
    const sesi = {nomor,tanggal:d.tanggal,tindakan:d.tindakan,nyeriSebelum:Number(p.riwayatSesi?.at(-1)?.nyeriSesudah ?? p.hasilAwal?.nyeri ?? 0),nyeriSesudah:Number(d.nyeri),ringkas:d.ringkas||'',latihan:latihan.map(l=>({...l}))};
    p.riwayatSesi = [...(p.riwayatSesi||[]),sesi];
    p.sesiSelesai = nomor;
    p.sesi = `${nomor} dari ${total}`;
    if (nomor >= total) p.status = 'Selesai';
    simpan();
    sukses('Catatan Sesi Berhasil Disimpan', `${esc(p.nama)} · Sesi ke-${nomor} dari ${total}<br>Nyeri ${sesi.nyeriSebelum}/10 → ${sesi.nyeriSesudah}/10`, 'catatan');
  },
  fLatihan: (d, form) => {
    const i = form.dataset.i;
    if (i === '') latihan.push(d); else latihan[i] = d;
    closeModal(); $('#daftarLatihan').innerHTML = listLatihan(true);
  }
};

/* Ringkasan di halaman Buat Janji */
function updateRingkasan(){
  const f = $('#fBuat'), d = Object.fromEntries(new FormData(f));
  const nama = d.nama ? d.nama+' (Baru)' : d.cari;
  const waktu = d.tanggal && pilih.slotBuat ? `${tgl(d.tanggal)} · ${pilih.slotBuat}` : 'Belum dipilih';
  $('#ringkas').innerHTML = `<small class="muted">Tanggal & jam</small><p class="mb"><b>${waktu}</b></p>
    ${info([['Pasien',esc(nama||'Belum diisi')],['Terapis',d.terapis||'Belum dipilih'],['Ruangan',d.ruang||'Belum dipilih']])}`;
  const ok = f.checkValidity() && !!pilih.slotBuat;
  $('#konfirmasi').disabled = !ok; $('#hint').hidden = ok;
}

/* Pencarian + filter tabel */
function filterTabel(){
  const q = ($('.search')?.value || '').toLowerCase();
  const chip = document.querySelector('.chip[data-filter].on')?.dataset.filter || '';
  const iso = $('#filterTgl')?.value;
  const tanggalCatatan = $('#filterTanggalCatatan')?.value || '';
  const programCatatan = $('#filterProgramCatatan')?.value || '';
  document.querySelectorAll('tbody tr').forEach(tr => {
    const teks = tr.textContent + ' ' + (tr.dataset.status || '');
    const cocokCari = teks.toLowerCase().includes(q);
    const cocokStatus = !chip || (tr.dataset.status || teks).includes(chip);
    const cocokTanggal = !tanggalCatatan || tr.dataset.tanggal === tanggalCatatan;
    const cocokProgram = !programCatatan || tr.dataset.program === programCatatan;
    const cocokTanggalLama = !iso || teks.includes(tgl(iso));
    tr.hidden = !(cocokCari && cocokStatus && cocokTanggal && cocokProgram && cocokTanggalLama);
  });
}

/* ===== Event & router ===== */
document.addEventListener('click', e => {
  const chip = e.target.closest('.chip[data-filter]');
  if (chip) {
    document.querySelectorAll('.chip[data-filter]').forEach(c => c.classList.toggle('on', c === chip));
    if ($('#filterTgl')) $('#filterTgl').value = '';
    return filterTabel();
  }
  const el = e.target.closest('[data-act]');
  if (!el) return;
  let act = el.dataset.act;
  if (act === 'slot' && $('#fBuat')) pilih.slotBuat = el.dataset.arg;
  actions[act]?.(el.dataset.arg, el);
});

document.addEventListener('input', e => {
  if (e.target.matches('.search, #filterTgl, #filterTanggalCatatan, #filterProgramCatatan')) filterTabel();
  if (e.target.name === 'nyeri') {
    $('#nyeriVal').textContent = e.target.value;
    $('#nyeriTxt').textContent = level(e.target.value);
    e.target.style.setProperty('--range-progress', `${Number(e.target.value)*10}%`);
    e.target.closest('.pain')?.querySelectorAll('.scale span').forEach((tick,index) => {
      tick.classList.toggle('passed', index <= Number(e.target.value));
      tick.classList.toggle('current', index === Number(e.target.value));
    });
    if ($('#sesudah')) $('#sesudah').textContent = e.target.value;
  }
  if (e.target.matches('#fSesi input[name="tanggal"]')) $('#ringkasanTanggal').textContent = tgl(e.target.value) || 'Belum dipilih';
  if (e.target.matches('#fSesi input[name="tindakan"]')) $('#ringkasanTindakan').textContent = e.target.value || 'Belum dicatat';
  if (e.target.closest('#fBuat')) {
    if (['tanggal','terapis','ruang'].includes(e.target.name)) {
      pilih.slotBuat = '';
      perbaruiSlotJanji();
    }
    updateRingkasan();
  }
});

document.addEventListener('change', e => {
  if (e.target.matches('#fUlang input[name="tanggal"]')) {
    pilih.jamBaru = '';
    document.querySelectorAll('#fUlang .slot').forEach(button => button.classList.remove('primary'));
    const slotInfo = $('#slotInfo');
    if (slotInfo) slotInfo.hidden = true;
    return;
  }
  if (e.target.matches('#filterTanggalCatatan, #filterProgramCatatan')) return filterTabel();
  if (e.target.matches('#fBuat select[name="terapis"], #fBuat select[name="ruang"]')) {
    pilih.slotBuat = '';
    perbaruiSlotJanji();
    updateRingkasan();
    return;
  }
  if (!e.target.matches('#fTutup input[name="status"]')) return;
  const alasan = $('#alasanPenutupan');
  const input = alasan.querySelector('input[name="alasan"]');
  const tampilkanAlasan = e.target.value === 'Dihentikan';
  alasan.hidden = !tampilkanAlasan;
  alasan.querySelector('label').classList.toggle('req', tampilkanAlasan);
  input.required = tampilkanAlasan;
  input.disabled = !tampilkanAlasan;
});

document.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'fUlang' && !pilih.jamBaru) {
    alert('Pilih jam jadwal baru sebelum menyimpan.');
    document.querySelector('#fUlang .slot:not(:disabled)')?.focus();
    return;
  }
  const fd = new FormData(e.target), d = Object.fromEntries(fd);
  if (d.jenis) d.jenis = fd.getAll('jenis');
  submits[e.target.id]?.(d, e.target);
});

function render(){
  closeModal();
  $('#app').innerHTML = pages[PAGE]();
  document.querySelectorAll('a[href^="#"]').forEach(a => a.setAttribute('href', url(a.getAttribute('href').slice(1))));
  if ($('#fBuat')) {
    const f = $('#fBuat');
    const pasienAwal = pasien.find(p => p[0] === f.cari.value);
    tampilkanPasienTerpilih(pasienAwal);
    f.terapis.value = 'Rani';
    f.ruang.value = 'Ruang Terapi 2';
    pilih.slotBuat = '';
    perbaruiSlotJanji();
    updateRingkasan();
  }
}
muat();
normalisasiCatatanSesi();
render();
