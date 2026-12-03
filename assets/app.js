/* ============================================================
   GSE Spares — catalog app (live catalog data — 294 in-stock SKUs w/ verified photos)
   Security notes:
   - Zero network requests (CSP connect-src 'none').
   - All dynamic text rendered via textContent — no innerHTML
     with data, no eval, no remote code.
   - Uploaded photos never leave the browser (object URLs only).
   ============================================================ */
"use strict";

/* ---------------- i18n ---------------- */
const I18N = {
  en: {
    "skip":"Skip to content",
    "nav-equipment":"Equipment","nav-models":"Models","nav-parts":"Parts Catalog",
    "nav-visual":"Photo Search","nav-services":"Services","nav-support":"Support Network","nav-contact":"Contact","nav-rfq":"RFQ List",
    "pn-kicker":"GSE Support Network",
    "pn-title":"One request. Volume pricing. The right partner.",
    "pn-sub":"Workshops and equipment operators worldwide share one pain: the right part or the right technician is hard to find. The Support Network pools those requests, matches them to vetted service departments — AOG response, field service, workshop overhaul, component sourcing — and uses combined volume to secure better prices for everyone. One request is all you send.",
    "pn-how-t":"How the network works",
    "pn-how-1t":"Send your request","pn-how-1d":"Describe the equipment, the fault and your location — one form covers the entire network.",
    "pn-how-2t":"We route it","pn-how-2d":"Your request goes to the partner whose service department covers that equipment type and region.",
    "pn-how-3t":"Partner responds","pn-how-3d":"You receive a direct reply with scope, lead time and pricing — to the GSE Spares service standard.",
    "pn-cap-t":"Service capabilities on the network",
    "pn-cap-aog-t":"AOG response","pn-cap-aog-d":"Priority sourcing and dispatch when ground equipment fails with an aircraft on the stand.",
    "pn-cap-field-t":"Field service","pn-cap-field-d":"On-ramp repair, troubleshooting and preventive maintenance by partner service engineers.",
    "pn-cap-shop-t":"Workshop overhaul","pn-cap-shop-d":"Component overhaul, exchange units and load testing at partner workshops.",
    "pn-cap-src-t":"Component sourcing","pn-cap-src-d":"Hard-to-find parts located through the network's combined supplier inventory.",
    "pn-cap-test-t":"Testing & calibration",
    "pv-apply":"Apply for this slot",
    "pn-dir-t":"Partner directory",
    "pn-dir-note":"Founding partner on board. The slots below are open — service departments are joining the network on a rolling basis.",
    "pv-active":"Active partner","pv-open":"Slot open — recruiting",
    "pv-caps":"Capabilities","pv-regions":"Coverage","pv-sla":"Response","pv-none":"—",
    "pvc-gse":"In-house service desk for parts customers: AOG dispatch, field support and sourcing across the GSE Spares inventory.",
    "pvc-oem":"Authorized dealer workshops for tow tractors, GPUs and belt loaders. Apply to list your service department here.",
    "pvc-overhaul":"Brakes, wheels, transmissions and hydraulic component overhaul with load testing. Apply to list your workshop here.",
    "pvc-field":"On-ramp service engineers covering airports across the region. Apply to list your coverage area here.",
    "pvc-lab":"Gauge, hose and load-test calibration for GSE fleets. Apply to list your laboratory here.",
    "pv-apply":"Apply for this slot",
    "pn-band-t":"Beyond parts: the GSE Support Network",
    "pn-band-d":"AOG response, field service and workshop overhaul through vetted partner service departments. Operators: route a request. Service departments: join the network.",
    "pn-band-cta":"Explore the Support Network",
    "pn-join-t":"Run a GSE service department?",
    "pn-join-d":"Join the Support Network and receive qualified service leads from GSE operators worldwide. We route the request, you respond and win the work. No listing fee for founding partners.",
    "pn-join-p1":"Qualified leads matched to your equipment coverage",
    "pn-join-p2":"Your service department listed on a growing industry platform",
    "pn-join-p3":"Direct operator contact — transparent commercial terms agreed with the desk upfront",
    "pf-title":"Apply to join the network",
    "pf-company":"Company *","pf-contact":"Contact person *","pf-email":"Email *","pf-phone":"Phone",
    "pf-focus":"Main equipment focus","pf-regions":"Regions covered","pf-services":"Services offered",
    "pf-svc-train":"Training",
    "pf-fo-tow":"Tow tractors","pf-fo-belt":"Belt loaders","pf-fo-gpu":"GPU & air start units","pf-fo-stair":"Passenger stairs & lifts","pf-fo-lav":"Lavatory & water service","pf-fo-deice":"De-icing equipment","pf-fo-multi":"Multiple equipment lines","pf-fo-other":"Other",
    "pf-msg":"About your service department *","pf-send":"Apply to join",
    "pf-note":"Founding-partner applications are reviewed within two business days.",
    "pf-ok-t":"Application received","pf-ok-d":"Thank you — our partnerships team will reply within two business days.",
    "pf-err-req":"Required","pf-err-email":"Enter a valid email","pf-err-send":"Sending failed — please email sales@gse-spares.com directly.",
    "fm-finder":"Equipment Finder",
    "hero-kicker":"GSE parts desk — worldwide sourcing",
    "hero-title":"Any airport. Any GSE part. One request.",
    "hero-sub":"Hard-to-find ground support equipment parts are our daily job. Name the machine — we identify the part, pool demand from operators worldwide for better prices, and ship anywhere. Real photos, verified OEM references, reply within 24 hours.",
    "hero-cta":"Send a parts request","hero-cta2":"Browse the parts catalog",
    "fm-finder":"Equipment Finder","fm-search":"Part No. Search","fm-xref":"Cross-Reference",
    "fm-oem":"OEM / Brand","fm-model":"Equipment Model","fm-cat":"Part Type",
    "fm-oem-any":"Any OEM","fm-model-any":"Any model (pick OEM first)","fm-cat-any":"Any part type",
    "fm-go":"Find Parts","fm-hint":"Not sure of the model? Send us a nameplate photo:","fm-photo":"Photo Search →",
    "xr-ph":"Enter OEM part number e.g. TLD 4812-201…","xr-go":"Look Up",
    "xr-hint":"Type any OEM reference — instant cross-reference:",
    "xr-oem-ref":"OEM reference","xr-count":"{n} verified interchange(s) found","xr-direct":"{n} in-stock match(es) — direct from our catalog:",
    "xr-none-1":"No interchange on file for","xr-none-2":"yet.","xr-none-3":"Send it to our sourcing desk — we add new cross-references weekly and will quote an equivalent.",
    "seg-all":"All","seg-part":"Part No.","seg-model":"Equipment",
    "hero-search-ph":"Search part number, model or keyword…","hero-go":"Search","hero-try":"Try:",
    "stat1":"Parts SKUs","stat2":"GSE brands stocked","stat3":"Equipment models covered","stat4":"RFQ response",
    "fp-kicker":"Best sellers","fp-title":"Featured parts","fp-view-all":"View all parts →",
    "fb-title":"Parts for every major GSE brand",
    "fb-sub":"Genuine OEM and certified equivalent parts — 12 major GSE brands, 294 SKUs on the shelf. Full list in the models section.",
    "eq-kicker":"What we support","eq-title":"Equipment we cover",
    "eq-sub":"From pushback tractors to lavatory service carts — parts for the ramp, hangar and de-icing pad.",
    "eq-parts":"parts","eq-browse":"Browse parts →",
    "cat-tow":"Tow Tractors & Pushback","cat-belt":"Belt Loaders","cat-gpu":"Ground Power (400Hz)",
    "cat-air":"Air Start & Air Conditioning","cat-loader":"Cargo Loaders & Forklifts","cat-stair":"Passenger Stairs",
    "cat-spray":"De-icing & Washing","cat-lav":"Lavatory & Water Service","cat-wheel":"Wheels, Brakes & Tires",
    "cat-uni":"Hydraulics & Cylinders",
    "cat-filter":"Filters & Filtration","cat-engine":"Engine & Fuel System","cat-electrical":"Electrical & Lighting",
    "cat-hydraulic":"Hydraulics, Hoses & Seals","cat-wheel":"Wheels & Tires","cat-brake":"Brake System",
    "cat-drive":"Drive, Belts & Bearings","cat-steering":"Steering & Suspension",
    "cat-hardware":"Body & Hardware","cat-misc":"Other Parts",
    "md-kicker":"Find by model","md-title":"Search by equipment model",
    "md-sub":"Pick your OEM, find the model, and we will show every part we stock for it.",
    "md-search-ph":"Filter by OEM or model…","md-view":"view",
    "pr-kicker":"Parts catalog","pr-title":"Search parts",
    "pr-sub":"Filter by category, OEM, condition and availability. Add items to your RFQ list and send it in one go.",
    "fl-title":"Filters","fl-clear":"Clear all","fl-cat":"Category","fl-cond":"Condition","fl-price":"Price","fl-stock":"In stock only","qv-stock":"Availability","qv-oem":"OEM / box label No.",
    "cat-search-ph":"Part number or keyword…","tb-sort":"Sort",
    "mb-clear":"Clear","mb-showing":"Showing parts that fit",
    "em-title":"No parts found",
    "em-sub":"Try a different part number, widen the filters, or send us the photo — we source hard-to-find items.",
    "em-reset":"Reset filters",
    "vs-kicker":"Visual search","vs-title":"Snap it. Find it.",
    "vs-sub":"Upload a photo of the part. Our matcher compares it against the catalog and returns the closest part numbers with confidence scores.",
    "vs-drop-aria":"Upload a part photo",
    "vs-drop":"Drop a part photo here, or click to browse",
    "vs-hint":"JPG / PNG / WebP · up to 8 MB","vs-demo":"Demo matcher",
    "vs-analyzing":"Matching against catalog…",
    "vs-step-1":"Extracting shape features…","vs-step-2":"Comparing against 294 SKUs…","vs-step-3":"Ranking best matches…",
    "vs-try":"Try another photo","vs-results":"Best matches",
    "vs-note":"Your photo is processed entirely in your browser — this demo makes zero network requests and stores nothing.",
    "vs-bad-type":"Unsupported file type — use JPG, PNG or WebP.",
    "sv-kicker":"Why us","sv-title":"More than a parts counter",
    "sv-sub":"From routine consumables to urgent AOG needs — parts supply that keeps GSE fleets moving.",
    "sv1t":"Urgent & AOG support","sv1d":"Grounded equipment costs money every minute. Send the deadline — urgent enquiries are prioritised.",
    "sv2t":"Hard-to-find sourcing","sv2d":"Obsolete or long-lead OEM parts — we trace stock across a global supplier and exchange network.",
    "sv3t":"Exchange & overhaul","sv3d":"Serviceable exchange cores for cylinders, GPUs and wheel & brake — lower cost, shorter downtime.",
    "sv4t":"Consignment stock","sv4d":"We hold agreed inventory on site at your hub, so consumables are on the shelf before you need them.",
    "sv5t":"Worldwide logistics","sv5d":"DDP shipping, expedited options and full export documentation handled by our logistics team.",
    "sv6t":"Technical support","sv6d":"Breakdown diagnosis, parts identification from nameplate photos, and interchange advice from GSE engineers.",
    "ab-kicker":"About us","ab-title":"From people who run the machines.",
    "ab-lead":"GSE Spares has supplied ground support equipment parts since 2012 — tow tractors, belt loaders, GPUs, air start units, passenger stairs and more.",
    "ab1t":"From the workshop, not a catalogue","ab1d":"Our background is hands-on GSE fleet maintenance and overhaul. Every part we quote has been sourced, handled or fitted by people who work on these machines daily — so when we say it fits, it fits.",
    "ab2t":"Fitment data from real records","ab2d":"Our cross-reference database is built from maintenance work-order records covering 9,500+ units of equipment and 9,000+ part numbers. Ask us \"will this fit my unit?\" — we answer from records, not guesses.",
    "ab3t":"Three sourcing channels","ab3d":"Genuine OEM, certified PMA and quality used / exchange units — quoted side by side, so you choose the right balance of cost and lead time.",
    "ab4t":"Photo identification service","ab4d":"No part number? Send a photo of the part or its nameplate — we identify it and quote, usually within 24 hours.",
    "nav-about":"About",
    "ct-title":"Quality & documentation","ct-doc1":"Documented orders — invoice & packing list","ct-doc2":"OEM & certified PMA sourcing","ct-doc3":"Actual-part photos before dispatch","ct-doc4":"Traceability documents on request",
    "ct-sub":"Documentation attached to every order.",
    "pg-cat-kicker":"Catalog","pg-cat-title":"Parts Catalog.","pg-cat-sub":"Browse every listed part by number, equipment type, brand and condition. Filter, shortlist, and send one consolidated RFQ.",
    "pg-about-kicker":"About us","pg-about-title":"Workshop roots. Global parts network.","pg-about-sub":"GSE Spares is the parts arm of an independent Hong Kong GSE workshop — every listing is backed by hands-on fitment experience.",
    "pg-contact-kicker":"Contact","pg-contact-title":"Request a quote.","pg-contact-sub":"Send part numbers or a nameplate photo — you get a substantive reply within 24 hours.",
    "cta-title":"Can't find the part? We'll source it.","cta-sub":"Nameplate photo, old part number or equipment model — any starting point works.","cta-btn":"Start an RFQ →",
    "rfq-kicker":"Get a quote","rfq-title":"Request for quotation",
    "rfq-sub":"Tell us the part numbers or the equipment — we reply within 24 hours.",
    "f-name":"Name *","f-company":"Company","f-email":"Email *","f-phone":"Phone",
    "f-msg":"Part numbers / equipment *","f-send":"Submit RFQ","f-eq":"Equipment make / model","f-eq-ph":"e.g. Toyota tow tractor 02-2TD25, TLD ASU-600","f-loc":"Airport / city","f-loc-ph":"e.g. HKG, Manila, DXB","f-urg":"Urgency","f-urg-r":"Routine","f-urg-d":"Equipment down — urgent",
    "f-note":"We reply within 24 hours. For equipment-down situations, WhatsApp us for the fastest response.",
    "f-ok-t":"RFQ received",
    "f-ok-d":"Thank you — our sales team has received your enquiry and will reply within 24 hours.",
    "f-err-name":"Please tell us your name.","f-err-email":"Please enter a valid email address.","f-err-msg":"Please list at least one part number or equipment type.",
    "f-sending":"Sending…","f-err-send":"Sending failed — please try again shortly, or email us directly.",
    "info-title":"Talk to our team","info-sales":"Sales & RFQ","info-wa":"WhatsApp",
    "info-addr":"Address","info-hours":"Hours",
    "info-hours-v":"Mon–Fri 09:00–18:00 (HKT)",
    "ft-about":"Independent supplier of airport ground support equipment parts since 2012. Genuine OEM and certified PMA parts, exchange units and technical support.",
    "ft-links":"Quick links","ft-contact":"Contact","ft-rights":"All rights reserved.",
    "cart-title":"RFQ list","cart-empty":"Your RFQ list is empty. Add parts from the catalog.",
    "cart-note":"Note for our sales team",
    "cart-note-ph":"Delivery deadline, airport, anything we should know…",
    "cart-total":"Estimated total","cart-rfq-only":"Items marked RFQ are quoted on request.",
    "cart-submit":"Submit RFQ","cart-ok-t":"Almost done",
    "cart-ok-d":"Your list was copied to the enquiry form — add your contact details and send.",
    "cart-remove":"Remove",
    "cd-add":"Add to RFQ","cd-fit":"Fits","cd-view-aria":"Quick view",
    "cond-new":"New","cond-svc":"Serviceable","cond-oh":"Overhauled","cond-all":"All conditions",
    "stock-in":"In stock","stock-low":"Low stock","stock-out":"Out — backorder",
    "price-rfq":"RFQ","result-count":"{n} parts",
    "sug-kind-part":"Part","sug-kind-model":"Equipment",
    "sort-relevance":"Relevance","sort-price-asc":"Price: low → high","sort-price-desc":"Price: high → low",
    "sort-name":"Name A–Z","sort-stock":"Availability",
    "price-all":"Any price","price-0-200":"Under $200","price-200-600":"$200 – $600",
    "price-600":"Over $600","price-rfq-only":"RFQ only",
    "toast-added":"Added to RFQ list",
    "cat-all":"All categories","md-parts-for":"parts for this model on request"
  },
  zh: {
    "skip":"跳至內容",
    "nav-equipment":"設備","nav-models":"型號","nav-parts":"零件目錄",
    "nav-visual":"圖片搜尋","nav-services":"服務","nav-support":"支援網絡","nav-contact":"聯絡","nav-rfq":"詢價單",
    "hero-kicker":"機場地勤設備零件・全球採購窗口",
    "hero-title":"任何機場・任何零件・一個請求。",
    "hero-sub":"難買零件的痛點在這裡終結。說出設備型號，我們替你辨認零件；集結全球需求集小成多，為大家爭取更好價錢。實物照片、已核實 OEM 對照，24 小時內回覆。",
    "hero-cta":"提出零件請求","hero-cta2":"瀏覽零件目錄",
    "fm-finder":"設備搜尋器","fm-search":"零件編號搜尋","fm-xref":"交叉對照",
    "fm-oem":"OEM / 品牌","fm-model":"設備型號","fm-cat":"零件類型",
    "fm-oem-any":"任何 OEM","fm-model-any":"任何型號（先揀 OEM）","fm-cat-any":"任何零件類型",
    "fm-go":"搵零件","fm-hint":"唔確定型號？影張銘牌相俾我哋：","fm-photo":"圖片搜尋 →",
    "xr-ph":"輸入 OEM 原廠件號，例如 TLD 4812-201…","xr-go":"查詢",
    "xr-hint":"輸入任何原廠件號 — 即時交叉對照：",
    "xr-oem-ref":"原廠件號","xr-count":"搵到 {n} 條已驗證互通件號","xr-direct":"現貨配對 {n} 項 — 直接選購：",
    "xr-none-1":"暫未收錄","xr-none-2":"嘅互通件號。","xr-none-3":"將件號發俾我哋採購部 — 交叉對照表每週更新，我哋會報等效件俾你。",
    "seg-all":"全部","seg-part":"零件編號","seg-model":"設備",
    "hero-search-ph":"搜尋零件編號、型號或關鍵字…","hero-go":"搜尋","hero-try":"試試：",
    "stat1":"零件庫存","stat2":"存貨 GSE 品牌","stat3":"覆蓋設備型號","stat4":"詢價回覆",
    "fp-kicker":"熱賣零件","fp-title":"精選零件","fp-view-all":"查看全部零件 →",
    "fb-title":"各大 GSE 品牌零件齊備",
    "fb-sub":"原廠及認證等效零件 — 12 大 GSE 品牌、294 項現貨庫存。完整清單見型號區。",
    "eq-kicker":"我們支援","eq-title":"支援的設備類型",
    "eq-sub":"由頂推牽引車到廁所服務車 — 停機坪、機庫及除冰坪所需零件一律齊備。",
    "eq-parts":"項零件","eq-browse":"瀏覽零件 →",
    "cat-tow":"牽引車及頂推車","cat-belt":"行李輸送帶車","cat-gpu":"地面電源 400Hz",
    "cat-air":"氣源車及空調車","cat-loader":"貨物裝載車及叉車","cat-stair":"乘客登機梯",
    "cat-spray":"除冰及清洗設備","cat-lav":"廁所及供水服務車","cat-wheel":"車輪、制動及輪胎",
    "cat-uni":"液壓系統及油缸",
    "cat-filter":"濾芯及過濾","cat-engine":"引擎及燃油系統","cat-electrical":"電器及照明",
    "cat-hydraulic":"液壓、油喉及油封","cat-wheel":"車輪及輪胎","cat-brake":"制動系統",
    "cat-drive":"傳動、皮帶及軸承","cat-steering":"轉向及懸掛",
    "cat-hardware":"車身及五金","cat-misc":"其他零件",
    "md-kicker":"按型號搵","md-title":"按設備型號搜尋",
    "md-sub":"揀選 OEM 品牌、搵到型號，我哋即列出該型號全部現貨零件。",
    "md-search-ph":"按 OEM 或型號篩選…","md-view":"查看",
    "pr-kicker":"零件目錄","pr-title":"零件搜尋",
    "pr-sub":"按類別、OEM、狀態及存貨篩選。加入詢價單，一次過發送。",
    "fl-title":"篩選","fl-clear":"清除全部","fl-cat":"類別","fl-cond":"狀態","fl-price":"價格","fl-stock":"只顯示現貨","qv-stock":"現貨狀態","qv-oem":"OEM / 盒標對應號",
    "cat-search-ph":"零件編號或關鍵字…","tb-sort":"排序",
    "mb-clear":"清除","mb-showing":"正在顯示適用於","md-parts-for":"此型號零件可來電查詢",
    "em-title":"搵唔到相關零件",
    "em-sub":"試下其他零件編號、放寬篩選條件，或者影張相俾我哋 — 冷門零件我哋都有辦法搵。",
    "em-reset":"重設篩選",
    "vs-kicker":"圖片搜尋","vs-title":"影一張，即刻搵到。",
    "vs-sub":"上傳零件相片，系統會比對零件庫，列出最接近嘅零件編號及信心分數。",
    "vs-drop-aria":"上傳零件相片",
    "vs-drop":"拖放零件相片到呢度，或按一下選擇檔案",
    "vs-hint":"JPG / PNG / WebP · 最大 8 MB","vs-demo":"示範配對",
    "vs-analyzing":"正在比對零件庫…",
    "vs-step-1":"正在提取外形特徵…","vs-step-2":"正在比對 294 項零件…","vs-step-3":"正在排列最佳配對…",
    "vs-try":"試另一張相","vs-results":"最佳配對",
    "vs-note":"相片只在你嘅瀏覽器內處理 — 此示範零網絡請求，亦唔會儲存任何資料。",
    "vs-bad-type":"不支援此檔案格式 — 請用 JPG、PNG 或 WebP。",
    "sv-kicker":"點揀我哋","sv-title":"唔止係零件櫃位",
    "sv-sub":"由日常耗材到緊急 AOG 需求 — 令 GSE 車隊保持運轉嘅零件供應。",
    "sv1t":"緊急及 AOG 支援","sv1d":"設備每停一分鐘都係錢。話我知你要幾時要貨 — 緊急查詢會優先處理。",
    "sv2t":"冷門零件採購","sv2d":"停產或長交期 OEM 零件 — 我哋透過全球供應商及交換網絡追貨。",
    "sv3t":"交換件及大修","sv3d":"油缸、地面電源、車輪制動均有可維修交換件 — 更平、停機時間更短。",
    "sv4t":"寄售庫存","sv4d":"按協議喺你嘅樞紐機場備貨，耗材未用先到貨。",
    "sv5t":"全球物流","sv5d":"DDP 運輸、加急安排，出口文件由物流團隊一手包辦。",
    "sv6t":"技術支援","sv6d":"故障診斷、憑銘牌相片辨認零件、GSE 工程師提供互換建議。",
    "ab-kicker":"關於我哋","ab-title":"開工場嘅人做嘅零件生意。",
    "ab-lead":"GSE Spares 由 2012 年開始供應機場地勤設備零件 — 牽引車、行李輸送帶車、地面電源、氣源車、乘客登機梯等。",
    "ab1t":"工場出身，唔係得個目錄","ab1d":"我哋背景係 GSE 車隊維修及大修，全部前線工場經驗。每件報價零件，都係由日日掂呢啲機器嘅人採購、經手或者裝過 — 話啱就係啱。",
    "ab2t":"真工單數據，唔靠估","ab2d":"交叉對照資料庫來自真實維修工單紀錄，覆蓋 9,500+ 部設備、9,000+ 個零件編號。問「裝唔裝到我部機？」— 我哋用紀錄答你。",
    "ab3t":"三條採購渠道","ab3d":"原廠 OEM、認證 PMA、優質二手／交換件 — 同場並列報價，成本同交期自己揀。",
    "ab4t":"影相辨認零件","ab4d":"冇零件編號？影張零件或銘牌相俾我哋 — 我哋辨認之後報價，通常 24 小時內回覆。",
    "nav-about":"關於我哋",
    "ct-title":"品質與文件","ct-doc1":"每單附文件 — 發票及裝箱單","ct-doc2":"OEM 及認證 PMA 貨源","ct-doc3":"出貨前實物照片","ct-doc4":"可追溯文件可按要求提供",
    "ct-sub":"每張訂單均附文件。",
    "pg-cat-kicker":"零件目錄","pg-cat-title":"零件總目錄。","pg-cat-sub":"按零件號、設備類型、品牌與狀態瀏覽全部上架零件；篩選、加入清單，一次過發出合併報價。",
    "pg-about-kicker":"關於我們","pg-about-title":"車房起家．全球零件網絡。","pg-about-sub":"GSE Spares 是香港獨立 GSE 維修車房的零件部門 — 每件上架零件都有實裝經驗做後盾。",
    "pg-contact-kicker":"聯絡我們","pg-contact-title":"取得報價。","pg-contact-sub":"俾零件號或銘牌相我哋 — 24 小時內有實質回覆。",
    "cta-title":"搵唔到零件？我哋幫你搵。","cta-sub":"銘牌相、舊零件號或設備型號 — 任何起點都得。","cta-btn":"開始詢價 →",
    "rfq-kicker":"索取報價","rfq-title":"詢價請求 (RFQ)",
    "rfq-sub":"話我知零件編號或設備型號 — 24 小時內回覆。",
    "f-name":"姓名 *","f-company":"公司","f-email":"電郵 *","f-phone":"電話",
    "f-msg":"零件編號 / 設備 *","f-send":"發送詢價","f-eq":"設備廠牌 / 型號","f-eq-ph":"例如：豐田牽引車 02-2TD25、TLD ASU-600","f-loc":"機場 / 城市","f-loc-ph":"例如：HKG、馬尼拉、DXB","f-urg":"緊急程度","f-urg-r":"一般","f-urg-d":"設備停擺 — 急件",
    "f-note":"24 小時內回覆。設備停擺急件請直接 WhatsApp，反應最快。",
    "f-ok-t":"已收到詢價",
    "f-ok-d":"多謝 — 銷售團隊已收到你嘅查詢，24 小時內回覆。",
    "f-err-name":"請填寫姓名。","f-err-email":"請填寫有效電郵地址。","f-err-msg":"請列出至少一項零件編號或設備型號。",
    "f-sending":"發送中…","f-err-send":"發送失敗 — 請稍後再試，或直接電郵我哋。",
    "info-title":"聯絡我哋團隊","info-sales":"銷售及詢價","info-wa":"WhatsApp 查詢",
    "info-addr":"地址","info-hours":"辦公時間",
    "info-hours-v":"週一至五 09:00–18:00 (HKT)",
    "ft-about":"自 2012 年起獨立供應機場地勤設備零件。原廠及認證 PMA 零件、交換件及技術支援。",
    "ft-links":"快速連結","ft-contact":"聯絡","ft-rights":"版權所有。",
    "cart-title":"詢價單","cart-empty":"詢價單係空嘅。喺零件目錄加入零件啦。",
    "cart-note":"俾銷售團隊嘅備註",
    "cart-note-ph":"交貨死線、機場、其他需要知道嘅事…",
    "cart-total":"預估總額","cart-rfq-only":"標示 RFQ 嘅項目另行報價。",
    "cart-submit":"發送詢價","cart-ok-t":"最後一步",
    "cart-ok-d":"你嘅清單已複製到查詢表格 — 填返聯絡資料再發送。",
    "cart-remove":"移除",
    "cd-add":"加入詢價","cd-fit":"適用","cd-view-aria":"快速檢視",
    "cond-new":"全新","cond-svc":"可用品","cond-oh":"大修件","cond-all":"所有狀態",
    "stock-in":"現貨","stock-low":"少量存貨","stock-out":"缺貨 — 可訂",
    "price-rfq":"詢價","result-count":"{n} 項零件",
    "sug-kind-part":"零件","sug-kind-model":"設備",
    "sort-relevance":"相關度","sort-price-asc":"價格：低 → 高","sort-price-desc":"價格：高 → 低",
    "sort-name":"名稱 A–Z","sort-stock":"供貨情況",
    "price-all":"任何價格","price-0-200":"$200 以下","price-200-600":"$200 – $600",
    "price-600":"$600 以上","price-rfq-only":"只顯示詢價項",
    "toast-added":"已加入詢價單",
    "cat-all":"所有類別","md-parts-for":"此型號零件可來電查詢",
    "pn-kicker":"GSE 支援網絡",
    "pn-title":"一個請求・集小成多・配對啱夥伴。",
    "pn-sub":"全世界嘅車房同設備用家都面對同一個痛點：啱嘅零件、啱嘅師傅難搵。支援網絡將大家嘅需求集小成多，配對到經審核嘅售後服務部門 — AOG 應援、上門維修、廠房大修、零件代購 — 再用集合訂單量為大家爭取更好價錢。你只需要發出一個請求。",
    "pn-how-t":"支援網絡點樣運作",
    "pn-how-1t":"發出請求","pn-how-1d":"講明設備、故障情況同所在機場 — 一張表格覆蓋成個網絡。",
    "pn-how-2t":"我哋負責配對","pn-how-2d":"你嘅請求會轉介到啱嗰個服務夥伴 — 佢嘅服務部門正正覆蓋該設備類型同地區。",
    "pn-how-3t":"夥伴回覆","pn-how-3d":"你會直接收到工作範圍、工期同報價 — 一概以 GSE Spares 嘅服務標準交付。",
    "pn-cap-t":"網絡上嘅服務能力",
    "pn-cap-aog-t":"AOG 應援","pn-cap-aog-d":"地面設備停擺時嘅優先搵件同緊急調度。",
    "pn-cap-field-t":"上門維修","pn-cap-field-d":"夥伴服務工程師到場維修、排障同預防保養。",
    "pn-cap-shop-t":"廠房大修","pn-cap-shop-d":"部件大修、交換件同負載測試，喺夥伴廠房完成。",
    "pn-cap-src-t":"零件代購","pn-cap-src-d":"透過網絡集合供應商庫存，搵出難買零件。",
    "pn-cap-test-t":"測試與校準",
    "pv-apply":"申請此空缺",
    "pn-dir-t":"夥伴目錄","pn-dir-note":"首批夥伴已進駐。下方名額開放中 — 服務部門正陸續加入網絡。",
    "pv-active":"現役夥伴","pv-open":"名額開放 — 招募中","pv-caps":"服務能力","pv-regions":"覆蓋地區","pv-sla":"回應","pv-none":"—",
    "pvc-gse":"零件客戶嘅內部服務台：AOG 調度、上門支援，覆蓋 GSE Spares 全線庫存。",
    "pvc-oem":"牽引車、地面電源及輸送帶車授權經銷廠房。歡迎申請將你嘅服務部門列入此處。",
    "pvc-overhaul":"剎車、車輪、變速箱同液壓部件大修，附負載測試。歡迎申請列入你嘅廠房。",
    "pvc-field":"服務工程師覆蓋區內多個機場。歡迎申請列入你嘅覆蓋範圍。",
    "pvc-lab":"GSE 車隊嘅儀錶、喉管及負載測試校準。歡迎申請列入你嘅實驗室。",
    "pv-apply":"申請此名額",
    "pn-band-t":"零件以外：GSE 支援網絡","pn-band-d":"透過經審核嘅夥伴服務部門，提供 AOG 應援、上門維修同廠房大修。用家：轉介請求。服務部門：加入網絡。","pn-band-cta":"了解支援網絡",
    "pn-join-t":"你經營 GSE 服務部門？",
    "pn-join-d":"加入支援網絡，接收來自全球 GSE 用家嘅優質服務查詢。我哋負責配對，你負責接單開工。創始夥伴免費上榜。",
    "pn-join-p1":"按你嘅設備覆蓋配對嘅優質查詢",
    "pn-join-p2":"喺一個不斷增長嘅行業平台上展示你嘅服務部門",
    "pn-join-p3":"直接同用家聯繫 — 商業條款事前講明，透明清晰",
    "pf-title":"申請加入網絡",
    "pf-company":"公司名稱 *","pf-contact":"聯絡人 *","pf-email":"電郵 *","pf-phone":"電話",
    "pf-focus":"主要設備範圍","pf-regions":"覆蓋地區","pf-services":"提供服務",
    "pf-svc-train":"培訓",
    "pf-fo-tow":"牽引車","pf-fo-belt":"輸送帶車","pf-fo-gpu":"地面電源及氣源車","pf-fo-stair":"客梯車及升降設備","pf-fo-lav":"污水車及清水車","pf-fo-deice":"除冰設備","pf-fo-multi":"多種設備","pf-fo-other":"其他",
    "pf-msg":"關於你嘅服務部門 *","pf-send":"申請加入",
    "pf-note":"創始夥伴申請將於兩個工作天內審核。",
    "pf-ok-t":"已收到申請","pf-ok-d":"多謝 — 夥伴團隊將於兩個工作天內回覆。",
    "pf-err-req":"必填","pf-err-email":"請填寫有效電郵","pf-err-send":"發送失敗 — 請直接電郵 sales@gse-spares.com。"
  }
};
let lang = localStorage.getItem("lang") || "en";
const t = (k) => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;

/* ---------------- demo data ---------------- */
const CATS = [
  {id:"filter",     ico:"ico-cat-filter"},
  {id:"engine",     ico:"ico-cat-engine"},
  {id:"electrical", ico:"ico-cat-electrical"},
  {id:"hydraulic",  ico:"ico-cat-hydraulic"},
  {id:"wheel",      ico:"ico-wheel"},
  {id:"brake",      ico:"ico-cat-brake"},
  {id:"drive",      ico:"ico-cat-drive"},
  {id:"steering",   ico:"ico-cat-steering"},
  {id:"hardware",   ico:"ico-cat-hardware"},
  {id:"misc",       ico:"ico-cat-misc"}
];

const MODELS = [
  {oem:"Toyota", m:"52-2TD25", ty:"Baggage tow tractor"},
  {oem:"Toyota", m:"42-2TD25", ty:"Baggage tow tractor"},
  {oem:"Toyota", m:"02-2TD25", ty:"Baggage tow tractor"},
  {oem:"Toyota", m:"COASTER", ty:"Support bus"},
  {oem:"Fleet", m:"BZB40R-ZCMSC", ty:"GSE fleet unit"},
  {oem:"Toyota", m:"02-2TD20", ty:"Baggage tow tractor"},
  {oem:"Fleet", m:"XZB50RZEMQY", ty:"GSE fleet unit"},
  {oem:"Toyota", m:"HIACE", ty:"Support van"},
  {oem:"Fleet", m:"QCD25-KM", ty:"GSE fleet unit"},
  {oem:"Fleet", m:"HAS04-PDA", ty:"GSE fleet unit"},
  {oem:"Fleet", m:"NMR85E-V", ty:"GSE fleet unit"},
  {oem:"Fleet", m:"HAS04-PDB", ty:"GSE fleet unit"},
  {oem:"Fleet", m:"DAS-PD7000-0912", ty:"GSE fleet unit"},
  {oem:"Fleet", m:"JST-25", ty:"GSE fleet unit"},
  {oem:"Fleet", m:"HAS00-PDA", ty:"GSE fleet unit"},
  {oem:"Fleet", m:"HAS00-PDA2", ty:"GSE fleet unit"},
  {oem:"Hyundai", m:"IONIQ ELEC URB", ty:"Electric support car"},
  {oem:"Fleet", m:"ABS-580", ty:"GSE fleet unit"},
  {oem:"Fleet", m:"FEC91G", ty:"GSE fleet unit"},
  {oem:"Fleet", m:"FEC91GR3SDAH", ty:"GSE fleet unit"},
  {oem:"Fleet", m:"BE641GRMDAE", ty:"GSE fleet unit"},
  {oem:"Fleet", m:"GT4", ty:"GSE fleet unit"},
  {oem:"Fleet", m:"WGJXT20B", ty:"GSE fleet unit"},
  {oem:"Fleet", m:"HAS04-CD16", ty:"GSE fleet unit"},
];

/* cat: filter engine electrical hydraulic wheel brake drive steering hardware misc
   cond: new | svc | oh    price: USD or null (null = RFQ)   stock: 0 out, 1-4 low, 5+ in
   fits: fleet models this part is used on (up to 6) */
const PARTS = [
  {"pn":"100224", "nm":"Fuel Filter", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["SORENTO DIESEL"], "oem":"31920-P2900", "img":"assets/parts/100224_megazip.webp"},
  {"pn":"100225", "nm":"Air Filter", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["SORENTO DIESEL"], "oem":"28113-L1000", "img":"assets/parts/100225_real.webp"},
  {"pn":"100245", "nm":"Engine Mount (R)", "cat":"engine", "cond":"new", "price":null, "stock":3, "fits":["02-2TD25", "52-2TD25"], "oem":"12361-76010-71", "img":"assets/parts/100245_real.webp"},
  {"pn":"100319", "nm":"Speed Meter Assembly Toyota", "cat":"electrical", "cond":"new", "price":null, "stock":3, "fits":["42-2TD25", "52-2TD25"], "oem":"57210-43630-71", "img":"assets/parts/100319_megazip.webp"},
  {"pn":"100383", "nm":"STARTER 3957597 (GPU456)", "cat":"electrical", "cond":"new", "price":null, "stock":3, "fits":["JST-25"], "img":"assets/parts/100383_real.webp"},
  {"pn":"100723", "nm":"CABLE SUB-ASSEMBLY (ASSY) (L)", "cat":"electrical", "cond":"new", "price":null, "stock":9, "fits":["42-2TD25", "52-2TD25", "02-2TD25", "2TD25", "ABS-580", "DAS-MOG2023"], "oem":"47011-43640-71", "img":"assets/parts/100723_megazip.webp"},
  {"pn":"100724", "nm":"CABLE SUB-ASSY, PARK (R)", "cat":"electrical", "cond":"new", "price":null, "stock":9, "fits":["42-2TD25", "52-2TD25", "02-2TD25", "ABS-580", "DAS-MOG2023", "GT4"], "oem":"47012-43640-71", "img":"assets/parts/100724_megazip.webp"},
  {"pn":"101290", "nm":"FUSIBLE LINK", "cat":"misc", "cond":"new", "price":null, "stock":9, "fits":["52-2TD25", "42-2TD25", "BC32"], "oem":"90856-01002-71", "img":"assets/parts/101290_real.webp"},
  {"pn":"101407", "nm":"REAR BUMPER", "cat":"misc", "cond":"new", "price":null, "stock":3, "fits":["HIACE"], "oem":"52159-26490", "img":"assets/parts/101407_megazip.webp"},
  {"pn":"101782", "nm":"Brake Master Cylinder Assy", "cat":"brake", "cond":"new", "price":null, "stock":9, "fits":["42-2TD25", "52-2TD25", "02-2TD25", "02-2TD20", "QCD25-KM"], "oem":"47201-60120", "img":"assets/parts/101782_megazip.webp"},
  {"pn":"101784", "nm":"HYDRAULIC FILTER", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["121"], "oem":"P550222"},
  {"pn":"101843", "nm":"Ball Bearing", "cat":"drive", "cond":"new", "price":null, "stock":9, "fits":["42-2TD25"], "oem":"97140-06308-71", "img":"assets/parts/101843_real.webp"},
  {"pn":"101932", "nm":"25620-E0012 E5 EGR (Toyota Coaster)", "cat":"misc", "cond":"new", "price":null, "stock":3, "fits":["COASTER"], "oem":"25620-E0012", "img":"assets/parts/101932_megazip.webp"},
  {"pn":"101933", "nm":"STEERING ARM, RH, 45611-36242", "cat":"steering", "cond":"new", "price":null, "stock":3, "fits":["COASTER"], "oem":"45611-36242", "img":"assets/parts/101933_megazip.webp"},
  {"pn":"101994", "nm":"CLAMP - RADIATOR HOSE 16592-26600-71", "cat":"hydraulic", "cond":"new", "price":null, "stock":3, "fits":["02-2TD25", "52-2TD25"], "oem":"16592-26600-71", "img":"assets/parts/101994_megazip.webp"},
  {"pn":"101995", "nm":"Hose Clamp 16591-26600-71", "cat":"hydraulic", "cond":"new", "price":null, "stock":3, "fits":["02-2TD25", "52-2TD25"], "oem":"16591-26600-71", "img":"assets/parts/101995_real.webp"},
  {"pn":"102098", "nm":"TRANSMISSION OVERHAUL KIT", "cat":"misc", "cond":"new", "price":null, "stock":3, "fits":["42-2TD25"], "oem":"04321-40551-71", "img":"assets/parts/102098_real.webp"},
  {"pn":"102464", "nm":"Steering Post", "cat":"steering", "cond":"new", "price":null, "stock":3, "fits":["42-2TD25", "52-2TD25"], "oem":"45251-23600-71", "img":"assets/parts/102464_real.webp"},
  {"pn":"102575", "nm":"Cylinder Assy, Clutch Release", "cat":"drive", "cond":"new", "price":null, "stock":3, "fits":["COASTER"], "oem":"31470-37081", "img":"assets/parts/102575_megazip.webp"},
  {"pn":"102609", "nm":"NX110-5L /90D26L", "cat":"misc", "cond":"new", "price":null, "stock":3, "fits":["NV350 URVAN", "ALPHARD", "EW4", "NMR85E-V", "RACTIS", "52-2TD25"], "oem":"NX110-5L", "img":"assets/parts/102609_megazip.webp"},
  {"pn":"102638", "nm":"Air Filter", "cat":"filter", "cond":"new", "price":null, "stock":9, "fits":["2TD25"], "oem":"17801-75010", "img":"assets/parts/102638_megazip.webp"},
  {"pn":"102645", "nm":"Cabin Air Filter", "cat":"filter", "cond":"new", "price":null, "stock":9, "fits":["HIACE"], "oem":"87139-58010", "img":"assets/parts/102645_megazip.webp"},
  {"pn":"102813", "nm":"GASKET(C4934344)KG Bus", "cat":"hydraulic", "cond":"new", "price":null, "stock":3, "fits":["LCK6970G"], "oem":"C4934344", "img":"assets/parts/102813_megazip.webp"},
  {"pn":"103038", "nm":"THERMOSTAT", "cat":"misc", "cond":"new", "price":null, "stock":3, "fits":["52-2TD25", "02-2TD25", "42-2TD25", "ABS-580"], "oem":"9001A-97005", "img":"assets/parts/103038_real.webp"},
  {"pn":"103238", "nm":"Oil filter", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["COASTER", "XZB59R-ZEMQY5", "XZB50RZEMQY"], "oem":"15613-E0080", "img":"assets/parts/103238_megazip.webp"},
  {"pn":"103239", "nm":"Oil filter", "cat":"filter", "cond":"new", "price":null, "stock":9, "fits":["42-2TD25", "H1 VAN M'T"], "oem":"26330-4X000", "img":"assets/parts/103239_real.webp"},
  {"pn":"103242", "nm":"Oil filter-Volvo 7132", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["TGS 35.360 8X4", "TSG 35.360 8X4"], "oem":"477556", "img":"assets/parts/103242_megazip.webp"},
  {"pn":"103247", "nm":"FUEL FILTER -Volvo ZLC083", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["TGS 35.360 8X4", "TSG 35.360 8X4"], "oem":"20976003", "img":"assets/parts/103247_real.webp"},
  {"pn":"103263", "nm":"Water Pump", "cat":"hydraulic", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"C4891252", "img":"assets/parts/103263_real.webp"},
  {"pn":"103438", "nm":"OIL FILTER", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["SORENTO DIESEL", "STEPWGN L"], "oem":"26320-2R000", "img":"assets/parts/103438_megazip.webp"},
  {"pn":"103804", "nm":"10060015 REAR COUPLING LOCK", "cat":"drive", "cond":"new", "price":null, "stock":9, "fits":["WGJXT20B", "HAS04-CD16", "HAS04-PDA", "HAS00-PDA", "HAS04-PDB", "WGJBT70B"], "oem":"10060015", "img":"assets/parts/103804_megazip.webp"},
  {"pn":"103967", "nm":"SENSOR, TEMPERATURE (Volvo B8R) 21412472", "cat":"electrical", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"21412472", "img":"assets/parts/103967_megazip.webp"},
  {"pn":"103969", "nm":"P550388 HYDRAULIC FILTER ELEMENT (LOADER)", "cat":"filter", "cond":"new", "price":null, "stock":9, "fits":["FVR34QCF-V-DOC", "DT-6008", "FSR34L-6S", "FTR34Q-V", "FVR 23", "FVR34QC-VI"], "oem":"P550148", "img":"assets/parts/103969_megazip.webp"},
  {"pn":"104223", "nm":"Oil Cooler Hose", "cat":"hydraulic", "cond":"new", "price":null, "stock":3, "fits":["02-2TD25"], "oem":"15779-UC010", "img":"assets/parts/104223_megazip.webp"},
  {"pn":"104224", "nm":"BY PASS HOSE", "cat":"hydraulic", "cond":"new", "price":null, "stock":3, "fits":["02-2TD25"], "oem":"16261-UC010", "img":"assets/parts/104224_megazip.webp"},
  {"pn":"104225", "nm":"Hose, Radiator, Inlet 16511-43631-71", "cat":"hydraulic", "cond":"new", "price":null, "stock":3, "fits":["02-2TD25", "52-2TD25"], "oem":"16511-43631-71", "img":"assets/parts/104225_real.webp"},
  {"pn":"104226", "nm":"Hose Radiator, Outlet", "cat":"hydraulic", "cond":"new", "price":null, "stock":3, "fits":["02-2TD25", "52-2TD25"], "oem":"16512-43631-71", "img":"assets/parts/104226_megazip.webp"},
  {"pn":"104229", "nm":"Engine Overhaul Gasker Kit, 1DZ (PO90544)", "cat":"engine", "cond":"new", "price":null, "stock":3, "fits":["02-2TD25"], "oem":"04111-40443-71", "img":"assets/parts/104229_megazip.webp"},
  {"pn":"104304", "nm":"ADJUSTER CABLE", "cat":"electrical", "cond":"new", "price":null, "stock":9, "fits":["52-2TD25", "42-2TD25", "02-2TD25"], "oem":"47470-33060-71", "img":"assets/parts/104304_real.webp"},
  {"pn":"104597", "nm":"VOLVO BUS DIESEL FUEL FILTER 22892652", "cat":"filter", "cond":"new", "price":null, "stock":9, "fits":["B8R", "18.290H0CL'R"], "oem":"V22892652"},
  {"pn":"105063", "nm":"AIR FILTER (Pick Up) 27277-4M400", "cat":"filter", "cond":"new", "price":null, "stock":9, "fits":["TFS87JD-VI-AT-D", "TFS87JD-VI-C-AT", "ZOE"], "oem":"27277-4M400", "img":"assets/parts/105063_megazip.webp"},
  {"pn":"105477", "nm":"Exhaust Pipe Gasket", "cat":"hydraulic", "cond":"new", "price":null, "stock":3, "fits":["42-2TD25", "52-2TD25"], "oem":"90584-43001-71", "img":"assets/parts/105477_megazip.webp"},
  {"pn":"105993", "nm":"KG/104-112", "cat":"misc", "cond":"new", "price":null, "stock":9, "fits":["FEC91GR3SDAH", "FSR11FM", "NQR75K'LAV'"], "oem":"104-112", "img":"assets/parts/105993_real.webp"},
  {"pn":"106043", "nm":"Cylinder Head Assembly", "cat":"hydraulic", "cond":"new", "price":null, "stock":3, "fits":["02-2TD25", "52-2TD25"], "oem":"11101-UC021", "img":"assets/parts/106043_megazip.webp"},
  {"pn":"106304", "nm":"Air Filter C26", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"16546-V0192", "img":"assets/parts/106304_megazip.webp"},
  {"pn":"106305", "nm":"HFC26 AC Air Filter", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["EPOWER STAR", "SERENA"], "oem":"27277-EN000", "img":"assets/parts/106305_megazip.webp"},
  {"pn":"106306", "nm":"Boot, CV Joint inter & outer", "cat":"misc", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"44333-SJ4-961", "img":"assets/parts/106306_megazip.webp"},
  {"pn":"106380", "nm":"Oil Filter 7133", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"21707133", "img":"assets/parts/106380_real.webp"},
  {"pn":"106632", "nm":"BOLT", "cat":"hardware", "cond":"new", "price":null, "stock":3, "fits":["52-2TD25"], "oem":"81552-76068-71", "img":"assets/parts/106632_megazip.webp"},
  {"pn":"107139", "nm":"Exhaust pipe hanger/big", "cat":"hydraulic", "cond":"new", "price":null, "stock":9, "fits":["52-2TD25", "42-2TD25", "02-2TD25", "02-2TD20", "E-TRAVELLER"], "oem":"90917-08006", "img":"assets/parts/107139_megazip.webp"},
  {"pn":"107140", "nm":"Exhaust pipe hanger/Small", "cat":"hydraulic", "cond":"new", "price":null, "stock":9, "fits":["52-2TD25", "42-2TD25", "02-2TD25", "02-2TD20", "E-TRAVELLER"], "oem":"90917-08004", "img":"assets/parts/107140_megazip.webp"},
  {"pn":"107516", "nm":"10060011 REAR COUPLING PIN", "cat":"drive", "cond":"new", "price":null, "stock":9, "fits":["WGJXT20B", "HAS04-PDA", "HAS04-CD16", "WGJXT20A", "WGJB", "WGJX"], "oem":"10060011", "img":"assets/parts/107516_megazip.webp"},
  {"pn":"107742", "nm":"2TD25 VACUUM BOOSTER PUMP 47230-43630-71", "cat":"hydraulic", "cond":"new", "price":null, "stock":9, "fits":["52-2TD25", "42-2TD25", "02-2TD25", "02-2TD20", "QCD25-KM", "TRANSIT 2.0 AT"], "oem":"47230-43630-71", "img":"assets/parts/107742_real.webp"},
  {"pn":"107761", "nm":"Oil Filter ML239124 Mitsubishi Fuso OEM", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["FEC91G", "BE641GRMDAE"], "oem":"ML239124", "img":"assets/parts/107761_megazip.webp"},
  {"pn":"107763", "nm":"Oil Filter QC000454", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["FEC91G"], "oem":"QC000454", "img":"assets/parts/107763_megazip.webp"},
  {"pn":"108199", "nm":"95224-29850 RELAY", "cat":"electrical", "cond":"new", "price":null, "stock":3, "fits":["CMX2402", "H1 VAN M'T", "IONIQ ELEC URB"], "oem":"95224-29850", "img":"assets/parts/108199_megazip.webp"},
  {"pn":"108275", "nm":"Tie Rod End - Inner (B8R)", "cat":"steering", "cond":"new", "price":null, "stock":3, "fits":["B8R"], "img":"assets/parts/108275_real.webp"},
  {"pn":"108420", "nm":"Water Temperature Sensor", "cat":"electrical", "cond":"new", "price":null, "stock":3, "fits":["42-2TD25"], "oem":"89422-76002-71", "img":"assets/parts/108420_real.webp"},
  {"pn":"108562", "nm":"REAR LAMP LENS (LH)", "cat":"electrical", "cond":"new", "price":null, "stock":3, "fits":["XZB50RZEMQY"], "oem":"81561-36310", "img":"assets/parts/108562_megazip.webp"},
  {"pn":"108634", "nm":"OIL FILTER 4407", "cat":"filter", "cond":"new", "price":null, "stock":9, "fits":["PX1153"], "img":"assets/parts/108634_real.webp"},
  {"pn":"109200", "nm":"Stud Bolt", "cat":"hardware", "cond":"new", "price":null, "stock":9, "fits":[], "oem":"42325-30800-71", "img":"assets/parts/109200_megazip.webp"},
  {"pn":"109201", "nm":"Corn Washer", "cat":"hardware", "cond":"new", "price":null, "stock":9, "fits":[], "oem":"42323-23330-71", "img":"assets/parts/109201_megazip.webp"},
  {"pn":"109202", "nm":"Spring Washer", "cat":"steering", "cond":"new", "price":null, "stock":9, "fits":[], "oem":"84512-76008-71", "img":"assets/parts/109202_megazip.webp"},
  {"pn":"109329", "nm":"FUEL FILTER 23303-76002-71", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["QCD25-KM", "TD25"], "oem":"23303-76002-71", "img":"assets/parts/109329_megazip.webp"},
  {"pn":"109348", "nm":"AC Air Filter", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["SORENTO DIESEL", "IONIQ ELEC URB", "NV350 URVAN"], "oem":"97133-L1000", "img":"assets/parts/109348_real.webp"},
  {"pn":"109352", "nm":"Air Filter JJ", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["QCD25-KM", "TD25"], "oem":"16546-40K00", "img":"assets/parts/109352_megazip.webp"},
  {"pn":"109380", "nm":"FUEL FILTER/1R-1804", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["PX1153"], "oem":"4816636", "img":"assets/parts/109380_real.webp"},
  {"pn":"109430", "nm":"CABIN AIR FILTER 97133-G2000 / AC-10220-F", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["IONIQ ELEC URB", "KONA ELECTRIC", "MUSSO"], "oem":"97133-G2000", "img":"assets/parts/109430_megazip.webp"},
  {"pn":"109534", "nm":"Air Filter", "cat":"filter", "cond":"new", "price":null, "stock":9, "fits":["NEW SANTA FE"], "oem":"28113-A9100", "img":"assets/parts/109534_megazip.webp"},
  {"pn":"109542", "nm":"Relay28300-48010", "cat":"electrical", "cond":"new", "price":null, "stock":3, "fits":["42-2TD25", "52-2TD25"], "oem":"RELAY28300-48010", "img":"assets/parts/109542_megazip.webp"},
  {"pn":"109561", "nm":"Muffler Clamp Assembly", "cat":"electrical", "cond":"new", "price":null, "stock":3, "fits":["52-2TD25", "02-2TD25"], "oem":"17406-23000-71", "img":"assets/parts/109561_megazip.webp"},
  {"pn":"110603", "nm":"FUEL FILTER", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["BE641GRMDAE", "FEC91GR3SDAH"], "oem":"ML239124", "img":"assets/parts/110603_megazip.webp"},
  {"pn":"111042", "nm":"57590-23343-71 KEY CYLINDER", "cat":"hydraulic", "cond":"new", "price":null, "stock":3, "fits":["52-2TD25", "42-2TD25", "660-34-4"], "img":"assets/parts/111042_real.webp"},
  {"pn":"111171", "nm":"Striker Assembly", "cat":"misc", "cond":"new", "price":null, "stock":3, "fits":["42-2TD25", "52-2TD25", "02-2TD20"], "oem":"69430-76001-71", "img":"assets/parts/111171_megazip.webp"},
  {"pn":"111353", "nm":"Handle Assy-Tail Gate Release", "cat":"hardware", "cond":"new", "price":null, "stock":3, "fits":["IONIQ ELEC URB"], "oem":"81260-G20104X", "img":"assets/parts/111353_megazip.webp"},
  {"pn":"112830", "nm":"Water Pump O-Ring", "cat":"hydraulic", "cond":"new", "price":null, "stock":3, "fits":["COMMANDER-30I"], "oem":"C3906698", "img":"assets/parts/112830_megazip.webp"},
  {"pn":"113570", "nm":"REAR LAMP LENS(LH)", "cat":"electrical", "cond":"new", "price":null, "stock":3, "fits":["42-2TD25", "52-2TD25", "02-2TD25"], "oem":"81561-76001-71", "img":"assets/parts/113570_real.webp"},
  {"pn":"113989", "nm":"10060014 1.6DOLLY REAR COUPLING PIN LOCK", "cat":"drive", "cond":"new", "price":null, "stock":9, "fits":["A03083D-3805", "SAP-I", "A03083D", "DAS-PD7000-0912", "PD70", "WGJBT70B"], "oem":"10060014", "img":"assets/parts/113989_megazip.webp"},
  {"pn":"114010", "nm":"Oil Filler Cap Assembly", "cat":"engine", "cond":"new", "price":null, "stock":9, "fits":["52-2TD25", "42-2TD25"], "oem":"12180-76010-71", "img":"assets/parts/114010_real.webp"},
  {"pn":"114079", "nm":"Tailgate support bar right Genuine manufacturerIONIQ", "cat":"hardware", "cond":"new", "price":null, "stock":3, "fits":["IONIQ ELEC URB"], "oem":"81781-G2000", "img":"assets/parts/114079_megazip.webp"},
  {"pn":"114134", "nm":"AIR FILTER (BVP, LARGE), 150X280X380", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["FVR34QCF-V-DOC"], "oem":"1-87610-115-1", "img":"assets/parts/114134_megazip.webp"},
  {"pn":"114492", "nm":"OIL FILTER", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["FSR11FM"], "oem":"1-87810-075-2", "img":"assets/parts/114492_megazip.webp"},
  {"pn":"115216", "nm":"HANDLE ASSY-FRONT DOOR OUTSIDE RH", "cat":"hardware", "cond":"new", "price":null, "stock":3, "fits":["H1 EURO5"], "oem":"82660-4H000CA", "img":"assets/parts/115216_megazip.webp"},
  {"pn":"115221", "nm":"PAPER OIL FILTER ELEMENT, 115221/123020", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["XZC720R- ZKTQV3", "COASTER", "HINO300", "XZC710R-WKTQV3"], "oem":"15601-78140", "img":"assets/parts/115221_megazip.webp"},
  {"pn":"115480", "nm":"Toyota minibus air conditioning blower", "cat":"misc", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"87103-36011", "img":"assets/parts/115480_megazip.webp"},
  {"pn":"115481", "nm":"Toyota minibus head pressing leather(4piece/set)", "cat":"misc", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"04465-36090", "img":"assets/parts/115481_megazip.webp"},
  {"pn":"115491", "nm":"Oil residue filter(BVP/iron)hole17.5MM", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["NPR66P"], "oem":"5-87610-011-0", "img":"assets/parts/115491_megazip.webp"},
  {"pn":"115941", "nm":"PLATE", "cat":"hardware", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"12306-42500-71", "img":"assets/parts/115941_megazip.webp"},
  {"pn":"116002", "nm":"BRAKE, DISC PAD", "cat":"brake", "cond":"new", "price":null, "stock":9, "fits":["52-2TD25", "42-2TD25"], "oem":"47511-43632-71", "img":"assets/parts/116002_real.webp"},
  {"pn":"116888", "nm":"Engine Mount (L)", "cat":"engine", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"12362-76001-71", "img":"assets/parts/116888_real.webp"},
  {"pn":"117295", "nm":"ACTUATOR ASSY, ACCEL INTER LOCK", "cat":"hardware", "cond":"new", "price":null, "stock":3, "fits":["COASTER"], "oem":"85610-36070", "img":"assets/parts/117295_megazip.webp"},
  {"pn":"117489", "nm":"Air Filter16546-VW600", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"16546-VW600", "img":"assets/parts/117489_megazip.webp"},
  {"pn":"117565", "nm":"4921497 SENSOR", "cat":"electrical", "cond":"new", "price":null, "stock":3, "fits":[], "img":"assets/parts/117565_real.webp"},
  {"pn":"117586", "nm":"Photograph (Benz) 9062000670", "cat":"misc", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"9062000670", "img":"assets/parts/117586_megazip.webp"},
  {"pn":"117605", "nm":"generator19010002", "cat":"misc", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"GENERATOR19010002", "img":"assets/parts/117605_megazip.webp"},
  {"pn":"117665", "nm":"SEAL KIT OVERHAUL CYLINDER", "cat":"hydraulic", "cond":"new", "price":null, "stock":9, "fits":["52-2TD25", "42-2TD25"], "oem":"04471-40100-71", "img":"assets/parts/117665_real.webp"},
  {"pn":"117680", "nm":"4 Brake Pads/F", "cat":"brake", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"1680791780", "img":"assets/parts/117680_megazip.webp"},
  {"pn":"117695", "nm":"Pump Perkins U5MW0156", "cat":"hydraulic", "cond":"new", "price":null, "stock":3, "fits":[], "img":"assets/parts/117695_real.webp"},
  {"pn":"117708", "nm":"PearNSK HR32207J", "cat":"misc", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"HR32207J", "img":"assets/parts/117708_megazip.webp"},
  {"pn":"118380", "nm":"Filter 1012120 (Grass/Isuzu)", "cat":"filter", "cond":"new", "price":null, "stock":9, "fits":["NPR75HJWE-VI-C", "NPR75KJW-V"], "oem":"8-97096777-0", "img":"assets/parts/118380_megazip.webp"},
  {"pn":"118601", "nm":"Steering knuckle (left)", "cat":"steering", "cond":"new", "price":null, "stock":3, "fits":["EC35"], "oem":"3501371-CA02", "img":"assets/parts/118601_megazip.webp"},
  {"pn":"118602", "nm":"Steering Knuckle (Right)", "cat":"steering", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"3501381-CA02", "img":"assets/parts/118602_megazip.webp"},
  {"pn":"118603", "nm":"Transverse Tie Rod and Ball Joint Assembly", "cat":"steering", "cond":"new", "price":null, "stock":3, "fits":["EC35", "TMX150"], "oem":"3003100-CA02", "img":"assets/parts/118603_megazip.webp"},
  {"pn":"118605", "nm":"Brake block assembly", "cat":"brake", "cond":"new", "price":null, "stock":9, "fits":["EC35"], "oem":"3501500-CA01", "img":"assets/parts/118605_megazip.webp"},
  {"pn":"118606", "nm":"Front wheel housing bearing", "cat":"wheel", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"3501610-CA01", "img":"assets/parts/118606_megazip.webp"},
  {"pn":"118638", "nm":"Drive shaft hanger(straight)37230-36141", "cat":"misc", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"37230-36141", "img":"assets/parts/118638_megazip.webp"},
  {"pn":"118757", "nm":"Switch Assembly", "cat":"electrical", "cond":"new", "price":null, "stock":3, "fits":["52-2TD25", "42-2TD25"], "oem":"84461-76001-71", "img":"assets/parts/118757_real.webp"},
  {"pn":"119436", "nm":"Oil filter GPU456 LF9009", "cat":"filter", "cond":"new", "price":null, "stock":9, "fits":[], "oem":"LF9009", "img":"assets/parts/119436_megazip.webp"},
  {"pn":"119440", "nm":"High pressure filter PAP(P550388)", "cat":"filter", "cond":"new", "price":null, "stock":9, "fits":["KG-B6300S"], "oem":"P550388", "img":"assets/parts/119440_megazip.webp"},
  {"pn":"119445", "nm":"Air filter ASU34/Front 5-87610020-1", "cat":"filter", "cond":"new", "price":null, "stock":9, "fits":["XZC710R-WKTQV3"], "oem":"5-87610020-1", "img":"assets/parts/119445_megazip.webp"},
  {"pn":"119455", "nm":"Air filter PAP 8-97062294-0", "cat":"filter", "cond":"new", "price":null, "stock":9, "fits":["NMR85E-V", "NPR75HJWE-VI-C", "NPR75KJW-V"], "oem":"8-97062294-0", "img":"assets/parts/119455_megazip.webp"},
  {"pn":"119551", "nm":"BOLT, HUB (FOR FRONT AXLE RH)", "cat":"wheel", "cond":"new", "price":null, "stock":9, "fits":["BZB40R-ZCMSC"], "oem":"90942-02071", "img":"assets/parts/119551_megazip.webp"},
  {"pn":"119552", "nm":"BOLT, HUB (FOR FRONT AXLE LH)", "cat":"wheel", "cond":"new", "price":null, "stock":9, "fits":["BZB40R-ZCMSC"], "oem":"90942-02072", "img":"assets/parts/119552_megazip.webp"},
  {"pn":"120206", "nm":"Overhaul the Wheel Cylinder", "cat":"wheel", "cond":"new", "price":null, "stock":9, "fits":["52-2TD25", "42-2TD25"], "oem":"04475-30081-71", "img":"assets/parts/120206_megazip.webp"},
  {"pn":"121826", "nm":"Air Filter Compatible", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["KONA ELECTRIC", "IONIQ ELEC URB"], "oem":"97133-F2000", "img":"assets/parts/121826_megazip.webp"},
  {"pn":"122097", "nm":"10020003 LATCH WITH BRACKET", "cat":"hardware", "cond":"new", "price":null, "stock":3, "fits":["HAS04-PDA", "HAS00-PDA", "HAS00-PDA2"], "oem":"10020003", "img":"assets/parts/122097_megazip.webp"},
  {"pn":"122204", "nm":"MITSUBISHI BELT B-133", "cat":"drive", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"120394", "img":"assets/parts/122204_megazip.webp"},
  {"pn":"122287", "nm":"NISSAN E-NV200 CABIN AIR FILTER", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["E-NV200 EVALIA"], "oem":"27891-4FA0A", "img":"assets/parts/122287_megazip.webp"},
  {"pn":"122296", "nm":"CONVERTER ASSY", "cat":"misc", "cond":"new", "price":null, "stock":3, "fits":["COASTER", "XZB50RZEMQY"], "oem":"18450-78271", "img":"assets/parts/122296_megazip.webp"},
  {"pn":"122297", "nm":"BOLT OR RING, EXHAUST PIPE FRONT", "cat":"hydraulic", "cond":"new", "price":null, "stock":3, "fits":["XZB50RZEMQY"], "oem":"90901-05026", "img":"assets/parts/122297_megazip.webp"},
  {"pn":"122298", "nm":"Gasket, Exhaust Pipe", "cat":"hydraulic", "cond":"new", "price":null, "stock":3, "fits":["COASTER", "XZB50RZEMQY"], "oem":"17451-78020", "img":"assets/parts/122298_megazip.webp"},
  {"pn":"122299", "nm":"Gasket, Exhaust Pipe", "cat":"hydraulic", "cond":"new", "price":null, "stock":3, "fits":["COASTER", "XZB50RZEMQY"], "oem":"17451-67010", "img":"assets/parts/122299_megazip.webp"},
  {"pn":"122300", "nm":"BELT ASSY FRONT SEAT", "cat":"drive", "cond":"new", "price":null, "stock":3, "fits":["XZB50RZEMQY"], "oem":"73210-36111-E0", "img":"assets/parts/122300_megazip.webp"},
  {"pn":"122690", "nm":"FUEL FILTER", "cat":"filter", "cond":"new", "price":null, "stock":9, "fits":["B8R"], "oem":"21538975", "img":"assets/parts/122690_megazip.webp"},
  {"pn":"123020", "nm":"Oil filter (Hino 300)", "cat":"filter", "cond":"new", "price":null, "stock":9, "fits":["COASTER", "XZC720R- ZKTQV3"], "oem":"15601-78140", "img":"assets/parts/123020_real.webp"},
  {"pn":"123023", "nm":"Air filter (Hino 300)", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["XZC720R- ZKTQV3"], "oem":"17801-78090", "img":"assets/parts/123023_real.webp"},
  {"pn":"123030", "nm":"ZBE-102", "cat":"misc", "cond":"new", "price":null, "stock":9, "fits":["660-34-4"], "img":"assets/parts/123030_real.webp"},
  {"pn":"124364", "nm":"BELT TENSIONER PULLEY", "cat":"drive", "cond":"new", "price":null, "stock":3, "fits":["FEC71ER3SDAH", "FEC91G"], "oem":"MK667238", "img":"assets/parts/124364_megazip.webp"},
  {"pn":"124366", "nm":"PULLEY, ALTERNATOR", "cat":"drive", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"ME230746", "img":"assets/parts/124366_megazip.webp"},
  {"pn":"124564", "nm":"OilFilter M806418 (Grass)", "cat":"filter", "cond":"new", "price":null, "stock":9, "fits":["NMR85E-V", "MF6713'DYNA-4'", "XZC710R-WKTQV3"], "oem":"M806418", "img":"assets/parts/124564_megazip.webp"},
  {"pn":"125124", "nm":"12020019  Pin", "cat":"hardware", "cond":"new", "price":null, "stock":9, "fits":["ME3096"], "oem":"12020019", "img":"assets/parts/125124_megazip.webp"},
  {"pn":"126661", "nm":"8-97049708-1 (Isuzu)", "cat":"misc", "cond":"new", "price":null, "stock":9, "fits":["TGM26.290 6X2-4"], "oem":"8-97049708-1", "img":"assets/parts/126661_megazip.webp"},
  {"pn":"126682", "nm":"28658-21000", "cat":"misc", "cond":"new", "price":null, "stock":9, "fits":["TD25"], "oem":"28658-21000", "img":"assets/parts/126682_megazip.webp"},
  {"pn":"127134", "nm":"Filter 842921 (Grass)", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["CMX2402"], "oem":"842921"},
  {"pn":"127584", "nm":"Filter (Isuzu) Grass", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["NMR85E-V", "XZC710R-WKTQV3"], "oem":"8-98018858-0", "img":"assets/parts/127584_megazip.webp"},
  {"pn":"127585", "nm":"Filter (Izuzu) Grass", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["NMR85E-V"], "oem":"23401-1580", "img":"assets/parts/127585_megazip.webp"},
  {"pn":"128080", "nm":"Cabin Filter (Hi Ace)", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["HIACE", "KANGOO VAN Z.E."], "oem":"87139-0N010", "img":"assets/parts/128080_real.webp"},
  {"pn":"129022", "nm":"Engine Oil Pressure Switch Assembly", "cat":"electrical", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"94750-37100", "img":"assets/parts/129022_real.webp"},
  {"pn":"130122", "nm":"PCV FILTER", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"MX008916", "img":"assets/parts/130122_megazip.webp"},
  {"pn":"130669", "nm":"GASKET, WATER PUMP", "cat":"hydraulic", "cond":"new", "price":null, "stock":3, "fits":["FEC71ER3SDAH"], "oem":"ME418849", "img":"assets/parts/130669_megazip.webp"},
  {"pn":"130739", "nm":"Window Regulator", "cat":"electrical", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"69803-37030", "img":"assets/parts/130739_megazip.webp"},
  {"pn":"131058", "nm":"FOG LAMP COVER, RH", "cat":"electrical", "cond":"new", "price":null, "stock":3, "fits":["HIACE"], "oem":"81481-26120", "img":"assets/parts/131058_megazip.webp"},
  {"pn":"131059", "nm":"FOG LAMP COVER, LH", "cat":"electrical", "cond":"new", "price":null, "stock":3, "fits":["HIACE"], "oem":"81482-26120", "img":"assets/parts/131059_real.webp"},
  {"pn":"131198", "nm":"JU6-H1950-00-00", "cat":"misc", "cond":"new", "price":null, "stock":3, "fits":["TITAN XD 4PASS"], "oem":"JU6-H1950-00-00", "img":"assets/parts/131198_megazip.webp"},
  {"pn":"131534", "nm":"PRESSURE SENSOR", "cat":"electrical", "cond":"new", "price":null, "stock":3, "fits":[], "img":"assets/parts/131534_real.webp"},
  {"pn":"131593", "nm":"SWITCH POWER WINDOW MAIN ASSY", "cat":"electrical", "cond":"new", "price":null, "stock":3, "fits":["IONIQ ELEC URB"], "oem":"93570-G25204X", "img":"assets/parts/131593_megazip.webp"},
  {"pn":"131594", "nm":"Electric Window Switch Front Left", "cat":"electrical", "cond":"new", "price":null, "stock":3, "fits":["IONIQ ELEC URB"], "oem":"93575-G20604X", "img":"assets/parts/131594_megazip.webp"},
  {"pn":"13217", "nm":"Belt 6420", "cat":"drive", "cond":"new", "price":null, "stock":9, "fits":["FVR34QCF-V-DOC", "FVR34QC-VI"], "oem":"1-87610238-0", "img":"assets/parts/13217_megazip.webp"},
  {"pn":"132185", "nm":"Cylinder Assy, Wheel Brake, Rr Rh", "cat":"brake", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"47550-37113", "img":"assets/parts/132185_megazip.webp"},
  {"pn":"132186", "nm":"Cylinder Assy, Wheel Brake, Rr Rh", "cat":"brake", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"47560-37083", "img":"assets/parts/132186_megazip.webp"},
  {"pn":"132187", "nm":"Cylinder Assy, Wheel Brake, Rr Rh", "cat":"brake", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"47570-37073", "img":"assets/parts/132187_megazip.webp"},
  {"pn":"132196", "nm":"Bushing 16415-23000-71 (2TG25)", "cat":"steering", "cond":"new", "price":null, "stock":9, "fits":["52-2TD25"], "oem":"16415-23000-71", "img":"assets/parts/132196_real.webp"},
  {"pn":"132294", "nm":"Pressure Switch (Loader)", "cat":"electrical", "cond":"new", "price":null, "stock":3, "fits":["WGSJT14"], "img":"assets/parts/132294_real.webp"},
  {"pn":"14462", "nm":"Transmission Oil Cooler", "cat":"hydraulic", "cond":"new", "price":null, "stock":3, "fits":["42-2TD25"], "oem":"32920-43630-71", "img":"assets/parts/14462_megazip.webp"},
  {"pn":"14656", "nm":"HOSE, HIGH PRESSURE", "cat":"hydraulic", "cond":"new", "price":null, "stock":9, "fits":["42-2TD25", "52-2TD25", "02-2TD25"], "oem":"96363-09045-71", "img":"assets/parts/14656_megazip.webp"},
  {"pn":"24052", "nm":"FUEL FILTER (ISUZU)", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["PAXLIFTXL", "VITO116BT", "114BT FL", "516BT L", "NMR85E-V"], "oem":"15208-31U00", "img":"assets/parts/24052_megazip.webp"},
  {"pn":"26421", "nm":"P502042 FILTER, OIL (OFFICIAL, SAME 26424/66805/77299)", "cat":"filter", "cond":"new", "price":null, "stock":9, "fits":["FRR90M-V", "NPR66P"], "oem":"5-87610117-0", "img":"assets/parts/26421_megazip.webp"},
  {"pn":"32308", "nm":"CLAMP, BRACKET", "cat":"electrical", "cond":"new", "price":null, "stock":9, "fits":["52-2TD25", "42-2TD25", "02-2TD25"], "oem":"17545-31620-71", "img":"assets/parts/32308_megazip.webp"},
  {"pn":"53726", "nm":"U-BOLT, Exhaust Pipe", "cat":"hydraulic", "cond":"new", "price":null, "stock":9, "fits":["52-2TD25", "42-2TD25", "02-2TD25"], "oem":"90117-08001-71", "img":"assets/parts/53726_megazip.webp"},
  {"pn":"59630", "nm":"OIL SEAL", "cat":"hydraulic", "cond":"new", "price":null, "stock":9, "fits":["COASTER"], "oem":"90310-38033", "img":"assets/parts/59630_megazip.webp"},
  {"pn":"76222", "nm":"COUPLING, 1in, EXTENDED W/PLUG", "cat":"drive", "cond":"new", "price":null, "stock":9, "fits":[], "oem":"2012404", "img":"assets/parts/76222_megazip.webp"},
  {"pn":"88648", "nm":"TOYOTA PARKING BRAKE CABLE 47011-43631-71", "cat":"brake", "cond":"new", "price":null, "stock":9, "fits":["52-2TD25"], "oem":"47011-43631-71", "img":"assets/parts/88648_megazip.webp"},
  {"pn":"88651", "nm":"TOYOTA STEERING CYLINDER OVERHAUL SEAL KIT 04456-10050-71", "cat":"hydraulic", "cond":"new", "price":null, "stock":9, "fits":["42-2TD25", "52-2TD25", "02-2TD25", "DAS-PD7000G", "NBL"], "oem":"04456-10050-71", "img":"assets/parts/88651_megazip.webp"},
  {"pn":"88661", "nm":"BUSHING / BRUSHING", "cat":"steering", "cond":"new", "price":null, "stock":9, "fits":["42-2TD25", "52-2TD25", "02-2TD25", "WGJBT70B", "02-2TD20", "DAS-PD7000-0912"], "oem":"90385-18001-71", "img":"assets/parts/88661_megazip.webp"},
  {"pn":"88663", "nm":"OIL SEAL", "cat":"hydraulic", "cond":"new", "price":null, "stock":9, "fits":["42-2TD25", "52-2TD25", "02-2TD25", "02-2TD20", "2TD25", "ABS-580"], "oem":"42125-33060-71", "img":"assets/parts/88663_real.webp"},
  {"pn":"89030", "nm":"10020045 STOP PLATE", "cat":"hardware", "cond":"new", "price":null, "stock":9, "fits":["HAS04-PDA", "SE1596-C", "HAS00-PDA", "HAS04-PDB", "PD70M", "DAS-PD7000-0912"], "oem":"10020045", "img":"assets/parts/89030_megazip.webp"},
  {"pn":"89032", "nm":"10030035 WHEEL AXLE", "cat":"wheel", "cond":"new", "price":null, "stock":9, "fits":["HAS04-PDA", "HAS00-PDA", "HAS04-PDB", "HAS00-PDA2", "SE1596-C", "BC32"], "oem":"10030035", "img":"assets/parts/89032_megazip.webp"},
  {"pn":"89038", "nm":"10010016 TOWBAR HEAD", "cat":"misc", "cond":"new", "price":null, "stock":9, "fits":["HAS00-PDA", "HAS00-PDA2", "HAS04-PDA", "HAS04-PDB", "DAS-PD7000-0912", "E6"], "oem":"10010016", "img":"assets/parts/89038_megazip.webp"},
  {"pn":"89514", "nm":"Retread 165R13 RET", "cat":"misc", "cond":"new", "price":null, "stock":9, "fits":["52-2TD25", "42-2TD25", "GT4", "02-2TD25", "02-2TD20", "JST-25"], "oem":"TIRE-165R13", "img":"assets/parts/89514_megazip.webp"},
  {"pn":"89521", "nm":"Sailun 165R13C 94/93S VX1", "cat":"misc", "cond":"new", "price":null, "stock":3, "fits":["52-2TD25", "42-2TD25", "GT4", "02-2TD25", "02-2TD20", "JST-25"], "oem":"TIRE-165R13C", "img":"assets/parts/89521_megazip.webp"},
  {"pn":"89522", "nm":"Advance 600-9  10P MB238 TTF", "cat":"misc", "cond":"new", "price":null, "stock":3, "fits":["T137", "T135", "T-135 EVO", "T135 AC", "P250", "GT4"], "oem":"TIRE-600-9", "img":"assets/parts/89522_megazip.webp"},
  {"pn":"89590", "nm":"Buzzer Ass'y Vacuum", "cat":"electrical", "cond":"new", "price":null, "stock":9, "fits":["42-2TD25", "HAS04-PDB", "52-2TD25"], "oem":"58660-30380-71", "img":"assets/parts/89590_megazip.webp"},
  {"pn":"89601", "nm":"Rear Lamp lens(RH)", "cat":"electrical", "cond":"new", "price":null, "stock":3, "fits":["42-2TD25", "52-2TD25", "JNP6122GR", "QCD25-KM"], "oem":"81551-76001-71", "img":"assets/parts/89601_real.webp"},
  {"pn":"89628", "nm":"Switch Assy ,OIl Pressure (Engine)", "cat":"electrical", "cond":"new", "price":null, "stock":3, "fits":["52-2TD25", "42-2TD25", "02-2TD25", "CHAMP70W", "NBL"], "oem":"83530-UC010", "img":"assets/parts/89628_megazip.webp"},
  {"pn":"89631", "nm":"Tie Rod End. R/H", "cat":"steering", "cond":"new", "price":null, "stock":3, "fits":["52-2TD25", "T135"], "oem":"45660-20541-71", "img":"assets/parts/89631_megazip.webp"},
  {"pn":"89634", "nm":"Tail oil98*130*13 'TAskeleton oil sealToyota ST", "cat":"hydraulic", "cond":"new", "price":null, "stock":9, "fits":["42-2TD25", "52-2TD25", "02-2TD20", "02-2TD25", "2TD25", "A03083D"], "oem":"42423-33061-71", "img":"assets/parts/89634_real.webp"},
  {"pn":"89637", "nm":"Bearing Set ,Crankshaft (STD)", "cat":"drive", "cond":"new", "price":null, "stock":9, "fits":["52-2TD25"], "oem":"11701-78C00-71", "img":"assets/parts/89637_real.webp"},
  {"pn":"89718", "nm":"Bearing, Connecting Rod(STD)", "cat":"drive", "cond":"new", "price":null, "stock":9, "fits":["42-2TD25", "52-2TD25", "02-2TD25", "DAS-PD7000-0912"], "oem":"13041-78C00-71", "img":"assets/parts/89718_megazip.webp"},
  {"pn":"90448", "nm":"WHEEL HUB 11030012", "cat":"wheel", "cond":"new", "price":null, "stock":9, "fits":["HAS04-CD16", "SSB", "DASCD1600-0814", "DAS-BC3600G", "BC32", "WGJXT20A"], "oem":"11030012", "img":"assets/parts/90448_megazip.webp"},
  {"pn":"90458", "nm":"TOYOTA ALTERNATOR ASSEMBLY WITH VACUUM PUMP, 27040-UC010", "cat":"hydraulic", "cond":"new", "price":null, "stock":3, "fits":["52-2TD25", "42-2TD25", "COMMANDER 30", "TD25"], "oem":"27040-UC010", "img":"assets/parts/90458_megazip.webp"},
  {"pn":"90459", "nm":"Water Pump", "cat":"hydraulic", "cond":"new", "price":null, "stock":3, "fits":["52-2TD25", "42-2TD25", "02-2TD25", "ABS-580"], "oem":"16100-UD010", "img":"assets/parts/90459_megazip.webp"},
  {"pn":"90521", "nm":"Hose", "cat":"hydraulic", "cond":"new", "price":null, "stock":3, "fits":["52-2TD25", "02-2TD25"], "oem":"15778-UD010", "img":"assets/parts/90521_megazip.webp"},
  {"pn":"90525", "nm":"Valve, Intake 13711-UD010", "cat":"hydraulic", "cond":"new", "price":null, "stock":9, "fits":["52-2TD25", "42-2TD25", "02-2TD25"], "oem":"13711-UD010", "img":"assets/parts/90525_megazip.webp"},
  {"pn":"90526", "nm":"Valve, Exhaust 13715", "cat":"hydraulic", "cond":"new", "price":null, "stock":9, "fits":["52-2TD25", "42-2TD25", "02-2TD25"], "oem":"13715-UD010", "img":"assets/parts/90526_megazip.webp"},
  {"pn":"91701", "nm":"Tie Rod End. R/H", "cat":"steering", "cond":"new", "price":null, "stock":9, "fits":["52-2TD25", "42-2TD25", "02-2TD25", "660-34-4", "K10B", "TAIL STANDS"], "oem":"45660-20541-71", "img":"assets/parts/91701_megazip.webp"},
  {"pn":"91702", "nm":"Tie Rod End. L/H", "cat":"steering", "cond":"new", "price":null, "stock":9, "fits":["52-2TD25", "42-2TD25", "02-2TD25", "BZB40R-ZCMSC", "COASTER", "K10B"], "oem":"45660-20541-71", "img":"assets/parts/91702_megazip.webp"},
  {"pn":"91706", "nm":"Diesel filter bracket and exhaust gas pump", "cat":"filter", "cond":"new", "price":null, "stock":9, "fits":["42-2TD25", "02-2TD20", "02-2TD25", "52-2TD25"], "oem":"23302-23660-71", "img":"assets/parts/91706_real.webp"},
  {"pn":"91717", "nm":"TOYOTA VE ROTARY INJECTION PUMP REPAIR KIT, 146600-1120", "cat":"hydraulic", "cond":"new", "price":null, "stock":3, "fits":["42-2TD25"], "oem":"146600-1120", "img":"assets/parts/91717_megazip.webp"},
  {"pn":"91817", "nm":"R/H REAR LAMP HIACE 81561-26443", "cat":"electrical", "cond":"new", "price":null, "stock":3, "fits":["HIACE", "UTE CANNON"], "oem":"81561-26443", "img":"assets/parts/91817_megazip.webp"},
  {"pn":"91949", "nm":"Gas spring (without lock)", "cat":"steering", "cond":"new", "price":null, "stock":3, "fits":["52-2TD25"], "oem":"52260-43630-71", "img":"assets/parts/91949_megazip.webp"},
  {"pn":"91950", "nm":"Switch ASSY (Dot 3)Brake fluid", "cat":"brake", "cond":"new", "price":null, "stock":9, "fits":["42-2TD25", "52-2TD25", "02-2TD25", "COMMANDER 30", "DT-6008"], "oem":"47290-43630-71", "img":"assets/parts/91950_megazip.webp"},
  {"pn":"92060", "nm":"10010013 TOWBAR HOOK", "cat":"misc", "cond":"new", "price":null, "stock":9, "fits":["HAS00-PDA", "HAS00-PDA2", "HAS04-PDA", "WGJB", "WGJBT70B"], "oem":"10010013", "img":"assets/parts/92060_megazip.webp"},
  {"pn":"92075", "nm":"Belt 99341-01220(90916-02215)", "cat":"drive", "cond":"new", "price":null, "stock":9, "fits":["BZB40R-ZCMSC", "COASTER", "52-2TD25"], "oem":"90916-02215", "img":"assets/parts/92075_megazip.webp"},
  {"pn":"92744", "nm":"Pear30205", "cat":"misc", "cond":"new", "price":null, "stock":9, "fits":["WGJXT20B", "HAS04-CD16", "SSB", "DAS-BC3600G", "DASCD1600-0814", "WGJXT20A"], "oem":"PEAR30205", "img":"assets/parts/92744_megazip.webp"},
  {"pn":"92769", "nm":"10010008 Tow Hook", "cat":"misc", "cond":"new", "price":null, "stock":9, "fits":["HAS04-PDA", "SE1596-C"], "oem":"10010008", "img":"assets/parts/92769_megazip.webp"},
  {"pn":"92887", "nm":"11010009 TOWBAR HOOK", "cat":"misc", "cond":"new", "price":null, "stock":9, "fits":["WGJXT20B", "DASCD1600-0814", "HAS04-CD16", "A03083D-3805"], "oem":"11010009", "img":"assets/parts/92887_megazip.webp"},
  {"pn":"92902", "nm":"12030013 WHEEL HUB", "cat":"wheel", "cond":"new", "price":null, "stock":9, "fits":["HDD-27", "ME3096", "SSB"], "oem":"12030013", "img":"assets/parts/92902_megazip.webp"},
  {"pn":"93097", "nm":"FRONT BRAKE DISC", "cat":"brake", "cond":"new", "price":null, "stock":3, "fits":["COASTER", "XZB50RZEMQY"], "oem":"04465-36090", "img":"assets/parts/93097_megazip.webp"},
  {"pn":"93099", "nm":"Seal", "cat":"hydraulic", "cond":"new", "price":null, "stock":9, "fits":["BZB40R-ZCMSC", "COASTER", "XZB50RZEMQY"], "oem":"90311-68002", "img":"assets/parts/93099_megazip.webp"},
  {"pn":"93100", "nm":"Clutch disc", "cat":"drive", "cond":"new", "price":null, "stock":3, "fits":["BZB40R-ZCMSC", "COASTER"], "oem":"31250-36552", "img":"assets/parts/93100_megazip.webp"},
  {"pn":"93101", "nm":"Clutch pressure plate", "cat":"drive", "cond":"new", "price":null, "stock":3, "fits":["BZB40R-ZCMSC", "COASTER"], "oem":"31210-36310", "img":"assets/parts/93101_megazip.webp"},
  {"pn":"93103", "nm":"Flywheel bearing", "cat":"wheel", "cond":"new", "price":null, "stock":3, "fits":["BZB40R-ZCMSC"], "oem":"90363-12024", "img":"assets/parts/93103_megazip.webp"},
  {"pn":"93126", "nm":"Fan", "cat":"misc", "cond":"new", "price":null, "stock":3, "fits":["42-2TD25", "52-2TD25"], "oem":"16361-76007-71", "img":"assets/parts/93126_real.webp"},
  {"pn":"93129", "nm":"Meter Flexible Wire Assembly Toyota", "cat":"electrical", "cond":"new", "price":null, "stock":3, "fits":["42-2TD25", "52-2TD25"], "oem":"57180-40302-71", "img":"assets/parts/93129_real.webp"},
  {"pn":"93134", "nm":"Bolt, Flywheel", "cat":"wheel", "cond":"new", "price":null, "stock":9, "fits":["42-2TD25", "52-2TD25", "02-2TD25", "COMMANDER 15", "JST-25"], "oem":"32112-20592-71", "img":"assets/parts/93134_megazip.webp"},
  {"pn":"93135", "nm":"SPACER, Flywheel", "cat":"wheel", "cond":"new", "price":null, "stock":9, "fits":["42-2TD25", "52-2TD25", "JST-25"], "oem":"32117-23670-71", "img":"assets/parts/93135_real.webp"},
  {"pn":"93136", "nm":"SUPPORT, Flywheel", "cat":"wheel", "cond":"new", "price":null, "stock":9, "fits":["42-2TD25", "52-2TD25", "COMMANDER 15", "JST-25"], "oem":"32119-20530-71", "img":"assets/parts/93136_megazip.webp"},
  {"pn":"93215", "nm":"10030078 CENTRE SHAFT", "cat":"misc", "cond":"new", "price":null, "stock":9, "fits":["HAS04-PDA", "HAS04-PDB"], "oem":"10030078", "img":"assets/parts/93215_megazip.webp"},
  {"pn":"93345", "nm":"Engine Plate, End Cover", "cat":"engine", "cond":"new", "price":null, "stock":9, "fits":["42-2TD25", "52-2TD25", "02-2TD25", "02-2TD20", "COMMANDER 15"], "oem":"32111-23373-71", "img":"assets/parts/93345_megazip.webp"},
  {"pn":"93477", "nm":"ROCKET SMF56219 RK 62AH BATTERY (96179)", "cat":"electrical", "cond":"new", "price":null, "stock":3, "fits":["E-TRAVELLER", "IONIQ ELEC URB", "T3", "NEW E-GOLF LIFE", "E-NV200 EVALIA", "42-2TD25"], "oem":"SMF56219", "img":"assets/parts/93477_megazip.webp"},
  {"pn":"93480", "nm":"Bolt, hub", "cat":"wheel", "cond":"new", "price":null, "stock":9, "fits":["52-2TD25", "42-2TD25"], "oem":"43415-30080-71", "img":"assets/parts/93480_megazip.webp"},
  {"pn":"93501", "nm":"Fuel Filiter", "cat":"engine", "cond":"new", "price":null, "stock":3, "fits":["H1 EURO5", "H1 VAN AT EURO6", "H1 VAN AT EURO5", "H1 EURO6", "H1 VAN M'T"], "oem":"31922-2E900", "img":"assets/parts/93501_real.webp"},
  {"pn":"93520", "nm":"Injection Pump Upper Cover and Repair Kit", "cat":"hydraulic", "cond":"new", "price":null, "stock":9, "fits":["42-2TD25", "52-2TD25"], "oem":"146600-1120", "img":"assets/parts/93520_real.webp"},
  {"pn":"93631", "nm":"Transmission Mounting", "cat":"engine", "cond":"new", "price":null, "stock":9, "fits":["52-2TD25", "42-2TD25", "02-2TD25"], "oem":"12361-13041-71", "img":"assets/parts/93631_real.webp"},
  {"pn":"93632", "nm":"Flywheel", "cat":"wheel", "cond":"new", "price":null, "stock":3, "fits":["52-2TD25", "42-2TD25"], "oem":"32101-22780-71", "img":"assets/parts/93632_real.webp"},
  {"pn":"93655", "nm":"Steering linkage", "cat":"steering", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"45450-39215", "img":"assets/parts/93655_megazip.webp"},
  {"pn":"93656", "nm":"Outer ball joint", "cat":"steering", "cond":"new", "price":null, "stock":3, "fits":["COASTER"], "oem":"45047-39165", "img":"assets/parts/93656_megazip.webp"},
  {"pn":"93658", "nm":"45046-39275 END SUB ASSY,TIE ROB", "cat":"misc", "cond":"new", "price":null, "stock":3, "fits":["COASTER"], "oem":"45046-39275", "img":"assets/parts/93658_megazip.webp"},
  {"pn":"93673", "nm":"SHOE KIT, BEAR BRAKE", "cat":"brake", "cond":"new", "price":null, "stock":3, "fits":["COASTER", "BZB40R-ZCMSC", "XZB50RZEMQY"], "oem":"04494-36300", "img":"assets/parts/93673_megazip.webp"},
  {"pn":"93795", "nm":"17510-76001-71 Muffler Toyota ST", "cat":"engine", "cond":"new", "price":null, "stock":9, "fits":["52-2TD25", "42-2TD25", "02-2TD25", "02-2TD20", "LEAF"], "oem":"17510-76001-71", "img":"assets/parts/93795_real.webp"},
  {"pn":"93797", "nm":"Tall Pipe", "cat":"hydraulic", "cond":"new", "price":null, "stock":9, "fits":["52-2TD25", "02-2TD20", "42-2TD25", "LEAF"], "oem":"17421-43631-71", "img":"assets/parts/93797_megazip.webp"},
  {"pn":"94051", "nm":"90916-02227 Belt", "cat":"drive", "cond":"new", "price":null, "stock":3, "fits":["BZB40R-ZCMSC", "B8R", "DT-6008"], "oem":"90916-02227", "img":"assets/parts/94051_megazip.webp"},
  {"pn":"94053", "nm":"Alternator V Belt 45371", "cat":"drive", "cond":"new", "price":null, "stock":3, "fits":["COASTER", "XZB50RZEMQY", "BZB40R-ZCMSC", "XZB59R-ZEMQY5", "XZB70R-ZEPQY"], "oem":"SZ910-49277", "img":"assets/parts/94053_megazip.webp"},
  {"pn":"94057", "nm":"OIL SEAL", "cat":"hydraulic", "cond":"new", "price":null, "stock":3, "fits":["COASTER", "BZB40R-ZCMSC"], "oem":"90310-38033", "img":"assets/parts/94057_megazip.webp"},
  {"pn":"94058", "nm":"OIL SEAL", "cat":"hydraulic", "cond":"new", "price":null, "stock":9, "fits":["COASTER"], "oem":"90311-78001", "img":"assets/parts/94058_megazip.webp"},
  {"pn":"94065", "nm":"Front brake pads", "cat":"brake", "cond":"new", "price":null, "stock":3, "fits":["COASTER", "BZB40R-ZCMSC"], "oem":"04465-36090", "img":"assets/parts/94065_megazip.webp"},
  {"pn":"94067", "nm":"Belt", "cat":"drive", "cond":"new", "price":null, "stock":9, "fits":["COASTER", "XZB50RZEMQY", "XZB59R-ZEMQY5", "XZB70R-ZEPQY"], "oem":"90916-02444", "img":"assets/parts/94067_megazip.webp"},
  {"pn":"94070", "nm":"Oil Filter  (Rosa)", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["BE641GRMDAE", "52-2TD25", "02-2TD25", "COASTER"], "oem":"QC000001", "img":"assets/parts/94070_megazip.webp"},
  {"pn":"94073", "nm":"Fuel Filter  (95261)", "cat":"filter", "cond":"new", "price":null, "stock":9, "fits":["BE641GRMDAE", "CANTER", "FEC91GR3SDAH", "COASTER", "FEC91G"], "oem":"MK667920", "img":"assets/parts/94073_megazip.webp"},
  {"pn":"94146", "nm":"Oil Filter E0080/CO-173", "cat":"filter", "cond":"new", "price":null, "stock":9, "fits":["COASTER", "XZB50RZEMQY", "FSR34L-6S", "BZB40R-ZCMSC", "TGL12.180", "XZB59R-ZEMQY5"], "oem":"15613-E0080", "img":"assets/parts/94146_megazip.webp"},
  {"pn":"94167", "nm":"195R15C 8P 106/104R AN900 Annaite", "cat":"misc", "cond":"new", "price":null, "stock":3, "fits":["HIACE", "NV350 URVAN", "KDH201RSSPDY", "T3", "HIACH PETROL", "URVAN"], "oem":"195R15C", "img":"assets/parts/94167_megazip.webp"},
  {"pn":"94832", "nm":"Air Filter", "cat":"filter", "cond":"new", "price":null, "stock":9, "fits":["HIACE", "COASTER", "KANGOO VAN Z.E.", "KONA ELECTRIC"], "oem":"17801-31160", "img":"assets/parts/94832_real.webp"},
  {"pn":"94833", "nm":"Oil Filter", "cat":"filter", "cond":"new", "price":null, "stock":9, "fits":["42-2TD25", "52-2TD25", "HIACE", "COASTER", "02-2TD25", "ABS-580"], "oem":"90915-YZZD2", "img":"assets/parts/94833_real.webp"},
  {"pn":"94850", "nm":"Fuel Tank Cap", "cat":"engine", "cond":"new", "price":null, "stock":3, "fits":["42-2TD25", "52-2TD25", "02-2TD25", "GT4"], "oem":"51721-20542-71", "img":"assets/parts/94850_real.webp"},
  {"pn":"94851", "nm":"Engine Overhaul Kit, 2Z", "cat":"engine", "cond":"new", "price":null, "stock":3, "fits":["42-2TD25"], "oem":"04111-20220-71", "img":"assets/parts/94851_real.webp"},
  {"pn":"94969", "nm":"1.6 DOLLY TURNTABLE LOCATING PIN 11060064", "cat":"hardware", "cond":"new", "price":null, "stock":9, "fits":["WGJXT20B", "WGJX", "WGJXT20A"], "oem":"11060064", "img":"assets/parts/94969_megazip.webp"},
  {"pn":"94970", "nm":"1.6 DOLLY TURNTABLE LOCATING PIN 11060025", "cat":"hardware", "cond":"new", "price":null, "stock":9, "fits":["HAS04-CD16"], "oem":"11060025", "img":"assets/parts/94970_megazip.webp"},
  {"pn":"94989", "nm":"Toyota Little Balasco Cup48061-36020 Suspension bush Toyota", "cat":"steering", "cond":"new", "price":null, "stock":9, "fits":["COASTER", "XZB50RZEMQY"], "oem":"CUP48061-36020", "img":"assets/parts/94989_megazip.webp"},
  {"pn":"94991", "nm":"OIL FILTER", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["COASTER", "BZB40R-ZCMSC", "42-2TD25", "XZB70R-ZEPQY"], "oem":"90915-30002", "img":"assets/parts/94991_real.webp"},
  {"pn":"95205", "nm":"Air Filter", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["HIACE", "BZB40R-ZCMSC", "COASTER"], "oem":"17801-30070", "img":"assets/parts/95205_real.webp"},
  {"pn":"95207", "nm":"Cabin Air Filter", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["HIACE"], "oem":"87139-26010", "img":"assets/parts/95207_real.webp"},
  {"pn":"95495", "nm":"Air-filter", "cat":"filter", "cond":"new", "price":null, "stock":9, "fits":["BZB40R-ZCMSC", "COASTER", "XZB70R-ZEPQY"], "oem":"17801-58010", "img":"assets/parts/95495_megazip.webp"},
  {"pn":"95498", "nm":"Auxiliary water tank", "cat":"misc", "cond":"new", "price":null, "stock":3, "fits":["FEC71GR3SDAM", "FEC91G", "FEC91GR3SDAH"], "oem":"ME402056", "img":"assets/parts/95498_megazip.webp"},
  {"pn":"96187", "nm":"97617-4H900 (AC-10216F) Cabin Air Filter for HYUNDAI Grand/H1", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["H1 VAN AT EURO6", "H1 EURO5", "H1 VAN AT EURO5", "H1 VAN M'T"], "oem":"97617-4H900", "img":"assets/parts/96187_megazip.webp"},
  {"pn":"96280", "nm":"Rubber stopper, Rear axle", "cat":"steering", "cond":"new", "price":null, "stock":3, "fits":["42-2TD25"], "oem":"48503-40150-71", "img":"assets/parts/96280_real.webp"},
  {"pn":"96395", "nm":"Rubber damping, Muffler", "cat":"engine", "cond":"new", "price":null, "stock":3, "fits":["52-2TD25"], "oem":"17417-23001-71", "img":"assets/parts/96395_megazip.webp"},
  {"pn":"96478", "nm":"BUSH, Spring", "cat":"steering", "cond":"new", "price":null, "stock":9, "fits":["COASTER", "XZB50RZEMQY"], "oem":"90385-23002", "img":"assets/parts/96478_real.webp"},
  {"pn":"96514", "nm":"Labour Charge 165R13", "cat":"misc", "cond":"new", "price":null, "stock":3, "fits":["52-2TD25", "42-2TD25", "02-2TD25"], "oem":"02-2TD25", "img":"assets/parts/96514_megazip.webp"},
  {"pn":"96630", "nm":"SWITCH ASSY", "cat":"electrical", "cond":"new", "price":null, "stock":3, "fits":["52-2TD25", "42-2TD25", "QCD25-KM", "T135"], "oem":"57590-33904-71", "img":"assets/parts/96630_megazip.webp"},
  {"pn":"96690", "nm":"Air Filter", "cat":"filter", "cond":"new", "price":null, "stock":9, "fits":["HIACE", "KDH201RSSPDY", "NMR85E-V"], "oem":"17801-30060", "img":"assets/parts/96690_real.webp"},
  {"pn":"96731", "nm":"Brake Cylinder", "cat":"brake", "cond":"new", "price":null, "stock":9, "fits":["COASTER", "BZB40R-ZCMSC"], "oem":"47550-37113", "img":"assets/parts/96731_megazip.webp"},
  {"pn":"96733", "nm":"47570-37073 Cylinder assy, rear wheel brake Toyota", "cat":"brake", "cond":"new", "price":null, "stock":9, "fits":["BZB40R-ZCMSC", "COASTER"], "oem":"47570-37073", "img":"assets/parts/96733_megazip.webp"},
  {"pn":"96734", "nm":"47580-37073 Cylinder Assy, Rear Wheel Brake(For Lh, Rear Or Lower), Toyota", "cat":"brake", "cond":"new", "price":null, "stock":9, "fits":["BZB40R-ZCMSC", "COASTER"], "oem":"47580-37073", "img":"assets/parts/96734_megazip.webp"},
  {"pn":"96736", "nm":"AIR FILTER 17801-58030", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["COASTER", "XZB59R-ZEMQY5", "XZB70R-ZEPQY"], "oem":"17801-58030", "img":"assets/parts/96736_megazip.webp"},
  {"pn":"96960", "nm":"Belt. 4PK1420", "cat":"drive", "cond":"new", "price":null, "stock":9, "fits":["TGL12.180", "TGM 18.250 4X2"], "oem":"4PK1420", "img":"assets/parts/96960_megazip.webp"},
  {"pn":"96965", "nm":"PAPER OIL FILTER ELEMENT (FPV)", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["BE641GRMDAE", "FEC91GR3SDAH", "CANTER", "FEC71GR3SDAM", "FEC91G"], "oem":"QC000001", "img":"assets/parts/96965_megazip.webp"},
  {"pn":"97069", "nm":"Clutch pressure plate", "cat":"drive", "cond":"new", "price":null, "stock":3, "fits":["COASTER"], "oem":"31210-36292", "img":"assets/parts/97069_megazip.webp"},
  {"pn":"97071", "nm":"Flywheel bearing", "cat":"wheel", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"SZ371-17009", "img":"assets/parts/97071_real.webp"},
  {"pn":"97280", "nm":"Hub Cap", "cat":"wheel", "cond":"new", "price":null, "stock":9, "fits":["42-2TD25", "52-2TD25", "02-2TD25"], "oem":"43821-20540-71", "img":"assets/parts/97280_megazip.webp"},
  {"pn":"97382", "nm":"SPP00386534 (8553-15-610B, Mazda) Sensor, Water level for Toyota tractor", "cat":"electrical", "cond":"new", "price":null, "stock":3, "fits":["52-2TD25", "42-2TD25", "02-2TD25"], "oem":"8553-15-610B", "img":"assets/parts/97382_megazip.webp"},
  {"pn":"97480", "nm":"P506077 LUBE FILTER, CARTRIDGE (MITSUBISHI FUSO PN# QC000001; NISSAN PN#15208HJ00A ; IVECO PN#50438510400)", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["BE641GRMDAE", "FEC71ER3SDAH", "FEC71GR3SDAM", "FEC91G", "FEC91GR3SDAH"], "oem":"50438510400", "img":"assets/parts/97480_megazip.webp"},
  {"pn":"97483", "nm":"Air Breather Filter", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["BE641GRMDAE"], "oem":"QC000454", "img":"assets/parts/97483_megazip.webp"},
  {"pn":"97552", "nm":"Steering linkage", "cat":"steering", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"45450-39215", "img":"assets/parts/97552_megazip.webp"},
  {"pn":"97553", "nm":"LINK ASSY, REAR STABILIZER", "cat":"misc", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"48830-36020", "img":"assets/parts/97553_megazip.webp"},
  {"pn":"97554", "nm":"Bush, Stabilizer", "cat":"misc", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"48815-60020", "img":"assets/parts/97554_megazip.webp"},
  {"pn":"97631", "nm":"1-87610093-4 Fuel Filter Isuzu", "cat":"filter", "cond":"new", "price":null, "stock":9, "fits":["FTR34Q-V"], "oem":"1-87610093-4", "img":"assets/parts/97631_megazip.webp"},
  {"pn":"97775", "nm":"10030036 WHEEL AXLE", "cat":"wheel", "cond":"new", "price":null, "stock":3, "fits":["HDD-27"], "oem":"10030036", "img":"assets/parts/97775_megazip.webp"},
  {"pn":"97776", "nm":"10020018 LOCKING PIN WITH CHAIN", "cat":"drive", "cond":"new", "price":null, "stock":9, "fits":["DAS-PD7000G", "PD70", "DAS-PD7000-0912", "PD70M", "WGJXT20B"], "oem":"10020018", "img":"assets/parts/97776_megazip.webp"},
  {"pn":"97945", "nm":"Tank Fuel Cap With Keys For ISUZU", "cat":"engine", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"8-98146010-0", "img":"assets/parts/97945_megazip.webp"},
  {"pn":"98057", "nm":"Air Filter", "cat":"filter", "cond":"new", "price":null, "stock":9, "fits":["FEC91GR3SDAH"], "oem":"MD620456", "img":"assets/parts/98057_megazip.webp"},
  {"pn":"98061", "nm":"AIR FILTER (LDL)", "cat":"filter", "cond":"new", "price":null, "stock":9, "fits":["COMMANDER 15", "COMMANDER 15I", "42-2TD25", "COMMANDER-30I", "QCD25-KM", "WGSJT7WHA"], "oem":"P772580", "img":"assets/parts/98061_megazip.webp"},
  {"pn":"98063", "nm":"OIL FILTER", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["H1 EURO5", "H1 VAN AT EURO6", "H1 VAN M'T", "H1 VAN AT EURO5", "H1 EURO6"], "oem":"26300-42040", "img":"assets/parts/98063_real.webp"},
  {"pn":"98197", "nm":"Brake Hose, Front wheel", "cat":"brake", "cond":"new", "price":null, "stock":9, "fits":["52-2TD25", "42-2TD25", "02-2TD25", "NBL", "02-2TD20", "TAIL STANDS"], "oem":"47335-43631-71", "img":"assets/parts/98197_megazip.webp"},
  {"pn":"98357", "nm":"Oil Filter Volvo Bus", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["B8R", "QCD25-KM"], "oem":"21913334", "img":"assets/parts/98357_megazip.webp"},
  {"pn":"98388", "nm":"DIESEL FUEL FILTER 9693-0", "cat":"filter", "cond":"new", "price":null, "stock":9, "fits":["TFR86JS-V", "TFS87JD-VI-C-AT", "TFS87JD-VI-AT-D", "TFS87JE-VI-AT", "NQR75K'LAV'"], "oem":"8-98159693-0", "img":"assets/parts/98388_megazip.webp"},
  {"pn":"98390", "nm":"Front brake pads", "cat":"brake", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"MC894601", "img":"assets/parts/98390_megazip.webp"},
  {"pn":"98393", "nm":"Rear brake cylinder", "cat":"brake", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"MK356639", "img":"assets/parts/98393_megazip.webp"},
  {"pn":"98394", "nm":"Oil Seal", "cat":"hydraulic", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"MB161152", "img":"assets/parts/98394_megazip.webp"},
  {"pn":"98396", "nm":"Belt", "cat":"drive", "cond":"new", "price":null, "stock":9, "fits":[], "oem":"MK667964", "img":"assets/parts/98396_megazip.webp"},
  {"pn":"98397", "nm":"Belt", "cat":"drive", "cond":"new", "price":null, "stock":9, "fits":[], "oem":"MK667238", "img":"assets/parts/98397_megazip.webp"},
  {"pn":"98623", "nm":"Air Filter", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["NMR85E-V"], "oem":"5-87610-020-0", "img":"assets/parts/98623_megazip.webp"},
  {"pn":"98625", "nm":"Oil Filter", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":["NQR75K'LAV'", "NPR66P"], "oem":"5-87610-117-0", "img":"assets/parts/98625_megazip.webp"},
  {"pn":"98852", "nm":"Air filter", "cat":"filter", "cond":"new", "price":null, "stock":9, "fits":["HIACE"], "oem":"17801-11130", "img":"assets/parts/98852_real.webp"},
  {"pn":"98853", "nm":"Air filter", "cat":"filter", "cond":"new", "price":null, "stock":9, "fits":["BZB40R-ZCMSC", "COASTER"], "oem":"17801-44010", "img":"assets/parts/98853_megazip.webp"},
  {"pn":"98981", "nm":"Switch Assy, Stop Lamp", "cat":"electrical", "cond":"new", "price":null, "stock":9, "fits":["52-2TD25", "42-2TD25", "XZB50RZEMQY"], "oem":"84340-25030", "img":"assets/parts/98981_megazip.webp"},
  {"pn":"99198", "nm":"PICKUP OIL FILTER", "cat":"filter", "cond":"new", "price":null, "stock":9, "fits":["TFS87JD-VI-C-AT", "TFS87JD-VI-AT-D", "HIACE", "TFS87JE-VI-AT", "KDH201RSSPDY", "TFR86JS-V"], "oem":"8-98270524-0", "img":"assets/parts/99198_megazip.webp"},
  {"pn":"99545", "nm":"Fuel Filter", "cat":"filter", "cond":"new", "price":null, "stock":3, "fits":[], "oem":"23390-11260", "img":"assets/parts/99545_megazip.webp"},
  {"pn":"99712", "nm":"King Pin", "cat":"steering", "cond":"new", "price":null, "stock":9, "fits":["42-2TD25", "52-2TD25", "02-2TD20", "T137"], "oem":"432314030071", "img":"assets/parts/99712_real.webp"},
  {"pn":"99715", "nm":"Transmission Oil Cooler", "cat":"hydraulic", "cond":"new", "price":null, "stock":9, "fits":["42-2TD25"], "oem":"32920-43630-71", "img":"assets/parts/99715_megazip.webp"},
  {"pn":"99719", "nm":"Oil Pump 0410-3662", "cat":"hydraulic", "cond":"new", "price":null, "stock":3, "fits":["DT-6008"], "img":"assets/parts/99719_real.webp"},
  {"pn":"99736", "nm":"Parking Brake Link Assembly", "cat":"brake", "cond":"new", "price":null, "stock":9, "fits":["52-2TD25", "42-2TD25", "GT4"], "oem":"46106-23001-71", "img":"assets/parts/99736_real.webp"},
  {"pn":"99798", "nm":"Switch Assembly", "cat":"electrical", "cond":"new", "price":null, "stock":3, "fits":["52-2TD25", "42-2TD25", "02-2TD25"], "oem":"57146-23000-71", "img":"assets/parts/99798_real.webp"},
  {"pn":"99863", "nm":"SMF600402VT 100AH BATTERY, ELECTRIC BUS", "cat":"electrical", "cond":"new", "price":null, "stock":3, "fits":["K10B", "TGM 18.250 4X2", "K9R", "316 CDI", "516BT L", "DT-6008"], "oem":"103684", "img":"assets/parts/99863_megazip.webp"},
  {"pn":"BS3301038", "nm":"PEDAL, FOOT W/CABLE NO CONNECTOR (OFFICIAL 14207)", "cat":"electrical", "cond":"new", "price":null, "stock":9, "fits":["T137", "T135", "T135 AC"], "oem":"SPP00485972", "img":"assets/parts/BS3301038_megazip.webp"}
];

const XREF = [
  {oem:"TLD",     oemPn:"4812-201", ourPn:"TL-4812-201"},
  {oem:"TLD",     oemPn:"3300-017", ourPn:"TL-3300-017"},
  {oem:"Goldhofer", oemPn:"AST2-K5", ourPn:"TL-9214-B"},
  {oem:"Douglas", oemPn:"TBL-BK40",  ourPn:"TL-7742-K"},
  {oem:"TLD",     oemPn:"TXL-BELT18",ourPn:"TX-1500-003"},
  {oem:"Mallaghan", oemPn:"MT-PUL-2",ourPn:"TX-4415-C"},
  {oem:"Houchin", oemPn:"4400-RLY",  ourPn:"GP-400-110"},
  {oem:"TUG",     oemPn:"MA50-CTR",  ourPn:"GP-400-224"},
  {oem:"Toyota",  oemPn:"43760-30871-71", ourPn:"TR-1142L"},
  {oem:"Toyota",  oemPn:"33506-41833-71", ourPn:"TR-1142L"},
  {oem:"Toyota",  oemPn:"45660-20541-71", ourPn:"TR-1142R"},
  {oem:"Baldwin", oemPn:"815111",    ourPn:"AS-FILT-12"},
  {oem:"TLD",     oemPn:"ASU-VN33",  ourPn:"AS-VANE-33"},
  {oem:"Kalmar",  oemPn:"T2-CHN-84", ourPn:"LD-CHN-84"},
  {oem:"DOLL",    oemPn:"ST-STEP",   ourPn:"PS-STEP-11"},
  {oem:"Global GSE", oemPn:"DI-NOZ", ourPn:"DI-NOZ-360"},
  {oem:"AeroLav", oemPn:"LV-GV03",   ourPn:"LV-VLV-03"},
  {oem:"TLD",     oemPn:"TMX-BRK7",  ourPn:"WB-BRK-700"},
  {oem:"Michelin",oemPn:"650X10-S",  ourPn:"WB-TYR-650-10"}
];

/* Featured parts (Sage-style best sellers) */
const FEATURED = ["102638","114010","100723","101782","101843","109202","107139","119551"];

/* Featured brands wall */
const FEATURED_BRANDS = ["TLD","Goldhofer","Douglas","JBT AeroTech","TUG","Houchin","Mallaghan","DOLL","Kalmar","Charlatte","ITW GSE","Fast Global"];

/* ---------- Support Network partner directory (partners.html) ---------- */
const CAP_KEYS = { aog:"pn-cap-aog-t", field:"pn-cap-field-t", shop:"pn-cap-shop-t", src:"pn-cap-src-t", test:"pn-cap-test-t" };

/* render the Support Network partner directory (partners.html #partnerGrid) */
function renderPartners(){
  const grid = $("#partnerGrid");
  if(!grid) return;
  grid.textContent = "";
  PARTNERS.forEach(pv => {
    const active = pv.status === "active";
    const card = document.createElement("article");
    card.className = "pvc-card " + (active ? "is-active" : "is-open");
    card.innerHTML =
      '<div class="pvc-top"><span class="pvc-badge" data-i18n="' + (active ? "pv-active" : "pv-open") + '">' + (active ? "Active partner" : "Slot open — recruiting") + '</span></div>' +
      '<h3 class="pvc-name"></h3>' +
      '<p class="pvc-desc" data-i18n="' + pv.descKey + '"></p>' +
      '<div class="pvc-chips">' + pv.caps.map(c => '<span class="chip" data-i18n="' + CAP_KEYS[c] + '"></span>').join("") + '</div>' +
      (active ? '<p class="pvc-meta"><span data-i18n="pv-regions">Regions</span>: ' + pv.regions + ' &middot; <span data-i18n="pv-sla">SLA</span>: ' + pv.sla + '</p>'
              : '<a class="btn btn-outline pvc-apply" href="#join" data-i18n="pv-apply">Apply for this slot</a>');
    card.querySelector(".pvc-name").textContent = pv.name;
    grid.appendChild(card);
  });
}
const PARTNERS = [
  { id:"svc-unit", name:"GSE Spares Service Unit", status:"active",
    caps:["aog","field","src"], regions:"Hong Kong / Macau / South China", sla:"24 h", descKey:"pvc-gse" },
  { id:"oem-dealer", name:"OEM dealer service department", status:"open",
    caps:["shop","field"], regions:"", sla:"", descKey:"pvc-oem" },
  { id:"overhaul", name:"Component overhaul workshop", status:"open",
    caps:["shop"], regions:"", sla:"", descKey:"pvc-overhaul" },
  { id:"field-partner", name:"Regional field-service partner", status:"open",
    caps:["field","aog"], regions:"", sla:"", descKey:"pvc-field" },
  { id:"calibration", name:"Calibration & test laboratory", status:"open",
    caps:["test"], regions:"", sla:"", descKey:"pvc-lab" }
];

/* Visual-search demo result set — verified real-photo parts across categories */
const VS_PARTS = [
  {ref:"100245", ico:"ico-cat-engine",    score:98.6},
  {ref:"113570", ico:"ico-cat-electrical",score:96.4},
  {ref:"103263", ico:"ico-cat-hydraulic", score:94.9},
  {ref:"116002", ico:"ico-cat-brake",     score:93.2},
  {ref:"103247", ico:"ico-cat-filter",    score:91.5},
  {ref:"102464", ico:"ico-cat-steering",  score:89.8}
];

const partByPn = (pn) => PARTS.find(p => p.pn === pn);
const catLabel = (id) => t("cat-" + id);
const catCount = (id) => PARTS.filter(p => p.cat === id).length;
const modelCount = (m) => PARTS.filter(p => p.fits.some(f => f.includes(m))).length;

/* ---------------- helpers ---------------- */
const $ = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

function cloneTpl(id){
  const tpl = document.getElementById(id);
  return tpl.content.firstElementChild.cloneNode(true);
}
function iconInto(container, tplId, size){
  container.textContent = "";
  const node = cloneTpl(tplId);
  if(size){
    const svg = node.querySelector("svg");
    if(svg){ svg.setAttribute("width", size); svg.setAttribute("height", size); }
  }
  container.appendChild(node);
}
const fmtPrice = (n) => "$" + n.toLocaleString("en-US");
function stockState(p){ return p.stock === 0 ? "out" : p.stock <= 4 ? "low" : "in"; }
function stockLabel(p){
  const s = stockState(p);
  return s === "in" ? t("stock-in") : s === "low" ? t("stock-low") : t("stock-out");
}

let toastTimer = null;
function toast(msg){
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 1800);
}

/* ---------------- i18n apply ---------------- */
function applyI18n(){
  document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  $$("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $$("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  $$(".lang-btn").forEach(b => b.classList.toggle("is-active", b.dataset.lang === lang));
  buildFilterOptions();
  renderCats();
  renderModels();
  renderParts();
  renderCart();
  initFinderReset();
}

/* re-populate finder dropdowns on language switch (labels are translated) */
function initFinderReset(){
  const oemSel = $("#fOem"), modelSel = $("#fModel"), catSel = $("#fPartCat");
  if(!oemSel || !modelSel || !catSel) return;  // page without the finder form
  const prevOem = oemSel.value, prevModel = modelSel.value, prevCat = catSel.value;
  const oems = [...new Set(MODELS.map(m => m.oem))].sort();
  const fill = (sel, firstLabel, pairs, disabled) => {
    sel.textContent = "";
    const opt = document.createElement("option");
    opt.value = ""; opt.textContent = firstLabel;
    sel.appendChild(opt);
    pairs.forEach(([v, label, n]) => {
      const o = document.createElement("option");
      o.value = v; o.textContent = n !== undefined ? `${label} (${n})` : label;
      sel.appendChild(o);
    });
    sel.disabled = !!disabled;
  };
  fill(oemSel, t("fm-oem-any"), oems.map(o => [o, o, MODELS.filter(m => m.oem === o).length]));
  const models = prevOem ? MODELS.filter(m => m.oem === prevOem) : [];
  fill(modelSel, t("fm-model-any"), models.map(m => [m.oem + " " + m.m, m.oem + " " + m.m]), !prevOem);
  fill(catSel, t("fm-cat-any"), CATS.map(c => [c.id, catLabel(c.id), catCount(c.id)]));
  oemSel.value = prevOem;
  if(prevModel && [...modelSel.options].some(o => o.value === prevModel)) modelSel.value = prevModel;
  if(prevCat) catSel.value = prevCat;
}

/* ---------------- equipment categories ---------------- */
function renderCats(){
  const grid = $("#catGrid");
  if(!grid) return;  // page without the category strip (catalog.html etc.)
  grid.textContent = "";
  CATS.forEach(c => {
    const card = cloneTpl("tpl-cat-card");
    iconInto($("[data-f=ico]", card), c.ico);
    $("[data-f=t]", card).textContent = catLabel(c.id);
    $("[data-f=n]", card).textContent = catCount(c.id);
    card.addEventListener("click", () => { setCatFilter(c.id); });
    grid.appendChild(card);
  });
}

/* ---------------- models ---------------- */
let modelFilter = null;
function renderModels(){
  const msEl = $("#modelSearch");
  const grid = $("#modelGrid");
  const chips = $("#brandChips");
  if(!msEl || !grid || !chips) return;  // page without the models strip (catalog.html etc.)
  const q = (msEl.value || "").trim().toLowerCase();
  grid.textContent = "";

  const brands = [...new Set(MODELS.map(m => m.oem))].sort();
  chips.textContent = "";
  const allChip = document.createElement("button");
  allChip.type = "button";
  allChip.className = "chip-light is-active";
  allChip.dataset.brand = "";
  allChip.textContent = lang === "zh" ? "全部品牌" : "All OEMs";
  chips.appendChild(allChip);
  brands.forEach(b => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip-light";
    chip.dataset.brand = b;
    chip.textContent = b;
    chips.appendChild(chip);
  });

  let list = MODELS;
  const activeBrand = $(".chip-light.is-active", chips);
  if(activeBrand && activeBrand.dataset.brand) list = list.filter(m => m.oem === activeBrand.dataset.brand);
  if(q) list = list.filter(m => (m.oem + " " + m.m + " " + m.ty).toLowerCase().includes(q));

  list.forEach(m => {
    const card = cloneTpl("tpl-model-card");
    $("[data-f=oem]", card).textContent = m.oem;
    $("[data-f=m]", card).textContent = m.m;
    $("[data-f=ty]", card).textContent = m.ty;
    const n = modelCount(m.m);
    $("[data-f=n]", card).textContent = n > 0 ? n : "—";
    if(modelFilter && modelFilter.m === m.m) card.classList.add("is-active");
    card.addEventListener("click", () => setModelFilter(m));
    grid.appendChild(card);
  });
}

function setModelFilter(m){
  modelFilter = m;
  $("#catSearch").value = "";
  $("#modelBannerText").textContent = t("mb-showing") + " " + m.oem + " " + m.m;
  $("#modelBanner").hidden = false;
  renderModels();
  renderParts();
  location.hash = "#parts";
}
function clearModelFilter(){
  modelFilter = null;
  $("#modelBanner").hidden = true;
  renderModels();
  renderParts();
}
function setCatFilter(catId){
  clearModelFilter();
  state.cat = catId;
  $("#fCat").value = catId;
  renderParts();
  location.hash = "#parts";
}

/* ---------------- catalog ---------------- */
const state = { cat:"all", cond:"all", price:"all", stockOnly:false, sort:"relevance", q:"" };

function buildFilterOptions(){
  const mk = (sel, options) => {
    const el = $(sel);
    if(!el) return;  // page without this filter control
    const cur = el.value;
    el.textContent = "";
    options.forEach(([v, label]) => {
      const o = document.createElement("option");
      o.value = v; o.textContent = label;
      el.appendChild(o);
    });
    if(options.some(([v]) => v === cur)) el.value = cur;
  };
  mk("#fCat", [["all", t("cat-all") + " (" + PARTS.length + ")"]]
    .concat(CATS.map(c => [c.id, catLabel(c.id) + " (" + catCount(c.id) + ")"])));
  mk("#fCond", [["all", t("cond-all")],["new", t("cond-new")],["svc", t("cond-svc")],["oh", t("cond-oh")]]);
  mk("#fPrice", [["all", t("price-all")],["0-200", t("price-0-200")],["200-600", t("price-200-600")],["600", t("price-600")],["rfq", t("price-rfq-only")]]);
  mk("#fSort", [["relevance", t("sort-relevance")],["price-asc", t("sort-price-asc")],["price-desc", t("sort-price-desc")],["name", t("sort-name")],["stock", t("sort-stock")]]);
}

function filteredParts(){
  let list = PARTS.slice();
  if(modelFilter){
    const m = modelFilter.m.toLowerCase();
    list = list.filter(p => p.fits.some(f => f.toLowerCase().includes(m)));
  } else {
    if(state.cat !== "all") list = list.filter(p => p.cat === state.cat);
    if(state.cond !== "all") list = list.filter(p => p.cond === state.cond);
    if(state.price !== "all"){
      if(state.price === "rfq") list = list.filter(p => p.price === null);
      else {
        const [lo, hi] = state.price === "0-200" ? [0,200] : state.price === "200-600" ? [200,600] : [600, Infinity];
        list = list.filter(p => p.price !== null && p.price >= lo && p.price < (hi === Infinity ? Infinity : hi + 0.001));
      }
    }
    if(state.stockOnly) list = list.filter(p => p.stock > 0);
    if(state.q){
      const q = state.q.toLowerCase();
      list = list.filter(p =>
        p.pn.toLowerCase().includes(q) ||
        p.nm.toLowerCase().includes(q) ||
        (p.oem || "").toLowerCase().includes(q) ||
        catLabel(p.cat).toLowerCase().includes(q) ||
        p.fits.some(f => f.toLowerCase().includes(q))
      );
    }
  }
  const s = state.sort;
  if(s === "price-asc") list.sort((a,b) => (a.price ?? 1e9) - (b.price ?? 1e9));
  else if(s === "price-desc") list.sort((a,b) => (b.price ?? -1) - (a.price ?? -1));
  else if(s === "name") list.sort((a,b) => a.nm.localeCompare(b.nm));
  else if(s === "stock") list.sort((a,b) => b.stock - a.stock);
  return list;
}

function fillPartCard(card, p){
  const media = $("[data-f=ico]", card);
  if(p.img){
    /* real photo — build <img> via DOM (no innerHTML with data) */
    media.textContent = "";
    const ph = document.createElement("img");
    ph.src = p.img;
    ph.alt = p.pn + " — " + p.nm;
    ph.loading = "lazy";
    ph.className = "part-photo";
    media.appendChild(ph);
    media.classList.add("has-photo");
  } else {
    iconInto(media, CATS.find(c => c.id === p.cat).ico, 62);
  }
  $("[data-f=pn]", card).textContent = p.pn;
  const oemEl = $("[data-f=oem]", card);
  if(p.oem){ oemEl.textContent = "OEM " + p.oem; oemEl.hidden = false; } else { oemEl.hidden = true; }
  $("[data-f=nm]", card).textContent = p.nm;
  $("[data-f=fit]", card).textContent = p.fits.join(" · ");
  const condTag = $("[data-f=cond]", card);
  condTag.textContent = t("cond-" + p.cond);
  condTag.className = "tag tag-cond-" + p.cond;
  $("[data-f=cat]", card).textContent = catLabel(p.cat);
  const priceEl = $("[data-f=price]", card);
  if(p.price === null){ priceEl.textContent = t("price-rfq"); priceEl.classList.add("rfq"); }
  else { priceEl.textContent = fmtPrice(p.price); priceEl.classList.remove("rfq"); }
  const stockEl = $("[data-f=stock]", card);
  stockEl.textContent = stockLabel(p);
  stockEl.className = "stock " + stockState(p);
  return card;
}

function renderParts(){
  const list = filteredParts();
  const grid = $("#partGrid");
  grid.textContent = "";
  list.forEach(p => {
    const card = cloneTpl("tpl-part-card");
    fillPartCard(card, p);
    const viewBtn = $('[data-act="view"]', card);
    viewBtn.setAttribute("aria-label", t("cd-view-aria") + " " + p.pn);
    viewBtn.addEventListener("click", () => openQuickView(p));
    $('[data-act="add"]', card).addEventListener("click", () => addToCart(p.pn));
    grid.appendChild(card);
  });
  $("#resultCount").textContent = t("result-count").replace("{n}", list.length);
  $("#emptyState").hidden = list.length !== 0;
  /* first-screen photos: eager (headless/native lazy can miss); rest lazy */
  [...grid.querySelectorAll("article.part-card img")].slice(0, 12).forEach(im => { im.loading = "eager"; });
}

/* ---------------- quick view ---------------- */
function openQuickView(p){
  $("#qvPn").textContent = p.pn;
  $("#qvName").textContent = p.nm;
  const priceEl = $("#qvPrice");
  priceEl.textContent = p.price === null ? t("price-rfq") : fmtPrice(p.price);
  const stockEl = $("#qvStock");
  stockEl.textContent = stockLabel(p);
  stockEl.className = "stock " + stockState(p);
  const qvMedia = $("#qvMedia");
  qvMedia.textContent = "";
  if(p.img){
    const ph = document.createElement("img");
    ph.src = p.img;
    ph.alt = p.pn + " — " + p.nm;
    ph.className = "part-photo";
    qvMedia.appendChild(ph);
    qvMedia.classList.add("has-photo");
  } else {
    iconInto(qvMedia, CATS.find(c => c.id === p.cat).ico, 110);
  }
  const tb = $("#qvSpecs");
  tb.textContent = "";
  [
    [t("fl-cat"), catLabel(p.cat)],
    [t("fl-cond"), t("cond-" + p.cond)],
    [t("cd-fit"), p.fits.join(", ")],
    ...(p.oem ? [[t("qv-oem"), p.oem]] : []),
    [t("qv-stock"), stockLabel(p)]   // never expose quantity buckets
  ].forEach(([k, v]) => {
    const row = cloneTpl("tpl-spec-row");
    $("[data-f=k]", row).textContent = k;
    $("[data-f=v]", row).textContent = v;
    tb.appendChild(row);
  });
  const addBtn = $("#qvAdd");
  const old = addBtn.cloneNode(true);   // drop previous listener
  addBtn.replaceWith(old);
  old.addEventListener("click", () => { addToCart(p.pn); $("#quickView").close(); });
  const dlg = $("#quickView");
  if(!dlg.open) dlg.showModal();
}

/* ---------------- cart / RFQ list ---------------- */
const cart = new Map();  // pn -> qty

function renderCart(){
  const listEl = $("#cartList");
  if(!listEl) return;  // page without the RFQ drawer
  listEl.textContent = "";
  let total = 0, hasItems = cart.size > 0;
  cart.forEach((qty, pn) => {
    const p = partByPn(pn);
    if(!p) return;
    if(p.price !== null) total += p.price * qty;
    const row = cloneTpl("tpl-cart-row");
    $("[data-f=pn]", row).textContent = p.pn;
    $("[data-f=nm]", row).textContent = p.nm;
    $("[data-f=price]", row).textContent = p.price === null ? t("price-rfq") : fmtPrice(p.price);
    $("[data-f=qty]", row).textContent = qty;
    $('[data-act="dec"]', row).addEventListener("click", () => changeQty(pn, -1));
    $('[data-act="inc"]', row).addEventListener("click", () => changeQty(pn, +1));
    $('[data-act="del"]', row).addEventListener("click", () => { cart.delete(pn); renderCart(); });
    listEl.appendChild(row);
  });
  $("#cartEmpty").hidden = hasItems;
  $("#cartFoot").hidden = !hasItems;
  $("#cartOk").hidden = true;
  $("#cartTotal").textContent = fmtPrice(total);
  const badge = $("#cartBadge");
  badge.textContent = cart.size;
  badge.hidden = !hasItems;
  try{ sessionStorage.setItem("gs_cart", JSON.stringify([...cart])); }catch(err){ /* storage blocked — in-memory only */ }
}

function addToCart(pn){
  cart.set(pn, (cart.get(pn) || 0) + 1);
  renderCart();
  toast(t("toast-added") + " · " + pn);
}
function changeQty(pn, d){
  const q = (cart.get(pn) || 0) + d;
  if(q <= 0) cart.delete(pn); else cart.set(pn, q);
  renderCart();
}

/* ---------------- visual search (demo matcher) ---------------- */
let vsObjectUrl = null;

function initVisualSearch(){
  const dz = $("#dropzone");
  const input = $("#fileInput");

  dz.addEventListener("click", () => input.click());
  dz.addEventListener("keydown", (e) => {
    if(e.key === "Enter" || e.key === " "){ e.preventDefault(); input.click(); }
  });
  ["dragenter","dragover"].forEach(ev =>
    dz.addEventListener(ev, (e) => { e.preventDefault(); dz.classList.add("is-drag"); }));
  ["dragleave","drop"].forEach(ev =>
    dz.addEventListener(ev, (e) => { e.preventDefault(); dz.classList.remove("is-drag"); }));
  dz.addEventListener("drop", (e) => {
    if(e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
  });
  input.addEventListener("change", () => {
    if(input.files && input.files[0]) handleFile(input.files[0]);
    input.value = "";
  });
  $("#vsReset").addEventListener("click", resetVisualSearch);
}

function handleFile(file){
  if(!/^image\/(jpeg|png|webp)$/i.test(file.type)){ toast(t("vs-bad-type")); return; }
  if(file.size > 8 * 1024 * 1024){ toast("Max 8 MB"); return; }
  if(vsObjectUrl) URL.revokeObjectURL(vsObjectUrl);
  vsObjectUrl = URL.createObjectURL(file);
  $("#vsPhoto").src = vsObjectUrl;
  $("#vsPreview").hidden = false;
  $("#vsResults").hidden = true;
  runDemoMatch();
}

function runDemoMatch(){
  const fill = $("#vsBarFill");
  const status = $("#vsStatus");
  fill.style.width = "4%";
  const steps = [
    [30, "vs-step-1", 500],
    [72, "vs-step-2", 700],
    [100, "vs-step-3", 600]
  ];
  let i = 0;
  status.textContent = t("vs-analyzing");
  (function next(){
    if(i >= steps.length){ showVsResults(); return; }
    const [w, key, delay] = steps[i++];
    setTimeout(() => { fill.style.width = w + "%"; status.textContent = t(key); next(); }, delay);
  })();
}

function showVsResults(){
  const grid = $("#vsGrid");
  grid.textContent = "";
  VS_PARTS.forEach(v => {
    const p = partByPn(v.ref);
    if(!p) return;
    const card = cloneTpl("tpl-vs-card");
    const media = $("[data-f=ico]", card);
    if(p.img){
      const ph = document.createElement("img");
      ph.src = p.img;
      ph.alt = p.pn + " — " + p.nm;
      ph.loading = "lazy";
      ph.className = "part-photo";
      media.appendChild(ph);
      media.classList.add("has-photo");
    } else {
      iconInto(media, v.ico, 78);
    }
    $("[data-f=score]", card).textContent = v.score.toFixed(1) + "%";
    $("[data-f=pn]", card).textContent = p.pn;
    $("[data-f=nm]", card).textContent = p.nm;
    const priceEl = $("[data-f=price]", card);
    priceEl.textContent = p.price === null ? t("price-rfq") : fmtPrice(p.price);
    if(p.price === null) priceEl.classList.add("rfq");
    $('[data-act="add"]', card).addEventListener("click", () => addToCart(p.pn));
    grid.appendChild(card);
  });
  $("#vsResults").hidden = false;
}

function resetVisualSearch(){
  if(vsObjectUrl){ URL.revokeObjectURL(vsObjectUrl); vsObjectUrl = null; }
  $("#vsPhoto").removeAttribute("src");
  $("#vsPreview").hidden = true;
  $("#vsResults").hidden = true;
  $("#vsBarFill").style.width = "0";
}

/* ---------------- hero search & suggestions ---------------- */
let heroScope = "all";

/* ---------------- search-mode switching (finder / search / xref) ---------------- */
function initSearchModes(){
  $$(".seg [data-mode]").forEach(btn => {
    btn.addEventListener("click", () => {
      $$(".seg [data-mode]").forEach(b => { b.classList.remove("is-active"); b.setAttribute("aria-selected","false"); });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected","true");
      const mode = btn.dataset.mode;
      $("#modeFinder").hidden = mode !== "finder";
      $("#modeSearch").hidden = mode !== "search";
      $("#modeXref").hidden = mode !== "xref";
    });
  });
}

/* ---------------- cascading equipment finder (BuyAutoParts-style) ---------------- */
function initFinder(){
  const oemSel = $("#fOem"), modelSel = $("#fModel"), catSel = $("#fPartCat");

  const fill = (sel, firstLabel, pairs, disabled) => {
    sel.textContent = "";
    const opt = document.createElement("option");
    opt.value = ""; opt.textContent = firstLabel;
    sel.appendChild(opt);
    pairs.forEach(([v, label, n]) => {
      const o = document.createElement("option");
      o.value = v; o.textContent = n !== undefined ? `${label} (${n})` : label;
      sel.appendChild(o);
    });
    sel.disabled = !!disabled;
  };

  const oems = [...new Set(MODELS.map(m => m.oem))].sort();
  fill(oemSel, t("fm-oem-any"), oems.map(o => [o, o, MODELS.filter(m => m.oem === o).length]));
  fill(modelSel, t("fm-model-any"), [], true);
  fill(catSel, t("fm-cat-any"), CATS.map(c => [c.id, catLabel(c.id), catCount(c.id)]));

  oemSel.addEventListener("change", () => {
    const oem = oemSel.value;
    const models = oem ? MODELS.filter(m => m.oem === oem) : MODELS;
    fill(modelSel, t("fm-model-any"), models.map(m => [m.oem + " " + m.m, m.oem + " " + m.m]));
    modelSel.disabled = false;
  });

  $("#finderGo").addEventListener("click", () => {
    const oem = oemSel.value;
    const model = modelSel.value;
    const cat = catSel.value;
    // model chosen → model filter mode (strongest signal)
    if(model){
      const m = MODELS.find(x => (x.oem + " " + x.m) === model);
      if(m){
        if(cat !== ""){ clearModelFilter(); state.cat = cat; $("#fCat").value = cat; }
        setModelFilter(m);
        if(cat !== ""){ renderParts(); }
        return;
      }
    }
    if(oem || cat){
      clearModelFilter();
      state.q = oem || "";
      $("#catSearch").value = oem || "";
      if(cat !== ""){ state.cat = cat; $("#fCat").value = cat; }
      renderParts();
      location.hash = "#parts";
    }
  });
}

/* ---------------- OEM cross-reference (yiparts-style) ---------------- */
function initXref(){
  const input = $("#xrefInput");
  const go = () => runXref(input.value);
  $("#xrefGo").addEventListener("click", go);
  input.addEventListener("keydown", (e) => { if(e.key === "Enter"){ e.preventDefault(); go(); } });
  $$("[data-xref]").forEach(chip => chip.addEventListener("click", () => {
    input.value = chip.dataset.xref;
    runXref(chip.dataset.xref);
  }));
}

/* OEM brand aliases: short codes users type → canonical XREF brand names */
const XREF_ALIAS = {
  "TLD":"TLD", "GOLDHOFER":"Goldhofer", "GH":"Goldhofer",
  "DOUGLAS":"Douglas", "MALLAGHAN":"Mallaghan", "HOUCHIN":"Houchin",
  "TUG":"TUG", "BAL":"Baldwin", "BALDWIN":"Baldwin", "KALMAR":"Kalmar",
  "DOLL":"DOLL", "GLOBAL":"Global GSE", "AEROLAV":"AeroLav",
  "MICHELIN":"Michelin", "JBT":"JBT AeroTech", "ITW":"ITW GSE",
  "TOYOTA":"Toyota"
};

/* normalize any PN string: uppercase, strip spaces/hyphens */
const normPn = (s) => (s || "").toUpperCase().replace(/[\s-]+/g, "");

/* split "BAL 815111" → alias-resolved brand + bare pn */
function parseXrefQuery(q){
  const raw = (q || "").trim();
  const m = raw.match(/^([A-Za-z ]+?)\s+([0-9A-Za-z-]+)$/);
  if(m){
    const brandKey = m[1].trim().toUpperCase();
    const brand = XREF_ALIAS[brandKey] || brandKey;
    return {brand, pn: m[2]};
  }
  return {brand:null, pn: raw};
}

function runXref(q){
  const box = $("#xrefResult");
  const {brand, pn} = parseXrefQuery(q);
  const query = normPn(brand ? brand + pn : pn);
  if(!query){ box.hidden = true; return; }
  const hits = XREF.filter(x => {
    const xOemPn = normPn(x.oem + x.oemPn);
    const xPn = normPn(x.oemPn);
    return xOemPn.includes(query) || xPn.includes(query) ||
           (pn && xPn.includes(normPn(pn)) && (!brand || normPn(x.oem).startsWith(normPn(brand).slice(0,3))));
  });
  const seen = new Set(hits.map(x => x.ourPn));
  const direct = PARTS.filter(p => {
    if(seen.has(p.pn)) return false;
    return normPn(p.pn).includes(query) || normPn(p.oem || "").includes(query);
  }).slice(0, 10);
  box.textContent = "";
  box.hidden = false;
  if(!hits.length && !direct.length){
    const none = document.createElement("div");
    none.className = "xref-none";
    const s1 = document.createElement("span");
    s1.textContent = t("xr-none-1") + " ";
    const b = document.createElement("strong");
    b.textContent = q.trim();
    const s2 = document.createElement("span");
    s2.textContent = " " + t("xr-none-2");
    none.append(s1, b, s2);
    const p = document.createElement("p");
    p.style.margin = "8px 0 0";
    p.textContent = t("xr-none-3");
    none.appendChild(p);
    box.appendChild(none);
    return;
  }
  if(hits.length){
    const head = document.createElement("p");
    head.className = "xref-count";
    head.textContent = t("xr-count").replace("{n}", hits.length);
    box.appendChild(head);
  }
  hits.forEach(x => {
    const p = partByPn(x.ourPn);
    if(!p) return;
    const row = cloneTpl("tpl-xref-row");
    $("[data-f=oemPn]", row).textContent = x.oem + " " + x.oemPn;
    $("[data-f=oemBrand]", row).textContent = t("xr-oem-ref");
    $("[data-f=ourPn]", row).textContent = x.ourPn;
    $("[data-f=ourNm]", row).textContent = p.nm + (p.price === null ? "" : " · " + fmtPrice(p.price));
    $('[data-act="add"]', row).addEventListener("click", () => addToCart(x.ourPn));
    box.appendChild(row);
  });
  if(direct.length){
    const head2 = document.createElement("p");
    head2.className = "xref-count";
    head2.textContent = t("xr-direct").replace("{n}", direct.length);
    box.appendChild(head2);
    direct.forEach(p => {
      const row = cloneTpl("tpl-xref-row");
      $("[data-f=oemPn]", row).textContent = p.oem || p.pn;
      $("[data-f=oemBrand]", row).textContent = t("xr-oem-ref");
      $("[data-f=ourPn]", row).textContent = p.pn;
      $("[data-f=ourNm]", row).textContent = p.nm + (p.price === null ? "" : " · " + fmtPrice(p.price));
      $('[data-act="add"]', row).addEventListener("click", () => addToCart(p.pn));
      box.appendChild(row);
    });
  }
}

/* ---------------- featured & brands (Sage-style) ---------------- */
function renderFeatured(){
  const grid = $("#featuredGrid");
  if(!grid) return;  // page without the featured strip
  grid.textContent = "";
  FEATURED.forEach(pn => {
    const p = partByPn(pn);
    if(!p) return;
    const card = cloneTpl("tpl-part-card");
    fillPartCard(card, p);
    const viewBtn = $('[data-act="view"]', card);
    viewBtn.setAttribute("aria-label", t("cd-view-aria") + " " + p.pn);
    viewBtn.addEventListener("click", () => openQuickView(p));
    $('[data-act="add"]', card).addEventListener("click", () => addToCart(p.pn));
    grid.appendChild(card);
  });
}

function renderBrandWall(){
  const wall = $("#brandWall");
  if(!wall) return;  // page without the brand wall
  wall.textContent = "";
  FEATURED_BRANDS.forEach(name => {
    const chip = cloneTpl("tpl-brand");
    $("[data-f=name]", chip).textContent = name;
    chip.addEventListener("click", () => {
      // jump to models section and filter by this OEM
      location.hash = "#models";
      const ms = $("#modelSearch");
      ms.value = name;
      renderModels();
    });
    wall.appendChild(chip);
  });
}

function initHeroSearch(){
  const input = $("#heroSearch");
  const sug = $("#suggest");

  $$(".seg-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      $$(".seg-btn").forEach(b => { b.classList.remove("is-active"); b.setAttribute("aria-selected","false"); });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected","true");
      heroScope = btn.dataset.scope;
      updateSuggestions(input.value);
    });
  });

  input.addEventListener("input", () => updateSuggestions(input.value));
  input.addEventListener("keydown", (e) => {
    if(e.key === "Escape"){ sug.hidden = true; return; }
    if(e.key === "ArrowDown" && !sug.hidden){
      e.preventDefault();
      const first = $(".sug", sug);
      if(first) first.focus();
    }
    if(e.key === "Enter"){ e.preventDefault(); goHero(input.value); }
  });
  $("#heroGo").addEventListener("click", () => goHero(input.value));
  document.addEventListener("click", (e) => {
    if(!e.target.closest(".searchbox")) sug.hidden = true;
  });
  $$(".chip-mini").forEach(chip =>
    chip.addEventListener("click", () => { input.value = chip.dataset.example; goHero(chip.dataset.example); }));
}

function heroCandidates(q){
  const query = q.trim().toLowerCase();
  if(query.length < 1) return [];
  const out = [];
  if(heroScope !== "model"){
    PARTS.filter(p => (p.pn + " " + p.nm).toLowerCase().includes(query))
      .slice(0, 5)
      .forEach(p => out.push({kind:"part", label:p.pn, sub:p.nm, act:() => openQuickView(p)}));
  }
  if(heroScope !== "part"){
    MODELS.filter(m => (m.oem + " " + m.m + " " + m.ty).toLowerCase().includes(query))
      .slice(0, 4)
      .forEach(m => out.push({kind:"model", label:m.oem + " " + m.m, sub:m.ty, act:() => setModelFilter(m)}));
  }
  return out.slice(0, 7);
}

function updateSuggestions(q){
  const sug = $("#suggest");
  const items = heroCandidates(q);
  if(!items.length){ sug.hidden = true; return; }
  sug.textContent = "";
  items.forEach((it, idx) => {
    const li = cloneTpl("tpl-suggest");
    $("[data-f=kind]", li).textContent = t(it.kind === "part" ? "sug-kind-part" : "sug-kind-model");
    $("[data-f=label]", li).textContent = it.label;
    $("[data-f=sub]", li).textContent = it.sub;
    const btn = $(".sug", li);
    btn.addEventListener("click", () => { sug.hidden = true; it.act(); });
    btn.addEventListener("keydown", (e) => {
      if(e.key === "Escape"){ sug.hidden = true; input2().focus(); }
      if(e.key === "ArrowDown"){
        e.preventDefault();
        const btns = $$(".sug", sug);
        if(btns[idx + 1]) btns[idx + 1].focus();
      }
      if(e.key === "ArrowUp"){
        e.preventDefault();
        const btns = $$(".sug", sug);
        if(idx === 0) input2().focus(); else btns[idx - 1].focus();
      }
    });
    sug.appendChild(li);
  });
  sug.hidden = false;
}
function input2(){ return $("#heroSearch"); }

function goHero(q){
  $("#suggest").hidden = true;
  const items = heroCandidates(q);
  if(items.length === 1){ items[0].act(); return; }
  /* multi-match: hand off to the dedicated catalog page with the query deep-linked */
  location.href = "catalog.html?q=" + encodeURIComponent(q.trim());
}

/* ---------------- RFQ form (FormSubmit email backend) ---------------- */
const RFQ_ENDPOINT = "https://formsubmit.co/ajax/sales@gse-spares.com";

function cartItemsText(){
  const lines = [];
  cart.forEach((qty, pn) => {
    const p = partByPn(pn);
    if(p) lines.push(qty + "x " + p.pn + " — " + p.nm + (p.price !== null ? " (" + fmtPrice(p.price) + ")" : ""));
  });
  return lines.join("\n");
}

function initForms(){
  const form = $("#rfqForm");
  if(form){
  const sendBtn = $("#rfqSend");
  const qp = new URLSearchParams(location.search);
  const qpn = qp.get("pn");
  if(qpn){
    const line = qpn + (qp.get("nm") ? " — " + qp.get("nm") : "");
    const items = $("#rfqItems");
    const msg = $("#cMsg");
    if(items && !items.value) items.value = line;
    else if(msg && !msg.value) msg.value = line;
    const subj = form.querySelector('[name="_subject"]');
    if(subj) subj.value = "Parts request: " + line + " — gse-spares.com";
  }
  const setErr = (inputId, errId, msg) => {
    const err = $(errId);
    err.textContent = msg || "";
    $(inputId).closest(".field").classList.toggle("invalid", !!msg);
  };
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if($("#fHoney").value) return;  // honeypot filled = bot; silently drop
    const name = $("#cName").value.trim();
    const email = $("#cEmail").value.trim();
    const msg = $("#cMsg").value.trim();
    let ok = true;
    if(!name){ setErr("#cName","#eName",t("f-err-name")); ok = false; } else setErr("#cName","#eName","");
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){ setErr("#cEmail","#eEmail",t("f-err-email")); ok = false; } else setErr("#cEmail","#eEmail","");
    if(!msg && !$("#rfqItems").value){ setErr("#cMsg","#eMsg",t("f-err-msg")); ok = false; } else setErr("#cMsg","#eMsg","");
    if(!ok) return;
    const items = $("#rfqItems").value;
    const msgField = form.querySelector('[name=message]');
    if(items) msgField.value = msg + "\n\n— RFQ list —\n" + items;
    form.querySelector('[name=_replyto]').value = email;
    sendBtn.disabled = true;
    const origLabel = sendBtn.textContent;
    sendBtn.textContent = t("f-sending");
    try {
      const resp = await fetch(RFQ_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
      });
      const data = await resp.json().catch(() => ({}));
      if(!resp.ok || data.success !== "true") throw new Error(data.message || ("HTTP " + resp.status));
      form.reset();
      cart.clear(); renderCart();
      form.hidden = true;
      $("#formOk").hidden = false;
    } catch(err) {
      setErr("#cMsg","#eMsg",t("f-err-send"));
    } finally {
      sendBtn.disabled = false;
      sendBtn.textContent = origLabel;
    }
  });

  }

  $("#cartSubmit").addEventListener("click", () => {
    const items = cartItemsText();
    if(!items) return;
    const note = $("#cartNote").value.trim();
    const list = items + (note ? "\n— Note —\n" + note : "");
    if($("#cMsg") && $("#rfqForm")){
      $("#cMsg").value = list;        // visible, editable prefill
      $("#rfqItems").value = "";      // avoid double-append on submit
      $("#cartOk").hidden = false;
      $("#cartClose").click();        // lift scrim so the form is clickable
      location.hash = "#contact";
    } else {
      /* page without an inline form (catalog/about): carry the list to contact.html */
      try{ sessionStorage.setItem("gs_rfq_prefill", list); }catch(err){ /* ignore */ }
      location.href = "contact.html";
    }
  });

  /* arriving from another page with an RFQ list in hand */
  try{
    const pre = sessionStorage.getItem("gs_rfq_prefill");
    if(pre && $("#cMsg")){ $("#cMsg").value = pre; sessionStorage.removeItem("gs_rfq_prefill"); }
  }catch(err){ /* ignore */ }
}

/* ---------------- drawer / misc UI ---------------- */
function initUi(){
  /* resilient wiring: pages share this boot but not all mount points */
  const wire = (sel, ev, fn) => { const el = $(sel); if(el) el.addEventListener(ev, fn); };
  const drawer = $("#drawer");
  const scrim = $("#scrim");
  if(drawer && scrim){
    const openDrawer = () => { drawer.setAttribute("aria-hidden","false"); scrim.hidden = false; };
    const closeDrawer = () => { drawer.setAttribute("aria-hidden","true"); scrim.hidden = true; };
    wire("#cartOpenBtn","click",openDrawer);
    wire("#cartClose","click",closeDrawer);
    scrim.addEventListener("click", closeDrawer);
    document.addEventListener("keydown", (e) => { if(e.key === "Escape") closeDrawer(); });
  }

  wire("#qvClose","click",() => $("#quickView").close());

  const burger = $("#burger");
  const nav = $("#nav");
  if(burger && nav){
    burger.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    $$("#nav a").forEach(a => a.addEventListener("click", () => {
      nav.classList.remove("is-open");
      burger.setAttribute("aria-expanded","false");
    }));
  }

  $$(".lang-btn").forEach(btn =>
    btn.addEventListener("click", () => { lang = btn.dataset.lang; localStorage.setItem("lang", lang); applyI18n(); }));

  wire("#modelSearch","input",renderModels);
  wire("#brandChips","click",(e) => {
    const chip = e.target.closest(".chip-light");
    if(!chip) return;
    $$(".chip-light").forEach(c => c.classList.remove("is-active"));
    chip.classList.add("is-active");
    renderModels();
  });

  wire("#catSearch","input",(e) => { state.q = e.target.value; renderParts(); });
  wire("#fCat","change",(e) => { state.cat = e.target.value; renderParts(); });
  wire("#fCond","change",(e) => { state.cond = e.target.value; renderParts(); });
  wire("#fPrice","change",(e) => { state.price = e.target.value; renderParts(); });
  wire("#fStock","change",(e) => { state.stockOnly = e.target.checked; renderParts(); });
  wire("#fSort","change",(e) => { state.sort = e.target.value; renderParts(); });
  wire("#clearFilters","click",resetFilters);
  wire("#emptyReset","click",resetFilters);
  wire("#modelClear","click",clearModelFilter);
}

function resetFilters(){
  clearModelFilter();
  state.cat = "all"; state.cond = "all"; state.price = "all";
  state.stockOnly = false; state.q = ""; state.sort = "relevance";
  $("#fCat").value = "all"; $("#fCond").value = "all"; $("#fPrice").value = "all";
  $("#fStock").checked = false; $("#fSort").value = "relevance"; $("#catSearch").value = "";
  renderParts();
}

/* ---------------- visual-search shape icons ---------------- */
/* defined as <template> nodes appended at runtime keeps index.html lean */

/* ---------------- boot ---------------- */
function safe(fn){ try{ fn(); }catch(err){ console.warn("[boot] init skipped:", err && err.message); } }

/* multi-page deep links: catalog.html?q=&cat=&cond=&price=&sort=&stock=&model=OEM%7CMODEL */
function applyUrlPreset(){
  const p = new URLSearchParams(location.search);
  if(![...p.keys()].length) return;
  if(p.get("q") !== null){ state.q = p.get("q"); const el = $("#catSearch"); if(el) el.value = state.q; }
  ["cat","cond","price","sort"].forEach(k => {
    const v = p.get(k);
    if(v){
      state[k] = v;
      const el = $("#f" + k[0].toUpperCase() + k.slice(1));
      if(el) el.value = v;
    }
  });
  if(p.get("stock") === "1"){ state.stockOnly = true; const el = $("#fStock"); if(el) el.checked = true; }
  const mo = p.get("model");
  if(mo){
    const hit = MODELS.find(m => (m.oem + "|" + m.m).toLowerCase() === decodeURIComponent(mo).toLowerCase());
    if(hit){
      modelFilter = hit;
      const bt = $("#modelBannerText"); if(bt) bt.textContent = t("mb-showing") + " " + hit.oem + " " + hit.m;
      const bn = $("#modelBanner"); if(bn) bn.hidden = false;
    }
  }
  renderParts();
}

/* cart persists across pages within the session */
function cartLoad(){
  try{
    const raw = sessionStorage.getItem("gs_cart");
    if(raw) JSON.parse(raw).forEach(([pn, q]) => cart.set(pn, q));
  }catch(err){ /* corrupted state — start clean */ }
}

/* ---------------- catalog mobile: collapsible filters (grid-first) ---------------- */
function initFiltersToggle(){
  const filters = document.querySelector(".filters");
  if(!filters || filters.querySelector(".filters-toggle")) return;
  const head = filters.querySelector(".filters-head");
  if(!head) return;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "filters-toggle";
  btn.setAttribute("aria-expanded","false");
  btn.innerHTML = '<span data-i18n="fl-title">Filters</span>';
  head.insertBefore(btn, head.firstChild);
  const mq = window.matchMedia("(max-width:760px)");
  btn.addEventListener("click", () => {
    const nowOpen = filters.classList.toggle("is-open");
    filters.classList.toggle("is-collapsed", !nowOpen);
    btn.setAttribute("aria-expanded", String(nowOpen));
  });
  filters.classList.toggle("is-collapsed", mq.matches);
}
document.addEventListener("DOMContentLoaded", () => {
  cartLoad();
  safe(initUi);
  safe(initSearchModes);
  safe(initFiltersToggle);
  safe(initFinder);
  safe(initXref);
  safe(initHeroSearch);
  safe(initVisualSearch);
  safe(initForms);
  safe(renderPartners);
  safe(applyI18n);
  safe(renderFeatured);
  safe(renderBrandWall);
  safe(renderCart);
  safe(applyUrlPreset);
});
