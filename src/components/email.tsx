import React, { useRef, useState } from "react";
import { QRCodeSVG, QRCodeCanvas } from "qrcode.react";
import UploadMenu from "../commposants/Upload.js";
import UploadColors from "../commposants/UploadColors.js";
import DownloadQR from "../commposants/DownloadQR.js";

const email = () => {
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [color, setColor] = useState("#ffffff");
  const [bgColor, setBgColor] = useState("#000000");
  const [imageInt, setImageInt] = useState("");
  const [logoTaille, setLogoTaille] = useState(35);
  const [leNom, setLeNom] = useState("");
  const [error, setError] = useState("");
  const [qrValue, setQrValue] = useState("");
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [qrReady,] = useState(false);
  const qrRef = useRef<HTMLDivElement>(null) as React.RefObject<HTMLDivElement>;
  const qrSvgRef = useRef<HTMLDivElement>(null) as React.RefObject<HTMLDivElement>;



  // Génère le lien mailto dynamique
  const generateMailtoLink = () => {
    if (!email) return "";
    return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const validateEmail = (email:string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleColorChange = (newColor:any, newBgColor:any) => {
    setColor(newColor);
    setBgColor(newBgColor);
  };

  const handleLogoChange = (newImage:any, newTaille:any) => {
    setImageInt(newImage);
    setLogoTaille(newTaille);
  };

   const handleClick = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      setError("Adresse Mail invalide !");
      setQrValue("");
      return;
    }

    setError("");
    setIsGenerating(true); // ✅ Active le chargement — c'était manquant !
    setQrValue("");        // ✅ Cache l’ancien QR pendant génération

    // ✅ Délai harmonisé à 3 secondes
    setTimeout(() => {
      setQrValue(email);   // Définit la valeur (utilisée pour affichage conditionnel)
      setColor(color);     // Garde les couleurs actuelles (ou applique temp si tu veux)
      setBgColor(bgColor);
      // Optionnel : appliquer tempColor/tempBgColor si tu veux un système de "preview"
      setIsGenerating(false); // ✅ Termine le chargement
    }, 3000);
  };

  return (
    <div className="flex flex-wrap justify-center gap-y-5 gap-x-20 doto pt-2 lg:pt-5">
      <form className="flex flex-col items-start">
        <h1 className="text-3xl font-bold text-[#0000FF] mb-8">Email</h1>
        <input
          type="text"
          placeholder="Votre email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border border-[#0000FF] p-2 rounded-md w-80 mb-4"
        />
        {error && <p className="text-red-500 mb-2">{error}</p>}

        <input
          type="text"
          placeholder="Sujet"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="border border-[#0000FF] p-2 rounded-md w-80 mb-4"
        />
        <input
          type="text"
          placeholder="Message"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          className="border border-[#0000FF] p-2 rounded-md w-80 mb-4"
        />

        <button
          className="bg-[#0000FF] text-white font-bold px-4 py-2 rounded-lg mt-4"
          onClick={handleClick}
         disabled={ isGenerating}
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

      <div className="bg-blue-50 rounded-2xl space-y-5 p-4 h-1/2">
        <div ref={qrSvgRef}>

          {qrValue && !isGenerating &&(
            <div className="p-4 border border-[#0000FF] rounded-lg">
              <QRCodeSVG
                marginSize={2}
                value={generateMailtoLink()}
                size={250}
                level={"H"}
                fgColor={color}
                bgColor={bgColor}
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
          {qrReady && !isGenerating &&(
            <QRCodeCanvas
              marginSize={2}
              value={generateMailtoLink()}
              size={250}
              level={"H"}
              fgColor={color}
              bgColor={bgColor}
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
          <DownloadQR  qrRef={qrRef} qrSvgRef={qrSvgRef} leNom={leNom} />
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

export default email;
