import { createRoot } from 'react-dom/client';
import '../team/team.css';
import '../events/events.css';
import './faq.css';
import FAQ from './FAQ.jsx';

createRoot(document.getElementById('faq-root')).render(<FAQ />);
