"""Checks that everything is installed.   python tools/check_env.py"""
import importlib.util, pathlib, re, shutil, subprocess, sys
root = pathlib.Path(__file__).resolve().parent.parent; bad = 0
def show(ok, name, fix):
    global bad; bad += not ok; print(('OK      ' if ok else 'MISSING ') + name + ('' if ok else f'  ->  {fix}'))
def version(cmd, pat):
    if not shutil.which(cmd[0]): return None
    m = re.search(pat, subprocess.run(cmd, capture_output=True, text=True).stdout); return int(m.group(1)) if m else 99
show(sys.version_info >= (3, 9), 'Python 3.9+', 'install a newer Python')
for mod, pip in (('faster_whisper', 'faster-whisper'), ('numpy', 'numpy'), ('cv2', 'opencv-python')): show(importlib.util.find_spec(mod) is not None, pip, f'pip install {pip}')
v = version(['ffmpeg', '-version'], r'ffmpeg version n?(\d+)\.'); show(bool(v and v >= 7), 'FFmpeg 7+', 'install FFmpeg 7 or newer and put it on PATH')
show(bool(shutil.which('ffprobe')), 'ffprobe', 'comes with FFmpeg')
v = version(['node', '--version'], r'v(\d+)'); show(bool(v and v >= 18), 'Node.js 18+', 'install Node.js LTS')
show((root / 'engine/node_modules/remotion').exists(), 'video engine', f'cd "{root / "engine"}" then: npm install')
print('\nAll good.' if not bad else f'\n{bad} thing(s) to fix.'); sys.exit(bool(bad))
