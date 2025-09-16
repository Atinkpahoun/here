import React, { useRef, useState } from "react";
import { QRCodeSVG, QRCodeCanvas } from "qrcode.react";
import UploadColors from "../commposants/UploadColors";
import UploadMenu from "../commposants/Upload";
import DownloadQR from "../commposants/DownloadQR";

const Texte: React.FC = () => {
  const [texte, setTexte] = useState<string>("");
  const [tempColor, setTempColor] = useState<string>("#ffffff");
  const [tempBgColor, setTempBgColor] = useState<string>("#000000");
  const [tempImageInt, setTempImageInt] = useState<string>("");
  const [tempLogoTaille, setTempLogoTaille] = useState<number>(35);
  const [leNom, setLeNom] = useState<string>("");

  const [qrValue, setQrValue] = useState<string>("");
  const [color, setColor] = useState<string>("#ffffff");
  const [bgColor, setBgColor] = useState<string>("#000000");
  const [imageInt, setImageInt] = useState<string>("");
  const [logoTaille, setLogoTaille] = useState<number>(35);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const qrRef = useRef<HTMLDivElement>(null) as React.RefObject<HTMLDivElement>;
  const qrSvgRef = useRef<HTMLDivElement>(null) as React.RefObject<HTMLDivElement>;

  const handleColorChange = (newColor: string, newBgColor: string) => {
    setTempColor(newColor);
    setTempBgColor(newBgColor);
  };

  const handleLogoChange = (newImage: string, newTaille: number) => {
    setTempImageInt(newImage);
    setTempLogoTaille(newTaille);
  };

  const handleClick = (e: React.FormEvent) => {
    e.preventDefault();

    if (!texte.trim()) return;

    // ✅ Démarre le chargement
    setIsGenerating(true);
    setQrValue(""); // Réinitialise pour cacher l’ancien QR pendant le chargement

    // ✅ Simule un délai de 3 secondes
    setTimeout(() => {
      setQrValue(texte);           // Définit la valeur du QR
      setColor(tempColor);         // Applique les styles
      setBgColor(tempBgColor);
      setImageInt(tempImageInt);
      setLogoTaille(tempLogoTaille);
      setIsGenerating(false);  
    }, 3000);
  };

  return (
    <div className="flex flex-wrap justify-center gap-y-5 gap-x-20 doto pt-2 lg:pt-5">
      <form className="flex flex-col items-center md:items-start">
        <h1 className="text-3xl font-bold text-[#0000FF] mb-8">Texte</h1>
        <input
          type="text"
          placeholder="Entrez le texte"
          value={texte}
          className="border-[#0000FF] border p-2 rounded-md w-72 lg:w-80 mb-2 ml-4 md:ml-0 focus:outline-none focus:ring-1 focus:ring-[#0000FF]"
          onChange={(e) => setTexte(e.target.value)}
        />

        <button
          onClick={handleClick}
          className="bg-[#0000FF] text-white font-bold px-4 py-2 rounded-lg mt-4 flex items-center gap-2"
          disabled={isGenerating}
        >
          {isGenerating ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="none"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v8z"
                />
              </svg>
              QR en cours de génération...
            </>
          ) : (
            "Générer QR Code"
          )}
        </button>
      </form>

      <div className="bg-blue-50 rounded-2xl space-y-5 p-4">
        <div ref={qrSvgRef}>
          {qrValue && !isGenerating && ( // ✅ N’affiche que quand chargement terminé
            <div className="p-4 border border-[#0000FF] rounded-lg">
              <QRCodeSVG
                marginSize={2}
                value={qrValue}
                fgColor={color}
                bgColor={bgColor}
                size={250}
                level={"H"}
                imageSettings={
                  imageInt
                    ? {
                        src: imageInt,
                        height: logoTaille,
                        width: logoTaille,
                        excavate: true,
                      }
                    : undefined
                }
              />
            </div>
          )}
        </div>

        <div ref={qrRef} className="hidden">
          {qrValue && !isGenerating && ( // ✅ N’affiche que quand chargement terminé
            <QRCodeCanvas
              marginSize={2}
              value={qrValue}
              fgColor={color}
              bgColor={bgColor}
              size={250}
              level={"H"}
              imageSettings={
                imageInt
                  ? {
                      src: imageInt,
                      height: logoTaille,
                      width: logoTaille,
                      excavate: true,
                    }
                  : undefined
              }
            />
          )}
        </div>

        {qrValue && !isGenerating && ( // ✅ Bouton de téléchargement disponible après chargement
          <DownloadQR qrRef={qrRef} qrSvgRef={qrSvgRef} leNom={leNom} />
        )}

        <UploadColors onColorChange={handleColorChange} />
        <UploadMenu onLogoChange={handleLogoChange} />

        <div>
          <input
            placeholder="Donnez un nom au code"
            type="text"
            name="nomcode"
            className="border p-2 w-54 border-[#0000FF] rounded-md focus:outline-none focus:ring-1 focus:ring-[#0000FF]"
            onChange={(e) => setLeNom(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

export default Texte;