const viewer = document.querySelector('dialog');
const view = viewer.querySelector('.view');
const enlarged = view.querySelector('img');
document.querySelectorAll('.zoom').forEach(button => {
  button.addEventListener('click', () => {
    const image = button.querySelector('img');
    enlarged.src = image.src;
    enlarged.alt = image.alt;
    viewer.querySelector('#label').textContent = image.alt;
    view.classList.remove('full');
    viewer.showModal();
    view.scrollTo(0, 0);
  });
});
viewer.querySelector('button').onclick = () => viewer.close();
viewer.addEventListener('click', e => {
  if (e.target === viewer) viewer.close();
});
enlarged.addEventListener('click', e => {
  const rect = enlarged.getBoundingClientRect();
  const x = e.offsetX / rect.width, y = e.offsetY / rect.height;
  if (view.classList.toggle('full')) {
    view.scrollTo(enlarged.width*x-view.clientWidth/2, enlarged.height*y-view.clientHeight/2);
  }
});
const anchors = [...document.querySelectorAll('nav a[href^="#"]:not(.sign)')];
function updateSection(){
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 5;
  const active = atEnd ? anchors.at(-1) : anchors.filter(a => document.querySelector(a.hash).getBoundingClientRect().top < innerHeight * .33).at(-1) || anchors[0];
  for(const a of anchors) {
    if(a === active) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
}
addEventListener('scroll',updateSection,{passive:true});
addEventListener('resize',updateSection);
updateSection();
