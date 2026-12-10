/**
 * SHG Digital Ledger  –  app.js  v5
 * Clean rewrite matching index.html v5 IDs exactly.
 */

/* ── Supabase (replace with your keys) ───────────────────── */
const SUPABASE_URL  = 'YOUR_SUPABASE_URL_HERE';
const SUPABASE_ANON = 'YOUR_SUPABASE_ANON_KEY_HERE';
let supabase = null;
const SB = SUPABASE_URL !== 'YOUR_SUPABASE_URL_HERE';
if (SB) {
  try {
    const { createClient } = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
    supabase = createClient(SUPABASE_URL, SUPABASE_ANON);
  } catch (e) { console.warn('Supabase init failed', e.message); }
}

/* ── Seed data ────────────────────────────────────────────── */
const MEMBERS0 = [
  { id:'mem_001', name:'Savitha Reddy',  name_kn:'ಸವಿತಾ ರೆಡ್ಡಿ',  savings:0, loan_outstanding:0, loan_id:'loan_001' },
  { id:'mem_002', name:'Lakshmi Devi',   name_kn:'ಲಕ್ಷ್ಮೀ ದೇವಿ',   savings:0, loan_outstanding:0, loan_id:'loan_002' },
  { id:'mem_003', name:'Annapurna Naik', name_kn:'ಅನ್ನಪೂರ್ಣ ನಾಯ್ಕ', savings:0, loan_outstanding:0, loan_id:null },
  { id:'mem_004', name:'Pushpa Kumari',  name_kn:'ಪುಷ್ಪ ಕುಮಾರಿ',  savings:0, loan_outstanding:0, loan_id:'loan_003' },
  { id:'mem_005', name:'Meenakshi Rao',  name_kn:'ಮೀನಾಕ್ಷಿ ರಾವ್',  savings:0, loan_outstanding:0, loan_id:null },
  { id:'mem_006', name:'Sumithra Hegde', name_kn:'ಸುಮಿತ್ರ ಹೆಗ್ಡೆ', savings:0, loan_outstanding:0, loan_id:'loan_004' },
];

const SEED = [
  {id:'txn_001',date:'2026-01-15',member_id:'mem_001',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'Jan savings',ref_id:null},
  {id:'txn_002',date:'2026-01-15',member_id:'mem_002',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'Jan savings',ref_id:null},
  {id:'txn_003',date:'2026-01-15',member_id:'mem_003',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'Jan savings',ref_id:null},
  {id:'txn_004',date:'2026-01-15',member_id:'mem_004',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'Jan savings',ref_id:null},
  {id:'txn_005',date:'2026-01-15',member_id:'mem_005',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'Jan savings',ref_id:null},
  {id:'txn_006',date:'2026-01-15',member_id:'mem_006',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'Jan savings',ref_id:null},
  {id:'txn_007',date:'2026-01-16',member_id:'mem_001',type:'LOAN_DISBURSAL',amount:5000,status:'APPROVED',note:'Business loan',ref_id:'loan_001'},
  {id:'txn_008',date:'2026-02-15',member_id:'mem_001',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'Feb savings',ref_id:null},
  {id:'txn_009',date:'2026-02-15',member_id:'mem_002',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'Feb savings',ref_id:null},
  {id:'txn_010',date:'2026-02-15',member_id:'mem_003',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'Feb savings',ref_id:null},
  {id:'txn_011',date:'2026-02-15',member_id:'mem_004',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'Feb savings',ref_id:null},
  {id:'txn_012',date:'2026-02-15',member_id:'mem_005',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'Feb savings',ref_id:null},
  {id:'txn_013',date:'2026-02-15',member_id:'mem_006',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'Feb savings',ref_id:null},
  {id:'txn_014',date:'2026-02-15',member_id:'mem_001',type:'LOAN_REPAYMENT_PRINCIPAL',amount:925,status:'PAID',note:'Feb principal',ref_id:'loan_001'},
  {id:'txn_015',date:'2026-02-15',member_id:'mem_001',type:'LOAN_REPAYMENT_INTEREST',amount:75,status:'PAID',note:'Feb interest',ref_id:'loan_001'},
  {id:'txn_016',date:'2026-02-20',member_id:'mem_002',type:'LOAN_DISBURSAL',amount:6000,status:'APPROVED',note:'Medical loan',ref_id:'loan_002'},
  {id:'txn_017',date:'2026-03-15',member_id:'mem_001',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'Mar savings',ref_id:null},
  {id:'txn_018',date:'2026-03-15',member_id:'mem_002',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'Mar savings',ref_id:null},
  {id:'txn_019',date:'2026-03-15',member_id:'mem_003',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'Mar savings',ref_id:null},
  {id:'txn_020',date:'2026-03-15',member_id:'mem_004',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'Mar savings',ref_id:null},
  {id:'txn_021',date:'2026-03-15',member_id:'mem_005',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'Mar savings',ref_id:null},
  {id:'txn_022',date:'2026-03-15',member_id:'mem_006',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'Mar savings',ref_id:null},
  {id:'txn_023',date:'2026-03-15',member_id:'mem_001',type:'LOAN_REPAYMENT_PRINCIPAL',amount:939,status:'PAID',note:'Mar principal',ref_id:'loan_001'},
  {id:'txn_024',date:'2026-03-15',member_id:'mem_001',type:'LOAN_REPAYMENT_INTEREST',amount:61,status:'PAID',note:'Mar interest',ref_id:'loan_001'},
  {id:'txn_025',date:'2026-03-15',member_id:'mem_002',type:'LOAN_REPAYMENT_PRINCIPAL',amount:410,status:'PAID',note:'Mar principal',ref_id:'loan_002'},
  {id:'txn_026',date:'2026-03-15',member_id:'mem_002',type:'LOAN_REPAYMENT_INTEREST',amount:90,status:'PAID',note:'Mar interest',ref_id:'loan_002'},
  {id:'txn_027',date:'2026-04-15',member_id:'mem_001',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'Apr savings',ref_id:null},
  {id:'txn_028',date:'2026-04-15',member_id:'mem_002',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'Apr savings',ref_id:null},
  {id:'txn_029',date:'2026-04-15',member_id:'mem_003',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'Apr savings',ref_id:null},
  {id:'txn_030',date:'2026-04-15',member_id:'mem_004',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'Apr savings',ref_id:null},
  {id:'txn_031',date:'2026-04-15',member_id:'mem_005',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'Apr savings',ref_id:null},
  {id:'txn_032',date:'2026-04-15',member_id:'mem_006',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'Apr savings',ref_id:null},
  {id:'txn_033',date:'2026-04-16',member_id:'mem_004',type:'LOAN_DISBURSAL',amount:3000,status:'APPROVED',note:'Education loan',ref_id:'loan_003'},
  {id:'txn_034',date:'2026-04-20',member_id:'mem_005',type:'REVERSAL_ADJUSTMENT',amount:-200,status:'REVERSAL',note:'Duplicate entry reversal',ref_id:'txn_031'},
  {id:'txn_035',date:'2026-05-15',member_id:'mem_001',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'May savings',ref_id:null},
  {id:'txn_036',date:'2026-05-15',member_id:'mem_002',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'May savings',ref_id:null},
  {id:'txn_037',date:'2026-05-15',member_id:'mem_003',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'May savings',ref_id:null},
  {id:'txn_038',date:'2026-05-15',member_id:'mem_004',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'May savings',ref_id:null},
  {id:'txn_039',date:'2026-05-15',member_id:'mem_005',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'May savings',ref_id:null},
  {id:'txn_040',date:'2026-05-15',member_id:'mem_006',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'May savings',ref_id:null},
  {id:'txn_041',date:'2026-05-18',member_id:'mem_006',type:'LOAN_DISBURSAL',amount:5000,status:'APPROVED',note:'House repair loan',ref_id:'loan_004'},
  {id:'txn_042',date:'2026-06-15',member_id:'mem_001',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'Jun savings',ref_id:null},
  {id:'txn_043',date:'2026-06-15',member_id:'mem_002',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'Jun savings',ref_id:null},
  {id:'txn_044',date:'2026-06-15',member_id:'mem_003',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'Jun savings',ref_id:null},
  {id:'txn_045',date:'2026-06-15',member_id:'mem_004',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'Jun savings',ref_id:null},
  {id:'txn_046',date:'2026-06-15',member_id:'mem_005',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'Jun savings',ref_id:null},
  {id:'txn_047',date:'2026-06-15',member_id:'mem_006',type:'SAVINGS_DEPOSIT',amount:200,status:'PAID',note:'Jun savings',ref_id:null},
  {id:'txn_048',date:'2026-06-15',member_id:'mem_003',type:'LOAN_REQUEST',amount:4000,status:'PENDING_APPROVAL',note:'Pending: Tailoring business',ref_id:'loan_pend_001'},
];

/* ── State ────────────────────────────────────────────────── */
const S = {
  role:'secretary', memberId:'mem_001', lang:'en',
  members:[], txns:[], queue:[], online:navigator.onLine,
  imgHash:null,
};

/* ── Utilities ────────────────────────────────────────────── */
const uid    = (p='txn') => `${p}_${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`;
const R      = '\u20B9';
const fmtInr = n => (n<0?'-':'')+R+Math.abs(n).toLocaleString('en-IN');
const fmtDate= iso => iso ? new Date(iso).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'}) : '—';
const today  = () => new Date().toISOString().slice(0,10);
const mn     = m => S.lang==='kn' ? m.name_kn : m.name;

async function sha256s(s){
  const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));
  return Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,'0')).join('');
}
async function sha256b(buf){
  const b=await crypto.subtle.digest('SHA-256',buf);
  return Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,'0')).join('');
}

const LABELS = {
  en:{ SAVINGS_DEPOSIT:'Savings Deposit', LOAN_DISBURSAL:'Loan Disbursed', LOAN_REQUEST:'Loan Request',
       LOAN_REPAYMENT_PRINCIPAL:'Repayment — Principal', LOAN_REPAYMENT_INTEREST:'Repayment — Interest',
       REVERSAL_ADJUSTMENT:'Reversal / Correction' },
  kn:{ SAVINGS_DEPOSIT:'ಉಳಿತಾಯ ಠೇವಣಿ', LOAN_DISBURSAL:'ಸಾಲ ಒದಗಿಸಲಾಗಿದೆ', LOAN_REQUEST:'ಸಾಲ ಅರ್ಜಿ',
       LOAN_REPAYMENT_PRINCIPAL:'ಮರುಪಾವತಿ — ಅಸಲು', LOAN_REPAYMENT_INTEREST:'ಮರುಪಾವತಿ — ಬಡ್ಡಿ',
       REVERSAL_ADJUSTMENT:'ರಿವರ್ಸಲ್ / ತಿದ್ದುಪಡಿ' }
};

/* SVG icon HTML per type — no emojis */
const IC = {
  SAVINGS_DEPOSIT:         `<svg class="ic-s" viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>`,
  LOAN_DISBURSAL:          `<svg class="ic-l" viewBox="0 0 24 24"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
  LOAN_REQUEST:            `<svg class="ic-l" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16h16V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
  LOAN_REPAYMENT_PRINCIPAL:`<svg class="ic-r" viewBox="0 0 24 24"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-4"/></svg>`,
  LOAN_REPAYMENT_INTEREST: `<svg class="ic-i" viewBox="0 0 24 24"><line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>`,
  REVERSAL_ADJUSTMENT:     `<svg class="ic-rv" viewBox="0 0 24 24"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-4"/></svg>`,
};

const BDGCFG = {
  PAID:            ['b-p', 'Paid','ಪಾವತಿಸಲಾಗಿದೆ'],
  APPROVED:        ['b-a', 'Approved','ಅನುಮೋದಿತ'],
  PENDING_APPROVAL:['b-pn','Pending','ಬಾಕಿ'],
  REVERSAL:        ['b-rv','Reversal','ರಿವರ್ಸಲ್'],
  OFFLINE_QUEUED:  ['b-of','Offline','ಆಫ್‌ಲೈನ್'],
};
const mkBdg = s => { const [c,e,k]=BDGCFG[s]??['b-pn',s,s]; return `<span class="badge ${c}">${S.lang==='kn'?k:e}</span>`; };

const lsplit = (tot,out) => { const i=Math.round(out*.015); return {principal:Math.max(0,tot-i),interest:i}; };

/* ── IndexedDB ────────────────────────────────────────────── */
const DB={db:null};
async function openDB(){
  return new Promise(res=>{
    const r=indexedDB.open('shg_v5',1);
    r.onupgradeneeded=e=>{const d=e.target.result;if(!d.objectStoreNames.contains('txns'))d.createObjectStore('txns',{keyPath:'id'});if(!d.objectStoreNames.contains('queue'))d.createObjectStore('queue',{keyPath:'id'});};
    r.onsuccess=e=>res(e.target.result);
    r.onerror=()=>res(null);
  });
}
async function dbPut(st,rec){
  if(DB.db) return new Promise((res,rej)=>{const tx=DB.db.transaction(st,'readwrite');tx.objectStore(st).put(rec).onsuccess=res;tx.onerror=rej;});
  const k='shg_'+st,l=JSON.parse(localStorage.getItem(k)||'[]'),i=l.findIndex(r=>r.id===rec.id);
  if(i>=0)l[i]=rec;else l.push(rec);localStorage.setItem(k,JSON.stringify(l));
}
async function dbAll(st){
  if(DB.db) return new Promise((res,rej)=>{const tx=DB.db.transaction(st,'readonly');tx.objectStore(st).getAll().onsuccess=e=>res(e.target.result);tx.onerror=rej;});
  return JSON.parse(localStorage.getItem('shg_'+st)||'[]');
}
async function dbDel(st,id){
  if(DB.db) return new Promise((res,rej)=>{const tx=DB.db.transaction(st,'readwrite');tx.objectStore(st).delete(id).onsuccess=res;tx.onerror=rej;});
  const k='shg_'+st,l=JSON.parse(localStorage.getItem(k)||'[]');localStorage.setItem(k,JSON.stringify(l.filter(r=>r.id!==id)));
}

/* ── Persist / flush ──────────────────────────────────────── */
async function persist(t){
  await dbPut('txns',t);
  if(S.online&&SB&&supabase){try{const{error}=await supabase.from('transactions').insert(t);if(!error)return;}catch{}}
  t._offline=true;await dbPut('queue',{...t});S.queue.push(t.id);
}
async function flushQ(){
  if(!S.online||!SB||!supabase)return;
  const q=await dbAll('queue');
  for(const t of q){try{const c={...t};delete c._offline;const{error}=await supabase.from('transactions').upsert(c);if(!error){await dbDel('queue',t.id);S.queue=S.queue.filter(i=>i!==t.id);}}catch{}}
  if(!S.queue.length){toast('All offline entries synced','ok');updateStatus();}
}

/* ── Hash chain ───────────────────────────────────────────── */
const canon=(t,p)=>[t.id,t.date,t.member_id,t.type,String(t.amount),t.status,t.note??'',t.ref_id??'',p].join('|');
async function buildChain(txns){let p='0'.repeat(64);for(const t of txns){t.prev_hash=p;t.hash=await sha256s(canon(t,p));p=t.hash;}}
async function verifyChain(){if(!S.txns.length)return{ok:true,bad:0,total:0};let p='0'.repeat(64),bad=0;for(const t of S.txns){const e=await sha256s(canon(t,p));if(t.hash!==e)bad++;p=t.hash;}return{ok:bad===0,bad,total:S.txns.length};}

/* ── Language ─────────────────────────────────────────────── */
const RDESCS={en:{secretary:'Secretary — Data Entry',president:'President — Approver',member:'Member — Read Only'},kn:{secretary:'ಕಾರ್ಯದರ್ಶಿ — ಡೇಟಾ ನಮೂದು',president:'ಅಧ್ಯಕ್ಷರು — ಅನುಮೋದಕ',member:'ಸದಸ್ಯ — ಓದಲು ಮಾತ್ರ'}};
function applyLang(){
  document.body.classList.toggle('kn',S.lang==='kn');
  document.querySelectorAll('[data-en]').forEach(el=>el.textContent=S.lang==='kn'?(el.dataset.kn||el.dataset.en):el.dataset.en);
  document.getElementById('langLabel').textContent=S.lang==='kn'?'EN':'ಕನ್ನಡ';
  document.getElementById('roleDesc').textContent=RDESCS[S.lang][S.role];
}
document.getElementById('langBtn').addEventListener('click',()=>{S.lang=S.lang==='en'?'kn':'en';applyLang();renderView();});

/* ── Status bar ───────────────────────────────────────────── */
function updateStatus(){
  const bar=document.getElementById('statusBar');
  const txt=document.getElementById('statusText');
  const isOff=!S.online||S.queue.length>0;
  bar.classList.toggle('status-offline',isOff);
  txt.setAttribute('data-en',isOff?'Offline — Changes queued':'Online — Ledger Synced');
  txt.setAttribute('data-kn',isOff?'ಆಫ್‌ಲೈನ್ — ಬದಲಾವಣೆಗಳು ಕ್ಯೂ':'ಆನ್‌ಲೈನ್ — ಲೆಡ್ಜರ್ ಸಿಂಕ್');
  applyLang();
}

/* offline test toggle */
document.getElementById('offlineToggle').addEventListener('change',e=>{
  S.online=!e.target.checked;
  updateStatus();
  if(S.online)flushQ();
  else toast('Test mode: offline','warn');
});

window.addEventListener('online', async()=>{S.online=true;updateStatus();await flushQ();});
window.addEventListener('offline',()=>{S.online=false;updateStatus();toast('Offline — entries queued','warn');});

/* ── Role switcher ────────────────────────────────────────── */
function switchRole(role){
  S.role=role;
  document.querySelectorAll('.rc').forEach(b=>b.classList.toggle('active',b.dataset.role===role));
  document.querySelectorAll('.bn').forEach(b=>b.classList.toggle('active',b.dataset.role===role));
  document.getElementById('roleDesc').textContent=RDESCS[S.lang][role];
  document.getElementById('memHdrRow').classList.toggle('hidden',role!=='member');
  ['viewSec','viewMem','viewPres'].forEach(id=>document.getElementById(id).classList.add('hidden'));
  document.getElementById({secretary:'viewSec',president:'viewSec',member:'viewMem'}[role]).classList.remove('hidden');
  if(role==='president'){
    // President uses same sec view but only shows Ledger + Audit tabs
    document.getElementById('viewPres').classList.remove('hidden');
    document.getElementById('viewSec').classList.add('hidden');
  }
  renderView();
}

function renderView(){
  if(S.role==='secretary'){renderSec();renderLedgerPanel();}
  if(S.role==='member')    renderMem();
  if(S.role==='president') renderPres();
  applyLang();
}

document.querySelectorAll('.rc,.bn').forEach(b=>b.addEventListener('click',()=>switchRole(b.dataset.role)));

/* ── Tab switching (Secretary view) ──────────────────────── */
function switchTab(tab){
  document.querySelectorAll('#secTabs .tab').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));
  document.getElementById('panelMeeting').classList.toggle('hidden',tab!=='meeting');
  document.getElementById('panelLedger').classList.toggle('hidden',tab!=='ledger');
  document.getElementById('panelAudit').classList.toggle('hidden',tab!=='audit');
  if(tab==='ledger')renderLedgerPanel();
}
document.querySelectorAll('#secTabs .tab').forEach(b=>b.addEventListener('click',()=>switchTab(b.dataset.tab)));

/* ── Secretary view ───────────────────────────────────────── */
function renderAttList(){
  const el=document.getElementById('attList');el.innerHTML='';
  S.members.forEach(m=>{
    const r=document.createElement('label');r.className='atr';
    r.innerHTML='<input type="checkbox" class="atr-cb att-check" data-id="'+m.id+'" checked>'
      +'<span class="atr-name">'+mn(m)+'</span>'
      +'<span class="atr-amt">'+fmtInr(m.savings)+'</span>';
    el.appendChild(r);
  });
  updateSum();
  el.querySelectorAll('.atr-cb').forEach(cb=>cb.addEventListener('change',updateSum));
}

function updateSum(){
  const n=document.querySelectorAll('.att-check:checked').length;
  const s=parseInt(document.getElementById('fixedSavings').value,10)||0;
  let rep=0;document.querySelectorAll('.lrr-in').forEach(i=>rep+=parseInt(i.value,10)||0);
  document.getElementById('meetSumText').innerHTML
    ='<strong>'+n+'</strong> &middot; <strong>'+fmtInr(n*s)+'</strong> &middot; <strong>'+fmtInr(rep)+'</strong>';
}

function renderRepayList(){
  const el=document.getElementById('repayList');el.innerHTML='';
  const act=S.members.filter(m=>m.loan_outstanding>0);
  if(!act.length){el.innerHTML='<div class="empty">No active loans</div>';return;}
  act.forEach(m=>{
    const int=Math.round(m.loan_outstanding*.015),sug=int+500;
    const r=document.createElement('div');r.className='lrr';
    r.innerHTML='<div class="lrr-top"><span class="lrr-name">'+mn(m)+'</span>'
      +'<input class="lrr-in" type="number" data-id="'+m.id+'" data-out="'+m.loan_outstanding+'" value="'+sug+'" min="0"/></div>'
      +'<div class="lrr-sp"><span>Outstanding: <span class="hi">'+fmtInr(m.loan_outstanding)+'</span></span>'
      +'<span>Interest: <span class="hi">'+fmtInr(int)+'</span></span></div>';
    el.appendChild(r);
    r.querySelector('.lrr-in').addEventListener('input',e=>{
      const v=parseInt(e.target.value,10)||0,o=parseInt(e.target.dataset.out,10);
      const{principal:p,interest:i}=lsplit(v,o);
      r.querySelector('.lrr-sp').innerHTML='<span>Outstanding: <span class="hi">'+fmtInr(o)+'</span></span>'
        +'<span>Interest: <span class="hi">'+fmtInr(i)+'</span></span>'
        +'<span>Principal: <span class="hi">'+fmtInr(p)+'</span></span>';
      updateSum();
    });
  });
}

function populateSels(){
  ['loanMember','memberSelect'].forEach(id=>{
    const s=document.getElementById(id);if(!s)return;s.innerHTML='';
    S.members.forEach(m=>{const o=document.createElement('option');o.value=m.id;o.textContent=mn(m)+' \u00B7 '+fmtInr(m.savings);s.appendChild(o);});
  });
}

function renderSec(){renderAttList();renderRepayList();populateSels();if(!document.getElementById('meetingDate').value)document.getElementById('meetingDate').value=today();}
function renderLedgerPanel(){const el=document.getElementById('ledgerList');el.innerHTML='';const rows=[...S.txns].reverse();if(!rows.length){el.innerHTML='<div class="empty">No transactions</div>';return;}rows.forEach(t=>txRow(t,el));}

/* select/clear all */
document.getElementById('btnSelAll').addEventListener('click',()=>{document.querySelectorAll('.att-check').forEach(c=>c.checked=true);updateSum();});
document.getElementById('btnClrAll').addEventListener('click',()=>{document.querySelectorAll('.att-check').forEach(c=>c.checked=false);updateSum();});
document.getElementById('fixedSavings').addEventListener('input',updateSum);
document.getElementById('markAllHint').addEventListener('click',()=>{document.querySelectorAll('.att-check').forEach(c=>c.checked=true);updateSum();});

/* Save meeting */
document.getElementById('btnSaveMeeting').addEventListener('click',async()=>{
  const date=document.getElementById('meetingDate').value;
  const amt=parseInt(document.getElementById('fixedSavings').value,10)||200;
  if(!date){toast('Select a meeting date','warn');return;}
  const att=Array.from(document.querySelectorAll('.att-check:checked')).map(c=>c.dataset.id);
  if(!att.length){toast('Mark at least one member present','warn');return;}
  const newT=[];
  for(const mid of att){
    const t={id:uid(),date,member_id:mid,type:'SAVINGS_DEPOSIT',amount:amt,
      status:S.online?'PAID':'OFFLINE_QUEUED',note:'Meeting savings — '+date,ref_id:null,receipt_hash:S.imgHash||null};
    newT.push(t);
    const m=S.members.find(x=>x.id===mid);if(m)m.savings+=amt;
  }
  document.querySelectorAll('.lrr-in').forEach(inp=>{
    const mid=inp.dataset.id,tot=parseInt(inp.value,10)||0,out=parseInt(inp.dataset.out,10);
    if(!tot)return;
    const{principal:p,interest:i}=lsplit(tot,out);
    const m=S.members.find(x=>x.id===mid);
    if(p>0)newT.push({id:uid(),date,member_id:mid,type:'LOAN_REPAYMENT_PRINCIPAL',amount:p,status:S.online?'PAID':'OFFLINE_QUEUED',note:'Principal — '+date,ref_id:m?.loan_id??null});
    if(i>0)newT.push({id:uid(),date,member_id:mid,type:'LOAN_REPAYMENT_INTEREST',amount:i,status:S.online?'PAID':'OFFLINE_QUEUED',note:'Interest 1.5% — '+date,ref_id:m?.loan_id??null});
    if(m)m.loan_outstanding=Math.max(0,out-p);
  });
  S.txns.push(...newT);await buildChain(S.txns);
  for(const t of newT)await persist(t);
  S.imgHash=null;document.getElementById('receiptWrap').classList.add('hidden');document.getElementById('receiptFile').value='';
  toast('Meeting saved — '+newT.length+' entries'+(S.online?'':' (queued)'),'ok');
  renderRepayList();updateSum();populateSels();
});

/* Loan submit */
document.getElementById('btnLoanSubmit').addEventListener('click',async()=>{
  const mid=document.getElementById('loanMember').value;
  const amount=parseInt(document.getElementById('loanAmt').value,10);
  const purpose=document.getElementById('loanPurpose').value.trim();
  if(!mid){toast('Select a member','warn');return;}
  if(!amount||amount<100){toast('Enter amount (min '+R+'100)','warn');return;}
  if(!purpose){toast('Enter purpose','warn');return;}
  const t={id:uid(),date:today(),member_id:mid,type:'LOAN_REQUEST',amount,status:'PENDING_APPROVAL',note:'Loan request: '+purpose,ref_id:uid('loan')};
  S.txns.push(t);await buildChain(S.txns);await persist(t);
  document.getElementById('loanAmt').value='';document.getElementById('loanPurpose').value='';
  toast('Loan submitted — awaiting President approval','info');
});

/* Reversal */
document.getElementById('btnRevSubmit').addEventListener('click',async()=>{
  const origId=document.getElementById('revTxnId').value.trim();
  const amount=parseInt(document.getElementById('revAmt').value,10);
  const reason=document.getElementById('revReason').value.trim();
  if(!origId){toast('Enter original Transaction ID','warn');return;}
  if(!amount||amount<=0){toast('Enter valid amount','warn');return;}
  if(!reason){toast('Reason is mandatory','warn');return;}
  const orig=S.txns.find(x=>x.id===origId);
  if(!orig){toast('Transaction '+origId+' not found','err');return;}
  const t={id:uid(),date:today(),member_id:orig.member_id,type:'REVERSAL_ADJUSTMENT',amount:-Math.abs(amount),status:'REVERSAL',note:'REVERSAL of '+origId+': '+reason,ref_id:origId};
  S.txns.push(t);await buildChain(S.txns);await persist(t);
  document.getElementById('revTxnId').value='';document.getElementById('revAmt').value='';document.getElementById('revReason').value='';
  toast('Reversal posted for '+origId,'ok');renderView();
});

/* Camera */
document.getElementById('receiptFile').addEventListener('change',async e=>{
  const file=e.target.files?.[0];if(!file)return;
  const reader=new FileReader();
  reader.onload=async ev=>{
    document.getElementById('receiptImg').src=ev.target.result;
    document.getElementById('receiptWrap').classList.remove('hidden');
    const hash=await sha256b(await file.arrayBuffer());
    S.imgHash=hash;document.getElementById('receiptHash').textContent=hash;
    document.getElementById('camLabel').innerHTML='<svg viewBox="0 0 24 24" style="width:17px;height:17px;stroke:currentColor;fill:none;stroke-width:2"><polyline points="20 6 9 17 4 12"/></svg><span>'+file.name+' — hash ready</span>';
  };
  reader.readAsDataURL(file);
});

/* ── Member view ──────────────────────────────────────────── */
function renderMem(){
  const mid=S.memberId,m=S.members.find(x=>x.id===mid);if(!m)return;
  document.getElementById('memName').textContent=mn(m);
  document.getElementById('memAv').textContent=mn(m).charAt(0).toUpperCase();
  let sav=0,loan=0;
  S.txns.filter(t=>t.member_id===mid).forEach(t=>{
    if(t.type==='SAVINGS_DEPOSIT')sav+=t.amount;
    if(t.type==='REVERSAL_ADJUSTMENT'){const ref=S.txns.find(x=>x.id===t.ref_id);if(ref?.type==='SAVINGS_DEPOSIT')sav+=t.amount;}
    if(t.type==='LOAN_DISBURSAL')loan+=t.amount;
    if(t.type==='LOAN_REPAYMENT_PRINCIPAL')loan-=t.amount;
  });
  document.getElementById('balSav').textContent=fmtInr(Math.max(0,sav));
  document.getElementById('balLoan').textContent=fmtInr(Math.max(0,loan));
  const list=document.getElementById('passbookList');list.innerHTML='';
  const rows=[...S.txns.filter(t=>t.member_id===mid)].reverse();
  if(!rows.length){list.innerHTML='<div class="empty">No transactions yet</div>';return;}
  rows.forEach(t=>txRow(t,list));
}
document.getElementById('memberSelect').addEventListener('change',e=>{S.memberId=e.target.value;renderMem();});

/* ── President view ───────────────────────────────────────── */
function renderPres(){
  const ts=S.members.reduce((s,m)=>s+m.savings,0);
  const tl=S.members.reduce((s,m)=>s+m.loan_outstanding,0);
  document.getElementById('pCorpus').textContent=fmtInr(ts+tl);
  document.getElementById('pLoans').textContent=fmtInr(tl);
  document.getElementById('pMembers').textContent=S.members.length;
  document.getElementById('pCash').textContent=fmtInr(Math.max(0,ts-tl));
  const pend=S.txns.filter(t=>t.type==='LOAN_REQUEST'&&t.status==='PENDING_APPROVAL');
  const pl=document.getElementById('pendingList');const np=document.getElementById('noPending');
  pl.innerHTML='';
  if(!pend.length){np.classList.remove('hidden');}else{
    np.classList.add('hidden');
    pend.forEach(t=>{
      const m=S.members.find(x=>x.id===t.member_id),name=m?mn(m):t.member_id;
      const c=document.createElement('div');c.className='ploan';
      c.innerHTML='<div class="pl-info"><div class="pl-name">'+name+'</div>'
        +'<div class="pl-det">'+t.note+' &middot; '+fmtDate(t.date)+'</div>'
        +'<div class="pl-amt">'+fmtInr(t.amount)+'</div>'
        +'<div class="pl-id">'+t.id+'</div></div>'
        +'<div class="pl-btns">'
        +'<button class="btn-sm bsm-g bapprove" data-id="'+t.id+'" data-mem="'+name+'" data-amt="'+t.amount+'" data-pur="'+t.note+'">Approve</button>'
        +'<button class="btn-sm bsm-r breject" data-id="'+t.id+'">Reject</button>'
        +'</div>';
      pl.appendChild(c);
    });
    pl.querySelectorAll('.bapprove').forEach(b=>b.addEventListener('click',()=>openPin({txnId:b.dataset.id,member:b.dataset.mem,amount:+b.dataset.amt,purpose:b.dataset.pur})));
    pl.querySelectorAll('.breject').forEach(b=>b.addEventListener('click',()=>confirmDlg(
      S.lang==='kn'?'ಸಾಲ ತಿರಸ್ಕರಿಸಿ':'Reject Loan',
      S.lang==='kn'?'ಈ ಸಾಲ ಅರ್ಜಿ ತಿರಸ್ಕರಿಸಲು ಖಚಿತಪಡಿಸಿ':'Confirm rejection of this loan request?',
      async()=>{const t=S.txns.find(x=>x.id===b.dataset.id);if(t){t.status='REVERSAL';await dbPut('txns',t);}toast('Loan rejected','info');renderPres();}
    )));
  }
  const al=document.getElementById('allTxList');al.innerHTML='';
  const rows=[...S.txns].reverse();
  if(!rows.length){al.innerHTML='<div class="empty">No transactions</div>';return;}
  rows.forEach(t=>txRow(t,al));
}

/* ── PIN modal ────────────────────────────────────────────── */
const PIN='1234';let pinEntry='',pinData=null;
function openPin(data){
  pinData=data;pinEntry='';
  document.getElementById('pinMem').textContent=data.member;
  document.getElementById('pinAmt').textContent=fmtInr(data.amount);
  document.getElementById('pinPur').textContent=data.purpose;
  document.getElementById('pinErr').classList.add('hidden');
  updateDots();buildPad();
  document.getElementById('pinModal').classList.remove('hidden');
}
function buildPad(){
  const p=document.getElementById('pinPad');if(p.children.length)return;
  ['1','2','3','4','5','6','7','8','9','','0','<'].forEach(k=>{
    const b=document.createElement('button');
    b.className='pkey'+(k==='<'?' del':k===''?' spc':'');
    b.textContent=k==='<'?'\u232B':k;
    b.addEventListener('click',()=>hPin(k));
    p.appendChild(b);
  });
}
function hPin(k){if(k==='<')pinEntry=pinEntry.slice(0,-1);else if(k!==''&&pinEntry.length<4)pinEntry+=k;updateDots();if(pinEntry.length===4)setTimeout(chkPin,120);}
function updateDots(){document.querySelectorAll('.pdot').forEach((d,i)=>d.classList.toggle('on',i<pinEntry.length));}
async function chkPin(){
  if(pinEntry===PIN){document.getElementById('pinModal').classList.add('hidden');await approveLoan(pinData);pinData=null;pinEntry='';}
  else{document.getElementById('pinErr').classList.remove('hidden');pinEntry='';updateDots();}
}
document.getElementById('pinCancel').addEventListener('click',()=>{document.getElementById('pinModal').classList.add('hidden');pinEntry='';pinData=null;});
async function approveLoan(data){
  const req=S.txns.find(t=>t.id===data.txnId);if(req){req.status='APPROVED';await dbPut('txns',req);}
  const lid=uid('loan'),m=S.members.find(x=>x.id===req?.member_id);
  const t={id:uid(),date:today(),member_id:req?.member_id??m?.id,type:'LOAN_DISBURSAL',amount:data.amount,status:'APPROVED',note:'Approved: '+data.purpose,ref_id:lid};
  S.txns.push(t);await buildChain(S.txns);await persist(t);
  if(m){m.loan_outstanding=(m.loan_outstanding||0)+data.amount;m.loan_id=lid;}
  toast(fmtInr(data.amount)+' approved for '+data.member,'ok');
  renderPres();renderRepayList();
}

/* ── Verify ───────────────────────────────────────────────── */
async function runVerify(elId){
  const el=document.getElementById(elId);
  el.textContent='Verifying chain...';el.className='vbg vb-wait';el.classList.remove('hidden');
  const{ok,bad,total}=await verifyChain();
  el.textContent=ok?'Chain Verified — '+total+' transactions, 0 tampering':'WARNING: '+bad+' tampered transaction(s) in '+total;
  el.className='vbg '+(ok?'vb-ok':'vb-err');
}
document.getElementById('btnVerify').addEventListener('click',()=>runVerify('verifyRes'));
document.getElementById('btnVerifyAudit').addEventListener('click',()=>runVerify('verifyResAudit'));
document.getElementById('btnVerifyPres').addEventListener('click',()=>runVerify('verifyResPres'));

/* ── Report ───────────────────────────────────────────────── */
async function openReport(){
  const now=new Date();
  document.getElementById('rptPeriod').textContent=now.toLocaleDateString('en-IN',{month:'long',year:'numeric'});
  document.getElementById('rptGen').textContent='Generated: '+now.toLocaleString('en-IN');
  const ts=S.members.reduce((s,m)=>s+m.savings,0);
  const tl=S.members.reduce((s,m)=>s+m.loan_outstanding,0);
  document.getElementById('rCorpus').textContent=fmtInr(ts+tl);
  document.getElementById('rLoans').textContent=fmtInr(tl);
  document.getElementById('rSavings').textContent=fmtInr(ts);
  document.getElementById('rCash').textContent=fmtInr(Math.max(0,ts-tl));
  const tb=document.getElementById('rptTbl');tb.innerHTML='';
  S.members.forEach(m=>{const tr=document.createElement('tr');tr.innerHTML='<td>'+mn(m)+'</td><td style="color:var(--g7)">'+fmtInr(m.savings)+'</td><td style="color:var(--g6)">'+(m.loan_outstanding?fmtInr(m.loan_outstanding):'—')+'</td>';tb.appendChild(tr);});
  const ds=['Jagruti Mahila Sangha',now.toISOString().slice(0,7),'corpus:'+(ts+tl),'sav:'+ts,'loans:'+tl,S.members.map(m=>m.id+':'+m.savings+':'+m.loan_outstanding).join(','),S.txns.at(-1)?.hash??'genesis'].join('|');
  document.getElementById('docHash').textContent=await sha256s(ds);
  document.getElementById('rptModal').classList.remove('hidden');
}
['btnGenReport','btnGenReportPres'].forEach(id=>document.getElementById(id).addEventListener('click',openReport));
document.getElementById('btnRptClose').addEventListener('click',()=>document.getElementById('rptModal').classList.add('hidden'));
document.getElementById('btnPrint').addEventListener('click',()=>window.print());

/* ── Transaction row (shared) ─────────────────────────────── */
function txRow(t,container){
  const m=S.members.find(x=>x.id===t.member_id);
  const lbl=(LABELS[S.lang]??LABELS.en)[t.type]??t.type;
  const ico=IC[t.type]??IC.SAVINGS_DEPOSIT;
  const isD=t.amount<0||t.type==='LOAN_DISBURSAL';
  const h=t.hash?t.hash.slice(0,22)+'...':'';
  const r=document.createElement('div');r.className='txr';
  r.innerHTML='<div class="tx-ic">'+ico+'</div>'
    +'<div class="tx-mid">'
    +'<div class="tx-t">'+lbl+'</div>'
    +'<div class="tx-m">'+(m?mn(m):t.member_id)+' &middot; '+fmtDate(t.date)+'</div>'
    +(t.note?'<div class="tx-n">'+t.note+'</div>':'')
    +(h?'<div class="tx-h">chain: '+h+'</div>':'')
    +'</div>'
    +'<div class="tx-right">'
    +'<span class="tx-amt '+(isD?'dr':'cr')+'">'+fmtInr(t.amount)+'</span>'
    +mkBdg(t.status)
    +'</div>';
  container.appendChild(r);
}

/* ── Toast ────────────────────────────────────────────────── */
let tmr;
function toast(msg,type){
  const el=document.getElementById('toast');
  el.className='toast t-'+(type||'info');el.textContent=msg;
  clearTimeout(tmr);tmr=setTimeout(()=>el.classList.add('hidden'),3400);
}

/* ── Confirm ──────────────────────────────────────────────── */
function confirmDlg(title,body,onOk){
  document.getElementById('dlgTitle').textContent=title;
  document.getElementById('dlgBody').textContent=body;
  const m=document.getElementById('confirmModal');m.classList.remove('hidden');
  const close=()=>{m.classList.add('hidden');document.getElementById('dlgOk').replaceWith(document.getElementById('dlgOk').cloneNode(true));document.getElementById('dlgCancel').replaceWith(document.getElementById('dlgCancel').cloneNode(true));};
  document.getElementById('dlgOk').addEventListener('click',()=>{close();onOk();},{once:true});
  document.getElementById('dlgCancel').addEventListener('click',close,{once:true});
}

/* ── Boot ─────────────────────────────────────────────────── */
async function boot(){
  DB.db=await openDB();
  S.members=JSON.parse(JSON.stringify(MEMBERS0));
  const ex=await dbAll('txns');
  if(ex.length>0){
    S.txns=ex.sort((a,b)=>a.date.localeCompare(b.date)||a.id.localeCompare(b.id));
  }else{
    const txns=SEED.slice().sort((a,b)=>a.date.localeCompare(b.date)||a.id.localeCompare(b.id));
    await buildChain(txns);for(const t of txns)await dbPut('txns',t);S.txns=txns;
  }
  S.queue=(await dbAll('queue')).map(x=>x.id);
  /* derive live balances */
  S.members.forEach(m=>{
    let sav=0,loan=0;
    S.txns.filter(t=>t.member_id===m.id).forEach(t=>{
      if(t.type==='SAVINGS_DEPOSIT')sav+=t.amount;
      if(t.type==='REVERSAL_ADJUSTMENT'){const ref=S.txns.find(x=>x.id===t.ref_id);if(ref?.type==='SAVINGS_DEPOSIT')sav+=t.amount;}
      if(t.type==='LOAN_DISBURSAL')loan+=t.amount;
      if(t.type==='LOAN_REPAYMENT_PRINCIPAL')loan-=t.amount;
    });
    m.savings=Math.max(0,sav);m.loan_outstanding=Math.max(0,loan);
  });
  populateSels();
  document.getElementById('memHdrRow').classList.add('hidden');
  switchRole('secretary');
  updateStatus();applyLang();
  if('serviceWorker' in navigator)navigator.serviceWorker.register('/service-worker.js').catch(()=>{});
}

boot();
