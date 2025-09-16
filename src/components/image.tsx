import React, { useRef, useState} from "react";
import { QRCodeSVG, QRCodeCanvas } from "qrcode.react";
import UploadColors from "../commposants/UploadColors";
import UploadMenu from "../commposants/Upload";
import DownloadQR from "../commposants/DownloadQR";


const QRGenerator: React.FC = () => {
  
  const [image,] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState<string>("");
  const [qrData, setQrData] = useState<string>(""); 
  const [color, setColor] = useState<string>("#ffffff");
  const [bgColor, setBgColor] = useState<string>("#000000");
  const [imageInt, setImageInt] = useState<string>("");
  const [logoTaille, setLogoTaille] = useState<number>(35);
  const [leNom, setLeNom] = useState<string>("");

  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  const [tempColor, setTempColor] = useState<string>("#ffffff");
  const [tempBgColor, setTempBgColor] = useState<string>("#000000");
  const [tempImageInt, setTempImageInt] = useState<string>("");
  const [tempLogoTaille, setTempLogoTaille] = useState<number>(35);

  const qrRef = useRef<HTMLDivElement>(null) as React.RefObject<HTMLDivElement>;
  const qrSvgRef = useRef<HTMLDivElement>(null) as React.RefObject<HTMLDivElement>;


 const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();

    if (!imageUrl) return;

    setIsGenerating(true); // ✅ Démarre le chargement
    setQrData("");        // ✅ Cache l’ancien QR pendant génération

    // ✅ Simule un délai de 3 secondes
    setTimeout(() => {
      setQrData(imageUrl);         // Définit la valeur du QR
      setColor(tempColor);         // Applique les styles
      setBgColor(tempBgColor);
      setImageInt(tempImageInt);
      setLogoTaille(tempLogoTaille);
      setIsGenerating(false);      // Termine le chargement
    }, 3000);
  };

  const handleColorChange = (newColor: string, newBgColor: string) => {
    setTempColor(newColor);
    setTempBgColor(newBgColor);
  };

  const handleLogoChange = (newImage: string, newTaille: number) => {
    setTempImageInt(newImage);
    setTempLogoTaille(newTaille);
  };

  return (
    <div className="flex flex-wrap justify-center gap-y-5 gap-x-20 doto pt-2 lg:pt-5">
      <form className="flex flex-col items-center md:items-start">
        <h1 className="text-3xl font-bold text-[#0000FF] mb-8">Image</h1>
        <input  
            type="file" 
            accept="image/*"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              if (!file) return;

              const formData = new FormData();
              formData.append("file", file);
              formData.append("upload_preset", "ml_default");

              try {
                const res = await fetch(
                  "https://api.cloudinary.com/v1_1/doi88qsgq/image/upload",
                  {
                    method: "POST",
                    body: formData,
                  }
                );
                const data = await res.json();
                if (data.secure_url) {
                  setImageUrl(data.secure_url);
                }
              } catch (error) {
                console.error("Erreur upload:", error);
              }
            }}
          />

          {imageUrl && (
            <img
              src={imageUrl}
              alt="Aperçu Cloudinary"
              className="w-40 h-40 object-cover rounded-lg mt-4"
            />
          )}


        {image && (
          <img
            src={image}
            alt="Aperçu"
            className="w-40 h-40 object-cover rounded-lg mt-4"
          />
        )}

        <button
          onClick={handleGenerate}
          className="bg-[#0000FF] text-white font-bold px-4 py-2 rounded-lg mt-4"
           disabled={!imageUrl || isGenerating}
        >
          {isGenerating ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white inline mr-2" viewBox="0 0 24 24">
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
            "Générer QRCode"
          )}
        </button>
      </form>

      <div className="bg-blue-50 rounded-2xl space-y-5 p-4">
        {qrData && !isGenerating && (
          <div ref={qrSvgRef} className="p-4 border border-[#0000FF] rounded-lg">
            <QRCodeSVG
              marginSize={2}
              value={qrData}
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

        {qrData && (
          <div ref={qrRef} className="hidden">
            <QRCodeCanvas
              marginSize={2}
              value={qrData}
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

        {qrData && !isGenerating &&  (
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

export default QRGenerator;