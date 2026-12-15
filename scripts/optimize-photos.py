"""Generate display-sized WebP assets; originals and photo credits stay intact.
Run with Python 3 and Pillow: python3 scripts/optimize-photos.py
"""
from pathlib import Path
from PIL import Image, ImageOps

root = Path(__file__).resolve().parent.parent
out = root / 'assets' / 'places-optimized'
out.mkdir(exist_ok=True)
for source in sorted((root / 'assets' / 'places').glob('*.jpg')):
    with Image.open(source) as original:
        image = ImageOps.exif_transpose(original).convert('RGB')
        thumb = ImageOps.fit(image, (208, 156), method=Image.Resampling.LANCZOS)
        thumb.save(out / f'{source.stem}-thumb.webp', quality=70, method=6)
        for width in (320, 640, 960):
            resized = image.copy()
            resized.thumbnail((width, round(width * image.height / image.width)), Image.Resampling.LANCZOS)
            resized.save(out / f'{source.stem}-{width}.webp', quality=76, method=6)
print(f'Generated {len(list(out.glob("*.webp")))} optimized photos.')
