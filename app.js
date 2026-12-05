<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <meta name="theme-color" content="#065f46" />
  <meta name="mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <title>SSL Bangladesh Digital Land Surveyor | SSLsoftwarebd</title>
  <link rel="manifest" href="manifest.json" />
  <link rel="icon" type="image/png" href="logo.png" />
  <link rel="apple-touch-icon" href="logo.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" crossorigin="" />
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <div id="splash-screen">
    <div class="splash-logo-wrap"><img id="splash-logo" alt="Logo" /></div>
    <h1 class="splash-title" data-i18n="appName">SSL Bangladesh Digital Land Surveyor</h1>
    <p class="splash-sub" data-i18n="brandLine">Powered by: SSL Software (A I Sarowar)</p>
    <div class="splash-loader"></div>
  </div>

  <header class="top-header">
    <div class="header-inner">
      <div class="brand-group">
        <img id="header-logo" class="header-logo" alt="Logo" />
        <div class="brand-text">
          <h1 class="brand-title" data-i18n="appName">SSL Bangladesh Digital Land Surveyor</h1>
          <p class="brand-sub" data-i18n="brandLineShort">SSLsoftwarebd • Founder: A I Sarowar</p>
        </div>
      </div>
      <div class="lang-toggle" onclick="toggleLanguage()">
        <span class="lang-pill active" id="pill-en">EN</span>
        <span class="lang-pill" id="pill-bn">বাংলা</span>
      </div>
    </div>
  </header>

  <div class="app-shell">
    <main class="main-content">

      <!-- TAB 1: CALCULATOR -->
      <section id="tab-calc" class="tab-pane active">
        <div class="segmented">
          <button class="seg-btn active" onclick="switchCalcSub('area', this)" data-i18n="subArea">Area Calc</button>
          <button class="seg-btn" onclick="switchCalcSub('conv', this)" data-i18n="subConverter">Unit Converter</button>
          <button class="seg-btn" onclick="switchCalcSub('ana', this)" data-i18n="subAna">Khatian Share</button>
        </div>

        <div id="sub-area">
          <div class="card">
            <div class="card-header"><h2 class="card-title"><span>📐</span><span data-i18n="areaCalcTitle">Land Area Calculator</span></h2></div>
            <div class="shape-grid">
              <button class="shape-btn active" onclick="selectShape('rect', this)"><span>▭</span><span data-i18n="shapeRect">Rectangular</span></button>
              <button class="shape-btn" onclick="selectShape('tri', this)"><span>△</span><span data-i18n="shapeTri">Triangular (Heron)</span></button>
              <button class="shape-btn" onclick="selectShape('trap', this)"><span>⏢</span><span data-i18n="shapeTrap">Trapezoid</span></button>
              <button class="shape-btn" onclick="selectShape('quad', this)"><span>◇</span><span data-i18n="shapeQuad">4-Sided + Diagonal</span></button>
            </div>
            <div class="unit-switch-row">
              <span style="font-size:0.82rem;font-weight:600;color:var(--primary-dark);" data-i18n="inputUnitLbl">Input Unit:</span>
              <div class="pill-switch">
                <button id="unit-ftin" class="active" onclick="setInputUnit('ftin')" data-i18n="unitFtIn">Feet &amp; Inch</button>
                <button id="unit-meter" onclick="setInputUnit('meter')" data-i18n="unitMeter">Meters</button>
              </div>
            </div>
            <div id="rect-avg-wrap" style="margin-bottom:10px;">
              <label style="display:flex;align-items:center;gap:7px;font-size:0.82rem;font-weight:600;color:var(--primary-dark);cursor:pointer;">
                <input type="checkbox" id="rect-avg-check" onchange="renderShapeInputs()" />
                <span data-i18n="rectAvgLbl">Use opposite-side average</span>
              </label>
            </div>
            <div id="shape-inputs"></div>
            <div id="calc-error" class="error-text hidden"></div>
            <div class="btn-row" style="margin-top:10px;">
              <button class="btn btn-primary" style="flex:1;" onclick="calculateArea()" data-i18n="btnCalculate">Calculate Area</button>
              <button class="btn btn-soft" onclick="resetCalc()" data-i18n="btnReset">Reset</button>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="card-title"><span>📊</span><span data-i18n="resultsTitle">Calculated Land Area</span></h3>
              <button class="btn btn-sm btn-soft" onclick="sendCalcToNoksha()" data-i18n="btnToNoksha">Draw Noksha →</button>
            </div>
            <div class="result-grid">
              <div class="result-box highlight"><div class="result-val" id="res-decimal">0.000</div><div class="result-lbl" data-i18n="uDecimal">Decimal / Shotok</div></div>
              <div class="result-box"><div class="result-val" id="res-sqft">0.00</div><div class="result-lbl" data-i18n="uSqFt">Square Feet</div></div>
              <div class="result-box"><div class="result-val" id="res-katha">0.000</div><div class="result-lbl" data-i18n="uKatha">Katha</div></div>
              <div class="result-box"><div class="result-val" id="res-bigha">0.0000</div><div class="result-lbl" data-i18n="uBigha">Bigha</div></div>
              <div class="result-box"><div class="result-val" id="res-acre">0.0000</div><div class="result-lbl" data-i18n="uAcre">Acre</div></div>
              <div class="result-box"><div class="result-val" id="res-gonda">0.00 / 0.00</div><div class="result-lbl" data-i18n="uGondaKora">Gonda / Kora</div></div>
            </div>
            <p style="font-size:0.74rem;color:var(--text-muted);margin:9px 0 0;" data-i18n="formulaNote">* 1 Decimal = 435.6 sq ft | 1 Katha = 720 sq ft | 1 Bigha = 20 Katha</p>
          </div>
        </div>

        <div id="sub-conv" class="hidden">
          <div class="card">
            <div class="card-header"><h2 class="card-title"><span>🔄</span><span data-i18n="convTitle">Land Unit Converter</span></h2></div>
            <div class="form-grid">
              <div class="field"><label data-i18n="convAmount">Enter Value</label><input type="number" step="any" class="input" id="conv-val" value="1" oninput="runConverter()" /></div>
              <div class="field"><label data-i18n="convFrom">From Unit</label><select id="conv-unit" onchange="runConverter()"></select></div>
            </div>
            <div class="result-grid" id="conv-results"></div>
          </div>
        </div>

        <div id="sub-ana" class="hidden">
          <div class="card">
            <div class="card-header"><h2 class="card-title"><span>📜</span><span data-i18n="anaTitle">Khatian &amp; Ana-Gonda Share</span></h2></div>
            <div class="form-grid">
              <div class="field"><label data-i18n="totalKhatianLand">Total Khatian Land</label><input type="number" step="any" class="input" id="ana-total-land" value="100" oninput="calcAnaShare()" /></div>
              <div class="field">
                <label data-i18n="landUnitLbl">Unit</label>
                <select id="ana-land-unit" onchange="calcAnaShare()">
                  <option value="decimal" data-i18n="optDecimal">Decimal</option>
                  <option value="katha" data-i18n="optKatha">Katha</option>
                  <option value="sqft" data-i18n="optSqFt">Sq Ft</option>
                </select>
              </div>
            </div>
            <div class="form-grid" style="grid-template-columns:repeat(5,1fr);gap:6px;">
              <div class="field"><label data-i18n="uAna">Ana</label><input type="number" min="0" max="16" class="input" id="in-ana" value="4" oninput="calcAnaShare()" /></div>
              <div class="field"><label data-i18n="uGondaS">Gonda</label><input type="number" min="0" max="19" class="input" id="in-gonda" value="5" oninput="calcAnaShare()" /></div>
              <div class="field"><label data-i18n="uKoraS">Kora</label><input type="number" min="0" max="3" class="input" id="in-kora" value="2" oninput="calcAnaShare()" /></div>
              <div class="field"><label data-i18n="uKranti">Kranti</label><input type="number" min="0" max="2" class="input" id="in-kranti" value="0" oninput="calcAnaShare()" /></div>
              <div class="field"><label data-i18n="uTil">Til</label><input type="number" min="0" max="19" class="input" id="in-til" value="0" oninput="calcAnaShare()" /></div>
            </div>
            <div class="result-grid">
              <div class="result-box highlight"><div class="result-val" id="ana-res-pct">0%</div><div class="result-lbl" data-i18n="sharePct">Share %</div></div>
              <div class="result-box"><div class="result-val" id="ana-res-dec">0.000</div><div class="result-lbl" data-i18n="uDecimal">Decimal</div></div>
              <div class="result-box"><div class="result-val" id="ana-res-katha">0.000</div><div class="result-lbl" data-i18n="uKatha">Katha</div></div>
              <div class="result-box"><div class="result-val" id="ana-res-sqft">0.00</div><div class="result-lbl" data-i18n="uSqFt">Sq Ft</div></div>
            </div>
            <div class="ana-guide">
              <div class="ana-chip">⁄ = 1 আনা</div><div class="ana-chip">৵ = 2 আনা</div><div class="ana-chip">৶ = 3 আনা</div><div class="ana-chip">৷ = 4 আনা</div>
              <div class="ana-chip">৷⁄ = 5 আনা</div><div class="ana-chip">৷৵ = 6 আনা</div><div class="ana-chip">৷৷ = 8 আনা</div><div class="ana-chip">১ = 16 আনা</div>
            </div>
          </div>
        </div>
      </section>

      <!-- TAB 2: MAP & NOKSHA -->
      <section id="tab-map" class="tab-pane">
        <div class="card">
          <div class="card-header">
            <h2 class="card-title"><span>🗺️</span><span data-i18n="mapTitle">Interactive Plot Map</span></h2>
            <button class="btn btn-sm btn-soft" onclick="toggleMapLayer()" id="btn-map-layer" data-i18n="btnSatellite">Satellite</button>
          </div>
          <div class="search-results-box field">
            <div class="btn-row" style="flex-wrap:nowrap;">
              <input type="text" class="input" id="map-search-input" data-i18n-placeholder="searchPlacePh" placeholder="Search BD location..." onkeydown="if(event.key==='Enter') searchLocation()" />
              <button class="btn btn-primary btn-sm" onclick="searchLocation()" data-i18n="btnSearch">Search</button>
              <button class="btn btn-soft btn-sm" onclick="locateUser()">📍</button>
            </div>
            <div id="map-search-dropdown" class="search-dropdown"></div>
          </div>
          <div id="plot-map"></div>
          <p style="font-size:0.76rem;color:var(--text-muted);margin:8px 0;" data-i18n="mapHint">Tap map to drop pins.</p>
          <div class="result-grid" style="margin:6px 0 10px;">
            <div class="result-box highlight"><div class="result-val" id="map-dec">0.000</div><div class="result-lbl" data-i18n="uDecimal">Decimal</div></div>
            <div class="result-box"><div class="result-val" id="map-sqft">0.00</div><div class="result-lbl" data-i18n="uSqFt">Sq Ft</div></div>
            <div class="result-box"><div class="result-val" id="map-katha">0.000</div><div class="result-lbl" data-i18n="uKatha">Katha</div></div>
          </div>
          <div class="btn-row">
            <button class="btn btn-soft btn-sm" onclick="undoMapPin()" data-i18n="btnUndoPin">Undo Pin</button>
            <button class="btn btn-danger btn-sm" onclick="clearMapPins()" data-i18n="btnClearMap">Clear</button>
            <button class="btn btn-primary btn-sm" style="margin-left:auto;" onclick="useMapInNoksha()" data-i18n="btnUseMapNoksha">Draw in Noksha</button>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h2 class="card-title"><span>✏️</span><span data-i18n="nokshaTitle">Custom Plot &amp; Noksha</span></h2></div>
          <div class="form-grid">
            <div class="field"><label data-i18n="armNorth">North (ft)</label><input type="number" step="any" class="input" id="nok-n" value="66" oninput="drawNoksha()" /></div>
            <div class="field"><label data-i18n="armSouth">South (ft)</label><input type="number" step="any" class="input" id="nok-s" value="66" oninput="drawNoksha()" /></div>
            <div class="field"><label data-i18n="armEast">East (ft)</label><input type="number" step="any" class="input" id="nok-e" value="33" oninput="drawNoksha()" /></div>
            <div class="field"><label data-i18n="armWest">West (ft)</label><input type="number" step="any" class="input" id="nok-w" value="33" oninput="drawNoksha()" /></div>
            <div class="field"><label data-i18n="armDiag">Diagonal (ft)</label><input type="number" step="any" class="input" id="nok-diag" placeholder="Optional" oninput="drawNoksha()" /></div>
            <div class="field"><label data-i18n="plotLabelLbl">Plot Title / Dag</label><input type="text" class="input" id="nok-title" data-i18n-placeholder="plotTitlePh" oninput="drawNoksha()" /></div>
          </div>
          <div class="canvas-wrap" style="margin-bottom:10px;"><canvas id="noksha-canvas" width="900" height="650"></canvas></div>
          <div class="btn-row">
            <button class="btn btn-primary" style="flex:1;" onclick="downloadNokshaPNG()" data-i18n="btnDownloadNokshaPNG">Download PNG</button>
            <button class="btn btn-outline" style="flex:1;" onclick="downloadNokshaPDF()" data-i18n="btnDownloadNokshaPDF">Download PDF</button>
          </div>
        </div>
      </section>

      <!-- TAB 3: RECORDS -->
      <section id="tab-records" class="tab-pane">
        <div class="card">
          <div class="card-header">
            <h2 class="card-title"><span>🗂️</span><span data-i18n="recFormTitle">Bangladesh Land Record Manager</span></h2>
            <button class="btn btn-sm btn-soft" onclick="resetRecordForm()" data-i18n="btnNewRec">+ New</button>
          </div>
          <input type="hidden" id="rec-edit-id" />
          <div class="form-grid">
            <div class="field"><label data-i18n="fDivision">Division</label><select id="rec-division" onchange="populateDistricts()"></select></div>
            <div class="field"><label data-i18n="fDistrict">District</label><select id="rec-district"></select></div>
            <div class="field"><label data-i18n="fUpazila">Upazila</label><input type="text" class="input" id="rec-upazila" data-i18n-placeholder="phUpazila" /></div>
            <div class="field"><label data-i18n="fUnion">Union</label><input type="text" class="input" id="rec-union" data-i18n-placeholder="phUnion" /></div>
            <div class="field"><label data-i18n="fMouza">Mouza &amp; JL</label><input type="text" class="input" id="rec-mouza" data-i18n-placeholder="phMouza" /></div>
            <div class="field">
              <label data-i18n="fSurvey">Survey Type</label>
              <select id="rec-survey"><option>CS</option><option>SA</option><option selected>RS</option><option>BS</option><option>City Jorip</option></select>
            </div>
            <div class="field"><label data-i18n="fKhatian">Khatian No</label><input type="text" class="input" id="rec-khatian" data-i18n-placeholder="phKhatian" /></div>
            <div class="field"><label data-i18n="fDag">Dag No</label><input type="text" class="input" id="rec-dag" data-i18n-placeholder="phDag" /></div>
            <div class="field">
              <label data-i18n="fClass">Land Class</label>
              <select id="rec-class"><option>Vita (ভিটা)</option><option>Nal (নাল)</option><option>Bari (বাড়ি)</option><option>Chala (চালা)</option><option>Pukur (পুকুর)</option><option>Bagan (বাগান)</option><option>Commercial</option><option>Other</option></select>
            </div>
            <div class="field"><label data-i18n="fTotalLand">Total Land</label><input type="text" class="input" id="rec-land" data-i18n-placeholder="phTotalLand" /></div>
          </div>
          <div class="field"><label data-i18n="fOwner">Owner Name</label><input type="text" class="input" id="rec-owner" data-i18n-placeholder="phOwner" /></div>
          <button class="btn btn-primary btn-block" onclick="saveRecord()" data-i18n="btnSaveRecord">Save Record</button>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title"><span>📋</span><span data-i18n="savedRecTitle">Saved Records</span></h3><span class="badge" id="rec-count">0</span></div>
          <div class="field"><input type="text" class="input" id="rec-search" data-i18n-placeholder="phSearchRec" oninput="renderRecords()" /></div>
          <div id="records-list"></div>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title"><span>🌐</span><span data-i18n="portalTitle">Official Portals</span></h3></div>
          <div class="btn-row" style="margin-bottom:10px;">
            <a class="btn btn-outline" style="flex:1;" href="https://eporcha.gov.bd" target="_blank" rel="noopener">eporcha.gov.bd ↗</a>
            <a class="btn btn-outline" style="flex:1;" href="https://land.gov.bd" target="_blank" rel="noopener">land.gov.bd ↗</a>
          </div>
          <div class="disclaimer-box" data-i18n="disclaimer">Note: This is a private digital land survey tool by SSLsoftwarebd, not affiliated with any government agency.</div>
        </div>
      </section>

      <!-- TAB 4: REPORT & SHARE -->
      <section id="tab-report" class="tab-pane">
        <div class="card">
          <div class="card-header"><h2 class="card-title"><span>📤</span><span data-i18n="reportTitle">All-in-One Report &amp; Share</span></h2></div>
          <div class="field"><label data-i18n="selectRecForReport">Attach Record</label><select id="report-record-select" onchange="refreshReportCard()"></select></div>
          <div class="canvas-wrap" style="margin-bottom:12px;"><canvas id="report-preview-canvas" width="1000" height="1320"></canvas></div>
          <div class="btn-row" style="margin-bottom:8px;">
            <button class="btn btn-primary" style="flex:2;" onclick="shareAllReport()" data-i18n="btnShareAll">Share All</button>
            <button class="btn btn-outline" style="flex:1;" onclick="copyReportText()" data-i18n="btnCopyText">Copy Text</button>
          </div>
          <button class="btn btn-soft btn-block" onclick="downloadReportImage()" data-i18n="btnDownloadReportImg">Download Report PNG</button>
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title"><span>🛡️</span><span data-i18n="aboutTitle">App Info &amp; Logo</span></h3></div>
          <p style="font-size:0.84rem;margin:0 0 8px;"><strong data-i18n="appName"></strong><br/><span data-i18n="brandLine"></span></p>
          <div class="btn-row" style="margin-bottom:10px;">
            <label class="btn btn-soft btn-sm" style="cursor:pointer;"><span data-i18n="btnChangeLogo">Upload Logo</span><input type="file" accept="image/*" style="display:none;" onchange="handleLogoUpload(event)" /></label>
            <button class="btn btn-outline btn-sm" onclick="resetLogo()" data-i18n="btnResetLogo">Reset Logo</button>
          </div>
          <div class="disclaimer-box" data-i18n="disclaimer"></div>
        </div>
      </section>

      <!-- BOTTOM INSTALL APP SECTION -->
      <div class="install-card">
        <div class="install-row">
          <img id="install-card-logo" class="install-icon" alt="Install Icon" />
          <div>
            <div style="font-weight:700;font-size:0.96rem;" data-i18n="installTitle">Install Mobile App</div>
            <div style="font-size:0.78rem;opacity:0.92;" data-i18n="installSub">Add to phone home screen</div>
          </div>
        </div>
        <button class="install-btn" id="btn-install-app" onclick="triggerAppInstall()">
          <span>📲</span><span id="btn-install-label" data-i18n="btnInstallApp">Install App</span>
        </button>
      </div>

      <footer class="app-footer">
        <div>© 2026 <strong>SSLsoftwarebd</strong> • Founder: <strong>A I Sarowar</strong></div>
        <div style="margin-top:4px;"><a href="https://wordpress.com" target="_blank" rel="noopener" data-i18n="privacyLink">Privacy Policy</a></div>
      </footer>
    </main>
  </div>

  <div class="modal-backdrop" id="install-modal" onclick="if(event.target===this) closeInstallModal()">
    <div class="modal-box">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
        <h3 style="margin:0;color:var(--primary-dark);font-size:1.05rem;" data-i18n="installGuideTitle">Install App</h3>
        <button class="btn btn-sm btn-soft" onclick="closeInstallModal()">✕</button>
      </div>
      <div id="install-guide-body" style="font-size:0.86rem;color:#374151;line-height:1.55;"></div>
      <button class="btn btn-primary btn-block" style="margin-top:14px;" onclick="closeInstallModal()" data-i18n="btnClose">Got It</button>
    </div>
  </div>

  <nav class="bottom-nav">
    <div class="bottom-nav-inner">
      <button class="nav-btn active" onclick="switchTab('tab-calc', this)">
        <span class="nav-icon-pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/></svg></span>
        <span data-i18n="navCalc">Calculator</span>
      </button>
      <button class="nav-btn" onclick="switchTab('tab-map', this)">
        <span class="nav-icon-pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/></svg></span>
        <span data-i18n="navMap">Map &amp; Noksha</span>
      </button>
      <button class="nav-btn" onclick="switchTab('tab-records', this)">
        <span class="nav-icon-pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg></span>
        <span data-i18n="navRecords">Records</span>
      </button>
      <button class="nav-btn" onclick="switchTab('tab-report', this)">
        <span class="nav-icon-pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg></span>
        <span data-i18n="navReport">Share All</span>
      </button>
    </div>
  </nav>

  <div id="toast"></div>
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" crossorigin=""></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js" crossorigin=""></script>
  <script src="app.js"></script>
</body>
</html>
