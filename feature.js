/* Your floor: the couple's letters painted on a photo of the venue's real dance floor, in perspective, by day or under evening light. */
window.FEATURE = (() => {
 const T = { script: ['Script', 'خط حر'], classic: ['Classic', 'كلاسيك'], kufi: ['Arabic', 'عربي'] }, I = { green: ['Forest', 'أخضر', '#3b4a44'], rose: ['Rose', 'وردي', '#b46b72'], gold: ['Gold', 'ذهبي', '#a67c32'] };
 const O = { wedding: ['Wedding', 'زفاف'], katb: ['Katb kitab', 'كتب كتاب'], engage: ['Engagement', 'خطوبة'], henna: ['Henna', 'حنة'] };
 const st = { a: '', b: '', f: 'script', ink: 'green', sky: 'day', occ: 'wedding', guests: 200 };
 const let_ = k => { const ar = k.st.f === 'kufi', d = ar ? ['م', 'ع'] : ['M', 'A'], g = (s, i) => { s = s.trim(); return s ? (ar ? s[0] : s[0].toUpperCase()) : d[i]; }; return ar ? `${g(k.st.a, 0)} و ${g(k.st.b, 1)}` : `${g(k.st.a, 0)} & ${g(k.st.b, 1)}`; };
 return KIT.feat({
  st, head: [['Your floor', 'أرضيتكما'], ['Two letters. <em>One dance.</em>', 'حرفان <em>ورقصة واحدة.</em>'], ['This is our real dance floor. Write your names and see it the way your guests will.', 'هذه أرضية الرقص الحقيقية لدينا. اكتبا اسميكما وشاهداها كما سيراها ضيوفكما.']],
  html: k => `<div class="gv-s k-st" id="gvS"><img src="media/floor.jpg" alt="${k.tx(['The dance floor and stage at The Garden', 'أرضية الرقص والمسرح في ذا جاردن'])}"><div class="gv-p"><b id="gvL" dir="auto"></b></div><div class="gv-n"></div></div>
   <div class="k-g eq gv-g"><div class="k-card"><div class="k-2"><label><span>${k.tx(['Her name', 'اسم العروس'])}</span><input id="gvA" value="${k.st.a}"></label><label><span>${k.tx(['His name', 'اسم العريس'])}</span><input id="gvB" value="${k.st.b}"></label></div>${k.lab(['Lettering', 'نوع الخط'])}${k.seg('f', Object.entries(T))}${k.lab(['Colour', 'اللون'])}${k.sw('ink', Object.entries(I).map(([a, b]) => [a, b, b[2]]))}${k.lab(['Light', 'الإضاءة'])}${k.seg('sky', [['day', ['Afternoon', 'العصر']], ['eve', ['Evening', 'المساء']]])}</div>
   <div class="k-card">${k.lab(['Occasion', 'المناسبة'])}${k.seg('occ', Object.entries(O))}<div class="k-row"><span>${k.tx(['Guests', 'الضيوف'])}</span>${k.num('guests', 40, 600, 20)}</div>${k.form({ day: ['Your date', 'التاريخ'], def: 120, btn: ['Is this date free?', 'هل هذا التاريخ متاح؟'] })}</div></div>`,
  draw: k => { const e = k.$('#gvL'); e.textContent = let_(k); e.className = 'f-' + k.st.f; e.style.color = I[k.st.ink][2]; k.$('#gvS').classList.toggle('eve', k.st.sky === 'eve'); },
  bind: k => { k.$('#gvA').oninput = e => { k.st.a = e.target.value; k.draw(); }; k.$('#gvB').oninput = e => { k.st.b = e.target.value; k.draw(); }; },
  rec: k => ({ services: [k.st.occ], guests: k.st.guests, couple: [k.st.a, k.st.b].filter(Boolean).join(' & '), floor: let_(k) }),
  msg: k => k.tx([`${O[k.st.occ][0]}, ${k.st.guests} guests, dance floor letters: ${let_(k)}`, `${O[k.st.occ][1]}، ${k.st.guests} ضيف، حروف الأرضية: ${let_(k)}`])
 });
})();
