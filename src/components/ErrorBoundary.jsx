import { AlertTriangle } from 'lucide-react';
import { useRouteError } from 'react-router-dom';

export default function ErrorBoundary() {
  const error = useRouteError();

  return (
    <main className="flex min-h-screen items-center justify-center bg-surface p-6">
      <section className="premium-card max-w-md p-6">
        <AlertTriangle className="text-critical" size={28} aria-hidden="true" />
        <h1 className="mt-4 text-xl font-semibold text-ink">Erreur application</h1>
        <p className="mt-2 text-sm text-slate-500">{error?.message || 'Une erreur inattendue est survenue.'}</p>
      </section>
    </main>
  );
}
