  // до первой отрисовки, чтобы не мигала светлая тема
  (function(){
    try{
      var t = localStorage.getItem('pmlc-theme');
      if(t === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
    }catch(e){}
  })();
