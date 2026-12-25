// 1) POP-IN BOUNCE (Paste on Scale: set 2 keyframes 0% -> 100% over 8-10 frames)
amp = 0.06; freq = 2.6; decay = 5.5;
n = 0;
if (numKeys > 0) {
  n = nearestKey(time).index;
  if (key(n).time > time) n--;
}
if (n == 0) { t = 0; } else { t = time - key(n).time; }
if (n > 0 && t < 1.2) {
  v = velocityAtTime(key(n).time - thisComp.frameDuration / 10);
  value + v * amp * Math.sin(freq * t * 2 * Math.PI) / Math.exp(decay * t);
} else { value; }

// 2) SMOOTH FLOATING ICON (Paste on Position for brain, bulb, Q&A, glass cards)
freq = 0.85; amp = 10;
[value[0], value[1] + Math.sin(time * freq * 2 * Math.PI) * amp];

// 3) CONTINUOUS GEAR ROTATION (Paste on Rotation — used in V6 Gear-Brain!)
time * 90; // 90 degrees per second clockwise (use -90 for reverse)

// 4) SUBTLE GLOW BREATHING PULSE (Paste on Glow Intensity)
1.2 + Math.sin(time * 2.4) * 0.35;

// 5) IMPACT CAMERA SHAKE (Paste on Position of Null/Adjustment Layer for 0.2s hit)
wiggle(18, 12);