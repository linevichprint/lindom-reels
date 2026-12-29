"""Lays a take's own sound onto a music wav at a given time: mix_at.py <music.wav (in/out)> <take gain> <SRC.MOV>:<src start s>:<len s>:<at s> ..."""
import sys, os, subprocess, tempfile, wave, numpy as np
SR = 44100
B = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "node_modules/@remotion/compositor-darwin-arm64")
def rd(p):
    w = wave.open(p); a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    return a.reshape(-1, w.getnchannels())
music, gain, segs = sys.argv[1], float(sys.argv[2]), sys.argv[3:]
m = rd(music); m = m if m.shape[1] == 2 else np.repeat(m, 2, 1)
real = np.zeros(len(m), np.float32)
for s in segs:
    src, st, d, at = s.rsplit(":", 3)
    tmp = tempfile.mktemp(suffix=".wav")
    subprocess.run([B + "/ffmpeg", "-v", "error", "-y", "-ss", st, "-t", d, "-i", src, "-vn", "-ac", "1", "-ar", str(SR), tmp], env=dict(os.environ, DYLD_LIBRARY_PATH=B), check=True)
    a = rd(tmp)[:, 0]; os.remove(tmp)
    a = a / (np.percentile(np.abs(a), 99.5) + 1e-6) * 0.7
    L = len(a); a *= np.minimum(1, np.minimum(np.arange(L), L - np.arange(L)) / 441.0)
    i = int(float(at) * SR); j = min(len(real), i + L); real[i:j] += a[: j - i]
out = m * gain + real[:, None]
out = np.clip(out / max(1, np.abs(out).max() / 0.95), -1, 1)
w = wave.open(music, "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes()); w.close()
