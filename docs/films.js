// The markup alone starts and loops every film. This file adds what markup cannot do: a click, Enter or Space
// stops one film until it leaves the screen, the light under a film shows its position, and an animated image
// shows the same recording when the browser refuses to play (Low Power Mode on an iPhone).
// It also repeats the drawings while they are on screen and marks the active section in the bar.
const EVENTS_THAT_MOVE_THE_LIGHT = ["playing", "seeked", "pause"];
const RESULT_MS = 2600;
const READING_LINE = 0.35;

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

// All parts of a drawing get the same length, so the finished picture stays readable and the next run starts in step.
function repeat(drawing) {
  const parts = drawing.getAnimations({ subtree: true });
  const endOf = (part) => part.effect.getComputedTiming().endTime;
  const cycle = Math.max(...parts.map(endOf)) + RESULT_MS;
  for (const part of parts) {
    part.currentTime = 0;
    part.effect.updateTiming({ endDelay: cycle - endOf(part) });
  }
  parts[0].addEventListener("finish", () => parts.forEach((part) => part.play()));
  return parts;
}

function animate(drawing) {
  let parts;
  watch(drawing, "0px", (isOnScreen) => {
    parts ??= repeat(drawing);
    for (const part of parts) {
      if (isOnScreen) part.play();
      else part.pause();
    }
  });
}

document.querySelectorAll(".fig").forEach(animate);

// The last passed section keeps its mark until the next section with a link arrives. Contact is too short to reach the line.
const links = [...document.querySelectorAll(".sections a")];
const headings = links.map((link) => document.querySelector(link.hash));

function markSection() {
  const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const active = atEnd ? links.length - 1 : headings.findLastIndex((heading) => heading.getBoundingClientRect().top <= innerHeight * READING_LINE);
  links.forEach((link, i) => { link.ariaCurrent = i === active ? "location" : null; });
}

for (const event of ["scroll", "resize", "load"]) addEventListener(event, markSection, { passive: true });
markSection();
