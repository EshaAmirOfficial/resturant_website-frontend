import Navbar from '@/components/layout/navbar/navbar';
import Footer from '@/components/layout/footer/footer';

export default function LandingPagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </>
  );
}
