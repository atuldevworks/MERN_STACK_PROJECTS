const QRCode = require("qrcode");

const upiId = "atul46502302@okaxis";
const name = "Atul Kumar";
const amount=3.00

const upiUrl =
  `upi://pay?pa=${encodeURIComponent(upiId)}` +
  `&pn=${encodeURIComponent(name)}` +
  `&am=${amount}&cu=INR`;

console.log(upiUrl);

QRCode.toFile(
  "payment.png",
  upiUrl,
  {
    width: 500,
    margin: 4,
    errorCorrectionLevel: "M",
  },
  (err) => {
    if (err) {
      console.error(err);
      return;
    }

    console.log("QR generated!");
  },
);
