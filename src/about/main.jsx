import { createRoot } from 'react-dom/client';
import '../team/team.css';
import '../events/events.css';
import './about.css';
import About from './About.jsx';

createRoot(document.getElementById('about-root')).render(<About />);
