const OFFICIAL_LOGO_FILE = 'logo.png';
const FALLBACK_SVG_LOGO = "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><circle cx="60" cy="60" r="58" fill="#065f46" stroke="#fbbf24" stroke-width="4"/><text x="60" y="55" text-anchor="middle" font-family="Arial" font-weight="800" font-size="26" fill="#fff">SSL</text><text x="60" y="78" text-anchor="middle" font-family="Arial" font-weight="700" font-size="11" fill="#d1fae5">LAND SURVEYOR</text></svg>`);
let appLogoImg = new Image();

function applyLogoToDOM(src) {
  ['splash-logo', 'header-logo', 'install-card-logo'].forEach(id => {
    const el = document.getElementById(id);
    if (el) { el.onerror = () => { if (el.src !== FALLBACK_SVG_LOGO) el.src = FALLBACK_SVG_LOGO; }; el.src = src; }
  });
  appLogoImg = new Image();
  appLogoImg.onload = () => { drawNoksha(); refreshReportCard(); };
  appLogoImg.onerror = () => { if (appLogoImg.src !== FALLBACK_SVG_LOGO) appLogoImg.src = FALLBACK_SVG_LOGO; };
  appLogoImg.src = src;
}
function loadAppLogo() {
  const custom = localStorage.getItem('ssl_bd_custom_logo');
  if (custom) return applyLogoToDOM(custom);
  fetch(OFFICIAL_LOGO_FILE).then(r => r.ok ? r.blob() : Promise.reject()).then(blob => {
    const fr = new FileReader(); fr.onload = () => applyLogoToDOM(fr.result); fr.readAsDataURL(blob);
  }).catch(() => applyLogoToDOM(OFFICIAL_LOGO_FILE));
}
function handleLogoUpload(e) {
  const f = e.target.files[0]; if (!f) return;
  const fr = new FileReader();
  fr.onload = () => { localStorage.setItem('ssl_bd_custom_logo', fr.result); applyLogoToDOM(fr.result); showToast(t('logoUpdated')); };
  fr.readAsDataURL(f);
}
function resetLogo() { localStorage.removeItem('ssl_bd_custom_logo'); loadAppLogo(); showToast(t('logoReset')); }
function drawCircularLogo(ctx, img, x, y, size) {
  if (!img || !img.complete || img.naturalWidth === 0) return;
  ctx.save(); ctx.beginPath(); ctx.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = '#fff'; ctx.fillRect(x, y, size, size); ctx.drawImage(img, x, y, size, size); ctx.restore();
}

let deferredPrompt = null;
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredPrompt = e; updateInstallButtonState(); });
window.addEventListener('appinstalled', () => { deferredPrompt = null; updateInstallButtonState(); showToast(t('appInstalledToast')); });
const isStandaloneMode = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
function updateInstallButtonState() {
  const el = document.getElementById('btn-install-label');
  if (el) el.textContent = isStandaloneMode() ? t('btnInstalled') : t('btnInstallApp');
}
async function triggerAppInstall() {
  if (isStandaloneMode()) return showToast(t('alreadyInstalled'));
  if (deferredPrompt) { deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; }
  else openInstallModal();
}
function openInstallModal() {
  const body = document.getElementById('install-guide-body');
  body.innerHTML = currentLang === 'bn'
    ? `<p><strong>অ্যান্ড্রয়েড (Chrome):</strong> ব্রাউজারের উপরে ডানদিকে <strong>⋮ (৩ ডট)</strong> → <strong>"Install app"</strong> বা <strong>"Add to Home screen"</strong> ট্যাপ করুন।</p><p><strong>আইফোন (Safari):</strong> Share → <strong>"Add to Home Screen"</strong>।</p>`
    : `<p><strong>Android (Chrome):</strong> Tap <strong>⋮ (3-dots)</strong> → <strong>"Install app"</strong> or <strong>"Add to Home screen"</strong>.</p><p><strong>iPhone (Safari):</strong> Tap Share → <strong>"Add to Home Screen"</strong>.</p>`;
  document.getElementById('install-modal').classList.add('open');
}
function closeInstallModal() { document.getElementById('install-modal').classList.remove('open'); }

let currentLang = localStorage.getItem('ssl_bd_lang') || 'bn';
const I18N = {
  en: {
    appName:"SSL Bangladesh Digital Land Surveyor", brandLine:"Powered by: SSL Software (A I Sarowar)", brandLineShort:"SSLsoftwarebd • Founder: A I Sarowar",
    navCalc:"Calculator", navMap:"Map & Noksha", navRecords:"Records", navReport:"Share All",
    subArea:"Area Calc", subConverter:"Unit Converter", subAna:"Khatian Share", areaCalcTitle:"Land Area Calculator",
    shapeRect:"Rectangular", shapeTri:"Triangular (Heron)", shapeTrap:"Trapezoid", shapeQuad:"4-Sided + Diagonal",
    inputUnitLbl:"Input Unit:", unitFtIn:"Feet & Inch", unitMeter:"Meters", rectAvgLbl:"Use opposite-side average",
    btnCalculate:"Calculate Area", btnReset:"Reset", resultsTitle:"Calculated Land Area", btnToNoksha:"Draw Noksha →",
    uDecimal:"Decimal / Shotok", uSqFt:"Square Feet", uKatha:"Katha (720 sq ft)", uBigha:"Bigha (20 Katha)", uAcre:"Acre", uGondaKora:"Gonda / Kora",
    formulaNote:"* 1 Decimal = 435.6 sq ft | 1 Katha = 720 sq ft | 1 Bigha = 20 Katha | 1 Gonda = 864 sq ft",
    convTitle:"Land Unit Converter", convAmount:"Enter Value", convFrom:"From Unit", anaTitle:"Khatian & Ana-Gonda Share",
    totalKhatianLand:"Total Khatian Land", landUnitLbl:"Unit", optDecimal:"Decimal", optKatha:"Katha", optSqFt:"Square Feet",
    uAna:"Ana(16)", uGondaS:"Gonda(20)", uKoraS:"Kora(4)", uKranti:"Kranti(3)", uTil:"Til(20)", sharePct:"Share %",
    mapTitle:"Interactive Plot Map (Bangladesh)", btnSatellite:"Satellite", btnStreet:"Street Map", searchPlacePh:"Search BD location...",
    btnSearch:"Search", mapHint:"Tap map to drop pins (drag to adjust). Minimum 3 pins.", btnUndoPin:"Undo Pin", btnClearMap:"Clear",
    btnUseMapNoksha:"Draw in Noksha", nokshaTitle:"Custom Plot & Noksha Sketch", armNorth:"North (ft)", armSouth:"South (ft)",
    armEast:"East (ft)", armWest:"West (ft)", armDiag:"Diagonal (ft)", plotLabelLbl:"Plot Title / Dag", plotTitlePh:"e.g. Dag 412, Khatian 85",
    btnDownloadNokshaPNG:"Download PNG", btnDownloadNokshaPDF:"Download PDF", recFormTitle:"Bangladesh Land Record Manager", btnNewRec:"+ New",
    fDivision:"Division", fDistrict:"District", fUpazila:"Upazila", fUnion:"Union / Ward", fMouza:"Mouza & JL No", fSurvey:"Survey Type",
    fKhatian:"Khatian No", fDag:"Dag No", fClass:"Land Class", fTotalLand:"Total Land", fOwner:"Owner Name",
    phUpazila:"e.g. Savar", phUnion:"e.g. Ashulia", phMouza:"e.g. Charabag, JL-42", phKhatian:"e.g. 245", phDag:"e.g. 1082",
    phTotalLand:"e.g. 12.50 Decimal", phOwner:"e.g. Md. Abdul Karim", phSearchRec:"Search Owner, Dag, Khatian...",
    btnSaveRecord:"Save Land Record", savedRecTitle:"Saved Land Records", portalTitle:"Official Bangladesh Land Portals",
    disclaimer:"Note: This is a private digital land survey tool by SSLsoftwarebd, not affiliated with any government agency.",
    reportTitle:"All-in-One Report & Share", selectRecForReport:"Attach Land Record", btnShareAll:"Share All (Noksha + Info)",
    btnCopyText:"Copy Text", btnDownloadReportImg:"Download Report PNG", aboutTitle:"App Info & Logo", btnChangeLogo:"Upload Custom Logo",
    btnResetLogo:"Reset Logo", installTitle:"Install Mobile App", installSub:"Add SSL Digital Land Surveyor to your phone home screen.",
    btnInstallApp:"Install App (অ্যাপ ইনস্টল করুন)", btnInstalled:"✅ App Installed", installGuideTitle:"How to Install App", btnClose:"Got It",
    alreadyInstalled:"App already installed!", appInstalledToast:"App installed!", privacyLink:"Privacy Policy",
    errPositive:"Enter valid positive dimensions.", errTriangle:"Invalid triangle sides.", errQuad:"Invalid 4-sided plot.",
    noRecords:"No saved records yet.", recSaved:"Record saved!", recDeleted:"Record deleted.", recSelected:"Linked to Report!",
    copiedToast:"Copied!", noSearchRes:"Not found in BD.", need3Pins:"Drop at least 3 pins.", sentToNoksha:"Loaded into Noksha!",
    logoUpdated:"Logo updated!", logoReset:"Default logo restored.", noneSelected:"— None (Area & Noksha Only) —",
    feet:"ft", inch:"in", meter:"m", lblLength:"Length", lblWidth:"Width", lblNorth:"North", lblSouth:"South", lblEast:"East", lblWest:"West",
    lblSideA:"Side A", lblSideB:"Side B", lblSideC:"Side C", lblParallelA:"Parallel A", lblParallelB:"Parallel B", lblHeight:"Height", lblDiag:"Diagonal"
  },
  bn: {
    appName:"SSL বাংলাদেশ ডিজিটাল ল্যান্ড সার্ভেয়ার", brandLine:"Powered by: SSL Software (A I Sarowar)", brandLineShort:"SSLsoftwarebd • প্রতিষ্ঠাতা: A I Sarowar",
    navCalc:"হিসাব", navMap:"ম্যাপ ও নকশা", navRecords:"রেকর্ড", navReport:"শেয়ার",
    subArea:"ক্ষেত্রফল", subConverter:"একক রূপান্তর", subAna:"খতিয়ান অংশ", areaCalcTitle:"জমির ক্ষেত্রফল নির্ণয়",
    shapeRect:"আয়তাকার", shapeTri:"ত্রিভুজাকার (হেরন)", shapeTrap:"ট্রাপিজিয়াম", shapeQuad:"চতুর্ভুজ (৪ বাহু ও কর্ণ)",
    inputUnitLbl:"পরিমাপের একক:", unitFtIn:"ফুট ও ইঞ্চি", unitMeter:"মিটার", rectAvgLbl:"বিপরীত বাহুর গড় ব্যবহার করুন",
    btnCalculate:"ক্ষেত্রফল নির্ণয় করুন", btnReset:"রিসেট", resultsTitle:"জমির পরিমাপের ফলাফল", btnToNoksha:"নকশায় নিন →",
    uDecimal:"শতাংশ (Decimal)", uSqFt:"বর্গফুট", uKatha:"কাঠা (৭২০ বর্গফুট)", uBigha:"বিঘা (২০ কাঠা)", uAcre:"একর", uGondaKora:"গণ্ডা / কড়া",
    formulaNote:"* ১ শতাংশ = ৪৩৫.৬ বর্গফুট | ১ কাঠা = ৭২০ বর্গফুট | ১ বিঘা = ২০ কাঠা | ১ গণ্ডা = ৮৬৪ বর্গফুট",
    convTitle:"ভূমি পরিমাপ একক রূপান্তর", convAmount:"পরিমাণ লিখুন", convFrom:"কোন একক থেকে", anaTitle:"খতিয়ান ও আনা-গণ্ডা-কড়া-ক্রান্তি-তিল",
    totalKhatianLand:"খতিয়ানের মোট জমি", landUnitLbl:"একক", optDecimal:"শতাংশ", optKatha:"কাঠা", optSqFt:"বর্গফুট",
    uAna:"আনা(১৬)", uGondaS:"গণ্ডা(২০)", uKoraS:"কড়া(৪)", uKranti:"ক্রান্তি(৩)", uTil:"তিল(২০)", sharePct:"অংশ (%)",
    mapTitle:"ইন্টারঅ্যাক্টিভ প্লট ম্যাপ (বাংলাদেশ)", btnSatellite:"স্যাটেলাইট", btnStreet:"স্ট্রিট ম্যাপ", searchPlacePh:"মৌজা, উপজেলা বা জেলা খুঁজুন...",
    btnSearch:"খুঁজুন", mapHint:"সীমানার জন্য ম্যাপে ট্যাপ করে পিন বসান। কমপক্ষে ৩টি পিন দিন।", btnUndoPin:"শেষ পিন মুছুন", btnClearMap:"ম্যাপ পরিষ্কার",
    btnUseMapNoksha:"নকশায় ব্যবহার করুন", nokshaTitle:"কাস্টম জমির মাপ ও নকশা অঙ্কন", armNorth:"উত্তর আইল (ফুট)", armSouth:"দক্ষিণ আইল (ফুট)",
    armEast:"পূর্ব আইল (ফুট)", armWest:"পশ্চিম আইল (ফুট)", armDiag:"কর্ণ (ফুট - ঐচ্ছিক)", plotLabelLbl:"প্লট শিরোনাম / দাগ", plotTitlePh:"যেমন: দাগ ৪১২, খতিয়ান ৮৫",
    btnDownloadNokshaPNG:"নকশা ডাউনলোড (PNG)", btnDownloadNokshaPDF:"নকশা ডাউনলোড (PDF)", recFormTitle:"বাংলাদেশ ভূমি রেকর্ড ম্যানেজার", btnNewRec:"+ নতুন",
    fDivision:"বিভাগ", fDistrict:"জেলা", fUpazila:"উপজেলা", fUnion:"ইউনিয়ন / ওয়ার্ড", fMouza:"মৌজা ও জে.এল. নং", fSurvey:"জরিপের ধরন",
    fKhatian:"খতিয়ান নং", fDag:"দাগ নং", fClass
