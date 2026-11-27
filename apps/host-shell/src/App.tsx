import { lazy, Suspense } from 'react';

const FeaturedWidget = lazy(() => import('remote_catalog/FeaturedWidget'));

export const App = () => {
  const mode = import.meta.env.MODE;
  return (
    <div>
      <h1>Catalog Shell (Host)</h1>

      <p>modo {mode}</p>

      <Suspense fallback={<div>Loading...</div>}>
        <FeaturedWidget />
      </Suspense>
    </div>
  );
};
