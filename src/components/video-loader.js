(function(){"use strict";document.querySelectorAll('video[data-video]').forEach(function(v){var u=window['__VIDEO_'+v.getAttribute('data-video')+'__'];if(u){v.src=u;v.load();}});})();
