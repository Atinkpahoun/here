import React from "react";
import { FaDownload } from "react-icons/fa";

// Typage des props
interface DownloadQRProps {
  qrRef: React.RefObject<HTMLDivElement>;
  qrSvgRef: React.RefObject<HTMLDivElement>;
  leNom?: string; // Optionnel
}

const DownloadQR: React.FC<DownloadQRProps> = ({ qrRef, qrSvgRef, leNom }) => {
  const downloadPNG = (): void => {
    const canvas = qrRef.current?.querySelector("canvas");
    if (!canvas) {
      console.error("QR code canvas not found!");
      return;
    }

    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = `${leNom || "QRCode"}.png`;
    link.click();
  };

  const downloadSVG = (): void => {
    const svg = qrSvgRef.current?.querySelector("svg");
    if (!svg) {
      console.error("QR code SVG not found!");
      return;
    }

    const svgData = new XMLSerializer().serializeToString(svg);
    const svgBlob = new Blob([svgData], { type: "image/svg+xml" });
    const svgUrl = URL.createObjectURL(svgBlob);

    const link = document.createElement("a");
    link.href = svgUrl;
    link.download = `${leNom || "QRCode"}.svg`;
    link.click();

    URL.revokeObjectURL(svgUrl);
  };

  return (
    <div className="mt-4 flex gap-4">
      <button
        onClick={downloadSVG}
        className="flex items-center bg-[#0000FF] text-white w-20 px-4 py-2 rounded-lg"
        aria-label="Télécharger QR Code en SVG"
      >
        <FaDownload />
        <span className="ml-1">SVG</span>
      </button>
      <button
        onClick={downloadPNG}
        className="flex items-center bg-white border-2 border-[#0000FF] text-[#0000FF] w-20 px-4 py-2 rounded-lg"
        aria-label="Télécharger QR Code en PNG"
      >
        <FaDownload />
        <span className="ml-1">PNG</span>
      </button>
    </div>
  );
};

export default DownloadQR;