import React, { useRef, useState } from "react";
import { QRCodeSVG, QRCodeCanvas } from "qrcode.react";
import UploadMenu from "../commposants/Upload";
import UploadColors from "../commposants/UploadColors";
import DownloadQR from "../commposants/DownloadQR";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";


const Tel: React.FC = () => {
  const [tel, setTel] = useState<string>("");
  const [tempColor, setTempColor] = useState<string>("#ffffff");
  const [tempBgColor, setTempBgColor] = useState<string>("#000000");
  const [tempImageInt, setTempImageInt] = useState<string>("");
  const [tempLogoTaille, setTempLogoTaille] = useState<number>(35);

  const [qrValue, setQrValue] = useState<string>("");
  const [color, setColor] = useState<string>("#ffffff");
  const [bgColor, setBgColor] = useState<string>("#000000");
  const [imageInt, setImageInt] = useState<string>("");
  const [logoTaille, setLogoTaille] = useState<number>(35);
  const [leNom, setLeNom] = useState<string>("");
  const [error, setError] = useState<string>("");

  const [showQr, setShowQr] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const qrRef = useRef<HTMLDivElement>(null) as React.RefObject<HTMLDivElement>;
  const qrSvgRef = useRef<HTMLDivElement>(null) as React.RefObject<HTMLDivElement>;

  const [isGenerating, setIsGenerating] = useState<boolean>(false)

  const validatePhoneNumber = (phone: string) => {
    const phoneRegex = /^[+]?[0-9]{7,15}$/;
    return phoneRegex.test(phone);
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

    if (!validatePhoneNumber(tel)) {
      setError("Numéro de téléphone invalide !");
      setIsGenerating(true);
      setQrValue("");
      return;
    }

    setError("");
    setColor(tempColor);
    setBgColor(tempBgColor);
    setImageInt(tempImageInt);
    setLogoTaille(tempLogoTaille);
    setQrValue(tel);

    setShowQr(false);
    setLoading(true);

  
    setTimeout(() => {
      setShowQr(true);
      setLoading(false);
    }, 3000);
  };



  return (
    <div className="flex flex-wrap justify-center gap-y-5 gap-x-20 doto pt-2 lg:pt-5">
      <form className="flex flex-col items-center md:items-start">
        <h1 className="text-3xl font-bold text-[#0000FF] mb-8">Téléphone</h1>
        <PhoneInput defaultCountry="bj" value={tel} onChange={setTel} />
        {error && <p className="text-red-500 mt-2">{error}</p>}

        <button
          onClick={handleClick}
          className="bg-[#0000FF] text-white font-bold px-4 py-2 rounded-lg mt-4 flex items-center gap-2"
          disabled={loading}
        >
          {loading ? (
            <>
              <svg
                className="animate-spin h-5 w-5 text-white"
                viewBox="0 0 24 24"
              >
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
          {qrValue && !isGenerating && (
            <div className="p-4 border border-[#0000FF] rounded-lg">
              <QRCodeSVG
                marginSize={2}
                value={`tel:${qrValue}`}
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
          {qrValue && (
            <QRCodeCanvas
              marginSize={2}
              value={`tel:${qrValue}`}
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

        {qrValue && showQr && (
          <DownloadQR qrRef={qrRef} qrSvgRef={qrSvgRef} leNom={leNom} />
        )}

        <UploadColors onColorChange={handleColorChange} />
        <UploadMenu onLogoChange={handleLogoChange} />

        <input
          type="text"
          name="nomcode"
          placeholder="Donnez un nom au code"
          className="border p-2 w-54 border-[#0000FF] rounded-md focus:outline-none focus:ring-1 focus:ring-[#0000FF]"
          onChange={(e) => setLeNom(e.target.value)}
        />
      </div>
    </div>
  );
};

export default Tel;