/* o jogo mudou de endereço: este cache se desliga (só o da pasta do jogo) */
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.registration.unregister()));
