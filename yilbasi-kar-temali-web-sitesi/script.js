const target = new Date('2027-01-01T00:00:00');
function updateCountdown(){
  const now = new Date();
  let diff = Math.max(0, target - now);
  const day = Math.floor(diff / 86400000); diff %= 86400000;
  const hour = Math.floor(diff / 3600000); diff %= 3600000;
  const minute = Math.floor(diff / 60000); diff %= 60000;
  const second = Math.floor(diff / 1000);
  document.getElementById('days').textContent = String(day).padStart(2,'0');
  document.getElementById('hours').textContent = String(hour).padStart(2,'0');
  document.getElementById('minutes').textContent = String(minute).padStart(2,'0');
  document.getElementById('seconds').textContent = String(second).padStart(2,'0');
}
updateCountdown(); setInterval(updateCountdown,1000);
const wishes = [
  'Bu yıl kalbine iyi gelen insanlar hep yanında olsun. 🤍',
  'Dilediğin güzellikler, ummadığın anda kapını çalsın. ✨',
  'Sağlık, huzur ve kahkaha dolu bir yıl senin olsun. ❄',
  'Hayallerine giden yolda her gün biraz daha güçlen. ⭐'
];
document.getElementById('wishButton').addEventListener('click',()=>{
  const pick = wishes[Math.floor(Math.random()*wishes.length)];
  document.getElementById('wishResult').textContent = pick;
});
