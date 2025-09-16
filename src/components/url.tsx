import React, { useState, useRef} from "react";
import { QRCodeSVG, QRCodeCanvas } from "qrcode.react";
import UploadMenu from "../commposants/Upload";
import UploadColors from "../commposants/UploadColors";
import DownloadQR from "../commposants/DownloadQR";



const Url: React.FC = () => {
  const [qrValue, setQrValue] = useState<string>("");
  const [color, setColor] = useState<string>("#ffffff");
  const [bgColor, setBgColor] = useState<string>("#000000");
  const [imageInt, setImageInt] = useState<string>("");
  const [logoTaille, setLogoTaille] = useState<number>(35);
  const [leNom, setLeNom] = useState<string>("");
  const [error, setError] = useState<string>("");

  const [url, setUrl] = useState<string>("");
  const [tempColor, setTempColor] = useState<string>("#ffffff");
  const [tempBgColor, setTempBgColor] = useState<string>("#000000");
  const [tempImageInt, setTempImageInt] = useState<string>("");
  const [tempLogoTaille, setTempLogoTaille] = useState<number>(35);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

    const qrRef = useRef<HTMLDivElement>(null) as React.RefObject<HTMLDivElement>;
    const qrSvgRef = useRef<HTMLDivElement>(null) as React.RefObject<HTMLDivElement>;

  const isValidUrl = (str: string) => {
    try {
      new URL(str);
      return true;
    } catch {
      return false;
    }
  };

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

    if (!isValidUrl(url)) {
      setError("Veuillez entrer une URL valide.");
      return;
    }

    setError("");
    setIsGenerating(true);

    setTimeout(() => {
      setQrValue(url);
      setColor(tempColor);
      setBgColor(tempBgColor);
      setImageInt(tempImageInt);
      setLogoTaille(tempLogoTaille);
      setIsGenerating(false);
    }, 3000);
  };

  return (
    <section>
      <div className="flex flex-wrap justify-center gap-y-5 gap-x-20 doto pt-2 lg:pt-5">
        <form className="flex flex-col items-center md:items-start" action="">
          <h1 className="text-3xl font-bold text-[#0000FF] mb-5 md:mb-8">Lien/URL</h1>
          <input
            type="url"
            value={url}
            className={`border-[#0000FF] border p-2 rounded-md w-72 lg:w-80 mb-2 ml-4 md:ml-0 focus:outline-none focus:ring-1 focus:ring-[#0000FF] ${
              error && "border-red-500"
            }`}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Entrez une URL"
          />

          {error && <p className="text-red-500">{error}</p>}

          <button
            onClick={handleClick}
            className="bg-[#0000FF] text-white font-bold px-4 py-2 rounded-lg mt-4 flex items-center gap-2 disabled:opacity-50"
            disabled={isGenerating}
          >
            {isGenerating ? (
              <>
                <svg
                  className="animate-spin h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                  ></path>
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
            {qrValue && !isGenerating && (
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
            {qrValue && !isGenerating && (
              <QRCodeCanvas
                marginSize={2}
                value={qrValue}
                fgColor={color}
                bgColor={bgColor}
                size={200}
                level={"M"}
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

          {qrValue && !isGenerating && (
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
    </section>
  );
};

export default Url;