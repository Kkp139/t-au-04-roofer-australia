export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-red-500 text-xl">🏠</span>
              <h3 className="text-lg font-bold text-white">Peak Roofing</h3>
            </div>
            <p className="text-slate-400 text-sm mb-1">QBCC Licensed Roofers</p>
            <p className="text-slate-500 text-xs mb-4">QBCC Licence: 1234567<br/>ABN: 45 678 901 234</p>
            <a href="tel:0731234567" className="text-red-400 text-sm font-bold hover:text-red-300">📞 (07) 3123 4567</a>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Services</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              {["Roof Replacement","Roof Repairs","Storm Damage","Gutter Replacement","Re-Roofing","Roof Restoration"].map(l => <li key={l}>• {l}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Service Areas</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              {["Brisbane North","Brisbane South","Brisbane West","Logan","Redlands","Ipswich"].map(l => <li key={l}>• {l}</li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li>📞 (07) 3123 4567</li>
              <li>✉️ info@peakroofing.com.au</li>
              <li>📍 Serving Greater Brisbane & SE QLD</li>
              <li>⏰ Mon–Sat 7am–5pm</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8">
          <p className="text-slate-400 text-xs leading-relaxed mb-3">
            Peak Roofing — QBCC licensed roofers serving Brisbane and South East Queensland. Expert roof replacements, storm damage repairs, gutter replacement, re-roofing and roof restoration using Colorbond and tile. Serving Kenmore, Chermside, Carindale, Paddington, Moggill, Logan and all Brisbane suburbs. QBCC Licence 1234567.
          </p>
          <p className="text-slate-600 text-xs">© 2024 Peak Roofing Pty Ltd. All rights reserved. · QBCC Licence: 1234567 · ABN: 45 678 901 234</p>
        </div>
      </div>
    </footer>
  );
}
