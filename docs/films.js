// The markup alone starts and loops every film. This file adds what markup cannot do: a click, Enter or Space
// stops one film until it leaves the screen, the light under a film shows its position, and an animated image
// shows the same recording when the browser refuses to play (Low Power Mode on an iPhone).
const EVENTS_THAT_MOVE_THE_LIGHT = ["playing", "seeked", "pause"];

function watch(film, rootMargin, react) {
  new IntersectionObserver((entries) => react(entries.at(-1).isIntersecting), { rootMargin }).observe(film);
}

function control(film) {
  const video = film.querySelector("video");
  const button = film.querySelector("button");
  const light = film.querySelector(".progress span").animate({ transform: ["translateX(-100%)", "none"] }, { iterations: Infinity });
  light.pause();
  let near = false;
  let stopped = false;
  let animatedImage;

  async function play() {
    try {
      await video.play();
      animatedImage?.remove();
      animatedImage = undefined;
    } catch (error) {
      if (error.name === "NotAllowedError") showAnimatedImage();
      // A pause() during loading rejects the pending play() with AbortError.
      else if (error.name !== "AbortError") throw error;
    }
  }

  function showAnimatedImage() {
    if (animatedImage) return;
    animatedImage = new Image();
    animatedImage.alt = "";
    animatedImage.src = video.currentSrc.replace(/-(av1|h264)\.mp4$/, ".avif");
    button.before(animatedImage);
    update();
  }

  function update() {
    const playing = near && !stopped && !document.hidden;
    button.ariaPressed = stopped;
    if (animatedImage) animatedImage.hidden = !playing;
    if (!playing) video.pause();
    else if (video.paused) play();
  }

  function moveLight() {
    if (!video.duration) return;
    light.effect.updateTiming({ duration: video.duration * 1000 });
    light.currentTime = video.currentTime * 1000;
    if (video.paused) light.pause();
    else light.play();
  }

  for (const event of EVENTS_THAT_MOVE_THE_LIGHT) video.addEventListener(event, moveLight);
  document.addEventListener("visibilitychange", update);
  button.addEventListener("click", () => {
    stopped = !stopped;
    update();
  });
  watch(film, "50% 0px", (isNear) => {
    near = isNear;
    update();
  });
  watch(film, "0px", (isOnScreen) => {
    if (!isOnScreen) stopped = false;
    update();
  });
}

document.querySelectorAll(".film").forEach(control);
