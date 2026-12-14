import { useHashRoute } from './lib/router.js';
import { MotionProvider } from './lib/motion.jsx';
import PortalPage from './portal/PortalPage.jsx';
import BuyerQuestApp from './buyer-quest/BuyerQuestApp.jsx';
import SportsTechApp from './sportstech/SportsTechApp.jsx';

export default function App() {
  const { route, navigate } = useHashRoute();

  return (
    <MotionProvider>
      {route === '/buyer-quest' ? (
        <BuyerQuestApp onNavigate={navigate} />
      ) : route === '/sportstech' ? (
        <SportsTechApp onNavigate={navigate} />
      ) : (
        <PortalPage onNavigate={navigate} />
      )}
    </MotionProvider>
  );
}
