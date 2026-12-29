Object.assign(V,{
jadwal(){const r=db.j.filter(j=>match(P(j.pid).n)&&j.s!='Batal');return head('Janji Terapi','<button class="p" data-go="buat">+ Buat janji</button>')+tools([])+table(['Nama','Telepon','Tanggal dan jam','Terapis','Aksi'],r.map(j=>[esc(P(j.pid).n),esc(P(j.pid).tel),j.tgl+' · '+j.jam,j.th,j.s=='Terjadwal'?`<div class="row">${btn('Jadwal ulang','re',j.id)}${btn('Batal','cancel',j.id)}</div>`:badge(j.s)]))},

buat(){
  const old = arg != null && J(arg);
  const baru = filter == 'Pasien baru';

  return head(old ? 'Jadwal Ulang' : 'Buat Janji Terapi','','jadwal') + `
    <form id="fJanji">

      ${old ? `
        <div class="card tint">
          <b>${esc(P(old.pid).n)}</b>
        </div>
      ` : `
        <div class="card">
          <h2>Pasien</h2>

          <div class="row">
            ${['Pasien terdaftar','Pasien baru'].map(x => `
              <button type="button"
                data-f="${x}"
                class="${(x == 'Pasien baru') == baru ? 'p' : ''}">
                ${x}
              </button>
            `).join('')}
          </div>

          ${baru ? `
            <div class="grid">
              ${field('Nama lengkap','nama','required')}
              ${field('Nomor telepon','tel','required pattern="[0-9\\- ]{9,16}"','tel')}
              ${field('Tanggal lahir','lahir','required','date')}
              ${select('Jenis kelamin','jk',['Laki-laki','Perempuan'])}
              ${field('Nama kontak darurat','kn','required')}
              ${field('Telepon kontak darurat','kt','required','tel')}
            </div>
          ` : `
            <div class="grid">
              ${select(
                'Cari pasien',
                'pid',
                db.p.map(p => [p.id, esc(p.n)])
              )}
            </div>

            <div id="infoPasien" class="card tint" hidden>
              <h3>Informasi Pasien</h3>
              <div class="grid">
                <div>
                  <label>Nama Lengkap</label>
                  <p id="infoNama">-</p>
                </div>
                <div>
                  <label>Tanggal Lahir</label>
                  <p id="infoLahir">-</p>
                </div>
                <div>
                  <label>Nomor Telepon</label>
                  <p id="infoTel">-</p>
                </div>
                <div>
                  <label>Jenis Kelamin</label>
                  <p id="infoJK">-</p>
                </div>
              </div>

              <button type="button" data-act="gantiPasien">
                Ganti Pasien
              </button>
            </div>
          `}
        </div>
      `}

      <div class="card">
        <h2>Detail janji</h2>
        <div class="grid">
          ${field('Tanggal','tgl','required min="2026-01-01"','date')}
          ${select('Terapis','th',['Rani','Dewi','Arif'])}
          ${select('Ruangan','r',[1,2,3].map(n=>'Ruang Terapi '+n))}
          ${select('Slot jadwal','jam',[])}
          ${field('Tujuan kunjungan (opsional)','goal')}
        </div>
        <p class="mut">
          Pilih tanggal, terapis, dan ruangan untuk melihat slot tersedia.
        </p>
      </div>

      <div class="row end">
        <button type="button" data-go="jadwal">Batal</button>
        <button class="p">Konfirmasi janji</button>
      </div>

    </form>
  `;
},
antrean(){const st=['Terjadwal','Menunggu','Selesai','No-show'];const r=db.j.filter(j=>j.s!='Batal'&&match(P(j.pid).n)&&(filter=='Semua'||j.s==filter));return head('Antrean')+tools(['Semua',...st])+table(['Nama','Jadwal','Terapis','Ruangan','Status','Aksi'],r.map(j=>[esc(P(j.pid).n),j.tgl+' · '+j.jam,j.th,j.r,badge(j.s),j.s=='Terjadwal'?`<div class="row">${btn('Check-in','in',j.id,'p')}${btn('No-show','noshow',j.id)}</div>`:j.s=='Menunggu'?btn('Selesaikan','done',j.id):'-']))},
pasien:()=>head('Data Pasien')+tools([])+table(['Nama','Telepon','Tujuan kunjungan'],db.p.filter(p=>match(p.n)).map(p=>[esc(p.n),esc(p.tel),esc(p.goal)]))
});
