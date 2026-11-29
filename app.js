const $=s=>document.querySelector(s);
let corpus=[],records=[],stageList=[],idx=0,showMeaning=true,recognition=null;
const topicImages=[
 ['Pinyin','IMG-START-03_phat_am.jpg'],['thanh điệu','IMG-START-04_thanh_dieu.jpg'],
 ['chào hỏi','IMG-START-05_chao_hoi.jpg'],['giới thiệu','IMG-START-06_gioi_thieu.jpg'],
 ['bạn bè','IMG-START-07_ban_be_nhom.jpg'],['số đếm','IMG-START-08_dem_so.jpg'],
 ['màu sắc','IMG-START-09_mau_sac.jpg'],['đồ dùng học tập','IMG-START-10_do_dung_hoc_tap.jpg'],
 ['đồ dùng cá nhân','IMG-START-11_do_dung_ca_nhan.jpg'],['gia đình','IMG-START-12_gia_dinh.jpg'],
 ['động vật','IMG-START-13_dong_vat.jpg'],['trái cây','IMG-START-14_trai_cay.jpg'],
 ['ăn uống','IMG-START-15_do_an_thuc_uong.jpg'],['thời gian','IMG-START-16_thoi_gian.jpg']
];
function stageCover(level){return `./assets/stage/IMG-PANEL-${String(level+1).padStart(2,'0')}.jpg`}
function imageFor(r){
 const t=(r.topic||'').toLowerCase();
 for(const [key,file] of topicImages) if(t.includes(key.toLowerCase())) return `./assets/topic/${file}`;
 return stageCover(r.level_id||0);
}
function speak(rate,gender){
 const r=records[idx];if(!r)return;
 if(!('speechSynthesis'in window)){say('Thiết bị/trình duyệt không hỗ trợ đọc văn bản.');return}
 speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(r.simplified);u.lang='zh-CN';u.rate=rate;u.pitch=1;
 const voices=speechSynthesis.getVoices().filter(v=>/^zh(-|_)/i.test(v.lang)||/Chinese|Mandarin|中文/i.test(v.name));
 const picks=voices.filter(v=>gender==='female'?/female|woman|xiaoxiao|tingting|huihui|yaoyao|xiaoyi/i.test(v.name):/male|man|yunxi|yunyang|kangkang/i.test(v.name));
 if(picks.length)u.voice=picks[0];else if(voices.length)u.voice=voices[0];
 u.onstart=()=>say(`Đang đọc tiếng Trung${rate<1?' với tốc độ chậm':''}. Giọng nam/nữ tùy giọng được cài trên thiết bị.`);
 u.onend=()=>say('Đã đọc xong. Bạn có thể nghe lại hoặc bấm micro luyện nói.');
 u.onerror=()=>say('Không phát được âm thanh. Hãy kiểm tra âm lượng và cài đặt giọng tiếng Trung.');
 speechSynthesis.speak(u);
}
function say(s){$('#status').textContent=s}
function renderStages(){
 $('#stages').innerHTML=stageList.map((s,i)=>`<button class="stage ${i===0?'active':''}" data-i="${i}"><b>${s.name}</b><small>${Number(s.actual_sentences).toLocaleString('vi-VN')} câu · 20 bài dự kiến</small></button>`).join('');
 document.querySelectorAll('.stage').forEach(b=>b.onclick=()=>selectStage(+b.dataset.i));
}
function selectStage(i){
 document.querySelectorAll('.stage').forEach(b=>b.classList.toggle('active',+b.dataset.i===i));
 records=corpus.records.filter(r=>r.level_id===stageList[i].level_id);idx=0;render();
}
function render(){
 const r=records[idx];if(!r)return;
 $('#level').textContent=r.level;$('#counter').textContent=`${idx+1} / ${records.length.toLocaleString('vi-VN')} câu trong chặng`;
 $('#topic').textContent=r.topic||'Chủ đề học';$('#lessonNo').textContent=`Bài ${r.lesson_no||''}`;
 $('#hanzi').textContent=r.simplified;$('#pinyin').textContent=r.pinyin||'';
 $('#vietnamese').textContent=showMeaning?r.vietnamese:'';
 $('#art').src=imageFor(r);$('#art').alt=`Minh họa ${r.topic||r.level}`;
}
function move(d){idx=(idx+d+records.length)%records.length;render()}
function normalize(s){return(s||'').replace(/[，。！？、,.!?;；:：\s]/g,'').toLowerCase()}
function lev(a,b){let p=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){let q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(q[j-1]+1,p[j]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=q}return p[b.length]}
function mic(){
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){say('Trình duyệt này chưa hỗ trợ nhận dạng giọng nói. Hãy thử Chrome hoặc trình duyệt có hỗ trợ micro.');return}
 if(recognition){recognition.stop();recognition=null;return}
 recognition=new SR();recognition.lang='zh-CN';recognition.continuous=false;recognition.interimResults=false;
 say('Đang nghe bạn đọc tiếng Trung. Hãy nói rõ ràng…');
 recognition.onresult=e=>{const heard=e.results[0][0].transcript,target=normalize(records[idx].simplified),got=normalize(heard),score=Math.max(0,Math.round(100*(1-lev(target,got)/Math.max(target.length,got.length,1))));say(`Nhận dạng được: ${heard}. Độ khớp chữ với câu mẫu: ${score}%. Đây không phải điểm chuẩn phát âm hoặc thanh điệu.`)};
 recognition.onerror=e=>say(`Không nhận được giọng nói (${e.error}). Kiểm tra quyền micro và thử lại.`);
 recognition.onend=()=>{recognition=null};try{recognition.start()}catch(e){recognition=null;say('Không mở được micro. Hãy thử lại.')}
}
function search(){
 const q=normalize($('#search').value);if(!q){$('#results').innerHTML='';return}
 const hits=corpus.records.filter(r=>normalize(r.simplified).includes(q)||normalize(r.vietnamese).includes(q)||normalize(r.pinyin).includes(q)).slice(0,40);
 $('#results').innerHTML=hits.map(r=>`<div class="result" data-id="${r.sentence_id}"><b>${r.simplified}</b> · ${r.pinyin}<br><small>${r.vietnamese} · ${r.level}</small></div>`).join('')||'<p>Không tìm thấy câu phù hợp.</p>';
 document.querySelectorAll('.result').forEach(el=>el.onclick=()=>{const id=el.dataset.id,r=corpus.records.find(x=>x.sentence_id===id);const si=stageList.findIndex(s=>s.level_id===r.level_id);selectStage(si);idx=records.findIndex(x=>x.sentence_id===id);render();});
}
async function init(){
 try{
 const res=await fetch('./data/corpus.json');corpus=await res.json();stageList=corpus.stages;
 renderStages();selectStage(0);
 $('#female').onclick=()=>speak(1,'female');$('#male').onclick=()=>speak(1,'male');$('#slow').onclick=()=>speak(.68,'female');
 $('#prev').onclick=()=>move(-1);$('#next').onclick=()=>move(1);
 $('#reveal').onclick=()=>{showMeaning=!showMeaning;render()};
 $('#mic').onclick=mic;$('#stop').onclick=()=>{if('speechSynthesis'in window)speechSynthesis.cancel();if(recognition){recognition.stop();recognition=null}say('Đã yêu cầu dừng âm thanh.')};
 $('#searchBtn').onclick=search;$('#search').addEventListener('keydown',e=>{if(e.key==='Enter')search()});
 say(`Đã tải ${corpus.actual_sentence_count.toLocaleString('vi-VN')} câu. Chọn lớp ở cột bên trái để học.`);
 }catch(e){say('Không tải được dữ liệu. Hãy giải nén đầy đủ thư mục và chạy qua máy chủ web/HTTPS, không mở file index trực tiếp.')}
}
init();
