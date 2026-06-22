import "./globals.css";

export const metadata = {
  title: "PiggyBank — AI Portfolio Manager สำหรับนักลงทุนไทย",
  description: "วิเคราะห์พอร์ตหุ้นด้วย AI ภาษาไทย ติดตามทอง หุ้นไทย หุ้นสหรัฐ จ่ายครั้งเดียว ใช้ได้ตลอด",
  keywords: ["portfolio tracker", "AI advisor", "หุ้น", "ทองคำ", "นักลงทุน", "วิเคราะห์หุ้น"],
  openGraph: {
    title: "PiggyBank — AI Portfolio Manager",
    description: "วิเคราะห์พอร์ตหุ้นด้วย AI ภาษาไทย จ่ายครั้งเดียว ใช้ได้ตลอด",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
