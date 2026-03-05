export interface PdfConversionResult {
  imageUrl: string;
  file: File | null;
  error?: string;
}

export async function convertPdfToImage(file: File): Promise<PdfConversionResult> {
  try {
    // 1️⃣ Prevent running on the server
    if (typeof window === "undefined") {
      return { imageUrl: "", file: null, error: "PDF conversion must run in the browser" };
    }

    // 2️⃣ Dynamic browser-only import
    const pdfjsLib = await import("pdfjs-dist/legacy/build/pdf.mjs");
    const pdfjsWorker = await import("pdfjs-dist/legacy/build/pdf.worker.min.mjs?url");

    pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker.default;

    // 3️⃣ Load PDF
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

    // 4️⃣ Get first page (you can loop for multi-page)
    const page = await pdf.getPage(1);

    // 5️⃣ Prepare canvas
    const viewport = page.getViewport({ scale: 3 });
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");

    if (!context) throw new Error("Failed to get canvas context");

    canvas.width = viewport.width;
    canvas.height = viewport.height;

    // 6️⃣ Render page to canvas
    await page.render({
      canvas,             // ✅ Required by TypeScript
      canvasContext: context,
      viewport,
    }).promise;

    // 7️⃣ Convert canvas to Blob
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((b) => {
        if (!b) reject("Blob conversion failed");
        else resolve(b);
      }, "image/png");
    });

    // 8️⃣ Make a File from Blob
    const imageFile = new File([blob], file.name.replace(/\.pdf$/i, ".png"), {
      type: "image/png",
    });

    return { imageUrl: URL.createObjectURL(blob), file: imageFile };

  } catch (err) {
    console.error("PDF conversion error:", err);
    return { imageUrl: "", file: null, error: String(err) };
  }
}