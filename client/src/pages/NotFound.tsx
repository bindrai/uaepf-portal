import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Link } from 'wouter';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#FAFAF5' }}>
      <Header />
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2B6D' }}>404</div>
          <h2 className="text-xl mb-3" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2B6D' }}>Page Not Found</h2>
          <p className="text-sm mb-6" style={{ fontFamily: 'DM Sans, sans-serif', color: '#888' }}>
            The page you're looking for doesn't exist.
          </p>
          <Link href="/" className="inline-flex items-center gap-2 px-5 py-2.5 text-sm no-underline" style={{ backgroundColor: '#1A2B6D', color: '#FAFAF5', fontFamily: 'DM Sans, sans-serif' }}>
            <ArrowLeft size={14} />
            Return Home
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}
