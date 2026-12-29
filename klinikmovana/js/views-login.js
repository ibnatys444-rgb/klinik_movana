Object.assign(V,{
login:()=>`<div class="card tint" style="max-width:440px;margin:8vh auto">
 <h1>Klinik Movana</h1>
 <p class="mut" style="margin:6px 0 16px">Masuk sebagai:</p>
 <div class="row">
  ${btn('Resepsionis','role','Resepsionis','p')}
  ${btn('Terapis','role','Terapis','p')}
  ${btn('Pasien','role','Pasien','p')}
 </div>
 <div style="border-top:1px solid var(--line);margin-top:16px;padding-top:14px">
  <label style="font-size:13px">Akun demo Pasien
   <select id="demoPid" style="margin-top:4px">
    <option value="0" ${db.currentPid===0?'selected':''}>Sari Wulandari (Lengkap — sesuai desain)</option>
    <option value="1" ${db.currentPid===1?'selected':''}>Andi Pratama (Tanpa latihan rumah &amp; Pra-sesi terkunci)</option>
    <option value="6" ${db.currentPid===6?'selected':''}>Dimas Nugroho (Kosong — belum ada janji/program)</option>
    ${db.p.filter(p=>![0,1,6].includes(p.id)).map(p=>`<option value="${p.id}" ${db.currentPid===p.id?'selected':''}>${esc(p.n)}</option>`).join('')}
   </select>
  </label>
  <p class="mut" style="font-size:12px;margin:8px 0 0">Data tersinkron antar peran (Resepsionis, Terapis, Pasien) melalui <code>localStorage</code>.</p>
  <div style="margin-top:12px">
   <a href="qr.html" style="display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:600;color:var(--pri);text-decoration:none;border:1px solid var(--line);border-radius:8px;padding:7px 12px;background:var(--card)">Buka di HP (Atur QR Code) →</a>
  </div>
 </div>
</div>`
});
