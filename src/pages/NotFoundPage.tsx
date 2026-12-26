import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <main className="min-h-[70vh] bg-pearl flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <p className="text-dusty font-heading text-7xl sm:text-8xl mb-4">404</p>
        <h1 className="font-heading text-3xl sm:text-4xl text-espresso mb-4">This page wandered off.</h1>
        <p className="text-espresso/70 leading-relaxed mb-8">
          The page you're looking for doesn't exist, but there's plenty of beauty waiting for you.
        </p>
        <Link to="/" className="inline-flex items-center gap-2 px-7 py-3.5 bg-dusty text-white rounded-full hover:bg-mutedrose transition-colors font-medium">
          Back to Home <ArrowRight size={16} />
        </Link>
      </div>
    </main>
  );
}
