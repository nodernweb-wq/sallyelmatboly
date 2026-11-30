import Link from "next/link";
export const metadata = { title: "الصفحة غير موجودة", robots: { index: false } };
export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center px-5 text-center">
      <div><p className="font-num text-6xl font-bold text-gold">404</p><h1 className="mt-2 text-2xl font-bold">الصفحة دي مش موجودة</h1><Link href="/" className="btn btn-gold mt-6">الرئيسية</Link></div>
    </main>
  );
}
