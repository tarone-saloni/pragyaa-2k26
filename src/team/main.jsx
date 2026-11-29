import { createRoot } from 'react-dom/client';
import './team.css';
import '../events/events.css';
import './teamCarousel.css';
import TeamPage from './TeamPage.jsx';

createRoot(document.getElementById('team-root')).render(<TeamPage />);
