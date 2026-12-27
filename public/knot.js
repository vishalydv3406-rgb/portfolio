self.onmessage = ({ data: active }) => {
  const buffer = new OffscreenCanvas(1020, 940),
    ctx = buffer.getContext("2d");
  const tau = Math.PI * 2;
  function path(t) {
    const r = 115 + 49 * Math.cos(3 * t);
    return [r * Math.cos(2 * t), r * Math.sin(2 * t), 71 * Math.sin(3 * t)];
  }
  function norm(a) {
    return a.map((x) => x / Math.hypot(...a));
  }
  const cloud = [];
  for (let i = 0; i < 380; i++) {
    const t = (i * tau) / 380,
      a = path(t),
      v = norm(path(t + 0.001).map((x, j) => x - a[j])),
      u = norm([-v[1], v[0], 0]),
      w = v.map(
        (_, j) =>
          v[(j + 1) % 3] * u[(j + 2) % 3] - v[(j + 2) % 3] * u[(j + 1) % 3],
      );
    for (let k = 0; k < 58; k++) {
      const b = (k * tau) / 58,
        [x, y, z] = a.map(
          (s, j) => s + 40 * (Math.cos(b) * u[j] + Math.sin(b) * w[j]),
        );
      const Y = y * 0.85 - z * 0.526,
        Z = y * 0.526 + z * 0.85;
      cloud.push({
        x: 255 + x * 0.91 - Y * 0.414,
        y: 236 + x * 0.414 + Y * 0.91,
        z: Z,
        i,
      });
    }
  }
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  ctx.clearRect(0, 0, 510, 470);
  for (const a of cloud.sort((a, b) => a.z - b.z)) {
    const f = (a.z + 190) / 380,
      hot = active < 0 || Math.floor((a.i * 3) / 380) === active;
    ctx.fillStyle =
      "hsla(" +
      (246 + 37 * Math.sin((a.i * tau) / 380)) +
      ",100%," +
      (56 + f * 32) +
      "%," +
      (0.18 + f * 0.8) * (hot ? 1 : 0.24) +
      ")";
    ctx.beginPath();
    ctx.arc(a.x, a.y, 0.64 + f * 0.67, 0, tau);
    ctx.fill();
  }
  const img = buffer.transferToImageBitmap();
  self.postMessage(img, [img]);
};
