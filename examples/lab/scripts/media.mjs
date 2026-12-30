const $ = (id) => document.getElementById(id);
const time = (sec) => '0:' + String(Math.floor(sec || 0)).padStart(2, '0');
export function media(report, check) {
  const movie = $('movie'),
    audio = $('audio'),
    seek = $('seek');
  const info = $('movieInfo'),
    hint = $('soundInfo');
  const caption = () => t('Cable car · MP4 · 1280 × 720');
  const wave = $('bars');
  const initial = () =>
    t('Left and right alternate for four seconds, then play together.');
  window.addEventListener('demo:language', () => {
    if (hint.dataset.state !== 'fail') hint.textContent = initial();
    if (info.dataset.state !== 'fail')
      info.textContent =
        info.dataset.state === 'pass'
          ? t('Playing · ') + movie.videoWidth + ' × ' + movie.videoHeight
          : caption();
    update();
  });
  const paint = (values) => {
    wave.replaceChildren(
      ...values.map((x) => {
        const bar = document.createElement('i');
        bar.style.height = Math.round(11 + x * 0.8) + '%';
        return bar;
      }),
    );
  };
  paint(Array(64).fill(10));
  check('Local JSON', async () => {
    const r = await fetch(new URL('../data/track.json', import.meta.url));
    if (!r.ok) throw Error('HTTP ' + r.status);
    const track = await r.json();
    if (
      track.seconds !== 8 ||
      !Array.isArray(track.peaks) ||
      track.peaks.length !== 64 ||
      !track.peaks.every((v) => Number.isFinite(v) && v >= 0 && v <= 100)
    )
      throw Error(t('Invalid sample data'));
    const title = () => {
      $('trackTitle').textContent = t(track.title);
    };
    title();
    window.addEventListener('demo:language', title);
    paint(track.peaks);
    update();
    return 'track.json · 64 samples';
  });
  // Check byte ranges independently of successful playback.
  for (const [el, label] of [
    [audio, 'MP3 range'],
    [movie, 'MP4 range'],
  ]) {
    check(label, async () => {
      const r = await fetch(el.src, { headers: { Range: 'bytes=0-1023' } });
      if (r.status !== 206) throw Error('HTTP ' + r.status + t(', expected 206'));
      const span = r.headers.get('Content-Range') || '';
      const data = new Uint8Array(await r.arrayBuffer());
      if (!span.startsWith('bytes 0-1023/') || data.length !== 1024)
        throw Error(t('Invalid byte range'));
      const tag = String.fromCharCode(...data.slice(0, 8));
      if (el === movie && tag.slice(4) !== 'ftyp')
        throw Error(t('Invalid MP4 header'));
      if (el === audio && !tag.startsWith('ID3') && data[0] !== 255)
        throw Error(t('Invalid MP3 header'));
      return '206 · ' + Math.round(Number(span.split('/')[1]) / 1024) + ' KB';
    });
    const item = (report[el.id] = { play: t('Not played'), seek: t('No seeks') });
    const target = el === audio ? hint : info;
    function failure(message) {
      item.play = message;
      target.textContent = message;
      target.dataset.state = 'fail';
    }
    el.addEventListener('error', () =>
      failure(t('Media error. Check ') + el.getAttribute('src')),
    );
    if (el.error) failure(t('Cannot read ') + el.getAttribute('src'));
    el.addEventListener('loadedmetadata', () => {
      item.duration = el.duration;
    });
    if (Number.isFinite(el.duration)) item.duration = el.duration;
    el.addEventListener('playing', () => {
      item.play = t('Played');
      target.dataset.state = 'pass';
      target.textContent =
        el === movie
          ? t('Playing · ') + movie.videoWidth + ' × ' + movie.videoHeight
          : initial();
    });
    el.addEventListener('seeked', () => {
      item.seek = t('Seek to ') + el.currentTime.toFixed(2) + t(' s');
    });
    el.addEventListener('ended', () => {
      item.play = t('Finished');
    });
  }
  // Play within the tap handler to preserve user activation on iOS.
  $('watch').onclick = async () => {
    audio.pause();
    $('cover').hidden = true;
    movie.hidden = false;
    $('poster').hidden = false;
    try {
      await movie.play();
    } catch {
      info.dataset.state = 'fail';
      info.textContent = report.movie.play = t('Try the native player controls');
    }
  };
  $('poster').onclick = () => {
    movie.pause();
    movie.hidden = true;
    $('poster').hidden = true;
    $('cover').hidden = false;
    info.dataset.state = '';
    info.textContent = caption();
  };
  if (!movie.error) info.textContent = caption();
  $('listen').onclick = async () => {
    if (!audio.paused) {
      audio.pause();
      return;
    }
    movie.pause();
    try {
      await audio.play();
    } catch {
      hint.dataset.state = 'fail';
      hint.textContent = report.audio.play = t('Cannot play audio. Check the MP3 file.');
    }
  };
  function update() {
    const seconds = audio.currentTime,
      duration = Number.isFinite(audio.duration) ? audio.duration : 8;
    $('playicon').toggleAttribute('hidden', !audio.paused);
    $('pauseicon').toggleAttribute('hidden', audio.paused);
    $('audioTime').textContent = time(Math.min(seconds, 8)) + ' / ' + time(Math.round(duration));
    $('channel').textContent = audio.paused
      ? audio.ended
        ? t('Ended')
        : 'MP3'
      : seconds >= 4
        ? t('Stereo')
        : Math.floor(seconds) % 2
          ? t('R')
          : t('L');
    seek.value = Math.min(seconds, 8);
    Array.from(wave.children).forEach((bar, i) => bar.classList.toggle('done', i < seconds * 8));
  }
  for (const name of ['pause', 'play', 'ended', 'timeupdate', 'loadedmetadata'])
    audio.addEventListener(name, update);
  seek.oninput = () => {
    audio.currentTime = Number(seek.value);
    update();
  };
  update();
}
