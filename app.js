const state = { hunger: 50 };
let markerVisible = false;


const ui = Object.fromEntries(['tracking','hunger-bar','hunger-text','message','greet','feed','play','reset'].map(id=>[id,document.getElementById(id)]));
function render() {
 ui['hunger-bar'].value = state.hunger;
 ui['hunger-text'].textContent = `${state.hunger}/100`;
 for (const action of ['greet','feed','play']) ui[action].disabled = !markerVisible;
}
function setMessage(text) { ui.message.textContent = text; }
function feed() {
 if (!markerVisible) return;
 if (state.hunger === 100) { setMessage('อิ่มแล้ว ขอบคุณนะ!'); return; }
 state.hunger = Math.min(100, state.hunger + 20);
 setMessage('อร่อยจัง ขอบคุณสำหรับอาหาร'); render();
}
window.LAB.tryPlay = function () {
 if (!markerVisible) return false;
 if (state.hunger < 10) {
   setMessage('แมวหิว ให้อาหารก่อนนะ');
   return false;
 }
 state.hunger -= 10;
 setMessage('เล่นสนุกจัง!');
 render();
 return true;
};
const cat = document.getElementById('cat');
ui.play.addEventListener('click', () => cat.components['tap-action'].act());
ui.feed.addEventListener('click', feed);
ui.greet.addEventListener('click', () => {
 if (markerVisible) setMessage('เหมียว!');
});
ui.reset.addEventListener('click', () => {
 state.hunger = 50;
 cat.components['tap-action'].count = 0;
 window.LAB.tapped(0);
 setMessage('เริ่มใหม่แล้ว');
 render();
});
const card = document.getElementById('target');
card.addEventListener('targetFound', () => { markerVisible = true; render(); });
card.addEventListener('targetLost', () => { markerVisible = false; render(); });
render();