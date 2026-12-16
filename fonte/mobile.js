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
 // Aviso para girar o celular.
 try { if (sessionStorage.getItem("mare-mansa-vertical")) root.classList.add("portraitOk"); } catch {}
 const full = d.getElementById("turnFull");
 full.hidden = !d.fullscreenEnabled;
 full.onclick = async () => {
  try { await root.requestFullscreen(); } catch {}
 };
 d.getElementById("turnSkip").onclick = () => {
  root.classList.add("portraitOk");
  try { sessionStorage.setItem("mare-mansa-vertical", "1"); } catch {}
 };
}
</script>
