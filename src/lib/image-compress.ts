export async function compressImageToWebP(
  file: File,
  maxDimension = 1200,
  quality = 0.84
): Promise<Blob> {
  if (typeof window === "undefined") {
    return file;
  }

  const imageBitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxDimension / Math.max(imageBitmap.width, imageBitmap.height));
  const width = Math.max(1, Math.round(imageBitmap.width * scale));
  const height = Math.max(1, Math.round(imageBitmap.height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    imageBitmap.close();
    return file;
  }

  ctx.drawImage(imageBitmap, 0, 0, width, height);
  imageBitmap.close();

  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob((result) => resolve(result), "image/webp", quality);
  });

  return blob ?? file;
}

export async function cropAndCompressImageToWebP(
  file: File,
  targetWidth = 960,
  targetHeight = 1200,
  quality = 0.85
): Promise<Blob> {
  if (typeof window === "undefined") {
    return file;
  }

  const imageBitmap = await createImageBitmap(file);
  const targetRatio = targetWidth / targetHeight; // 4:5 = 0.8
  const sourceRatio = imageBitmap.width / imageBitmap.height;

  let sx = 0;
  let sy = 0;
  let sw = imageBitmap.width;
  let sh = imageBitmap.height;

  if (sourceRatio > targetRatio) {
    sw = Math.round(imageBitmap.height * targetRatio);
    sx = Math.round((imageBitmap.width - sw) / 2);
  } else if (sourceRatio < targetRatio) {
    sh = Math.round(imageBitmap.width / targetRatio);
    sy = Math.round((imageBitmap.height - sh) / 2);
  }

  const canvas = document.createElement("canvas");
  canvas.width = targetWidth;
  canvas.height = targetHeight;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    imageBitmap.close();
    return file;
  }

  ctx.drawImage(imageBitmap, sx, sy, sw, sh, 0, 0, targetWidth, targetHeight);
  imageBitmap.close();

  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob((result) => resolve(result), "image/webp", quality);
  });

  return blob ?? file;
}

export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
