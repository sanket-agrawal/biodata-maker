import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const A4_WIDTH_PX = 794;
const A4_HEIGHT_PX = 1123;

async function prepareClonedElement(elementId: string): Promise<{
  tempContainer: HTMLDivElement;
  clone: HTMLElement;
  captureHeight: number;
}> {
  const element = document.getElementById(elementId);
  if (!element) {
    throw new Error('Template element not found');
  }

  // Ensure all Google Fonts (Playfair, Cinzel, Devanagari, etc.) are loaded before rasterizing
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    await document.fonts.ready;
  }

  const tempContainer = document.createElement('div');
  tempContainer.style.position = 'fixed';
  tempContainer.style.left = '-9999px';
  tempContainer.style.top = '0';
  tempContainer.style.width = `${A4_WIDTH_PX}px`;
  tempContainer.style.zIndex = '-1';
  document.body.appendChild(tempContainer);

  const clone = element.cloneNode(true) as HTMLElement;
  clone.style.transform = 'none';
  clone.style.margin = '0';
  clone.style.boxShadow = 'none';
  clone.style.width = `${A4_WIDTH_PX}px`;
  tempContainer.appendChild(clone);

  // Wait for all images inside the cloned node
  const images = clone.getElementsByTagName('img');
  await Promise.all(
    Array.from(images).map((img) => {
      if (img.complete && img.naturalWidth > 0) return Promise.resolve();
      return new Promise<void>((resolve) => {
        img.onload = () => resolve();
        img.onerror = () => resolve();
      });
    })
  );

  // Brief tick for layout stabilization
  await new Promise((resolve) => setTimeout(resolve, 60));

  const captureHeight = Math.max(A4_HEIGHT_PX, clone.scrollHeight);

  return { tempContainer, clone, captureHeight };
}

export async function generatePDF(elementId: string, filename: string = 'biodata.pdf') {
  let tempContainer: HTMLDivElement | null = null;
  try {
    const prepared = await prepareClonedElement(elementId);
    tempContainer = prepared.tempContainer;
    const { clone, captureHeight } = prepared;

    const bgColor = window.getComputedStyle(clone).backgroundColor || '#ffffff';

    const canvas = await html2canvas(clone, {
      scale: 3,
      useCORS: true,
      allowTaint: false,
      logging: false,
      backgroundColor: bgColor,
      width: A4_WIDTH_PX,
      height: captureHeight,
      windowWidth: A4_WIDTH_PX,
      windowHeight: captureHeight,
    });

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    const pdfWidth = 210;
    const pdfHeight = 297;

    // Slice cleanly into 1 or more A4 pages if content grows beyond 1123px
    const pageCanvasHeight = Math.round((A4_HEIGHT_PX / A4_WIDTH_PX) * canvas.width);
    const totalPages = Math.max(1, Math.ceil(canvas.height / pageCanvasHeight));

    for (let page = 0; page < totalPages; page++) {
      if (page > 0) {
        pdf.addPage();
      }

      const sourceY = page * pageCanvasHeight;
      const sliceHeight = Math.min(pageCanvasHeight, canvas.height - sourceY);

      const pageCanvas = document.createElement('canvas');
      pageCanvas.width = canvas.width;
      pageCanvas.height = pageCanvasHeight;

      const ctx = pageCanvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, pageCanvas.width, pageCanvas.height);
        ctx.drawImage(
          canvas,
          0,
          sourceY,
          canvas.width,
          sliceHeight,
          0,
          0,
          canvas.width,
          sliceHeight
        );
      }

      // PNG preserves crisp serif typography and thin gold filigree borders without JPEG artifacts
      const imgData = pageCanvas.toDataURL('image/png');
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight, undefined, 'FAST');
    }

    pdf.save(filename);
    return true;
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw error;
  } finally {
    if (tempContainer && tempContainer.parentNode) {
      tempContainer.parentNode.removeChild(tempContainer);
    }
  }
}

export async function generateImage(
  elementId: string,
  format: 'png' | 'jpg' = 'png',
  filename?: string
) {
  let tempContainer: HTMLDivElement | null = null;
  try {
    const prepared = await prepareClonedElement(elementId);
    tempContainer = prepared.tempContainer;
    const { clone, captureHeight } = prepared;

    const bgColor = window.getComputedStyle(clone).backgroundColor || '#ffffff';

    const canvas = await html2canvas(clone, {
      scale: 3,
      useCORS: true,
      allowTaint: false,
      logging: false,
      backgroundColor: bgColor,
      width: A4_WIDTH_PX,
      height: captureHeight,
      windowWidth: A4_WIDTH_PX,
      windowHeight: captureHeight,
    });

    const mimeType = format === 'jpg' ? 'image/jpeg' : 'image/png';
    const quality = format === 'jpg' ? 0.96 : 1.0;

    await new Promise<void>((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error('Failed to generate image blob'));
            return;
          }
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = filename || `biodata.${format}`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          resolve();
        },
        mimeType,
        quality
      );
    });

    return true;
  } catch (error) {
    console.error('Error generating image:', error);
    throw error;
  } finally {
    if (tempContainer && tempContainer.parentNode) {
      tempContainer.parentNode.removeChild(tempContainer);
    }
  }
}
