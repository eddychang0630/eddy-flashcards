export function createPlayback({ Audio, navigator, reportError }) {
  let active;

  function stop() {
    reportError("");
    if (!active) return;
    const { audio, button } = active;
    active = undefined;
    audio.onended = null;
    audio.onerror = null;
    audio.pause();
    button.setAttribute("aria-pressed", "false");
  }

  function toggle(button, source) {
    const wasPlaying = active?.button === button;
    stop();
    if (wasPlaying || !source) return;

    const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent ?? "") ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    try {
      const session = navigator.audioSession;
      const type = isIOS ? "playback" : "ambient";
      if (session && session.type !== type) session.type = type;
    } catch {
      // Keep pronunciation available when the browser controls the session.
    }

    const audio = new Audio(source);
    active = { button, audio };
    button.setAttribute("aria-pressed", "true");
    const fail = () => {
      if (active?.audio !== audio) return;
      stop();
      reportError("音檔播放失敗，請再試一次。");
    };
    audio.onended = () => { if (active?.audio === audio) stop(); };
    audio.onerror = fail;
    audio.play()?.catch(fail);
  }

  return { toggle, stop };
}
