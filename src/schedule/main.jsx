import { createRoot } from 'react-dom/client';
import '../team/team.css';
import '../events/events.css';
import './schedule.css';
import SchedulePage from './SchedulePage.jsx';

createRoot(document.getElementById('schedule-root')).render(<SchedulePage />);
