import { useRoutes } from 'react-router-dom';
import { appRoutes } from './router/routes';
import ErrorBoundary from './components/ErrorBoundary';

export default function App() {
  const element = useRoutes(appRoutes);
  return <ErrorBoundary>{element}</ErrorBoundary>;
}
