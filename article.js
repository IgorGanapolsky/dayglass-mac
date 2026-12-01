// Wide screens show the contents list beside the article; small screens keep it folded.
(function(){var d=document.querySelector('.toc details');if(!d)return;var mq=window.matchMedia('(min-width:1100px)');function sync(){if(mq.matches)d.open=true;}sync();if(mq.addEventListener)mq.addEventListener('change',sync);})();
