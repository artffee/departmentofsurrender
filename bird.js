(() => {
  const bird=document.querySelector('[data-escaped]');
  if(!bird)return;
  const key='dos.bird.'+bird.dataset.escaped;
  const mark=()=>{bird.textContent='✓ Bird found · Return to the hunt →';bird.setAttribute('aria-label',bird.textContent)};
  try{if(localStorage.getItem(key)==='1')mark()}catch{}
  bird.addEventListener('click',e=>{
    if(bird.querySelector('img')){
      e.preventDefault();
      try{localStorage.setItem(key,'1');mark()}
      catch{bird.textContent='Allow local storage to collect birds. Return to the hunt →'}
    }
  });
})();
