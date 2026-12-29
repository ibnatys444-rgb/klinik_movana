/* ===== Alamat halaman & penyimpanan data antar halaman ===== */
const PATH = {
  "masuk": "index.html",
  "janji": "pages/resepsionis/jadwal.html",
  "buat": "pages/resepsionis/buat-janji.html",
  "ulang": "pages/resepsionis/jadwal-ulang.html",
  "diperbarui": "pages/resepsionis/jadwal-diperbarui.html",
  "batalkan": "pages/resepsionis/batalkan-jadwal.html",
  "dibatalkan": "pages/resepsionis/jadwal-dibatalkan.html",
  "antrean": "pages/resepsionis/antrean.html",
  "checkin": "pages/resepsionis/check-in.html",
  "checkinOk": "pages/resepsionis/check-in-berhasil.html",
  "noshow": "pages/resepsionis/no-show.html",
  "noshowOk": "pages/resepsionis/no-show-berhasil.html",
  "pasien": "pages/resepsionis/data-pasien.html",
  "profil": "pages/resepsionis/profil-pasien.html",
  "penilaian": "pages/terapis/penilaian-awal.html",
  "nilai": "pages/terapis/form-penilaian.html",
  "program": "pages/terapis/program-terapi.html",
  "rencana": "pages/terapis/rencana-terapi.html",
  "buatRencana": "pages/terapis/buat-rencana.html",
  "evaluasi": "pages/terapis/evaluasi.html",
  "ringkasan": "pages/terapis/ringkasan-progress.html",
  "versi": "pages/terapis/detail-versi.html",
  "versiDetail": "pages/terapis/detail-versi-arsip.html",
  "tutup": "pages/terapis/tutup-program.html",
  "formTutup": "pages/terapis/form-tutup-program.html",
  "ditutup": "pages/terapis/program-ditutup.html",
  "catatan": "pages/terapis/catatan-sesi.html",
  "progress": "pages/terapis/progres-sesi.html",
  "catat": "pages/terapis/catat-sesi.html"
};
const PAGE = document.body.dataset.page, ROOT = document.body.dataset.root || '';
const url = h => ROOT + PATH[h];
const DAFTAR = {jadwal, antrean, pasien, penilaian, rencana, program, latihan, catatan};
function simpan(){
  const idx = {}, lain = {...pilih};
  for (const k in DAFTAR) if (k in pilih) { idx[k] = DAFTAR[k].indexOf(pilih[k]); delete lain[k]; }
  sessionStorage.setItem('movana', JSON.stringify({version:1, data: DAFTAR, idx, lain}));
}
function muat(){
  const s = JSON.parse(sessionStorage.getItem('movana') || 'null');
  if (!s) return;
  for (const k in DAFTAR) if (Array.isArray(s.data[k])) DAFTAR[k].splice(0, DAFTAR[k].length, ...s.data[k]);
  Object.assign(pilih, s.lain);
  for (const k in s.idx) if (s.idx[k] >= 0) pilih[k] = DAFTAR[k][s.idx[k]];
  if (!s.version) {
    const sesiDemo = {
      'Andi Pratama': {program:'Rehabilitasi Nyeri Lutut',selesai:4,total:8},
      'Bima Saputra': {program:'Pemulihan Bahu',selesai:7,total:10}
    };
    for (const p of program) {
      const demo = sesiDemo[p.nama];
      if (!demo || p.prog !== demo.program) continue;
      p.sesi = `${demo.selesai} dari ${demo.total}`;
      p.sesiSelesai = demo.selesai;
      p.totalSesi = demo.total;
      if (p.rencanaData) p.rencanaData.sesi = demo.total;
      if (p.riwayatRencana?.length) p.riwayatRencana[p.riwayatRencana.length-1].jumlahSesi = demo.total;
      if (p.riwayatSesi?.length > demo.selesai) p.riwayatSesi = p.riwayatSesi.slice(0,demo.selesai);
      if (p.status === 'Selesai') p.status = 'Aktif';
    }
  }
}
addEventListener('pagehide', simpan);
