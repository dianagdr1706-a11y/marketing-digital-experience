import { Suspense, lazy } from 'react';
import { useHashRoute } from './lib/router.js';
import { MotionProvider } from './lib/motion.jsx';
import PortalPage from './portal/PortalPage.jsx';

const BuyerQuestApp = lazy(() => import('./buyer-quest/BuyerQuestApp.jsx'));
const SportsTechApp = lazy(() => import('./sportstech/SportsTechApp.jsx'));

function RouteLoadingFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        backgroundColor: 'var(--bq-paper)',
        color: 'var(--bq-ink)',
        fontFamily: 'var(--font-bq-body)',
        fontSize: 'var(--ts-sm)',
      }}
    >
      Cargando experiencia...
    </div>
  );
}

export default function App() {
  const { route, navigate } = useHashRoute();

  return (
    <MotionProvider>
      <Suspense fallback={<RouteLoadingFallback />}>
        {route === '/buyer-quest' ? (
          <BuyerQuestApp onNavigate={navigate} />
        ) : route === '/sportstech' ? (
          <SportsTechApp onNavigate={navigate} />
        ) : (
          <PortalPage onNavigate={navigate} />
        )}
      </Suspense>
    </MotionProvider>
  );
}
