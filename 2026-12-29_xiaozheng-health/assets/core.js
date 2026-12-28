/* Questionnaire definitions + scoring + fertility estimate. Runs in the browser and in node (tests).
   en = original item, kept beside every translated scored item so the wording can be checked. */
(function(root){
const O=(...a)=>a.map(([t,v,en])=>({t,v,en}));
const urg=O(['完全沒有',0,'Not at all'],['一星期不到 1 次',1,'Less than once a week'],['一星期 1 次以上，但不到每天',2,'Once a week or more'],['大約每天 1 次',3,'About once a day'],['每天 2 到 4 次',4,'2-4 times a day'],['每天 5 次以上',5,'5 times a day or more']);
const freq5=O(['幾乎每次，或每次都有',5,'Almost always or always'],['大部分時候有（超過一半）',4,'Most times (more than half the time)'],['有時候有（大約一半）',3,'Sometimes (about half the time)'],['偶爾有（不到一半）',2,'A few times (less than half the time)'],['幾乎沒有，或從來沒有',1,'Almost never or never']);
const freqPain=freq5.map(o=>({...o,v:6-o.v}));
const lvl=O(['非常高',5,'Very high'],['高',4,'High'],['中等',3,'Moderate'],['低',2,'Low'],['非常低，或完全沒有',1,'Very low or none at all']);
const conf=O(['非常有信心',5,'Very high confidence'],['有信心',4,'High confidence'],['普通',3,'Moderate confidence'],['沒什麼信心',2,'Low confidence'],['非常沒信心，或完全沒信心',1,'Very low or no confidence']);
const diff=O(['極度困難，或做不到',1,'Extremely difficult or impossible'],['非常困難',2,'Very difficult'],['困難',3,'Difficult'],['有一點困難',4,'Slightly difficult'],['不困難',5,'Not difficult']);
const sat=O(['非常滿意',5,'Very satisfied'],['中等滿意',4,'Moderately satisfied'],['滿意和不滿意各半',3,'About equally satisfied and dissatisfied'],['中等不滿意',2,'Moderately dissatisfied'],['非常不滿意',1,'Very dissatisfied']);
const painL=O(['非常強烈',1,'Very high'],['強烈',2,'High'],['中等',3,'Moderate'],['輕微',4,'Low'],['非常輕微，或完全不會',5,'Very low or none at all']);
const none=[{t:'這 4 週沒有性活動',v:0,en:'No sexual activity'}], noInt=[{t:'這 4 週沒有嘗試插入',v:0,en:'Did not attempt intercourse'}];
const sev=O(['沒有',0,'none'],['輕微',1,'mild'],['中等',2,'moderate'],['嚴重',3,'severe'],['非常嚴重',4,'very severe']);
const yn=O(['沒有',0],['有',1]), ynu=O(['沒有',0],['有',1],['不確定',2]);
const q=(id,t,o,en,x)=>({id,t,type:'radio',o,en,...x});
const num=(id,t,x)=>({id,t,type:'number',min:0,max:99,...x});
const txt=(id,t,x)=>({id,t,type:'text',opt:true,...x});
const nrs=(id,t,x)=>({id,t,type:'nrs',...x});
const multi=(id,t,o,x)=>({id,t,type:'multi',o,...x});
const NO='都沒有',has=v=>(v||[]).filter(x=>x!==NO);
const F={};

F.oabss={name:'膀胱過動症量表（OABSS＋附加題）',short:'膀胱過動症量表',en:'OABSS + supplementary items',img:'oab',min:'約 2 分鐘',who:'常跑廁所、突然很急、漏尿',period:'請想想「最近 1 個星期」的情形。',refs:['p:16904444','p:23660224'],
note:'第 1–4 題照原版 OABSS 內容與計分（譯文為本站白話版）。附加題為本站修訂版加上的紀錄，不計入總分。',
items:[
q('q1','早上起床後，到晚上睡覺前，一共尿幾次？',O(['7 次以下',0,'≤7'],['8 到 14 次',1,'8-14'],['15 次以上',2,'≥15']),'How many times do you typically urinate from waking in the morning until sleeping at night?'),
q('q2','晚上睡著後，到早上起床前，要起來尿幾次？',O(['0 次',0,'0'],['1 次',1,'1'],['2 次',2,'2'],['3 次以上',3,'≥3']),'How many times do you typically wake up to urinate from sleeping at night until waking in the morning?'),
q('q3','有沒有「突然很想尿、很難忍住」的情形？多久一次？',urg,'How often do you have a sudden desire to urinate, which is difficult to defer?'),
q('q4','有沒有「突然很想尿、忍不住就漏出來」的情形？多久一次？',urg,'How often do you leak urine because you cannot defer the sudden desire to urinate?'),
q('x1','咳嗽、打噴嚏、大笑或搬東西時，會漏尿嗎？',urg,null,{group:'附加題（不計分）'}),
q('x2','因為漏尿，一天要用幾片護墊或看護墊？',O(['不用',0],['1 片',1],['2 到 3 片',2],['4 片以上',3]),null),
nrs('x3','這些問題影響你的生活和心情多少？',{lo:'完全沒影響',hi:'影響非常大'})],
score(a){const s=a.q1+a.q2+a.q3+a.q4,oab=a.q3>=2&&s>=3;
 const lv=!oab?0:s<=5?1:s<=11?2:3;
 return{score:s,max:15,level:lv,label:!oab&&(a.q4>=1||s>=3)?'沒有達到篩檢條件，但有症狀':['目前不像膀胱過動症','輕度','中度','重度'][lv],
 text:oab?`符合膀胱過動症的篩檢條件（第 3 題 2 分以上，而且總分 3 分以上）。`:a.q4>=1||a.q3>=1||s>=3?'沒有達到篩檢條件，但有症狀時仍可和醫師討論。':'沒有達到篩檢條件。',
 next:oab?['先驗尿，排除感染','記錄 3 天排尿日記','帶著結果看診']:a.q4>=1||s>=3?['記錄 3 天排尿日記','帶著結果看診']:['維持喝水與排尿習慣','有困擾再看診'],alerts:a.x1>=2?['用力時常漏尿，可能同時有應力性尿失禁']:[]}}};

F.pbac={name:'月經量計算表（PBAC）',short:'月經量計算表',en:'Pictorial Blood Loss Assessment Chart',img:'aub',min:'月經結束後填，約 3 分鐘',who:'覺得經血太多、有血塊',period:'請算「最近一次月經，從開始到結束」全部的數量。沒有用到就填 0；沒有記錄，就填大概的數字。',refs:['p:2400752'],
note:'計分依 Higham 1990：衛生棉 1／5／20 分，棉條 1／5／10 分，小血塊 1 分、大血塊 5 分。原版血塊用英國硬幣比大小，這裡改用台灣硬幣。吸收量特別大的產品，分數可能不準。',
items:[
num('p1','衛生棉：只沾到一點點，共幾片？',{en:'Towels: lightly stained ×1',pic:'pad1',group:'衛生棉'}),num('p2','衛生棉：濕了一半左右，共幾片？',{en:'Towels: moderately soiled ×5',pic:'pad2'}),num('p3','衛生棉：整片濕透，共幾片？',{en:'Towels: completely saturated ×20',pic:'pad3'}),
num('t1','棉條：只沾到一點點，共幾個？',{en:'Tampons: lightly stained ×1',pic:'tam1',group:'棉條（沒用就填 0）'}),num('t2','棉條：濕了一半左右，共幾個？',{en:'Tampons: moderately soiled ×5',pic:'tam2'}),num('t3','棉條：整個濕透，共幾個？',{en:'Tampons: completely saturated ×10',pic:'tam3'}),
num('c1','小血塊（約 1 元硬幣大，比 50 元硬幣小），共幾個？',{en:'Small clots ×1',group:'血塊'}),num('c2','大血塊（約 50 元硬幣，或更大），共幾個？',{en:'Large clots ×5'}),
num('f1','經血突然湧出來、弄濕褲子或床單，共幾次？',{en:'Flooding episodes (recorded, not scored)',group:'其他（不計分）'})],
score(a){const s=a.p1+5*a.p2+20*a.p3+a.t1+5*a.t2+10*a.t3+a.c1+5*a.c2,h=s>=100;
 return{score:s,max:null,level:h?3:0,label:h?'經血量偏多':'沒有達到偏多標準',text:h?'100 分以上，通常代表一次月經流失超過 80 毫升。':'低於 100 分。分數低但仍不舒服，也可以看診。',next:h?['抽血看有沒有貧血','超音波看子宮','和醫師討論止血方式']:['下次月經再記錄比較'],alerts:a.f1>0?['有經血突然湧出的情形']:[]}}};

F.mrs={name:'更年期症狀量表（MRS）',short:'更年期量表',en:'Menopause Rating Scale',img:'meno',min:'約 3 分鐘',who:'熱潮紅、失眠、情緒起伏、乾澀',period:'請選出「目前」每個症狀的嚴重程度。沒有就選「沒有」。',refs:['p:15345062'],
note:'11 題與計分照原版 MRS，譯文為本站白話版。',
items:[['突然發熱、臉紅、流汗','Hot flushes, sweating (episodes of sweating)'],['心臟不舒服：特別感覺到心跳、心跳漏一下、跳很快、胸口緊','Heart discomfort (unusual awareness of heart beat, heart skipping, heart racing, tightness)'],['睡不好：很難入睡、半夜醒來、太早醒','Sleep problems (difficulty in falling asleep, difficulty in sleeping through, waking up early)'],['心情低落：難過、想哭、提不起勁、情緒起伏','Depressive mood (feeling down, sad, on the verge of tears, lack of drive, mood swings)'],['容易煩躁：緊張、心裡繃緊、容易發脾氣','Irritability (feeling nervous, inner tension, feeling aggressive)'],['焦慮：坐立不安、心慌','Anxiety (inner restlessness, feeling panicky)'],['身體和腦袋都很累：體力和做事能力變差、記性差、不專心、健忘','Physical and mental exhaustion (general decrease in performance, impaired memory, decrease in concentration, forgetfulness)'],['性方面的改變：慾望、性生活或滿意度改變','Sexual problems (change in sexual desire, in sexual activity and satisfaction)'],['小便問題：尿不順、常跑廁所、漏尿','Bladder problems (difficulty in urinating, increased need to urinate, bladder incontinence)'],['陰道乾澀：覺得乾、熱熱刺刺的、行房不舒服','Dryness of vagina (sensation of dryness or burning in the vagina, difficulty with sexual intercourse)'],['關節和肌肉不舒服：關節痛、像風濕一樣的痠痛','Joint and muscular discomfort (pain in the joints, rheumatoid complaints)']].map((x,i)=>q('m'+(i+1),x[0],sev,x[1])),
score(a){const g=n=>n.reduce((s,i)=>s+a['m'+i],0),s=g([1,2,3,4,5,6,7,8,9,10,11]),lv=s<=4?0:s<=8?1:s<=16?2:3;
 return{score:s,max:44,level:lv,label:['沒有或很少症狀','輕度','中度','重度'][lv],text:`身體 ${g([1,2,3,11])}/16　心理 ${g([4,5,6,7])}/16　泌尿生殖 ${g([8,9,10])}/12`,next:lv>=2?['和醫師討論荷爾蒙或非荷爾蒙治療','帶乳房攝影、抽血報告來']:['規律運動、睡眠','症狀變多再填一次'],alerts:a.m2>=3?['心臟不舒服較嚴重，請先看醫師排除心臟病']:[],sub:{身體:g([1,2,3,11]),心理:g([4,5,6,7]),泌尿生殖:g([8,9,10])}}}};

const E=(t,en,opts,rev)=>[t,en,opts.map((o,i)=>({t:o[0],v:rev?3-i:i,en:o[1]}))];
F.epds={name:'愛丁堡產後憂鬱量表（EPDS）',short:'產後心情量表',en:'Edinburgh Postnatal Depression Scale',img:'ppd',min:'約 3 分鐘，請自己填',who:'懷孕中或產後一年內',period:'請選出最接近你「過去 7 天」感受的答案，不只是今天。',refs:['p:3651732','p:16175756','p:11548456'],
note:'出處：Cox JL, Holden JM, Sagovsky R. Detection of postnatal depression: Development of the 10-item Edinburgh Postnatal Depression Scale. British Journal of Psychiatry 1987;150:782–786。題目、順序與計分照原版，譯文為本站白話版。',
items:[
E('我能笑，也能看到事情有趣的一面','I have been able to laugh and see the funny side of things',[['和以前一樣','As much as I always could'],['現在比較少','Not quite so much now'],['現在明顯少很多','Definitely not so much now'],['完全不能','Not at all']]),
E('我會期待快樂的事情','I have looked forward with enjoyment to things',[['和以前一樣','As much as I ever did'],['比以前少一點','Rather less than I used to'],['比以前明顯少很多','Definitely less than I used to'],['幾乎沒有','Hardly at all']]),
E('事情出錯時，我會不必要地責怪自己','I have blamed myself unnecessarily when things went wrong',[['會，大部分時候','Yes, most of the time'],['會，有時候','Yes, some of the time'],['不常','Not very often'],['不會，從來沒有','No, never']],1),
E('我會沒有理由地焦慮或擔心','I have been anxious or worried for no good reason',[['完全不會','No, not at all'],['很少','Hardly ever'],['會，有時候','Yes, sometimes'],['會，很常','Yes, very often']]),
E('我會沒有理由地害怕或恐慌','I have felt scared or panicky for no very good reason',[['會，很常','Yes, quite a lot'],['會，有時候','Yes, sometimes'],['不太會','No, not much'],['完全不會','No, not at all']],1),
E('很多事情壓得我喘不過氣','Things have been getting on top of me',[['會，大部分時候我完全應付不來','Yes, most of the time I haven\'t been able to cope at all'],['會，有時候我沒辦法像平常一樣應付','Yes, sometimes I haven\'t been coping as well as usual'],['不會，大部分時候我應付得不錯','No, most of the time I have coped quite well'],['不會，我應付得和以前一樣好','No, I have been coping as well as ever']],1),
E('我很不快樂，因此睡不好','I have been so unhappy that I have had difficulty sleeping',[['會，大部分時候','Yes, most of the time'],['會，有時候','Yes, sometimes'],['不常','Not very often'],['完全不會','No, not at all']],1),
E('我覺得難過或悲慘','I have felt sad or miserable',[['會，大部分時候','Yes, most of the time'],['會，滿常的','Yes, quite often'],['不常','Not very often'],['完全不會','No, not at all']],1),
E('我很不快樂，因此哭泣','I have been so unhappy that I have been crying',[['會，大部分時候','Yes, most of the time'],['會，滿常的','Yes, quite often'],['只有偶爾','Only occasionally'],['不會，從來沒有','No, never']],1),
E('我想過要傷害自己','The thought of harming myself has occurred to me',[['有，滿常的','Yes, quite often'],['有時候','Sometimes'],['很少，但有過','Hardly ever'],['從來沒有','Never']],1)
].map((x,i)=>q('e'+(i+1),x[0],x[2],x[1],i===9?{urgent:o=>o>0}:{})),
score(a){let s=0;for(let i=1;i<=10;i++)s+=a['e'+i];const h=a.e10>0,lv=h?3:s>=13?3:s>=10?2:0;
 return{score:s,max:30,level:lv,label:h?'請今天就找人幫忙':s>=13?'很可能有憂鬱，請儘快看醫師':s>=10?'可能有憂鬱，需要評估':'目前分數較低',text:s>=10||h?'這是篩檢，不是診斷。請告訴醫師或衛教師你的感受。':'如果情緒低落超過 2 週，即使分數低也要看診。',next:lv?['今天就告訴家人','聯絡產科或身心科','24 小時可撥 1925 安心專線']:['休息、請家人分擔','2 週後再填一次'],alerts:h?['第 10 題有傷害自己的想法，需立即評估']:[]}}};

F.fsfi={name:'女性性功能量表（FSFI）',short:'性功能量表',en:'Female Sexual Function Index',img:'desire',min:'約 5 分鐘，請獨自填寫',who:'慾望低、不夠濕潤、難達高潮、行房痛',private:true,
period:'請回答「過去 4 週」的情形。答案沒有對錯，不想填可以關掉網頁，不影響看診。',
defs:[['性活動','擁抱愛撫、前戲、自慰、陰道性交都算。'],['性交','陰莖進入陰道。'],['性刺激','和伴侶的前戲、自慰，或性幻想。']],refs:['p:10782451','p:15841702','p:24754329'],
note:'19 題、選項與計分照原作者計分附錄，譯文為本站白話版。量表著作權屬原作者，僅供診間評估使用。',
items:[
q('s1','你多常有性慾望，或對性有興趣？',freq5.map(o=>o.v===5?{...o,t:'幾乎總是有，或一直都有'}:o),'How often did you feel sexual desire or interest?',{group:'慾望',hint:'想要有性經驗、願意回應伴侶、想到或幻想性，都算。'}),
q('s2','你的性慾望或興趣有多高？',lvl,'How would you rate your level (degree) of sexual desire or interest?'),
q('s3','性活動或性交時，你多常感到性興奮？',[...none,...freq5],'How often did you feel sexually aroused ("turned on") during sexual activity or intercourse?',{group:'興奮',hint:'包括心裡興奮，也包括私密處發熱、發麻、變濕或肌肉收縮。'}),
q('s4','性活動或性交時，你的性興奮有多高？',[...none,...lvl],'How would you rate your level of sexual arousal ("turn on") during sexual activity or intercourse?'),
q('s5','性活動或性交時，你對自己能興奮起來有多少信心？',[...none,...conf],'How confident were you about becoming sexually aroused during sexual activity or intercourse?'),
q('s6','性活動或性交時，你多常對自己的興奮感到滿意？',[...none,...freq5],'How often have you been satisfied with your arousal (excitement) during sexual activity or intercourse?'),
q('s7','性活動或性交時，你的陰道多常變濕潤？',[...none,...freq5],'How often did you become lubricated ("wet") during sexual activity or intercourse?',{group:'濕潤'}),
q('s8','性活動或性交時，要變濕潤有多困難？',[...none,...diff],'How difficult was it to become lubricated ("wet") during sexual activity or intercourse?'),
q('s9','你多常能保持濕潤，直到性活動或性交結束？',[...none,...freq5],'How often did you maintain your lubrication ("wetness") until completion of sexual activity or intercourse?'),
q('s10','要保持濕潤到性活動或性交結束，有多困難？',[...none,...diff],'How difficult was it to maintain your lubrication ("wetness") until completion of sexual activity or intercourse?'),
q('s11','有性刺激或性交時，你多常達到高潮？',[...none,...freq5],'When you had sexual stimulation or intercourse, how often did you reach orgasm (climax)?',{group:'高潮'}),
q('s12','有性刺激或性交時，要達到高潮有多困難？',[...none,...diff],'When you had sexual stimulation or intercourse, how difficult was it for you to reach orgasm (climax)?'),
q('s13','性活動或性交時，你對自己達到高潮的能力滿意嗎？',[...none,...sat],'How satisfied were you with your ability to reach orgasm (climax) during sexual activity or intercourse?'),
q('s14','性活動時，你對自己和伴侶之間的情感親密程度滿意嗎？',[...none,...sat],'How satisfied have you been with the amount of emotional closeness during sexual activity between you and your partner?',{group:'滿意度'}),
q('s15','你對自己和伴侶的性關係滿意嗎？',sat,'How satisfied have you been with your sexual relationship with your partner?'),
q('s16','你對自己整體的性生活滿意嗎？',sat,'How satisfied have you been with your overall sexual life?'),
q('s17','陰道被插入「當下」，你多常感到不舒服或疼痛？',[...noInt,...freqPain],'How often did you experience discomfort or pain during vaginal penetration?',{group:'疼痛'}),
q('s18','陰道被插入「之後」，你多常感到不舒服或疼痛？',[...noInt,...freqPain],'How often did you experience discomfort or pain following vaginal penetration?'),
q('s19','陰道被插入當下或之後，不舒服或疼痛有多強烈？',[...noInt,...painL],'How would you rate your level (degree) of discomfort or pain during or following vaginal penetration?')],
score(a){const g=(f,...n)=>Math.round(f*n.reduce((s,i)=>s+a['s'+i],0)*10)/10;
 const d={慾望:g(.6,1,2),興奮:g(.3,3,4,5,6),濕潤:g(.3,7,8,9,10),高潮:g(.4,11,12,13),滿意度:g(.4,14,15,16),疼痛:g(.4,17,18,19)};
 const s=Math.round(Object.values(d).reduce((x,y)=>x+y,0)*10)/10;
 const zero=[3,4,5,6,7,8,9,10,11,12,13,14,17,18,19].filter(i=>a['s'+i]===0).length;
 const low=s<=26.55,tx=Object.entries(d).map(([k,v])=>`${k} ${v}`).join('　')+'（每項滿分 6，越高越好）';
 if(zero)return{score:s,max:36,level:1,label:'總分僅供參考',text:'有題目選了「沒有性活動」或「沒有嘗試插入」，總分會偏低，不能用來判斷。'+tx,next:['把想討論的困擾告訴醫師'],alerts:[],sub:d};
 return{score:s,max:36,level:low?2:0,label:low?'可能有性功能困擾':'分數在一般範圍',text:tx,next:low?['看哪一項分數最低','和醫師討論那一項','不用一次解決全部']:['有困擾仍可諮詢'],alerts:[],sub:d}}};

F.sexhx={name:'性健康初診單',short:'性健康初診單',en:'Clinic intake (not a scored scale)',img:'sex',min:'約 3 分鐘，可跳過任何一題',who:'第一次做性諮詢',private:true,period:'想回答的再回答就好，都可以跳過。',refs:['p:31241598'],note:'這是看診前的紀錄單，不是計分量表。',
items:[multi('h1','想討論什麼？（可複選）',['沒有興趣','不夠濕潤','很難高潮','會痛','進不去','和伴侶想法不同','想懷孕','懷孕或產後的改變','停經後的改變','其他']),
q('h2','上面勾的問題，大概多久了？（有好幾個，選最久的）',O(['不到 1 個月',0],['1 到 6 個月',1],['超過 6 個月',2],['一直都這樣',3]),null,{opt:true}),nrs('h3','上面勾的問題，讓你多困擾？',{lo:'不困擾',hi:'非常困擾',opt:true}),
multi('h4','疼痛在哪裡？（沒有就跳過）',['剛進去時（陰道口）','進去以後（陰道裡面）','頂到深處時（肚子裡）','外面的皮膚']),multi('h5','有沒有這些情形？',['停經','哺乳中','憂鬱或焦慮','糖尿病','骨盆手術過','正在吃抗憂鬱藥','正在吃避孕藥',NO]),
q('h6','曾經在不願意的情況下，發生性行為或被碰觸嗎？',O(['沒有',0],['有',1],['不想回答',2]),null,{opt:true}),q('h7','現在的伴侶，有沒有打你、罵你或強迫你？',O(['沒有',0],['有',1],['不想回答',2]),null,{opt:true}),txt('h8','還想告訴醫師什麼？')],
score(a){const al=[];if(a.h7===1)al.push('目前伴侶有打、罵或強迫的情形');if(a.h6===1)al.push('曾有非自願的性經驗');return{score:null,level:a.h7===1?3:0,label:'已整理好你的紀錄',text:a.h7===1?'如果有危險，請撥 113 保護專線（24 小時）或 110。':'看診時醫師會從你最在意的事開始談。',next:['看診時可以隨時說「先停一下」'],alerts:al}}};

F.pain={name:'經痛與下腹痛紀錄',short:'經痛與下腹痛',en:'0–10 Numeric Rating Scale',img:'dysm',min:'約 2 分鐘',who:'經痛、行房痛、下腹痛',period:'請想想「最近 3 個月」，最痛的時候有多痛。沒有這種痛，請選 0。',refs:['p:35350465','p:32080051'],
note:'使用通用的 0–10 分疼痛量尺。分級：1–3 輕度、4–6 中度、7–10 重度。',
items:[nrs('n1','月經來的時候，肚子有多痛？（沒有月經就跳過）',{lo:'不痛',hi:'最痛',opt:true}),nrs('n2','不是月經的時候，肚子下方有多痛？',{lo:'不痛',hi:'最痛'}),q('n0','最近 3 個月有行房嗎？',O(['有',1],['沒有',0],['因為怕痛，所以沒有',2]),null),nrs('n3','行房的時候有多痛？（沒有行房就跳過）',{lo:'不痛',hi:'最痛',opt:true}),nrs('n4','大便的時候有多痛？',{lo:'不痛',hi:'最痛'}),nrs('n5','小便時，或尿很多、膀胱脹脹時，有多痛？',{lo:'不痛',hi:'最痛'}),
num('n6','一個月有幾天，因為痛而不能上班、做家事或照顧家人？',{max:31}),q('n7','吃止痛藥有效嗎？',O(['沒有吃',0],['有效',1],['有一點效',2],['沒有效',3]),null),q('n8','和以前比，疼痛有什麼變化？',O(['變輕',0],['差不多',1],['越來越痛',2],['最近才開始痛',3]),null)],
score(a){const m=Math.max(a.n1,a.n2,a.n3,a.n4,a.n5),lv=m===0?0:m<=3?1:m<=6?2:3;const al=[];if(a.n0===2)al.push('因為怕痛而沒有行房');if(a.n7===3)al.push('止痛藥無效');if(a.n8===2)al.push('疼痛越來越嚴重');if(a.n3>=4||a.n4>=4)al.push('行房或排便疼痛明顯，需考慮子宮內膜異位症');
 return{score:m,max:10,scoreLabel:'最高疼痛分數',level:lv,label:['沒有疼痛','輕度疼痛','中度疼痛','重度疼痛'][lv],text:`經痛 ${a.n1==null?'沒有月經或未填':a.n1}　非經期 ${a.n2}　行房 ${a.n0===1&&a.n3!=null?a.n3:'未評估'}　排便 ${a.n4}　小便 ${a.n5}`,next:lv>=2||al.length?['記錄疼痛日期','安排內診或超音波']:['疼痛變多再填一次'],alerts:al}}};

F.precon={name:'備孕健康資料表',short:'備孕健康資料',en:'Prepregnancy health record (not a scored scale)',img:'precon',min:'約 5 分鐘',who:'準備懷孕、第一次產檢前',period:'不確定的可以跳過，看診時再問。',refs:['p:30575679'],note:'依 ACOG 孕前諮詢建議整理的紀錄單，不是計分量表。',
items:[num('b1','你幾歲？',{min:15,max:55,group:'基本資料'}),num('b2','身高（公分）',{min:120,max:200}),num('b3','體重（公斤）',{min:30,max:200}),{id:'b4',t:'最近一次月經第一天',type:'date',opt:true},
num('b5','懷孕過幾次？（包括流產）',{max:20,group:'懷孕經驗'}),multi('b6','以前懷孕有過這些情形嗎？',['流產','早產','剖腹產','子癲前症（懷孕高血壓）','懷孕時才有的糖尿病','子宮外孕','寶寶有先天疾病',NO]),
multi('b7','你有這些疾病嗎？',['高血壓','糖尿病','甲狀腺疾病','癲癇','氣喘','心臟病','腎臟病','紅斑性狼瘡等免疫疾病（身體攻擊自己）','血栓','憂鬱或焦慮','B 型肝炎','海洋性貧血（地中海型貧血）',NO],{group:'健康狀況'}),
txt('b8','正在吃的藥、中藥、保健品'),txt('b9','對什麼藥或食物過敏？'),txt('b10','開過什麼刀？'),
multi('b11','打過或得過哪些？',['德國麻疹（打過疫苗或得過）','水痘（打過疫苗或得過）','B 型肝炎疫苗','百日咳疫苗','流感疫苗（今年）','都不確定'],{group:'疫苗與習慣'}),
multi('b12','有這些習慣或環境嗎？',['抽菸','家人抽菸','喝酒','工作常接觸農藥、油漆稀釋劑或 X 光','養貓','吃素',NO]),q('b13','現在有吃葉酸嗎？',yn,null),
multi('b14','你或伴侶的爸媽、兄弟姊妹、小孩，有這些情形嗎？',['先天性疾病','唐氏症','海洋性貧血','血友病','肌肉萎縮症','智能障礙','你和伴侶有血緣關係（例如表兄妹）',NO],{group:'家族史'}),txt('b15','想問醫師的問題')],
score(a){const al=[],h=has(a.b7),o=has(a.b6),l=has(a.b12),fam=has(a.b14);const bmi=a.b2&&a.b3?Math.round(a.b3/((a.b2/100)**2)*10)/10:null;
 if(a.b1>=35)al.push('35 歲以上');if(bmi&&(bmi<18.5||bmi>=24))al.push('BMI '+bmi+(bmi<18.5?'（過輕）':'（過重）'));if(h.length)al.push('慢性病：'+h.join('、'));if(o.length)al.push('懷孕史：'+o.join('、'));if(a.b8)al.push('用藥：'+a.b8);if(a.b9)al.push('過敏：'+a.b9);if(l.includes('抽菸')||l.includes('喝酒'))al.push('抽菸或喝酒');if(fam.length)al.push('家族史：'+fam.join('、'));
 const hiF=h.includes('癲癇')||h.includes('糖尿病')||o.includes('寶寶有先天疾病');
 return{score:bmi,scoreLabel:'BMI',max:null,level:h.length?2:al.length?1:0,label:'資料已整理好',text:hiF?'你的葉酸劑量可能要比一般人高。請先問醫師要吃多少，不要自己加量。':a.b13===1?'已經在吃葉酸，很好。':'還沒吃葉酸，建議每天 400 微克。',next:['看診時帶藥袋和疫苗紀錄',...(hiF?['儘快問醫師葉酸劑量']:a.b13===1?[]:['開始吃葉酸']),...(h.length?['先和醫師確認慢性病用藥']:[])],alerts:al}}};

F.preop={name:'手術前健康評估表',short:'術前健康評估',en:'Preoperative health record (not a scored scale)',img:'surgery',min:'約 4 分鐘',who:'已經安排手術',period:'請照實填寫，讓手術和麻醉更安全。',refs:['p:37086524','a:preparing-for-surgery'],note:'看診前紀錄單，不是計分量表，不能取代麻醉評估。',
items:[txt('r1','要做什麼手術？哪一天？（照手術單寫就好）'),num('r2','你幾歲？',{min:10,max:100}),num('r3','身高（公分）',{min:120,max:200}),num('r4','體重（公斤）',{min:30,max:200}),
multi('r5','你有這些疾病嗎？',['高血壓','心臟病','糖尿病','氣喘','打呼很大聲、睡覺會停止呼吸','中風','腎臟病','肝臟病','容易流血','血栓（血塊塞住血管）','癲癇',NO],{group:'健康狀況'}),
q('r6','走一層樓梯，會喘或胸痛嗎？（有一種就選「會」）',O(['不會',0],['會',1]),null),multi('r7','正在用這些藥嗎？',['阿斯匹靈或其他預防血栓的藥','抗凝血藥（讓血不易凝固）','糖尿病藥','瘦瘦針（減重或降血糖的針）','類固醇','避孕藥或更年期荷爾蒙','魚油、銀杏等保健品','中藥',NO],{group:'用藥與過敏'}),txt('r8','其他正在吃的藥'),
multi('r9','對這些過敏嗎？',['抗生素','止痛藥','麻醉藥','乳膠手套','碘酒','膠帶','食物',NO]),q('r10','你或家人麻醉時曾出過問題嗎？',ynu,null),
q('r11','現在有可能懷孕嗎？（已經停經請選「沒有」）',ynu,null,{group:'手術當天'}),multi('r12','有這些嗎？',['活動假牙','牙齒鬆動','隱形眼鏡','植入的金屬（人工關節、鋼板）','心律調節器（裝在胸口、幫助心跳的機器）',NO]),q('r13','現在抽菸嗎？',yn,null),q('r14','手術當天，有家人或朋友可以陪你回家嗎？',O(['有',0],['沒有',1]),null),txt('r15','想問醫師的問題')],
score(a){const al=[],m=has(a.r7),d5=has(a.r5),d9=has(a.r9),d12=has(a.r12);if(d5.length)al.push('疾病：'+d5.join('、'));if(a.r6===1)al.push('走樓梯會喘或胸痛');if(m.length)al.push('用藥：'+m.join('、'));if(a.r8)al.push('其他藥：'+a.r8);if(d9.length)al.push('過敏：'+d9.join('、'));if(a.r10)al.push(a.r10===1?'麻醉曾出過問題（本人或家人）':'麻醉史不確定');if(a.r11)al.push(a.r11===1?'可能懷孕':'不確定是否懷孕');if(d12.length)al.push('假牙／植入物：'+d12.join('、'));if(a.r13===1)al.push('抽菸');if(a.r14===1)al.push('沒有人陪同回家');
 return{score:al.length,scoreLabel:'要和醫師確認的項目',max:null,level:al.length?2:0,label:al.length?'有項目要先確認':'資料已整理好',text:'不要自己停藥。什麼藥要停、哪天停，請問醫師。',next:['固體食物停 8 小時、清水停 2 小時（以醫院通知為準）','帶健保卡和藥袋','安排大人陪同'],alerts:al}}};

F.fertility={name:'懷孕機率評估',short:'懷孕機率評估',en:'Fertility estimate',img:'infert',min:'約 2 分鐘',who:'備孕、想知道下一步',period:'不知道檢查結果，可以選「還沒檢查」。',refs:['p:15192070','p:14704244','p:28917614','p:30894356','p:38623946','r:hpa'],note:'自然懷孕：Hunault 2004 模型。人工授精：10,415 週期世代研究。試管：國健署 112 年報告。',
items:[num('age','女方幾歲？',{min:18,max:50}),num('months','沒避孕、努力懷孕多久了？（填幾個月）',{max:240}),q('prev','女方以前懷孕過嗎？（流產也算）',O(['沒有',0],['有',1]),null),q('ovul','月經規律嗎？',O(['規律（大約 24 到 38 天來一次）',0],['不規律，或常常沒來',1],['不確定，沒有記錄',2]),null),
q('tubes','輸卵管檢查結果？',O(['還沒檢查',0],['兩側都暢通',1],['一側塞住',2],['兩側都塞住',3]),null),q('sperm','先生的精液檢查結果？',O(['還沒檢查',0],['正常，或醫師說只有一點偏低',1],['精蟲非常少（醫師說會動的總數少於 300 萬）',2],['沒有精蟲',3]),null),
num('motility','精液報告上「會動的精蟲」一共是百分之幾？（不知道就留空）',{min:0,max:100,opt:true,hint:'看報告上「總活動力」那一格，填那個數字。'}),q('ref','是另一位婦產科醫師介紹你來看診的嗎？',O(['不是',0],['是',1]),null)],
score(a){const r=fertility(a);return{score:null,level:r.act.level,label:r.act.label,text:r.act.text,next:r.act.next,alerts:r.act.alerts,fert:r}}};

/* ---------- fertility estimate ---------- */
const mis=age=>age<20?.158:age<25?.113:age<30?.098:age<35?.108:age<40?.167:age<45?.322:.536; // Magnus 2019, BMJ
function hunault({age,years,prev,motility,ref}){ // Hunault 2004 appendix, 3-sample synthesis model
 const a1=Math.min(age,31),a2=Math.max(0,age-31);
 const pi=-0.03*a1-0.08*a2-0.19*years-0.58*(prev?0:1)+0.008*motility-0.25*(ref?1:0);
 return 1-Math.pow(0.181,Math.exp(pi));}
const IVF=[[34,39.0,55.1,28.1,44.6,'未滿 35 歲'],[37,36.1,54.1,24.2,42.7,'35–37 歲'],[39,32.7,46.9,22.8,35.0,'38–40 歲'],[40,34.7,42.0,22.6,30.9,'40 歲'],[41,24.3,40.3,13.0,26.7,'41 歲'],[42,16.0,33.6,8.6,21.4,'42 歲'],[99,10.8,19.8,4.7,10.2,'43 歲以上']]; // HPA 112年 fig 21-22
function fertility(a){
 const age=+a.age,years=a.months/12,pc=x=>Math.round(x*1000)/10,out={};
 const azo=a.sperm===3,low=a.sperm===2,blk=a.tubes===3,ano=a.ovul===1;
 const why=[];if(blk)why.push('兩側輸卵管不通');if(azo)why.push('沒有精蟲');if(low)why.push('精蟲非常少');if(ano)why.push('月經不規律，要先評估排卵');
 // natural
 if(why.length)out.natural={na:why.join('、')+'，不適用這個公式。'};
 else if(years>=1){
  if(age<20||age>38)out.natural={na:'這個公式只適用 20–38 歲。請直接和醫師討論。'};
  else if(years>9)out.natural={na:'這個公式只適用努力 1–9 年的人。'};
  else{const assumed=a.motility==null||a.motility==='';const lb=hunault({age,years,prev:a.prev===1,motility:assumed?40:+a.motility,ref:a.ref===1});
   out.natural={clin:pc(Math.min(1,lb/(1-mis(age)))),live:pc(lb),clinEst:true,basis:'接下來 1 年，不做治療',src:'Hunault 2004',assume:assumed?'沒有精液數字，先用 40% 計算':null}}}
 else if(a.months>3)out.natural={na:'你已經努力了幾個月，沒有適合的數字可以直接套用。未滿 35 歲滿 1 年、35 歲以上滿 6 個月還沒懷孕，請來檢查。'};
 else{const p=age<19?null:age<=26?.92:age<=34?.865:age<=39?.82:age<=45?.555:null;
  out.natural=p==null?{na:'這個年齡沒有合適的研究數字。'}:{clin:pc(p),live:pc(p*(1-mis(age))),liveEst:true,basis:'剛開始努力的一般夫妻，12 個月內',src:age<=39?'Dunson 2004':'Wesselink 2017'}}
 // IUI
 const iw=[];if(blk)iw.push('兩側輸卵管不通');if(azo)iw.push('沒有精蟲');if(low)iw.push('精蟲非常少');
 if(iw.length)out.iui={na:iw.join('、')+'，通常不適合人工授精。'};
 else if(age>=43)out.iui={na:'43 歲以上，每次人工授精的活產機率約 1% 或更低，通常不建議。'};
 else{const l=age<35?27.62:age<38?22.96:age<40?13.73:6.90;out.iui={clin:pc(l/100/(1-mis(age))),live:pc(l/100),clinEst:true,basis:'多次療程加起來（研究中平均約 2 次）',src:'Zhang 2024'}}
 // IVF
 const v=IVF.find(x=>age<=x[0]);
 out.ivf=azo?{na:'沒有精蟲時，要先看能不能手術取精，或考慮捐精。'}:{clin:v[2],live:v[4],clinFresh:v[1],liveFresh:v[3],band:v[5],basis:'每次植入冷凍胚胎',src:'國健署 112 年',note:'只計算有胚胎可以植入的人。有些人取卵後沒有胚胎可植入，從取卵算起的機率會比較低。'};
 const one=a.tubes===2?'這個數字沒有算進一側輸卵管塞住的影響，實際可能比較低。':'';for(const k of['natural','iui'])if(one&&!out[k].na)out[k].note=one;
 if(age>=45&&!out.ivf.na)out.ivf.note='這是 43 歲以上全部的平均。45 歲以上會比這個數字更低。'+out.ivf.note;
 // next step
 const due=age>=40||(age>=35&&years>=.5)||years>=1||why.length>0;const al=[];if(age>=40)al.push('40 歲以上');if(a.ovul===2)al.push('不確定月經是否規律（這裡先當作規律來算）');if(why.length)al.push(...why);if(a.tubes===2)al.push('一側輸卵管塞住');
 out.act=blk||azo||low?{level:3,label:'建議直接找不孕症醫師',text:'依你填的結果，試管嬰兒或手術可能是主要選項。',next:['帶檢查報告看診','驗 AMH 與超音波','討論試管嬰兒'],alerts:al}
 :due?{level:2,label:'現在就該檢查',text:ano?'先找出月經不規律的原因，很多人用排卵藥就能改善。':'已經到了建議檢查的時間。男女雙方一起查。',next:['女方：抽血、超音波、輸卵管攝影','男方：精液檢查','帶結果和醫師選治療'],alerts:al}
 :{level:0,label:'可以先自然嘗試',text:age>=35?'努力滿 6 個月還沒懷孕，就來檢查。':'努力滿 1 年還沒懷孕，就來檢查。',next:['每天葉酸 400 微克','每 1–2 天同房','戒菸戒酒'],alerts:al};
 return out;}

function validate(f,a){const e=[];for(const it of F[f].items){const v=a[it.id];const empty=v==null||v===''||(Array.isArray(v)&&!v.length);if(empty){if(!it.opt&&it.type!=='multi')e.push(it.id);continue}
 if((it.type==='number')&&(!Number.isFinite(+v)||+v<it.min||+v>it.max||!/^\d+(\.\d)?$/.test(String(v))))e.push(it.id);}return e}
function answerText(it,v){if(v==null||v==='')return'';if(it.type==='radio'){const o=it.o.find(o=>o.v===v);return o?o.t:''}if(Array.isArray(v))return v.join('、');return String(v)}
const api={FORMS:F,fertility,hunault,mis,validate,answerText};
if(typeof module!=='undefined')module.exports=api;else root.XZ=api;
})(typeof window!=='undefined'?window:globalThis);
