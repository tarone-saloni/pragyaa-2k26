import { createRoot } from 'react-dom/client';
import '../team/team.css';
import './events.css';
import EventPage from './EventPage.jsx';

createRoot(document.getElementById('events-root')).render(<EventPage />);
