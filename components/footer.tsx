export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="py-[60px] text-center text-stone text-[14px] font-sans">
      LectaPdf © {currentYear} — Modern PDF kütüphane sistemi.
    </footer>
  );
}
