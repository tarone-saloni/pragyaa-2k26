import { createRoot } from 'react-dom/client';
import '../team/team.css';
import '../events/events.css';
import './sponsors.css';
import SponsorsPage from './SponsorsPage.jsx';

createRoot(document.getElementById('sponsors-root')).render(<SponsorsPage />);
