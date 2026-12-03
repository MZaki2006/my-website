from PIL import Image, ImageOps, ImageEnhance, ImageFilter, ImageDraw
import random, os

here = os.path.dirname(os.path.abspath(__file__))
img = Image.open(os.path.join(here, "original.jpg")).convert("RGB")
w, h = img.size

# Crop to a tighter editorial portrait (4:5)
cw = int(w * 0.92)
ch = int(cw * 1.25)
left = (w - cw) // 2
top = max(0, int(h * 0.08))
if top + ch > h:
    ch = h - top
img = img.crop((left, top, left + cw, top + ch))

# Channel-mixed B&W (red-heavy: darkens the blue sky dramatically, keeps skin bright)
r, g, b = img.split()
bw = Image.merge("RGB", (r, g, b)).convert("L", (0.40, 0.45, 0.15, 0))
bw = ImageOps.autocontrast(bw, cutoff=1)
bw = ImageEnhance.Contrast(bw).enhance(1.2)
bw = bw.filter(ImageFilter.UnsharpMask(radius=2, percent=80, threshold=2))

# Vignette
W, H = bw.size
grad = Image.radial_gradient("L")  # 256x256, black center -> white edge
grad = grad.resize((int(W * 1.5), int(H * 1.5)))
ox, oy = (grad.width - W) // 2, int((grad.height - H) * 0.42)
grad = grad.crop((ox, oy, ox + W, oy + H))
mask = grad.point(lambda v: max(0, 255 - int(max(0, v - 120) * 1.6)))
black = Image.new("L", (W, H), 10)
bw = Image.composite(bw, black, mask)

# Film grain
random.seed(7)
noise = Image.effect_noise((W, H), 22)
bw = Image.blend(bw, noise, 0.06)

bw.save(os.path.join(here, "portrait-bw.jpg"), quality=92)
print("saved", bw.size)
