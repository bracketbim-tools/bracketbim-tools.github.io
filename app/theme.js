  // до первой отрисовки, чтобы не мигала светлая тема
  (function(){
    try{
      var t = localStorage.getItem('pmlc-theme');
      if(t === 'auto') document.documentElement.removeAttribute('data-theme');
      if(t === 'light') document.documentElement.setAttribute('data-theme', 'light');
    }catch(e){}
  })();
