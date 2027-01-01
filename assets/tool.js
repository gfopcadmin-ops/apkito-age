(function(){
  const L = CFG.labels || {};
  const m = boot();
  const parse = s => { const p = String(s||'').split('-').map(Number); if(p.length!==3||!p[0]) return null; return new Date(Date.UTC(p[0],p[1]-1,p[2])); };
  const iso = d => d.toISOString().slice(0,10);
  m.innerHTML = `<div class="card">
    <div class="field"><label>${esc(L.birth||'')}</label><input type="date" id="b" value="1995-06-15"></div>
    <div class="field"><label>${esc(L.ref||'')}</label><input type="date" id="r" value="${iso(new Date())}"></div>
    <button class="btn grad" id="go">${esc(T('compute'))}</button>
  </div>
  <div class="card">
    <div class="result"><div class="lbl">${esc(L.age||'')}</div><div class="big" id="big">—</div><div class="sub" id="sub"></div></div>
    <div class="stat" style="margin-top:10px"><div class="tile"><b id="td">—</b><span>${esc(L.days||'')}</span></div><div class="tile"><b id="tw">—</b><span>${esc(L.weeks||'')}</span></div><div class="tile"><b id="tm">—</b><span>${esc(L.months||'')}</span></div></div>
    <div class="note" id="nb"></div>
  </div>`;
  function calc(){
    const b = parse($('#b').value), r = parse($('#r').value) || parse(iso(new Date())), big = $('#big'), sub = $('#sub');
    if(!b || !r || b > r){ big.textContent = '—'; sub.textContent = T('err'); return; }
    let y = r.getUTCFullYear() - b.getUTCFullYear(), mo = r.getUTCMonth() - b.getUTCMonth(), d = r.getUTCDate() - b.getUTCDate();
    if(d < 0){ mo--; const pm = new Date(Date.UTC(r.getUTCFullYear(), r.getUTCMonth(), 0)).getUTCDate(); d += pm; }
    if(mo < 0){ y--; mo += 12; }
    const totalDays = Math.floor((r - b) / 86400000);
    big.innerHTML = num(y,0) + ' <small>' + esc(L.y||'') + '</small> ' + num(mo,0) + ' <small>' + esc(L.mo||'') + '</small> ' + num(d,0) + ' <small>' + esc(L.dd||'') + '</small>';
    sub.textContent = iso(b) + ' → ' + iso(r);
    $('#td').textContent = num(totalDays,0); $('#tw').textContent = num(Math.floor(totalDays/7),0); $('#tm').textContent = num(y*12+mo,0);
    let nb = new Date(Date.UTC(r.getUTCFullYear(), b.getUTCMonth(), b.getUTCDate()));
    if(nb < r) nb = new Date(Date.UTC(r.getUTCFullYear()+1, b.getUTCMonth(), b.getUTCDate()));
    const daysLeft = Math.round((nb - r)/86400000);
    let wd = ''; try{ wd = nb.toLocaleDateString(CFG.locale||'en-US', {weekday:'long', day:'numeric', month:'long', timeZone:'UTC'}); }catch(e){ wd = iso(nb); }
    $('#nb').textContent = daysLeft === 0 ? (L.bdayToday||'') : (L.next||'') + ': ' + wd + ' · ' + (L.inDays||'').replace('{n}', num(daysLeft,0));
  }
  $('#go').onclick = calc; ['#b','#r'].forEach(s=>$(s).addEventListener('change', calc));
  if(isDemo()){ $('#b').value = '1995-06-15'; $('#r').value = iso(new Date()); }
  calc();
})();
