import { createRoot } from 'react-dom/client';
import '../team/team.css';
import '../events/events.css';
import './guests.css';
import Guests from './Guests.jsx';

createRoot(document.getElementById('guests-root')).render(<Guests />);
