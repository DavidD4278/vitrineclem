const opts = {
  A: `
    <div style="font-size:12px;font-weight:700;color:#E8000D;line-height:1.6;">
      L'innovation<br>au service<br>de la qualité<br>du soin
    </div>
    <div style="width:50%;height:2px;background:#E8000D;border-radius:1px;"></div>
    <div style="font-size:10px;color:#2D2D2D;line-height:1.7;">
      Spécialiste<br>hydrothérapie<br>et matériel médical
    </div>
    <div style="display:flex;flex-direction:column;gap:5px;width:100%;">
      <div style="background:#fdf0ef;border:1px solid rgba(232,0,13,.2);border-radius:4px;padding:5px 7px;font-size:9px;color:#c0392b;text-align:center;">
        +15 ans d'expérience
      </div>
      <div style="background:#fdf0ef;border:1px solid rgba(232,0,13,.2);border-radius:4px;padding:5px 7px;font-size:9px;color:#c0392b;text-align:center;">
        Certifié CE
      </div>
      <div style="background:#fdf0ef;border:1px solid rgba(232,0,13,.2);border-radius:4px;padding:5px 7px;font-size:9px;color:#c0392b;text-align:center;">
        SAV réactif
      </div>
    </div>
  `,

  B: `
    <div style="font-size:11px;font-weight:700;color:#E8000D;line-height:1.5;">
      Votre pratique<br>mérite le meilleur
    </div>
    <div style="width:50%;height:2px;background:#E8000D;border-radius:1px;"></div>
    <div style="width:100%;background:#fdf5f5;border:1px solid rgba(232,0,13,.15);border-radius:4px;padding:7px 8px;text-align:left;">
      <div style="font-size:7.5px;color:rgba(192,57,43,.6);letter-spacing:.1em;text-transform:uppercase;margin-bottom:3px;">Avant</div>
      <div style="font-size:9px;color:#555;line-height:1.8;">
        Matériel vieillissant<br>Formations obsolètes<br>SAV difficile
      </div>
    </div>
    <div style="font-size:18px;color:#E8000D;text-align:center;">↓</div>
    <div style="width:100%;background:#EAF4FC;border:1px solid #bcd9f0;border-radius:4px;padding:7px 8px;text-align:left;">
      <div style="font-size:7.5px;color:#2B7DD4;letter-spacing:.1em;text-transform:uppercase;margin-bottom:3px;">Avec Clem</div>
      <div style="font-size:9px;color:#1A5FB4;line-height:1.8;">
        Équipements certifiés<br>Formations continues<br>SAV réactif sur place
      </div>
    </div>
  `,

  C: `
    <div style="font-size:12px;font-weight:700;color:#E8000D;line-height:1.6;">
      Pourquoi<br>nous choisir ?
    </div>
    <div style="width:50%;height:2px;background:#E8000D;border-radius:1px;"></div>
    <div style="display:flex;flex-direction:column;gap:6px;width:100%;">
      <div style="display:flex;align-items:center;gap:6px;">
        <div style="width:15px;height:15px;border-radius:3px;flex-shrink:0;background:#fdf0ef;border:1px solid rgba(232,0,13,.25);display:flex;align-items:center;justify-content:center;">
          <svg width="9" height="9" viewBox="0 0 12 12"><path d="M2 6l3 3 5-5" stroke="#E8000D" stroke-width="2" fill="none" stroke-linecap="round"/></svg>
        </div>
        <span style="font-size:9px;color:#2D2D2D;">Expertise depuis 2006</span>
      </div>
      <div style="display:flex;align-items:center;gap:6px;">
        <div style="width:15px;height:15px;border-radius:3px;flex-shrink:0;background:#fdf0ef;border:1px solid rgba(232,0,13,.25);display:flex;align-items:center;justify-content:center;">
          <svg width="9" height="9" viewBox="0 0 12 12"><path d="M2 6l3 3 5-5" stroke="#E8000D" stroke-width="2" fill="none" stroke-linecap="round"/></svg>
        </div>
        <span style="font-size:9px;color:#2D2D2D;">Matériel certifié CE</span>
      </div>
      <div style="display:flex;align-items:center;gap:6px;">
        <div style="width:15px;height:15px;border-radius:3px;flex-shrink:0;background:#fdf0ef;border:1px solid rgba(232,0,13,.25);display:flex;align-items:center;justify-content:center;">
          <svg width="9" height="9" viewBox="0 0 12 12"><path d="M2 6l3 3 5-5" stroke="#E8000D" stroke-width="2" fill="none" stroke-linecap="round"/></svg>
        </div>
        <span style="font-size:9px;color:#2D2D2D;">Accompagnement perso.</span>
      </div>
      <div style="display:flex;align-items:center;gap:6px;">
        <div style="width:15px;height:15px;border-radius:3px;flex-shrink:0;background:#fdf0ef;border:1px solid rgba(232,0,13,.25);display:flex;align-items:center;justify-content:center;">
          <svg width="9" height="9" viewBox="0 0 12 12"><path d="M2 6l3 3 5-5" stroke="#E8000D" stroke-width="2" fill="none" stroke-linecap="round"/></svg>
        </div>
        <span style="font-size:9px;color:#2D2D2D;">Avis clients 5&#9733; vérifiés</span>
      </div>
    </div>
  `
};

function setOpt(v, btn) {
  document.querySelectorAll('#opt-row button').forEach(function(b) {
    b.classList.remove('active');
  });
  btn.classList.add('active');
  document.getElementById('left-content').innerHTML = opts[v];
}

document.addEventListener('DOMContentLoaded', function() {
  setOpt('A', document.querySelector('#opt-row button'));
});
