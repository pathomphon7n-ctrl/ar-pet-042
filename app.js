const state = { name: 'ส้มจี๊ด', hunger: 50 };
let markerVisible = false;
const ui = Object.fromEntries(['cat-name','tracking','hunger-bar','hunger-text','message','greet','feed','play','reset'].map(id=>[id,document.getElementById(id)]));
function render() {
 ui['cat-name'].textContent = state.name;
 ui['hunger-bar'].value = state.hunger;
 ui['hunger-text'].textContent = `${state.hunger}/100`;
 for (const action of ['greet','feed','play']) ui[action].disabled = !markerVisible;
}
function setMessage(text) { ui.message.textContent = text; }
function feed() {
 if (!markerVisible) return;
 if (state.hunger === 100) { setMessage('อิ่มแล้ว ขอบคุณนะ!'); return; }
 // TODO 1: เพิ่มความอิ่มครั้งละ 20 และจำกัดไม่เกิน 100
 setMessage('TODO: เติมการให้อาหารใน feed()'); return;
 setMessage('อร่อยจัง ขอบคุณสำหรับอาหาร'); render();
}
function play() {
 if (!markerVisible) return;
 // TODO 2: ถ้าความอิ่มต่ำกว่า 10 ให้แจ้งว่าหิวและหยุด
 // TODO 3: ลดความอิ่ม 10 ไม่ต่ำกว่า 0, emit pet-hop แล้ว render
 setMessage('TODO: เติมกติกาและการเคลื่อนไหวใน play()');
}
ui.greet.addEventListener('click',()=>{if(markerVisible)setMessage(`เหมียว! ฉันชื่อ${state.name}`);});
ui.feed.addEventListener('click',feed);
ui.play.addEventListener('click',play);
ui.reset.addEventListener('click',()=>{state.hunger=50;setMessage('เริ่มใหม่แล้ว');render();});
const marker = document.getElementById('hiro');
marker.addEventListener('markerFound',()=>{markerVisible=true;ui.tracking.textContent='พบ Hiro แล้ว';render();});
marker.addEventListener('markerLost',()=>{markerVisible=false;ui.tracking.textContent='หา Hiro ไม่เจอ — ส่องให้เห็นกรอบดำครบ';render();});
const model=document.getElementById('cat-model');
if(model){
 document.getElementById('model-status').textContent='กำลังโหลดโมเดล';
 model.addEventListener('model-loaded',()=>{document.getElementById('placeholder').setAttribute('visible',false);document.getElementById('model-status').textContent='โหลดโมเดลแล้ว';});
 model.addEventListener('model-error',()=>{document.getElementById('model-status').textContent='โหลดโมเดลไม่ได้ ตรวจ assets และ Console; ใช้กล่องทดสอบต่อได้';});
}
render();
