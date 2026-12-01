import { createRoot } from 'react-dom/client';
import { InfoPage } from './components/InfoPage';
import { ALL_SUBPAGES, findSubpageByPath } from './data/pages';
import './index.css';

const matchedPage =
  (typeof window !== 'undefined' ? findSubpageByPath(window.location.pathname) : undefined) ||
  ALL_SUBPAGES[0];

createRoot(document.getElementById('root')!).render(<InfoPage page={matchedPage} />);
