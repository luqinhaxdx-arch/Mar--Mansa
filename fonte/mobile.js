<script type="module">
{
 const root = document.documentElement, d = document;
 // Esconde botões que este navegador não consegue usar (ex.: tela cheia no iPhone).
 if (!d.fullscreenEnabled) root.classList.add("noFull");
 if (!window.documentPictureInPicture && !(d.pictureInPictureEnabled && HTMLCanvasElement.prototype.captureStream)) root.classList.add("noPip");
 // Em tela cheia (Android), tenta travar a tela na horizontal.
 d.addEventListener("fullscreenchange", () => {
  if (d.fullscreenElement && screen.orientation?.lock) screen.orientation.lock("landscape").catch(() => {});
 });
 // Trava na horizontal onde o sistema permite (Android, app instalado). O iPhone não permite: lá vale o aviso.
 const lock = () => screen.orientation?.lock?.("landscape").catch(() => {});
 lock();
 d.addEventListener("pointerdown", lock, { once: true });
 const full = d.getElementById("turnFull");
 full.hidden = !d.fullscreenEnabled;
 full.onclick = async () => {
  try { await root.requestFullscreen(); } catch {}
 };
}
</script>
