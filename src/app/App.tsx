import { BrowserRouter } from 'react-router-dom';
import { ErrorBoundary } from './ErrorBoundary';
import { AppProviders } from './providers';
import { AppRoutes } from './routes';
import { ScrollToHash } from './ScrollToHash';

const App = () => (
  <ErrorBoundary>
    <AppProviders>
      <BrowserRouter>
        <AppRoutes />
        <ScrollToHash />
      </BrowserRouter>
    </AppProviders>
  </ErrorBoundary>
);

export default App;
