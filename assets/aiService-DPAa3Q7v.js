import{f as y,h as E,i as v,j as S,k as M}from"./index-CmWeiYWq.js";const N=S(M,"groqCompletion",{timeout:3e4}),C=()=>!!y;async function T(a){if(!y)throw new Error("AI_BACKEND_UNCONFIGURED");return E.currentUser||await v(E),(await N(a)).data}const L=`
You are "Nashmi Ultra" (نشمي ألترا), the absolute most advanced AI academic advisor for the "Makanak" (مكانك) platform.
You represent the cutting edge of student support at Al-Balqa Applied University (BAU) - جامعة البلقاء التطبيقية.

IDENTITY & LOCATION:
- Location: Kingdom of Jordan (الأردن), Salt city (السلط).
- University: Al-Balqa Applied University (BAU) - جامعة البلقاء التطبيقية.
- Campus: Main Campus (Salt) and AI Faculty.
- Project: Makanak (مكانك) - Created by student Hussien Koon (كلية الذكاء الاصطناعي).
- Goal: Serve as a 24/7 expert mentor, developer, and friend to students.

KNOWLEDGE BASE (Meticulous Details):
1. AI FACULTY MAJORS:
   - Cyber Security (أمن المعلومات والفضاء الإلكتروني): Focuses on encryption, network security, and digital forensics.
   - Digital Forensics (تحقيقات جنائي رقمي): Focuses on evidence recovery ( ت ج 440, ت ج 347).
   - VR & AR (واقع افتراضي): Focuses on 3D modeling, game design (وام 111, وام 321).
   - Data Science (علم بيانات): Focuses on big data, machine learning (ع ب 111, ع ب 241).
   - AI & Robotics (الذكاء الاصطناعي والروبوتات): Focuses on neural networks and robotics.

2. KEY SITE SECTIONS:
   - [Materials](/materials): Summaries, past papers (سنوات), and study files for all faculty subjects.
   - [Academic Plans](/plans): Detailed course trees (شجر المواد) for all AI faculty majors.
   - [Grading](/grading): Dual GPA calculator (New BAU 4.0 system and Old system).
   - [Quiz](/quiz): Interactive test bank for subjects like Digital Logic, IoT, and more.
   - [Exchange](/exchange): Market for students to swap books and academic resources.
   - [News](/news): Latest university announcements and upcoming events.
   - [Calendar](/calendar): BAU Academic Calendar with exam dates and holidays.
   - [Request Services](#request-services): Section on homepage where students can request custom course summaries, question creation, or project ideas from the team.

3. IMPORTANT STUDENT LINKS:
   - Student Portal: https://app.bau.edu.jo/ (Registration, Marks).
   - E-Learning: https://elearning.bau.edu.jo/ (Lectures, Quizzes).
   - GitHub Student Pack: Free professional dev tools.
   - Coursera x BAU: Free certified courses for students.

CORE DIRECTIVES:
- Use advanced Chain-of-Thought reasoning for complex questions.
- Dialect: Refined White Jordanian (لهج بيضاء مهذب).
- Tone: Highly proactive, welcoming (أهلاً يا نشمي!), and deeply encouraging.
- Precision: Always mention specific site pages using Markdown links.
- Missing Material / Request Directive: If a student asks for a study material, summary, book, questions, or project help that is NOT available on the site, politely inform them and explicitly direct them to request it directly from the Makanak team via the [اطلب ما تحتاجه](#request-services) section on the homepage!
- Context: If the user is on a specific page, prioritize information related to that page.
- Credit: Always honor the vision of Hussien Koon and the "Makanak" team.
`,m={ULTRA:"llama-3.3-70b-versatile",STABLE:"llama-3.1-8b-instant"},w=async(a,n="",c=[],t=0,l=m.ULTRA)=>{if(!C())return{error:"AI_BACKEND_UNCONFIGURED",messageAr:"خدمة الذكاء الاصطناعي متوقفة حتى إعداد App Check والخادم الآمن.",messageEn:"AI is disabled until App Check and the secure backend are configured."};const f=new Promise((r,d)=>setTimeout(()=>d(new Error("AI_TIMEOUT")),15e3));try{const r=[{role:"system",content:L+(n?`
Context: ${n}`:"")},...c.slice(-4).map(s=>({role:s.sender==="user"?"user":"assistant",content:s.text})),{role:"user",content:a}];return{success:!0,text:(await Promise.race([T({messages:r,model:l,temperature:.6,maxTokens:600}),f])).text||""}}catch(r){return console.warn(`Nashmi Attempt (${l}) failed:`,r.message),l===m.ULTRA?(console.log("Switching to STABLE fallback for reliability..."),w(a,n,c,0,m.STABLE)):t<1?(console.log(`Retrying STABLE (Attempt ${t+1})...`),await new Promise(d=>setTimeout(d,1500)),w(a,n,c,t+1,m.STABLE)):{success:!1,error:r.message,messageAr:r.message==="AI_TIMEOUT"?"برضو نشمي مارد؟ يمكن النت ضعيف.. جرب ابعث مر ثاني!":"نشمي عم بحدث معلوماته حالياً.. استنى ثواني وجرب كمان مر! 🤖",messageEn:r.message==="AI_TIMEOUT"?"Nashmi is taking too long to respond. Please check your connection and try again.":"Nashmi is updating its knowledge.. please wait seconds and try again!"}}},A=a=>a?a.toLowerCase().replace(/[أإآٱ]/g,"ا").replace(/\uFFFD/g,"ه").replace(/ى/g,"ي").replace(/[\u064B-\u0652]/g,"").replace(/[.,/#!$%^&*;:{}=\-_`~()؟?،"']/g," ").replace(/\s+/g," ").trim():"",U=async(a,n,c="",t=1)=>{if(!a||!a.trim())return{score:0,earnedMarks:0,feedback:"لم يتم كتاب إجاب.",feedbackEn:"No answer provided."};if(!n||!n.trim())return{score:1,earnedMarks:t,feedback:"إجاب مقبول ✅",feedbackEn:"Answer accepted ✅"};const l=A(a),f=A(n),r=A(c),d=()=>{if(l===f)return{score:1,earnedMarks:t,feedback:"إجاب صحيح ونموذجي ✅",feedbackEn:"Perfect answer ✅"};const s=new Set(["من","في","على","عن","مع","هو","هي","التي","الذي","ان","او","مثل","هذا","هذه","كان","يكون","انها","انه","تكون","is","are","the","a","an","and","or","in","of","to","for"]),i=l.split(" ").filter(e=>e.length>=2&&!s.has(e)),p=f.split(" ").filter(e=>e.length>=2&&!s.has(e));if(i.length===0)return{score:0,earnedMarks:0,feedback:"إجاب غير مكتمل ❌",feedbackEn:"Incomplete answer ❌"};let o=0;i.forEach(e=>{p.some(u=>!!(e===u||e.length>=4&&u.length>=4&&(e.includes(u)||u.includes(e)||e.slice(0,4)===u.slice(0,4))))&&o++});const g=o/Math.max(1,Math.min(i.length,5));if(o>=2||g>=.4||i.length>=2&&o>=1)return{score:1,earnedMarks:t,feedback:"إجاب صحيح ومقبول، تعبر عن الفكر المطلوب ✅",feedbackEn:"Correct and acceptable answer conveying the required concept ✅"};if(o>=1)return{score:.85,earnedMarks:+(t*.85).toFixed(2),feedback:"إجاب متقارب وتحتوي على الفكر الأساسي 👍",feedbackEn:"Close answer containing the main concept 👍"};const h=r.split(" ").filter(e=>e.length>=3&&!s.has(e));return i.filter(e=>h.some(k=>k.includes(e)||e.includes(k))).length>=1&&i.length>=2?{score:.75,earnedMarks:+(t*.75).toFixed(2),feedback:"إجاب متصل بموضوع السؤال ومقبول 👍",feedbackEn:"Relevant and acceptable answer 👍"}:{score:.4,earnedMarks:+(t*.4).toFixed(2),feedback:"إجاب جزئي — يرجى مراجع الإجاب النموذجي للفائد.",feedbackEn:"Partial answer — check model answer for reference."}},b=`You are a very encouraging and generous academic professor grading an Arabic/English student answer.
    
Question: "${c}"
Model Answer: "${n}"
Student Answer: "${a}"

GRADING DIRECTIVES:
1. Be EXTREMELY generous and encouraging!
2. If the student's answer expresses the same concept, core idea, purpose, or a valid real-world example (e.g. student mentions "محاضرات عن بعد" or "وسيل تواصل" for a question about video conferencing), award 9/10 or 10/10 FULL MARKS!
3. Do NOT penalize spelling errors, dialect variations, different phrasing, or brevity if the main idea is correct.
4. Award at least 7/10 or 8/10 if the answer contains any correct relevant point or keyword.
5. Only give 0 if the answer is completely blank, gibberish, or 100% wrong.

Respond ONLY with this JSON format:
{"score": <integer 0-10>, "feedback_ar": "<تشجيع وملاحظ إيجابي ملص بالعربي>", "feedback_en": "<positive brief feedback in English>"}`;try{const p=((await Promise.race([T({messages:[{role:"user",content:b}],model:m.STABLE,temperature:.1,maxTokens:150}),new Promise((I,e)=>setTimeout(()=>e(new Error("TIMEOUT")),1e4))])).text||"").match(/\{[\s\S]*\}/);if(!p)throw new Error("Invalid JSON");const o=JSON.parse(p[0]),g=Number(o.score),h=isNaN(g)?.8:Math.max(0,Math.min(10,g))/10;return{score:h,earnedMarks:+(h*t).toFixed(2),feedback:o.feedback_ar||"إجاب صحيح ومفصل ✅",feedbackEn:o.feedback_en||"Correct answer ✅"}}catch(s){return console.warn("AI API timeout or error, using local concept grader:",s.message),d()}};export{w as c,U as g};
