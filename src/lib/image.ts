import { UserError } from "./errors";

export function canvasToBlob(canvas: HTMLCanvasElement, mime: string, quality: number) { return new Promise<Blob>((resolve, reject) => canvas.toBlob((value) => value ? resolve(value) : reject(new UserError("ui.encodeFail")), mime, quality)); }

export async function encodeToTargetSize(source: HTMLCanvasElement, targetBytes: number) {
  let canvas = source;
  for (let resizeAttempt = 0; resizeAttempt < 8; resizeAttempt++) {
    const minimum = await canvasToBlob(canvas, "image/jpeg", .05);
    if (minimum.size <= targetBytes) {
      let best = minimum, bestQuality = .05, low = .05, high = 1;
      for (let qualityAttempt = 0; qualityAttempt < 10; qualityAttempt++) {
        const candidateQuality = (low + high) / 2;
        const candidate = await canvasToBlob(canvas, "image/jpeg", candidateQuality);
        if (candidate.size <= targetBytes) { best = candidate; bestQuality = candidateQuality; low = candidateQuality; }
        else high = candidateQuality;
      }
      return { blob: best, quality: bestQuality, width: canvas.width, height: canvas.height };
    }
    const scale = Math.min(.9, Math.max(.1, Math.sqrt(targetBytes / minimum.size) * .9));
    const nextWidth = Math.max(1, Math.floor(canvas.width * scale));
    const nextHeight = Math.max(1, Math.floor(canvas.height * scale));
    if (nextWidth === canvas.width && nextHeight === canvas.height) break;
    const next = document.createElement("canvas"); next.width = nextWidth; next.height = nextHeight;
    const context = next.getContext("2d"); if (!context) throw new UserError("ui.resizeFail");
    context.fillStyle = "#ffffff"; context.fillRect(0, 0, next.width, next.height); context.drawImage(canvas, 0, 0, next.width, next.height); canvas = next;
  }
  throw new UserError("ui.targetTooSmall");
}

export function acceptsImage(file: File) { return ["image/jpeg", "image/png", "image/webp"].includes(file.type); }
