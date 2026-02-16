import { useEffect } from 'react';
import ProposalExperience from './components/ProposalExperience';
import Footer from './components/Footer';
import { validateConfiguredSlug } from './config/deploymentSlug';

function App() {
  // Validate deployment slug on app initialization
  useEffect(() => {
    try {
      validateConfiguredSlug();
    } catch (error) {
      console.error('Deployment configuration error:', error);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 dark:from-rose-950 dark:via-pink-950 dark:to-red-950">
      <main className="flex-1 flex items-center justify-center p-4">
        <ProposalExperience />
      </main>
      <Footer />
    </div>
  );
}

export default App;
