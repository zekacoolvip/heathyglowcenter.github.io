/* =====================================================================
   Heathy Glow Center — main script
   Modular persistence: Supabase if configured below, else localStorage.
   Modular auth: Google Identity Services if CONFIG.GOOGLE_CLIENT_ID is set,
   else a local admin-email prompt fallback (dev/offline use).
   ===================================================================== */

const CONFIG = {
  // Get a Client ID from https://console.cloud.google.com/apis/credentials
  // (OAuth 2.0 Client ID, type "Web application", with this site's origin
  // added under "Authorized JavaScript origins"). Leave empty to disable
  // the real Google popup and use the offline fallback prompt instead.
  GOOGLE_CLIENT_ID: "",

  // Fill both to enable Supabase persistence (shared across all visitors).
  // Leave empty to use localStorage only (works per-browser, no backend).
  SUPABASE_URL: "",
  SUPABASE_ANON_KEY: "",

  WHATSAPP_NUMBER: "201094875424",
  ALLOWED_ADMINS: ["dr.naglaibrahim78@gmail.com", "abdomosafa2@gmail.com"]
};

/* ===================== i18n ===================== */
const STRINGS = {
  ar: {
    "brand":"مركز هيذي جلو",
    "nav.dashboard":"لوحة التحكم","nav.book":"احجزي الآن",
    "hero.badge":"عناية ببشرتك تبدأ من هنا",
    "hero.title":"إشراقة بشرتك ","hero.titleAccent":"تبدأ معنا",
    "hero.lead":"مركز هيذي جلو للعناية بالبشرة والجمال، نقدم جلسات تجميلية وعلاجية بأعلى معايير التعقيم باستخدام أجهزة معتمدة وفريق متخصص.",
    "hero.ctaPrimary":"احجزي استشارتك المجانية","hero.ctaGhost":"تعرفي على خدماتنا",
    "hero.yearsLabel":"سنوات خبرة","hero.casesLabel":"حالة ناجحة","hero.ratingLabel":"تقييم العميلات",
    "pill.sterile":"تعقيم كامل","pill.devices":"أجهزة معتمدة","pill.consult":"استشارة أولية",
    "services.eyebrow":"خدماتنا","services.title":"خدمات العناية والتجميل","services.sub":"اختاري الخدمة المناسبة لبشرتك وأكملي حجزك خلال دقائق",
    "ba.eyebrow":"نتائج حقيقية","ba.title":"قبل وبعد",
    "ba.note":"ملاحظة: الصور المعروضة توضيحية مؤقتًا إلى أن تتم إضافة حالات حقيقية موثقة وموافق عليها من العميلات.",
    "ba.before":"قبل","ba.after":"بعد","ba.case1":"تفتيح البشرة وتوحيد اللون","ba.case2":"نضارة وشد البشرة",
    "cred.eyebrow":"موثوقية","cred.title":"شهاداتنا وإنجازاتنا",
    "cred.years":"سنوات خبرة","cred.cases":"حالة تمت بنجاح","cred.rating":"تقييم من 5","cred.sterile":"تعقيم كامل",
    "cred.cert1":"شهادة معتمدة في طب التجميل وعلوم البشرة","cred.cert2":"عضوية جمعية التجميل والعناية بالبشرة","cred.cert3":"تدريب متقدم على أجهزة التجميل الحديثة",
    "book.eyebrow":"حجز سريع","book.title":"احجزي موعدك الآن","book.sub":"اختاري الخدمة والموعد المناسب وسيتم تحويلك مباشرة للواتساب لتأكيد الحجز",
    "book.serviceLabel":"الخدمة","book.dayLabel":"اليوم","book.timeLabel":"الوقت","book.submit":"إتمام الحجز عبر واتساب",
    "info.locationTitle":"الموقع","info.locationValue":"القاهرة، مصر — يتم تأكيد العنوان بالتفصيل عبر واتساب",
    "info.hoursTitle":"ساعات العمل","info.hoursValue":"يوميًا من 10 صباحًا حتى 9 مساءً","info.whatsappTitle":"تواصل مباشر",
    "footer.tagline":"عنايتك بشرتك، أولويتنا",
    "dash.back":"رجوع للموقع","dash.title":"لوحة التحكم","dash.addNew":"+ إضافة خدمة جديدة",
    "dash.statServices":"عدد الخدمات","dash.statCases":"حالة ناجحة","dash.statRating":"متوسط التقييم","dash.statMode":"وضع البيانات",
    "dash.listTitle":"قائمة الخدمات","dash.colName":"الاسم","dash.colPrice":"السعر","dash.colDuration":"المدة",
    "modal.addTitle":"إضافة خدمة جديدة","modal.editTitle":"تعديل الخدمة",
    "modal.nameAr":"اسم الخدمة (عربي)","modal.nameEn":"اسم الخدمة (إنجليزي)",
    "modal.descAr":"وصف مختصر (عربي)","modal.descEn":"وصف مختصر (إنجليزي)",
    "modal.price":"السعر (جنيه)","modal.duration":"المدة (مثال: 45 دقيقة)","modal.icon":"الأيقونة (إيموجي)",
    "modal.upload":"رفع صورة (اختياري) — سيتم ضغطها تلقائيًا",
    "modal.cancel":"إلغاء","modal.save":"حفظ","modal.delete":"حذف",
    "edit":"تعديل",
    "toast.notAuthorized":"هذا الحساب غير مخوّل بالوصول إلى لوحة التحكم",
    "toast.checking":"جارِ التحقق من الحساب...",
    "toast.welcome":"تم تسجيل الدخول بنجاح، مرحبًا بك في لوحة التحكم",
    "toast.saved":"تم الحفظ بنجاح","toast.deleted":"تم حذف الخدمة","toast.selectService":"يرجى اختيار الخدمة أولاً",
    "toast.noAuthCapability":"سجّلي بريدك الإلكتروني للتحقق (وضع تجريبي بدون Google)",
    "mode.supabase":"متصل (Supabase)","mode.local":"محلي (تجريبي)",
    "day.today":"اليوم","day.tomorrow":"غدًا"
  },
  en: {
    "brand":"Heathy Glow Center",
    "nav.dashboard":"Dashboard","nav.book":"Book Now",
    "hero.badge":"Your skin's glow starts here",
    "hero.title":"Your Skin's Glow ","hero.titleAccent":"Starts With Us",
    "hero.lead":"Heathy Glow Center for skincare and beauty offers cosmetic and therapeutic sessions with the highest sterilization standards, certified devices and a specialized team.",
    "hero.ctaPrimary":"Book Your Free Consultation","hero.ctaGhost":"Explore Our Services",
    "hero.yearsLabel":"Years of Experience","hero.casesLabel":"Successful Cases","hero.ratingLabel":"Client Rating",
    "pill.sterile":"Full Sterilization","pill.devices":"Certified Devices","pill.consult":"Initial Consultation",
    "services.eyebrow":"Our Services","services.title":"Skincare & Beauty Services","services.sub":"Choose the right service for your skin and complete your booking in minutes",
    "ba.eyebrow":"Real Results","ba.title":"Before & After",
    "ba.note":"Note: sample visuals shown are illustrative until real, approved client cases are added.",
    "ba.before":"Before","ba.after":"After","ba.case1":"Skin brightening & tone evening","ba.case2":"Radiance & skin firming",
    "cred.eyebrow":"Trust","cred.title":"Credentials & Achievements",
    "cred.years":"Years of Experience","cred.cases":"Successful Cases","cred.rating":"Rating out of 5","cred.sterile":"Full Sterilization",
    "cred.cert1":"Certified in aesthetic medicine & dermatology","cred.cert2":"Member of the beauty & skincare association","cred.cert3":"Advanced training on modern cosmetic devices",
    "book.eyebrow":"Quick Booking","book.title":"Book Your Appointment","book.sub":"Pick the service and time that suits you — you'll be redirected to WhatsApp to confirm",
    "book.serviceLabel":"Service","book.dayLabel":"Day","book.timeLabel":"Time","book.submit":"Confirm Booking via WhatsApp",
    "info.locationTitle":"Location","info.locationValue":"Cairo, Egypt — full address confirmed via WhatsApp",
    "info.hoursTitle":"Working Hours","info.hoursValue":"Daily from 10 AM to 9 PM","info.whatsappTitle":"Direct Contact",
    "footer.tagline":"Your skin care, our priority",
    "dash.back":"Back to site","dash.title":"Dashboard","dash.addNew":"+ Add New Service",
    "dash.statServices":"Total Services","dash.statCases":"Successful Cases","dash.statRating":"Average Rating","dash.statMode":"Data Mode",
    "dash.listTitle":"Services List","dash.colName":"Name","dash.colPrice":"Price","dash.colDuration":"Duration",
    "modal.addTitle":"Add New Service","modal.editTitle":"Edit Service",
    "modal.nameAr":"Service name (Arabic)","modal.nameEn":"Service name (English)",
    "modal.descAr":"Short description (Arabic)","modal.descEn":"Short description (English)",
    "modal.price":"Price (EGP)","modal.duration":"Duration (e.g. 45 min)","modal.icon":"Icon (emoji)",
    "modal.upload":"Upload image (optional) — auto-compressed",
    "modal.cancel":"Cancel","modal.save":"Save","modal.delete":"Delete",
    "edit":"Edit",
    "toast.notAuthorized":"This account is not authorized to access the Dashboard",
    "toast.checking":"Checking your account...",
    "toast.welcome":"Signed in successfully, welcome to the Dashboard",
    "toast.saved":"Saved successfully","toast.deleted":"Service deleted","toast.selectService":"Please select a service first",
    "toast.noAuthCapability":"Enter your email to verify (offline demo mode, no Google)",
    "mode.supabase":"Live (Supabase)","mode.local":"Local (Demo)",
    "day.today":"Today","day.tomorrow":"Tomorrow"
  }
};

const TIME_SLOTS = ['10:00 AM','12:00 PM','02:00 PM','04:00 PM','06:00 PM','08:00 PM'];

const DEFAULT_SERVICES = [
  {id:'d1', icon:'✨', name_ar:'تنظيف بشرة عميق', name_en:'Deep Facial Cleansing', desc_ar:'تنظيف وتقشير لبشرة نضرة وخالية من الشوائب', desc_en:'Deep cleansing & exfoliation for fresh, clear skin', price:450, duration_ar:'45 دقيقة', duration_en:'45 min'},
  {id:'d2', icon:'💎', name_ar:'هيدرافيشل', name_en:'HydraFacial', desc_ar:'ترطيب وتجديد الخلايا بتقنية الهيدرافيشل الحديثة', desc_en:'Hydration & cell renewal with modern HydraFacial tech', price:900, duration_ar:'60 دقيقة', duration_en:'60 min'},
  {id:'d3', icon:'🌿', name_ar:'تقشير كيميائي', name_en:'Chemical Peel', desc_ar:'تفتيح وتوحيد لون البشرة وتقليل التصبغات', desc_en:'Brightening, even tone & pigmentation reduction', price:600, duration_ar:'30 دقيقة', duration_en:'30 min'},
  {id:'d4', icon:'🔥', name_ar:'شد البشرة بالراديو فريكونسي', name_en:'RF Skin Tightening', desc_ar:'شد وتجديد نضارة البشرة دون جراحة', desc_en:'Non-surgical skin tightening & rejuvenation', price:1200, duration_ar:'50 دقيقة', duration_en:'50 min'},
  {id:'d5', icon:'💉', name_ar:'ميزوثيرابي للوجه', name_en:'Facial Mesotherapy', desc_ar:'تغذية البشرة بالفيتامينات لإشراقة فورية', desc_en:'Vitamin infusion for instant skin radiance', price:750, duration_ar:'40 دقيقة', duration_en:'40 min'},
  {id:'d6', icon:'🌸', name_ar:'جلسة نضارة بالليزر', name_en:'Laser Glow Session', desc_ar:'تحسين ملمس البشرة ومعالجة آثار الحبوب', desc_en:'Improves skin texture and treats acne marks', price:1000, duration_ar:'55 دقيقة', duration_en:'55 min'}
];

let lang = 'ar';
let supabase = null; // Supabase client, created only if CONFIG has credentials

const state = {
  services: [],
  dataMode: 'local', // 'supabase' | 'local'
  isAdmin: false,
  adminEmail: null,
  selectedServiceId: null,
  selectedSlot: null,
  editingServiceId: null,
  uploadedImageDataUrl: null,
  servicesLoaded: false // guards against duplicate fetches
};

function t(key){ return STRINGS[lang][key] || key; }

function escapeHtml(s){
  return String(s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

/* ===================== language ===================== */
function applyLang(){
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.getElementById('langBtn').textContent = lang === 'ar' ? 'EN' : 'AR';
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.getAttribute('data-i18n');
    if(STRINGS[lang][key] !== undefined) el.textContent = STRINGS[lang][key];
  });
  renderServices();
  renderBookingOptions();
  renderDashboard();
}

function toggleLang(){
  lang = lang === 'ar' ? 'en' : 'ar';
  applyLang();
}

function showToast(msg){
  const el = document.getElementById('toastMsg');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(()=>el.classList.remove('show'), 2600);
}

function scrollToBooking(){ document.getElementById('booking').scrollIntoView({behavior:'smooth'}); }
function scrollToServices(){ document.getElementById('services').scrollIntoView({behavior:'smooth'}); }

/* ===================== services render ===================== */
function renderServices(){
  const grid = document.getElementById('serviceGrid');
  grid.innerHTML = '';
  state.services.forEach(svc=>{
    const name = lang==='ar' ? svc.name_ar : svc.name_en;
    const desc = lang==='ar' ? svc.desc_ar : svc.desc_en;
    const duration = lang==='ar' ? svc.duration_ar : svc.duration_en;
    const card = document.createElement('div');
    card.className = 'svc-card' + (state.selectedServiceId===svc.id ? ' selected':'');
    card.addEventListener('click', ()=>selectService(svc.id));
    const iconHtml = svc.imageUrl
      ? `<img src="${escapeHtml(svc.imageUrl)}" style="width:50px;height:50px;border-radius:10px;object-fit:cover">`
      : `<div class="svc-icon">${svc.icon||'✨'}</div>`;
    card.innerHTML = `
      ${iconHtml}
      <h3>${escapeHtml(name||'')}</h3>
      <p>${escapeHtml(desc||'')}</p>
      <div class="svc-meta">
        <span class="svc-price">${svc.price} ${lang==='ar'?'ج.م':'EGP'}</span>
        <span class="svc-duration">${escapeHtml(duration||'')}</span>
      </div>`;
    grid.appendChild(card);
  });
}

function selectService(id){
  state.selectedServiceId = id;
  renderServices();
  const sel = document.getElementById('bookService');
  if(sel) sel.value = id;
}

/* ===================== booking options ===================== */
function renderBookingOptions(){
  const svcSel = document.getElementById('bookService');
  svcSel.innerHTML = '';
  state.services.forEach(svc=>{
    const opt = document.createElement('option');
    opt.value = svc.id;
    opt.textContent = lang==='ar' ? svc.name_ar : svc.name_en;
    svcSel.appendChild(opt);
  });
  if(state.selectedServiceId) svcSel.value = state.selectedServiceId;
  svcSel.onchange = ()=>{ state.selectedServiceId = svcSel.value; renderServices(); };

  const daySel = document.getElementById('bookDay');
  const prevDay = daySel.value;
  daySel.innerHTML = '';
  const weekdaysAr = ['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
  const weekdaysEn = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const today = new Date();
  for(let i=0;i<7;i++){
    const d = new Date(today); d.setDate(today.getDate()+i);
    const label = (lang==='ar'?weekdaysAr:weekdaysEn)[d.getDay()] + ' - ' + d.toLocaleDateString(lang==='ar'?'ar-EG':'en-US',{day:'numeric',month:'short'});
    const opt = document.createElement('option');
    opt.value = d.toISOString().slice(0,10);
    opt.textContent = i===0 ? `${t('day.today')} (${label})` : (i===1 ? `${t('day.tomorrow')} (${label})` : label);
    daySel.appendChild(opt);
  }
  if(prevDay) daySel.value = prevDay;

  const slotGrid = document.getElementById('slotGrid');
  slotGrid.innerHTML = '';
  TIME_SLOTS.forEach(slot=>{
    const el = document.createElement('div');
    el.className = 'slot' + (state.selectedSlot===slot ? ' active':'');
    el.textContent = slot;
    el.addEventListener('click', ()=>{ state.selectedSlot = slot; renderBookingOptions(); });
    slotGrid.appendChild(el);
  });
}

function sendWhatsApp(){
  const svcSel = document.getElementById('bookService');
  const daySel = document.getElementById('bookDay');
  const svc = state.services.find(s=>s.id===svcSel.value);
  if(!svc){ showToast(t('toast.selectService')); return; }
  const name = lang==='ar' ? svc.name_ar : svc.name_en;
  const dayLabel = daySel.options[daySel.selectedIndex] ? daySel.options[daySel.selectedIndex].textContent : daySel.value;
  const slot = state.selectedSlot || TIME_SLOTS[0];
  const msg = lang==='ar'
    ? `مرحبًا، أرغب في حجز موعد\nالخدمة: ${name}\nاليوم: ${dayLabel}\nالوقت: ${slot}`
    : `Hello, I'd like to book an appointment\nService: ${name}\nDay: ${dayLabel}\nTime: ${slot}`;
  const url = `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
}

/* ===================== dashboard ===================== */
function showDashboard(){
  document.getElementById('landing').classList.add('hide');
  document.getElementById('dashboard').classList.remove('hide');
  renderDashboard();
}
function showLanding(){
  document.getElementById('dashboard').classList.add('hide');
  document.getElementById('landing').classList.remove('hide');
}

function renderDashboard(){
  document.getElementById('statServices').textContent = state.services.length;
  document.getElementById('statMode').textContent = state.dataMode==='supabase' ? t('mode.supabase') : t('mode.local');
  const list = document.getElementById('dashServiceList');
  list.innerHTML = '';
  state.services.forEach(svc=>{
    const name = lang==='ar' ? svc.name_ar : svc.name_en;
    const duration = lang==='ar' ? svc.duration_ar : svc.duration_en;
    const row = document.createElement('div');
    row.className = 'dash-row';
    const thumb = svc.imageUrl ? `<img src="${escapeHtml(svc.imageUrl)}">` : `<div class="dash-emoji">${svc.icon||'✨'}</div>`;
    row.innerHTML = `
      ${thumb}
      <span>${escapeHtml(name||'')}</span>
      <span>${svc.price} ${lang==='ar'?'ج.م':'EGP'}</span>
      <span class="col-dur">${escapeHtml(duration||'')}</span>
      <span class="col-edit"><button class="edit-btn">${t('edit')}</button></span>`;
    row.querySelector('.edit-btn').addEventListener('click', ()=>openServiceModal(svc.id));
    list.appendChild(row);
  });
}

/* ---- service add/edit modal ---- */
function openServiceModal(serviceId){
  state.editingServiceId = serviceId;
  state.uploadedImageDataUrl = null;
  const svc = serviceId ? state.services.find(s=>s.id===serviceId) : null;

  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'svcModalOverlay';
  overlay.innerHTML = `
    <div class="modal">
      <h3>${svc ? t('modal.editTitle') : t('modal.addTitle')}</h3>
      <div class="upload-box" id="uploadBox">
        ${svc && svc.imageUrl ? `<img src="${escapeHtml(svc.imageUrl)}"><br>` : ''}
        <span id="uploadLabel">${t('modal.upload')}</span>
        <input type="file" accept="image/*" id="fileInput" style="display:none">
      </div>
      <div class="field"><label>${t('modal.nameAr')}</label><input id="f_name_ar" value="${svc?escapeHtml(svc.name_ar||''):''}"></div>
      <div class="field"><label>${t('modal.nameEn')}</label><input id="f_name_en" value="${svc?escapeHtml(svc.name_en||''):''}"></div>
      <div class="field"><label>${t('modal.descAr')}</label><input id="f_desc_ar" value="${svc?escapeHtml(svc.desc_ar||''):''}"></div>
      <div class="field"><label>${t('modal.descEn')}</label><input id="f_desc_en" value="${svc?escapeHtml(svc.desc_en||''):''}"></div>
      <div class="field"><label>${t('modal.price')}</label><input id="f_price" type="number" value="${svc?svc.price:''}"></div>
      <div class="field"><label>${t('modal.duration')}</label><input id="f_duration_ar" placeholder="${lang==='ar'?'المدة بالعربي':''}" value="${svc?escapeHtml(svc.duration_ar||''):''}"></div>
      <div class="field"><label>&nbsp;</label><input id="f_duration_en" placeholder="Duration in English" value="${svc?escapeHtml(svc.duration_en||''):''}"></div>
      <div class="field"><label>${t('modal.icon')}</label><input id="f_icon" value="${svc?escapeHtml(svc.icon||''):''}" placeholder="✨"></div>
      <div class="modal-actions">
        <button class="btn-cancel" id="btnCancel">${t('modal.cancel')}</button>
        <button class="btn-save" id="btnSave">${t('modal.save')}</button>
      </div>
      ${svc ? `<div class="modal-actions"><button class="del-btn" id="btnDelete" style="flex:1">${t('modal.delete')}</button></div>` : ''}
    </div>`;
  document.body.appendChild(overlay);
  document.getElementById('uploadBox').addEventListener('click', ()=>document.getElementById('fileInput').click());
  document.getElementById('fileInput').addEventListener('change', handleImageUpload);
  document.getElementById('btnCancel').addEventListener('click', closeServiceModal);
  document.getElementById('btnSave').addEventListener('click', saveService);
  const delBtn = document.getElementById('btnDelete');
  if(delBtn) delBtn.addEventListener('click', ()=>deleteService(serviceId));
  overlay.addEventListener('click', (e)=>{ if(e.target===overlay) closeServiceModal(); });
}

function closeServiceModal(){
  const overlay = document.getElementById('svcModalOverlay');
  if(overlay) overlay.remove();
}

/* ---- client-side image resize + WebP compression ---- */
function compressToWebp(file, maxDim, quality){
  return new Promise((resolve, reject)=>{
    const img = new Image();
    const reader = new FileReader();
    reader.onload = ()=>{ img.onload = ()=>{
      let w = img.width, h = img.height;
      if(w > h && w > maxDim){ h = h*maxDim/w; w = maxDim; }
      else if(h > maxDim){ w = w*maxDim/h; h = maxDim; }
      const canvas = document.createElement('canvas');
      canvas.width = w; canvas.height = h;
      canvas.getContext('2d').drawImage(img, 0, 0, w, h);
      canvas.toBlob(blob=> blob ? resolve(blob) : reject('no blob'), 'image/webp', quality);
    };
    img.onerror = reject;
    img.src = reader.result; };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
function blobToDataUrl(blob){
  return new Promise((resolve,reject)=>{
    const r = new FileReader();
    r.onload = ()=>resolve(r.result);
    r.onerror = reject;
    r.readAsDataURL(blob);
  });
}

async function handleImageUpload(e){
  const file = e.target.files[0];
  if(!file) return;
  const label = document.getElementById('uploadLabel');
  label.textContent = lang==='ar' ? 'جارِ المعالجة...' : 'Processing...';
  try{
    const compressed = await compressToWebp(file, 480, 0.8);
    if(state.dataMode === 'supabase' && supabase){
      const path = `services/${Date.now()}.webp`;
      const { data, error } = await supabase.storage.from('clinic-media').upload(path, compressed, {contentType:'image/webp', upsert:true});
      if(error) throw error;
      const { data: pub } = supabase.storage.from('clinic-media').getPublicUrl(path);
      state.uploadedImageDataUrl = pub.publicUrl;
    } else {
      state.uploadedImageDataUrl = await blobToDataUrl(compressed);
    }
    label.textContent = lang==='ar' ? 'جاهز للحفظ ✓' : 'Ready ✓';
  }catch(err){
    label.textContent = lang==='ar' ? 'فشل رفع الصورة' : 'Upload failed';
  }
}

/* ---- persistence: Supabase (if configured) or localStorage ---- */
function initSupabase(){
  if(CONFIG.SUPABASE_URL && CONFIG.SUPABASE_ANON_KEY && window.supabase){
    supabase = window.supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY);
    state.dataMode = 'supabase';
  } else {
    state.dataMode = 'local';
  }
}

async function loadServices(){
  if(state.servicesLoaded) return; // guard against duplicate fetches on load
  state.servicesLoaded = true;

  if(state.dataMode === 'supabase' && supabase){
    const { data, error } = await supabase.from('clinic_services').select('*').order('created_at', {ascending:true});
    if(!error && data && data.length){
      state.services = data.map(row=>({
        id: row.id, name_ar: row.name_ar, name_en: row.name_en,
        desc_ar: row.desc_ar, desc_en: row.desc_en, price: row.price,
        duration_ar: row.duration_ar, duration_en: row.duration_en,
        icon: row.icon, imageUrl: row.image_url
      }));
    } else {
      state.services = DEFAULT_SERVICES.slice();
    }
  } else {
    const cached = localStorage.getItem('hgc_services');
    state.services = cached ? JSON.parse(cached) : DEFAULT_SERVICES.slice();
  }
  if(state.services.length) state.selectedServiceId = state.services[0].id;
  applyLang();
}

function persistLocal(){
  if(state.dataMode === 'local'){
    try{ localStorage.setItem('hgc_services', JSON.stringify(state.services)); }catch(e){}
  }
}

async function saveService(){
  const data = {
    name_ar: document.getElementById('f_name_ar').value.trim(),
    name_en: document.getElementById('f_name_en').value.trim(),
    desc_ar: document.getElementById('f_desc_ar').value.trim(),
    desc_en: document.getElementById('f_desc_en').value.trim(),
    price: Number(document.getElementById('f_price').value) || 0,
    duration_ar: document.getElementById('f_duration_ar').value.trim(),
    duration_en: document.getElementById('f_duration_en').value.trim(),
    icon: document.getElementById('f_icon').value.trim() || '✨'
  };
  if(state.uploadedImageDataUrl) data.imageUrl = state.uploadedImageDataUrl;

  if(state.editingServiceId){
    const idx = state.services.findIndex(s=>s.id===state.editingServiceId);
    if(idx>-1) state.services[idx] = {...state.services[idx], ...data};
    if(state.dataMode === 'supabase' && supabase){
      await supabase.from('clinic_services').update({
        name_ar:data.name_ar, name_en:data.name_en, desc_ar:data.desc_ar, desc_en:data.desc_en,
        price:data.price, duration_ar:data.duration_ar, duration_en:data.duration_en,
        icon:data.icon, image_url:data.imageUrl || state.services[idx].imageUrl || null
      }).eq('id', state.editingServiceId);
    }
  } else {
    const id = 's_' + Date.now();
    const newSvc = {id, ...data};
    if(state.dataMode === 'supabase' && supabase){
      const { data: inserted, error } = await supabase.from('clinic_services').insert({
        name_ar:data.name_ar, name_en:data.name_en, desc_ar:data.desc_ar, desc_en:data.desc_en,
        price:data.price, duration_ar:data.duration_ar, duration_en:data.duration_en,
        icon:data.icon, image_url:data.imageUrl || null
      }).select().single();
      if(!error && inserted) newSvc.id = inserted.id;
    }
    state.services.push(newSvc);
  }
  persistLocal();
  closeServiceModal();
  applyLang();
  showToast(t('toast.saved'));
}

async function deleteService(id){
  state.services = state.services.filter(s=>s.id!==id);
  if(state.dataMode === 'supabase' && supabase){
    await supabase.from('clinic_services').delete().eq('id', id);
  }
  persistLocal();
  closeServiceModal();
  applyLang();
  showToast(t('toast.deleted'));
}

/* ===================== auth: Google Identity Services ===================== */
function base64UrlDecode(str){
  str = str.replace(/-/g,'+').replace(/_/g,'/');
  while(str.length % 4) str += '=';
  return decodeURIComponent(atob(str).split('').map(c=>'%'+('00'+c.charCodeAt(0).toString(16)).slice(-2)).join(''));
}
function decodeJwt(token){
  const payload = token.split('.')[1];
  return JSON.parse(base64UrlDecode(payload));
}

function onGoogleCredential(response){
  try{
    const payload = decodeJwt(response.credential);
    applyAdminCheck(payload.email ? payload.email.toLowerCase() : null);
  }catch(e){
    showToast(t('toast.noAuthCapability'));
  }
}

function applyAdminCheck(email){
  const btn = document.getElementById('googleBtn');
  restoreGoogleIcon();
  if(email && CONFIG.ALLOWED_ADMINS.includes(email)){
    state.isAdmin = true;
    state.adminEmail = email;
    btn.classList.add('signed-in');
    document.getElementById('dashNavBtn').classList.remove('hide');
    showToast(t('toast.welcome'));
  } else {
    showToast(t('toast.notAuthorized'));
  }
}

function handleGoogleClick(){
  if(CONFIG.GOOGLE_CLIENT_ID && window.google && window.google.accounts){
    const btn = document.getElementById('googleBtn');
    btn.innerHTML = '<div class="google-spinner"></div>';
    google.accounts.id.prompt(); // One Tap / popup flow
    setTimeout(restoreGoogleIcon, 2500);
  } else {
    // Offline fallback: no Google Client ID configured yet.
    const email = window.prompt(lang==='ar'
      ? 'أدخلي البريد الإلكتروني للتحقق (وضع تجريبي بدون Google Client ID):'
      : 'Enter email to verify (offline demo mode, no Google Client ID configured):');
    if(email) applyAdminCheck(email.trim().toLowerCase());
  }
}

function restoreGoogleIcon(){
  const btn = document.getElementById('googleBtn');
  btn.innerHTML = `<svg viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.9 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 8 3l5.7-5.7C34.6 6.5 29.6 4.5 24 4.5 12.7 4.5 3.5 13.7 3.5 25S12.7 45.5 24 45.5 44.5 36.3 44.5 25c0-1.5-.2-2.9-.4-4.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 15.9 18.9 13 24 13c3.1 0 5.8 1.1 8 3l5.7-5.7C34.6 6.5 29.6 4.5 24 4.5c-7.7 0-14.3 4.4-17.7 10.2z"/><path fill="#4CAF50" d="M24 45.5c5.5 0 10.4-1.9 14.1-5.1l-6.5-5.5C29.6 36.6 26.9 37.5 24 37.5c-5.3 0-9.7-3.1-11.3-7.5l-6.6 5.1C9.6 41.1 16.2 45.5 24 45.5z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.2-4.2 5.6l6.5 5.5C41.3 36 44.5 31 44.5 25c0-1.5-.2-2.9-.4-4.5z"/></svg>`;
  if(state.isAdmin) document.getElementById('googleBtn').classList.add('signed-in');
}

function initGoogleSignIn(){
  if(CONFIG.GOOGLE_CLIENT_ID && window.google && window.google.accounts){
    google.accounts.id.initialize({
      client_id: CONFIG.GOOGLE_CLIENT_ID,
      callback: onGoogleCredential
    });
  }
}

/* ===================== bootstrap (runs once) ===================== */
function bindEvents(){
  document.getElementById('langBtn').addEventListener('click', toggleLang);
  document.getElementById('googleBtn').addEventListener('click', handleGoogleClick);
  document.getElementById('dashNavBtn').addEventListener('click', showDashboard);
  document.getElementById('dashBackBtn').addEventListener('click', showLanding);
  document.getElementById('dashAddBtn').addEventListener('click', ()=>openServiceModal(null));
  document.getElementById('bookNavBtn').addEventListener('click', scrollToBooking);
  document.getElementById('heroBookBtn').addEventListener('click', scrollToBooking);
  document.getElementById('heroServicesBtn').addEventListener('click', scrollToServices);
  document.getElementById('waSubmitBtn').addEventListener('click', sendWhatsApp);
}

function init(){
  bindEvents();
  initSupabase();
  loadServices(); // single call, guarded against re-entry
  // Google Identity Services script loads async; retry init briefly until available.
  let tries = 0;
  const gsiReady = setInterval(()=>{
    tries++;
    if(window.google && window.google.accounts){
      initGoogleSignIn();
      clearInterval(gsiReady);
    } else if(tries > 20){
      clearInterval(gsiReady);
    }
  }, 250);
}

document.addEventListener('DOMContentLoaded', init);
