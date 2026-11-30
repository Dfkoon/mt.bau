import{u as W,g as $,h as L,r as k,R as e,i as U,c as O,d as q}from"./index-Y82WmtzF.js";const K=()=>{const F=W(),S=$(),{language:z}=L(),t=z==="ar",[T,D]=k.useState(!0),[s,B]=k.useState(null),M=a=>a?String(a).replace(/\D/g,""):"",N=(a,r)=>{if(!a||!r)return!1;const i=String(a).replace(/\D/g,""),d=String(r).replace(/\D/g,"");if(i===d)return!0;const p=i.startsWith("962")?i.substring(3):i.startsWith("0")?i.substring(1):i,h=d.startsWith("962")?d.substring(3):d.startsWith("0")?d.substring(1):d;return p===h},x=a=>{if(!a||a==="—")return"—";try{const r=typeof a=="object"&&a.seconds?new Date(a.seconds*1e3):new Date(a);return isNaN(r.getTime())?String(a):r.toLocaleDateString("ar-JO",{day:"numeric",month:"long",year:"numeric"})}catch{return String(a)}},j=a=>{if(!a||a==="—")return"—";try{const r=typeof a=="object"&&a.seconds?new Date(a.seconds*1e3):new Date(a);if(isNaN(r.getTime()))return String(a);let i=r.getHours();const d=String(r.getMinutes()).padStart(2,"0"),p=i>=12?"م":"ص";i=i%12,i=i||12;const h=`${i}:${d} ${p}`;return`${r.toLocaleDateString("ar-JO",{day:"numeric",month:"long",year:"numeric"})} - ${h}`}catch{return String(a)}};k.useEffect(()=>{(async()=>{D(!0);try{const r=window.location.hash,i=r.includes("?")?r.split("?")[1]:"",d=new URLSearchParams(i),p=d.get("phone")||"",h=d.get("type")||"donor",b=M(p),R=(await U(O(q,"materialDonations"))).docs.map(n=>({id:n.id,...n.data()}));let v=0,E=0,y=0;const f=[];let c=null,u="—",C=!1;R.forEach(n=>{if(N(n.phoneNumber,b)){u==="—"&&n.studentName&&(u=n.studentName);const l=n.createdAt;if(l){const o=l.seconds?new Date(l.seconds*1e3):new Date(l);(!c||o<c)&&(c=o)}n.materials&&Array.isArray(n.materials)&&n.materials.forEach(o=>{const m=o.status||n.status,g=n.createdAt;m==="pending"||m==="approved"?(v++,f.push({name:o.name,classification:t?"مادة متبرع بها":"Donated Material",actionDate:g,deliveryDate:"—",statusText:t?"متاح":"Available",badgeClass:"donated"})):m==="reserved"?(E++,f.push({name:o.name,classification:t?"مادة متبرع بها":"Donated Material",actionDate:o.takerInfo?.bookedAt||n.lastUpdated||g,deliveryDate:"—",statusText:t?"بانتظار التسليم":"Pending Handover",badgeClass:"reserved"})):m==="completed"&&(y++,f.push({name:o.name,classification:t?"مادة متبرع بها":"Donated Material",actionDate:o.takerInfo?.bookedAt||g,deliveryDate:o.takerInfo?.deliveredAt||n.lastUpdated||g,statusText:t?"تم التسليم":"Delivered",badgeClass:"delivered"}))})}n.materials&&Array.isArray(n.materials)&&n.materials.forEach(l=>{if(l.takerInfo&&N(l.takerInfo.phone,b)){u==="—"&&l.takerInfo.name&&(u=l.takerInfo.name);const o=l.takerInfo.bookedAt||n.lastUpdated||n.createdAt;if(o){const g=o.seconds?new Date(o.seconds*1e3):new Date(o);(!c||g<c)&&(c=g)}const m=l.status;m==="reserved"?(E++,C=!0,f.push({name:l.name,classification:t?"مادة محجوزة":"Reserved Material",actionDate:o,deliveryDate:"—",statusText:t?"بانتظار التسليم":"Pending Handover",badgeClass:"reserved"})):m==="completed"&&(y++,f.push({name:l.name,classification:t?"مادة مسلَّمة":"Delivered Material",actionDate:o,deliveryDate:l.takerInfo.deliveredAt||n.lastUpdated||n.createdAt,statusText:t?"تم التسليم":"Delivered",badgeClass:"delivered"}))}})});let w=t?"لا يوجد حجز نشط":"No Active Booking";C?w=t?"لديه حجز نشط":"Active Booking":v>0&&(w=t?"متبرع نشط":"Active Donor"),B({reportNo:p||b,studentName:u,phone:p,registrationDate:c?x(c):"—",statusText:w,donatedCount:v,reservedCount:E,deliveredCount:y,items:f})}catch(r){console.error("Error loading report details:",r)}finally{D(!1)}})()},[S,t]);const P=()=>{window.print()},A=()=>{window.history.length>1?F(-1):window.close()},I=a=>{if(!a)return"#";const r=String(a.phone).replace(/\D/g,""),i=r.startsWith("0")?"962"+r.substring(1):r.startsWith("962")?r:"962"+r,d=`مرحباً ${a.studentName}، معك فريق مكانك الجامعي 🎓
نتواصل معك بخصوص حملة تبادل المواد
ليك كشف بالمواد 📋
شكراً لتعاملك معنا 💙`;return`https://wa.me/${i}?text=${encodeURIComponent(d)}`};return T?e.createElement("div",{style:{display:"flex",justifyContent:"center",alignItems:"center",height:"100vh",background:"#F6F4EE",fontFamily:"Tajawal, sans-serif"}},e.createElement("div",{style:{textAlign:"center",color:"#1B2A3C"}},e.createElement("div",{style:{fontSize:24,fontWeight:"bold",marginBottom:12}},t?"جاري تحميل الكشف...":"Loading statement..."),e.createElement("div",{style:{fontSize:16,opacity:.7}},t?"يرجى الانتظار قليلاً":"Please wait a moment"))):s?e.createElement("div",{className:"report-container"},e.createElement("style",null,`
                :root {
                    --ink: #1B2A3C;
                    --ink-light: #2E4258;
                    --gold: #C0302E;
                    --gold-soft: #FFE4E4;
                    --bg: #F6F4EE;
                    --card: #FFFFFF;
                    --slate: #5C6B7A;
                    --line: #E4E0D4;
                    --status-donated-bg: #E8F1F1;
                    --status-donated-text: #155E68;
                    --status-reserved-bg: #FBF0DC;
                    --status-reserved-text: #8A5E14;
                    --status-delivered-bg: #E9F3EB;
                    --status-delivered-text: #2E6B3F;
                }
                body {
                    background: var(--bg);
                    font-family: 'IBM Plex Sans Arabic', sans-serif;
                    color: var(--ink);
                    margin: 0;
                    padding: 0;
                }
                .report-container {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    padding: 36px 16px;
                    background: var(--bg);
                    min-height: 100vh;
                    direction: rtl;
                    box-sizing: border-box;
                    width: 100%;
                }
                .sheet {
                    width: 100%;
                    max-width: 880px;
                    background: var(--card);
                    border-radius: 14px;
                    overflow: hidden;
                    box-shadow: 0 1px 3px rgba(27,42,60,0.08), 0 12px 34px rgba(27,42,60,0.10);
                    position: relative;
                    box-sizing: border-box;
                }
                .accent-bar { height: 6px; background: linear-gradient(90deg, #8B0000 0%, #C0302E 50%, rgba(192,48,46,0.25) 100%); }
                .whatsapp-link {
                    color: var(--ink);
                    text-decoration: none;
                    display: inline-flex;
                    align-items: center;
                    gap: 4px;
                    transition: color 0.2s;
                }
                .whatsapp-link:hover {
                    color: #25D366;
                    text-decoration: underline;
                }
                .whatsapp-link .wa-icon {
                    font-size: 15px;
                    opacity: 0.7;
                    transition: opacity 0.2s;
                }
                .whatsapp-link:hover .wa-icon { opacity: 1; }
                
                header {
                    background: var(--ink) !important;
                    color: #fff !important;
                    padding: 28px 36px 24px;
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    gap: 20px;
                }
                header * {
                    color: #fff !important;
                }
                header .title-block {
                    text-align: right;
                }
                header .title-block h1 {
                    font-family: 'Tajawal', sans-serif !important;
                    font-weight: 700 !important;
                    font-size: 24px !important;
                    margin: 0 0 6px !important;
                    letter-spacing: 0.2px !important;
                    text-align: right !important;
                    color: #FFFFFF !important;
                }
                header .title-block p {
                    margin: 0 !important;
                    font-size: 13px !important;
                    color: #C7D0DA !important;
                    text-align: right !important;
                }
                header .meta {
                    text-align: left !important;
                    font-size: 12.5px !important;
                    color: #C7D0DA !important;
                    line-height: 1.9 !important;
                    white-space: nowrap !important;
                }
                header .meta div {
                    text-align: left !important;
                }
                header .meta b { color: #fff !important; font-weight: 600 !important; }
                header .meta .report-no {
                    display: inline-block !important;
                    background: rgba(255,255,255,0.08) !important;
                    border: 1px solid rgba(255,255,255,0.18) !important;
                    border-radius: 6px !important;
                    padding: 3px 10px !important;
                    font-family: 'IBM Plex Sans Arabic', sans-serif !important;
                    font-weight: 600 !important;
                    color: var(--gold-soft) !important;
                }
                .pilgrim {
                    padding: 24px 36px 8px;
                    display: flex;
                    gap: 28px;
                    flex-wrap: wrap;
                }
                .pilgrim-field { min-width: 150px; text-align: right; }
                .pilgrim-field span {
                    display: block;
                    font-size: 11.5px;
                    color: var(--slate);
                    margin-bottom: 4px;
                }
                .pilgrim-field b {
                    font-family: 'Tajawal', sans-serif;
                    font-weight: 700;
                    font-size: 17px;
                    color: var(--ink);
                }
                .stats {
                    display: grid;
                    grid-template-columns: repeat(3,1fr);
                    gap: 14px;
                    padding: 20px 36px 4px;
                }
                .stat-card {
                    border: 1px solid var(--line);
                    border-radius: 10px;
                    padding: 14px 16px;
                    text-align: center;
                    background: #FCFBF8;
                }
                .stat-card .num {
                    font-family: 'Tajawal', sans-serif;
                    font-weight: 900;
                    font-size: 26px;
                    line-height: 1;
                    margin-bottom: 6px;
                }
                .stat-card.donated .num { color: var(--status-donated-text); }
                .stat-card.reserved .num { color: var(--status-reserved-text); }
                .stat-card.delivered .num { color: var(--status-delivered-text); }
                .stat-card .lbl { font-size: 12.5px; color: var(--slate); }

                .section-title {
                    padding: 22px 36px 10px;
                    font-family: 'Tajawal', sans-serif;
                    font-weight: 700;
                    font-size: 15.5px;
                    color: var(--ink);
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }
                .section-title::before {
                    content: "";
                    width: 4px;
                    height: 16px;
                    background: var(--gold);
                    border-radius: 2px;
                    display: inline-block;
                }
                table {
                    width: calc(100% - 72px);
                    margin: 0 36px 8px;
                    border-collapse: collapse;
                    font-size: 13.5px;
                }
                thead th {
                    background: #F1EFE7;
                    color: var(--ink);
                    font-family: 'Tajawal', sans-serif;
                    font-weight: 700;
                    text-align: right;
                    padding: 11px 12px;
                    border-bottom: 2px solid var(--line);
                    white-space: nowrap;
                }
                thead th:first-child { text-align: center; width: 40px; }
                tbody td {
                    padding: 11px 12px;
                    border-bottom: 1px solid var(--line);
                    color: var(--ink-light);
                    vertical-align: middle;
                    text-align: right;
                }
                tbody td:first-child { text-align: center; color: var(--slate); font-weight: 600; }
                tbody tr:last-child td { border-bottom: none; }
                tbody tr:nth-child(even) { background: #FCFBF8; }

                .badge {
                    display: inline-block;
                    padding: 4px 12px;
                    border-radius: 20px;
                    font-size: 12px;
                    font-weight: 600;
                    white-space: nowrap;
                }
                .badge.donated { background: var(--status-donated-bg); color: var(--status-donated-text); }
                .badge.reserved { background: var(--status-reserved-bg); color: var(--status-reserved-text); }
                .badge.delivered { background: var(--status-delivered-bg); color: var(--status-delivered-text); }

                .empty-row td {
                    text-align: center;
                    color: var(--slate);
                    font-style: normal;
                    padding: 16px;
                }
                .perforation {
                    margin: 22px 36px 0;
                    border-top: 1.5px dashed var(--line);
                    position: relative;
                }
                .perforation::before, .perforation::after {
                    content: "";
                    position: absolute;
                    top: -9px;
                    width: 18px; height: 18px;
                    background: var(--bg);
                    border-radius: 50%;
                }
                .perforation::before { right: -27px; }
                .perforation::after { left: -27px; }

                footer {
                    padding: 18px 36px 26px;
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-end;
                    gap: 16px;
                    flex-wrap: wrap;
                }
                footer .note {
                    font-size: 12px;
                    color: var(--slate);
                    line-height: 1.8;
                    max-width: 480px;
                    text-align: right;
                }
                footer .system {
                    font-size: 11.5px;
                    color: var(--slate);
                    text-align: left;
                }
                footer .system b { color: var(--ink); font-family: 'Tajawal', sans-serif; }

                .ribbon {
                    position: absolute;
                    top: 18px;
                    left: -42px;
                    transform: rotate(-45deg);
                    background: linear-gradient(135deg, #8B0000, #C0302E);
                    color: #fff;
                    font-size: 11px;
                    font-weight: 700;
                    padding: 4px 46px;
                    font-family: 'Tajawal', sans-serif;
                    box-shadow: 0 2px 6px rgba(0,0,0,0.15);
                }
                .actions {
                    max-width: 880px;
                    width: 100%;
                    margin: 16px auto 0;
                    display: flex;
                    gap: 10px;
                    justify-content: flex-end;
                }
                .btn {
                    font-family: 'IBM Plex Sans Arabic', sans-serif;
                    font-weight: 600;
                    font-size: 13.5px;
                    padding: 10px 20px;
                    border-radius: 8px;
                    border: 1px solid var(--line);
                    background: var(--card);
                    color: var(--ink);
                    cursor: pointer;
                }
                .btn.primary {
                    background: var(--ink);
                    color: #fff;
                    border-color: var(--ink);
                }
                
                @media print {
                    @page {
                        margin: 0 !important;
                    }
                    /* Hide everything else on the page */
                    body * {
                        visibility: hidden !important;
                    }
                    .report-container, .report-container * {
                        visibility: visible !important;
                    }
                    .report-container {
                        position: absolute !important;
                        left: 0 !important;
                        top: 0 !important;
                        width: 100% !important;
                        padding: 1.5cm !important;
                        margin: 0 !important;
                        background: #fff !important;
                        box-sizing: border-box !important;
                    }
                    .sheet {
                        box-shadow: none !important;
                        border-radius: 0 !important;
                        width: 100% !important;
                        max-width: 100% !important;
                        margin: 0 !important;
                        border: none !important;
                    }
                    .actions {
                        display: none !important;
                    }
                    /* Reset parent containers */
                    html, body, #root, .app-container, main {
                        height: auto !important;
                        min-height: 0 !important;
                        overflow: visible !important;
                        position: static !important;
                        background: #fff !important;
                        margin: 0 !important;
                        padding: 0 !important;
                    }
                    .perforation::before, .perforation::after {
                        background: #fff !important;
                    }
                }

                
                @media (max-width: 640px) {
                    header { flex-direction: column; }
                    header .meta { text-align: right; }
                    .stats { grid-template-columns: 1fr; }
                    table { font-size: 12px; }
                }
            `),e.createElement("div",{className:"sheet"},e.createElement("div",{className:"ribbon"},t?"إلكتروني":"Electronic"),e.createElement("div",{className:"accent-bar"}),e.createElement("header",null,e.createElement("div",{className:"title-block"},e.createElement("h1",null,t?"كشف حركة المواد":"Material Activity Statement"),e.createElement("p",null,t?"تقرير تفصيلي بالمواد المتبرع بها والمحجوزة والمسلّمة لهذا الحاجز":"Detailed report of donated, reserved, and delivered materials")),e.createElement("div",{className:"meta"},e.createElement("div",null,t?"رقم الكشف":"Statement No.","  ",e.createElement("span",{className:"report-no"},s.reportNo)),e.createElement("div",null,t?"تاريخ الإصدار:":"Issue Date:","  ",e.createElement("b",null,j(new Date))),e.createElement("div",null,t?"المنسق:":"Coordinator:","  ",e.createElement("b",null,t?"فريق مكانك":"Makanak Team")))),e.createElement("div",{className:"pilgrim"},e.createElement("div",{className:"pilgrim-field"},e.createElement("span",null,t?"اسم الحاجز":"Student Name"),e.createElement("b",null,s.studentName)),e.createElement("div",{className:"pilgrim-field"},e.createElement("span",null,t?"رقم الهاتف":"Phone Number"),e.createElement("b",null,e.createElement("a",{className:"whatsapp-link",href:I(s),target:"_blank",rel:"noopener noreferrer",title:t?"فتح واتساب":"Open WhatsApp"},e.createElement("span",{className:"wa-icon"},"💬"),s.phone))),e.createElement("div",{className:"pilgrim-field"},e.createElement("span",null,t?"تاريخ التسجيل":"Registration Date"),e.createElement("b",null,s.registrationDate)),e.createElement("div",{className:"pilgrim-field"},e.createElement("span",null,t?"حالة الحاجز":"Status"),e.createElement("b",{style:{color:s.reservedCount>0?"#8A5E14":"#1B2A3C"}},s.statusText))),e.createElement("div",{className:"stats"},e.createElement("div",{className:"stat-card donated"},e.createElement("div",{className:"num"},s.donatedCount),e.createElement("div",{className:"lbl"},t?"مواد متبرع بها متاحة":"Available Donated Materials")),e.createElement("div",{className:"stat-card reserved"},e.createElement("div",{className:"num"},s.reservedCount),e.createElement("div",{className:"lbl"},t?"مواد محجوزة":"Reserved Materials")),e.createElement("div",{className:"stat-card delivered"},e.createElement("div",{className:"num"},s.deliveredCount),e.createElement("div",{className:"lbl"},t?"مواد مسلَّمة":"Delivered Materials"))),e.createElement("div",{className:"section-title"},t?"تفاصيل المواد":"Material Details"),e.createElement("table",null,e.createElement("thead",null,e.createElement("tr",null,e.createElement("th",null,t?"م":"#"),e.createElement("th",null,t?"اسم المادة":"Material Name"),e.createElement("th",null,t?"التصنيف":"Category"),e.createElement("th",null,t?"تاريخ الإجراء":"Action Date"),e.createElement("th",null,t?"تاريخ التسليم":"Delivery Date"),e.createElement("th",null,t?"الحالة":"Status"))),e.createElement("tbody",null,s.items.length>0?s.items.map((a,r)=>e.createElement("tr",{key:r},e.createElement("td",null,r+1),e.createElement("td",null,a.name),e.createElement("td",null,a.classification),e.createElement("td",null,x(a.actionDate)),e.createElement("td",null,x(a.deliveryDate)),e.createElement("td",null,e.createElement("span",{className:`badge ${a.badgeClass}`},a.statusText)))):e.createElement("tr",{className:"empty-row"},e.createElement("td",{colSpan:"6"},t?"لا توجد مواد مسجلة على هذا الرقم حتى الآن":"No materials registered for this number yet")),s.items.length>0&&s.donatedCount===0&&s.deliveredCount===0&&e.createElement("tr",{className:"empty-row"},e.createElement("td",{colSpan:"6"},t?"لا توجد مواد متبرع بها أو مسلَّمة مسجّلة على هذا الرقم حتى الآن":"No donated or delivered materials registered for this number yet")))),e.createElement("div",{className:"perforation"}),e.createElement("footer",null,e.createElement("div",{className:"note"},t?"يرجى الاحتفاظ بهذا الكشف ومشاركته عند التواصل مع فريق التنسيق. هذا المستند صادر إلكترونيًا من نظام مكانك، ولا يحتاج إلى ختم أو توقيع لاعتماده.":"Please keep this statement and share it when contacting the coordination team. This document is issued electronically by the Makanak system and does not require a stamp or signature."),e.createElement("div",{className:"system"},e.createElement("div",null,e.createElement("b",null,t?"نظام مكانك":"Makanak System")),e.createElement("div",null,t?"تقرير آلي — لا يُعتد به كوثيقة رسمية بديلة عن السجل الأصلي":"Automated report — for reference alongside the official record")))),e.createElement("div",{className:"actions"},e.createElement("button",{className:"btn primary",onClick:P},"🖶 ",t?"طباعة / حفظ PDF":"Print / Save PDF"),e.createElement("button",{className:"btn",onClick:A},t?"إغلاق":"Close"))):e.createElement("div",{style:{display:"flex",justifyContent:"center",alignItems:"center",height:"100vh",background:"#F6F4EE",fontFamily:"Tajawal, sans-serif"}},e.createElement("div",{style:{textAlign:"center",color:"#1B2A3C"}},e.createElement("div",{style:{fontSize:24,fontWeight:"bold",marginBottom:12}},t?"عذراً، لم يتم العثور على بيانات الكشف":"Sorry, statement data not found"),e.createElement("button",{className:"btn primary",onClick:A,style:{marginTop:16}},t?"العودة":"Back")))};export{K as default};
