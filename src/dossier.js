// Schedule dossier modal logic (ported verbatim from the inline script in index.html)
import { applyRegistrationTarget, handleRegisterClick } from './registration/eventMap';
import { ITEMS } from './doomsday-app';
import { EVENT_LEVELS } from './eventLevels';
import { pickEvents, eventToSiteSub } from './events/eventUtils';
// Aceternity <EncryptedText> decrypt reveals (src/dossier-encrypt.tsx)
import { encryptText, encryptAll, sweepEncrypted } from './dossier-encrypt';
// Dev only: this module starts global listeners/animations once. Letting a hot update reach
// App.jsx would start a second copy in the open tab (duplicated, garbled text), so accept
// the update here and reload the page instead (hot.decline() is a no-op in current Vite).
if (import.meta.hot) import.meta.hot.accept(() => window.location.reload());

export function initDossier() {
      // 10 Festival Sections Data Model with subs and rich blocks
      const DOSSIER_ITEMS = [
        {
          code: "SEC-01",
          title: "Junior Scientist",
          subtitle: "SCHOOL SCIENCE EXPO",
          codename: "SCHOOL SCIENCE EXPO",
          threat: "FOR SCHOOL STUDENTS",
          statusWord: "SCHOOL STUDENTS",
          desc: "A science and robotics expo for school students. Students from across the country show their science models, robots and gliders, and the best projects win prizes.",
          subs: [
            {
              name: "Quantum Sparks Exhibition",
              tag: "EXPO",
              timeOrSpecs: "DAY 1 — 10:00 AM - 4:00 PM",
              secSpec: "MAIN HALL",
              summary: "Middle and high school students present working science models on renewable energy, automation and physics.",
              actionText: "REGISTER",
              blocks: [
                {
                  featured: true,
                  badge: "// WHEN: 10:00 AM - 12:30 PM",
                  tagChip: "SCIENCE MODELS",
                  meta: "MAIN HALL",
                  title: "Science Models: Energy & Environment",
                  desc: "Show your working model, for example a solar tracker, a small water turbine or an air purifier. Experienced researchers will look at each model and ask you about it.",
                  access: "SCHOOL STUDENTS",
                  status: "CONFIRMED"
                },
                {
                  featured: false,
                  badge: "// WHEN: 1:30 PM - 4:00 PM",
                  meta: "CENTRAL HALL",
                  title: "Robot Rovers & Sensors",
                  desc: "Small robots that find their way around obstacles using sensors, on a test track built to look like the surface of Mars.",
                  access: "OPEN TO ALL",
                  status: "CONFIRMED"
                },
                {
                  featured: false,
                  badge: "// WHEN: 4:15 PM",
                  meta: "STAGE A, AUDITORIUM",
                  title: "Results & Prizes",
                  desc: "Certificates and prizes for the top three projects, judged on science, practicality and creative use of materials.",
                  access: "OPEN TO ALL",
                  status: "CONFIRMED"
                }
              ]
            },
            {
              name: "Robo-Junior Arena",
              tag: "ROBOTICS",
              timeOrSpecs: "DAY 2 — 11:30 AM - 3:00 PM",
              secSpec: "HALL B",
              summary: "Line-follower and obstacle-avoiding robots built by students under 16.",
              actionText: "REGISTER",
              blocks: [
                {
                  featured: true,
                  badge: "// WHEN: 11:30 AM - 1:00 PM",
                  tagChip: "LINE FOLLOWER",
                  meta: "HALL B, TRACK 2",
                  title: "Line Follower Race",
                  desc: "Your robot follows a black line around a twisting track with sharp turns and ramps. The fastest robot to finish the track wins.",
                  access: "UNDER 16",
                  status: "CONFIRMED"
                },
                {
                  featured: false,
                  badge: "// WHEN: 1:30 PM - 3:00 PM",
                  meta: "ROBOT RING",
                  title: "Robo Sumo",
                  desc: "Small robots under 1.5 kg try to push each other out of a ring. No weapons and no damage, just pushing.",
                  access: "UNDER 16",
                  status: "CONFIRMED"
                }
              ]
            },
            {
              name: "Aero-Glider Design Challenge",
              tag: "GLIDERS",
              timeOrSpecs: "DAY 2 — 2:00 PM - 5:30 PM",
              secSpec: "OPEN GROUND",
              summary: "Build a glider from balsa wood. The glider that flies the longest and most steadily wins.",
              actionText: "REGISTER",
              blocks: [
                {
                  featured: true,
                  badge: "// WHEN: 2:00 PM - 3:30 PM",
                  tagChip: "BUILD",
                  meta: "WORKSHOP HALL 3",
                  title: "Build Your Glider",
                  desc: "Build your glider on the spot from balsa wood and thin film, and balance it so it flies straight.",
                  access: "SCHOOL STUDENTS",
                  status: "CONFIRMED"
                },
                {
                  featured: false,
                  badge: "// WHEN: 4:00 PM - 5:30 PM",
                  meta: "OPEN GROUND",
                  title: "Flight Test",
                  desc: "Launch your glider by hand. Judges measure how long and how far it flies, and how steady it is in the wind.",
                  access: "OPEN TO ALL",
                  status: "CONFIRMED"
                }
              ]
            }
          ]
        },
        {
          code: "SEC-02",
          title: "About",
          subtitle: "ABOUT THE FESTIVAL",
          codename: "ABOUT THE FESTIVAL",
          threat: "40+ YEARS",
          statusWord: "40+ YEARS",
          desc: "PRAGYAA 2027 is the national technical festival of SGGS IE&T, Nanded: three days of competitions, workshops, talks and fun where students code, build and create together.",
          subs: [
            {
              name: "The Festival Legacy",
              tag: "HISTORY",
              timeOrSpecs: "SINCE 1981 — 46-ACRE CAMPUS",
              secSpec: "NANDED, MAHARASHTRA",
              summary: "For over 40 years PRAGYA has brought together thousands of students from more than 40 engineering colleges every year.",
              actionText: "READ MORE",
              blocks: [
                {
                  featured: true,
                  badge: "// 40+ YEARS",
                  tagChip: "OUR HISTORY",
                  meta: "AUTONOMOUS INSTITUTE",
                  title: "Over 40 Years of PRAGYA",
                  desc: "What started as a college festival in Maharashtra is now one of the country's leading technical festivals, attracting thousands of students, researchers and startup founders.",
                  access: "OPEN TO ALL",
                  status: "OPEN"
                },
                {
                  featured: false,
                  badge: "// PRAGYAA 2027",
                  meta: "THIS YEAR",
                  title: "Robotics, Coding, AI and More",
                  desc: "PRAGYAA 2027 brings robotics, coding, artificial intelligence, drones and cyber security together in one festival, with the look and feel of Avengers: Doomsday.",
                  access: "OPEN TO ALL",
                  status: "OPEN"
                }
              ]
            },
            {
              name: "Our Rules & Values",
              tag: "VALUES",
              timeOrSpecs: "FAIR PLAY FOR EVERYONE",
              secSpec: "HOW EVENTS ARE JUDGED",
              summary: "Every event is judged openly and fairly, with clear rules published in advance.",
              actionText: "READ MORE",
              blocks: [
                {
                  featured: true,
                  badge: "// FAIR JUDGING",
                  tagChip: "OUR PROMISE",
                  meta: "ALL EVENTS",
                  title: "Clear Rules, Fair Results",
                  desc: "Every competition has clear judging criteria shared before the event, automated testing where possible, and judges from industry and academia.",
                  access: "OPEN TO ALL",
                  status: "CONFIRMED"
                }
              ]
            }
          ]
        },
        {
          code: "SEC-03",
          title: "Events",
          subtitle: "TECHNICAL COMPETITIONS",
          codename: "TECHNICAL COMPETITIONS",
          threat: "COMPETITIONS",
          statusWord: "COMPETITIONS",
          desc: "Competitions in robotics, coding, drones and more, with big cash prizes. Pick an event to see the details and register.",
          subs: [
            {
              name: "RoboWars (60 kg)",
              tag: "ROBOTICS",
              timeOrSpecs: "60 KG ROBOTS — SAFE ENCLOSED ARENA",
              secSpec: "PRIZE: ₹75,000",
              summary: "Build a 60 kg fighting robot and battle other robots inside a safe, enclosed arena.",
              actionText: "REGISTER",
              blocks: [
                {
                  featured: true,
                  badge: "// 60 KG ROBOT FIGHTS",
                  tagChip: "ROBOT COMBAT",
                  meta: "ROBOWARS ARENA",
                  title: "Robot Battles",
                  desc: "Robots up to 60 kg fight inside a closed arena with strong see-through walls. Push, flip or disable the other robot to win. Watch out for the pit and the spikes on the arena floor.",
                  access: "TEAM EVENT",
                  status: "CONFIRMED"
                },
                {
                  featured: false,
                  badge: "// BEFORE YOU FIGHT",
                  meta: "SAFETY CHECK AREA",
                  title: "Safety Check",
                  desc: "Every robot must pass a safety check first: a working remote kill switch, a main power switch and locks on any weapons.",
                  access: "COMPULSORY",
                  status: "CONFIRMED"
                }
              ]
            },
            {
              name: "36-Hour Hackathon",
              tag: "CODING",
              timeOrSpecs: "36 HOURS NON-STOP",
              secSpec: "PRIZE: ₹1,00,000 — UP TO 100 TEAMS",
              summary: "Work in a team for 36 hours to build a working solution to a real problem in AI, security or disaster management.",
              actionText: "REGISTER",
              blocks: [
                {
                  featured: true,
                  badge: "// 36 HOURS NON-STOP",
                  tagChip: "HACKATHON",
                  meta: "COMPUTER LABS",
                  title: "Build a Working Project",
                  desc: "Pick a problem statement and build a working app or system with your team: for example an AI tool, a secure data system or a drone network for disaster relief.",
                  access: "TEAM EVENT",
                  status: "CONFIRMED"
                },
                {
                  featured: false,
                  badge: "// HOW IT'S JUDGED",
                  meta: "JUDGING PANEL",
                  title: "Judging",
                  desc: "Senior engineers judge how well your code is organised and tested, how secure it is, how useful it is in real life, and a live demo of your project.",
                  access: "OPEN TO ALL",
                  status: "OPEN"
                }
              ]
            },
            {
              name: "Code Blitz (Coding Contest)",
              tag: "CODING",
              timeOrSpecs: "SPEED CODING — 3 ROUNDS",
              secSpec: "ANY LANGUAGE — TIME & MEMORY LIMITS",
              summary: "A competitive programming contest. Solve problems quickly and correctly to move up the leaderboard.",
              actionText: "REGISTER",
              blocks: [
                {
                  featured: true,
                  badge: "// 3 ROUNDS",
                  tagChip: "CODING CONTEST",
                  meta: "CCF LAB 1 & 2",
                  title: "Algorithms & Problem Solving",
                  desc: "Solve programming problems, for example on dynamic programming and graphs. Your code is tested automatically for correct answers within time and memory limits, with a live leaderboard.",
                  access: "INDIVIDUAL",
                  status: "CONFIRMED"
                }
              ]
            },
            {
              name: "Drone Racing League",
              tag: "DRONES",
              timeOrSpecs: "FPV DRONE RACE — NIGHT RACE",
              secSpec: "5.8 GHZ VIDEO — LIT-UP GATES",
              summary: "Fly your drone at high speed through a course of lit-up gates. The fastest clean run wins.",
              actionText: "REGISTER",
              blocks: [
                {
                  featured: true,
                  badge: "// NIGHT RACE",
                  tagChip: "FPV RACE",
                  meta: "CENTRAL COURTYARD",
                  title: "Drone Race Through Light Gates",
                  desc: "Fly a 5-inch FPV drone through lit-up gates and tight turns, watching a live video feed from your drone. The fastest clean run wins.",
                  access: "PILOTS ONLY",
                  status: "CONFIRMED"
                }
              ]
            }
          ]
        },
        {
          code: "SEC-04",
          title: "Team",
          subtitle: "ORGANISING TEAM",
          codename: "ORGANISING TEAM",
          threat: "CONTACT US",
          statusWord: "CONTACT US",
          desc: "The students and faculty who organise PRAGYAA 2027: the coordinators, the technical team and the hospitality team.",
          subs: [
            {
              name: "Festival Leadership",
              tag: "LEADERSHIP",
              timeOrSpecs: "FACULTY & STUDENT LEADS",
              secSpec: "FESTIVAL OFFICE",
              summary: "Faculty coordinators and student leads who plan and run the whole festival.",
              actionText: "CONTACT",
              blocks: [
                {
                  featured: true,
                  badge: "// FACULTY",
                  tagChip: "FACULTY",
                  meta: "DIRECTOR'S OFFICE",
                  title: "Director & Dean of Student Affairs",
                  desc: "Senior faculty who support the festival, provide the campus facilities and connect with other universities.",
                  access: "CONTACT VIA OFFICE",
                  status: "CONFIRMED"
                },
                {
                  featured: false,
                  badge: "// STUDENTS",
                  meta: "STUDENT ACTIVITY CENTRE",
                  title: "General Secretary & Student Coordinators",
                  desc: "Students who run the events, schedules, sponsorships and guest hospitality, and who stay in touch with visiting students from across the country.",
                  access: "OPEN TO ALL",
                  status: "CONFIRMED"
                }
              ]
            },
            {
              name: "Technical Team",
              tag: "TECH TEAM",
              timeOrSpecs: "WEBSITE & REGISTRATIONS",
              secSpec: "WEB & SYSTEMS",
              summary: "They build and run the festival website, online registrations and live scoreboards.",
              actionText: "CONTACT",
              blocks: [
                {
                  featured: true,
                  badge: "// WEB TEAM",
                  tagChip: "DEVELOPERS",
                  meta: "TECH TEAM",
                  title: "Website & Registration Team",
                  desc: "Responsible for this website, the online registration system and the live scores during events.",
                  access: "OPEN TO ALL",
                  status: "CONFIRMED"
                }
              ]
            }
          ]
        },
        {
          code: "SEC-05",
          title: "Schedule",
          subtitle: "3-DAY SCHEDULE",
          codename: "3-DAY SCHEDULE",
          threat: "3 DAYS",
          statusWord: "3 DAYS",
          desc: "Three days of competitions, hackathons, guest talks and finals. See what happens on each day.",
          subs: [
            {
              name: "Day 1: Opening Day",
              tag: "DAY 1",
              tabTitle: "DAY 1 // OPENING DAY",
              tabSub: "Opening ceremony & hackathon start",
              tabStatus: "VIEW",
              timeOrSpecs: "9:00 AM - 10:00 PM",
              secSpec: "OPENING & HACKATHON START",
              intelChip: "DAY 1",
              actionText: "VIEW DAY 1",
              actionLinks: [
                { text: "DOWNLOAD FULL SCHEDULE [.PDF]", href: "#schedule" }
              ],
              blocks: [
                {
                  featured: false,
                  badge: "// 9:00 AM - 11:30 AM",
                  meta: "MAIN AUDITORIUM",
                  title: "Opening Ceremony & Keynote",
                  desc: "Official opening of PRAGYAA 2027, with welcome speeches by the festival chairs and invited guests from industry. Streamed live online.",
                  access: "OPEN TO ALL",
                  status: "CONFIRMED"
                },
                {
                  featured: true,
                  badge: "// 11:30 AM - 2:00 PM",
                  meta: "INNOVATION LABS",
                  tagChip: "HACKATHON",
                  title: "Hackathon Starts",
                  desc: "The 36-hour hackathon problem statements are announced. Teams get their workspaces, meet their mentors and start coding.",
                  access: "HACKATHON TEAMS",
                  status: "36 HOURS"
                },
                {
                  featured: false,
                  badge: "// 2:30 PM - 5:00 PM",
                  meta: "SEMINAR HALL B",
                  title: "Tech Talks: AI, Robotics & Drones",
                  desc: "Workshops and talks on generative AI, robotics, robot swarms and drone hardware.",
                  access: "WORKSHOP",
                  status: "LIMITED SEATS"
                },
                {
                  featured: false,
                  badge: "// 6:00 PM - 10:00 PM",
                  meta: "ARENA 1",
                  title: "Coding Battles, RoboWars Heats & Evening Show",
                  desc: "Coding contests, capture-the-flag qualifiers and the first RoboWars rounds, followed by a light show and a concert to close Day 1.",
                  access: "COMPETITION",
                  status: "OPEN TO WATCH"
                }
              ]
            },
            {
              name: "Day 2: Competitions & Talks",
              tag: "DAY 2",
              tabTitle: "DAY 2 // COMPETITIONS & TALKS",
              tabSub: "RoboWars, startup pitches & keynotes",
              tabStatus: "VIEW",
              timeOrSpecs: "9:30 AM - 11:00 PM",
              secSpec: "ROBOWARS & KEYNOTES",
              intelChip: "DAY 2",
              actionText: "VIEW DAY 2",
              actionLinks: [
                { text: "DOWNLOAD FULL SCHEDULE [.PDF]", href: "#schedule" }
              ],
              blocks: [
                {
                  featured: true,
                  badge: "// 9:30 AM - 1:30 PM",
                  meta: "ROBOWARS ARENA",
                  tagChip: "ROBOWARS",
                  title: "RoboWars 60 kg Elimination Rounds",
                  desc: "Knockout rounds of RoboWars: 60 kg robots fight inside the closed arena.",
                  access: "OPEN TO WATCH",
                  status: "CONFIRMED"
                },
                {
                  featured: false,
                  badge: "// 2:00 PM - 5:00 PM",
                  meta: "AUDITORIUM 2",
                  title: "eVenture Startup Pitches",
                  desc: "The top 15 student startups pitch their ideas in 3 minutes each to investors, competing for ₹25 lakh in seed funding.",
                  access: "STARTUP TEAMS",
                  status: "CONFIRMED"
                },
                {
                  featured: false,
                  badge: "// 5:30 PM - 7:30 PM",
                  meta: "CCF LABS",
                  title: "Code Blitz Semi-Finals",
                  desc: "Speed coding rounds where your solution must be correct and run within strict time and memory limits.",
                  access: "OPEN TO ALL",
                  status: "CONFIRMED"
                },
                {
                  featured: false,
                  badge: "// 8:00 PM - 11:00 PM",
                  meta: "OPEN AMPHITHEATRE",
                  title: "Celebrity Keynote & Light Show",
                  desc: "Talks by well-known tech pioneers, followed by a light projection show on the central dome.",
                  access: "OPEN TO ALL",
                  status: "CONFIRMED"
                }
              ]
            },
            {
              name: "Day 3: Finals & Prizes",
              tag: "DAY 3",
              tabTitle: "DAY 3 // FINALS & PRIZES",
              tabSub: "Grand finals & prize ceremony",
              tabStatus: "VIEW",
              timeOrSpecs: "10:00 AM - 10:30 PM",
              secSpec: "FINALS & CLOSING CEREMONY",
              intelChip: "DAY 3",
              actionText: "VIEW DAY 3",
              actionLinks: [
                { text: "DOWNLOAD FULL SCHEDULE [.PDF]", href: "#schedule" }
              ],
              blocks: [
                {
                  featured: true,
                  badge: "// 10:00 AM - 1:30 PM",
                  meta: "ROBOWARS ARENA",
                  tagChip: "FINALS",
                  title: "RoboWars Grand Final",
                  desc: "The last robots standing fight in the final for the RoboWars championship.",
                  access: "OPEN TO WATCH",
                  status: "CONFIRMED"
                },
                {
                  featured: false,
                  badge: "// 2:00 PM - 4:30 PM",
                  meta: "MAIN AUDITORIUM",
                  title: "Hackathon Final Judging & Results",
                  desc: "The top 10 hackathon teams demo their projects to industry experts and researchers. Coding stops before judging.",
                  access: "HACKATHON TEAMS",
                  status: "CONFIRMED"
                },
                {
                  featured: false,
                  badge: "// 5:00 PM - 8:00 PM",
                  meta: "MAIN AUDITORIUM",
                  title: "Closing Ceremony & Prize Distribution",
                  desc: "Winners of all 10 festival categories are announced and receive their prizes, followed by the closing address.",
                  access: "OPEN TO ALL",
                  status: "CONFIRMED"
                },
                {
                  featured: false,
                  badge: "// 8:30 PM - 10:30 PM",
                  meta: "CAMPUS GROUND, MAIN STAGE",
                  title: "Closing Concert",
                  desc: "PRAGYAA 2027 ends with a live music concert.",
                  access: "OPEN TO ALL",
                  status: "OPEN"
                }
              ]
            }
          ]
        },
        {
          code: "SEC-06",
          title: "Gallery",
          subtitle: "PHOTOS & VIDEOS",
          codename: "PHOTOS & VIDEOS",
          threat: "PAST EDITIONS",
          statusWord: "PAST EDITIONS",
          desc: "Photos and videos from past editions of PRAGYA.",
          subs: [
            {
              name: "RoboWars Photos",
              tag: "ROBOWARS",
              timeOrSpecs: "HIGH-SPEED PHOTOS",
              secSpec: "PAST EDITIONS",
              summary: "Sparks, flying metal and big hits captured in the RoboWars arena.",
              actionText: "VIEW PHOTOS",
              blocks: [
                {
                  featured: true,
                  badge: "// HIGH-SPEED PHOTOS",
                  tagChip: "ROBOWARS",
                  meta: "ROBOWARS ARENA",
                  title: "Best Moments from the Arena",
                  desc: "High-speed photos of sparks, flips and big hits from past RoboWars battles.",
                  access: "OPEN TO ALL",
                  status: "OPEN"
                }
              ]
            },
            {
              name: "Hackathon Nights",
              tag: "HACKATHON",
              timeOrSpecs: "BEHIND THE SCENES",
              secSpec: "COMPUTER LABS",
              summary: "Teams coding through the night during the 36-hour hackathon.",
              actionText: "VIEW PHOTOS",
              blocks: [
                {
                  featured: true,
                  badge: "// BEHIND THE SCENES",
                  tagChip: "HACKATHON",
                  meta: "CCF LABS",
                  title: "Coding Through the Night",
                  desc: "Candid photos of teams working through the 36-hour hackathon: late-night coding, debugging and building hardware.",
                  access: "OPEN TO ALL",
                  status: "OPEN"
                }
              ]
            }
          ]
        },
        {
          code: "SEC-07",
          title: "eVenture",
          subtitle: "STARTUPS & ENTREPRENEURSHIP",
          codename: "STARTUPS & ENTREPRENEURSHIP",
          threat: "FOR STARTUPS",
          statusWord: "FOR STARTUPS",
          desc: "Everything for student startups: pitch your idea to investors, learn from founders and find internships.",
          subs: [
            {
              name: "Elevator Pitch Arena",
              tag: "PITCH",
              timeOrSpecs: "3-MINUTE PITCH — INVESTOR PANEL",
              secSpec: "₹25 LAKH SEED FUND",
              summary: "Pitch your startup in 3 minutes to a panel of investors.",
              actionText: "REGISTER",
              blocks: [
                {
                  featured: true,
                  badge: "// 3-MINUTE PITCH",
                  tagChip: "PITCH",
                  meta: "INCUBATION AUDITORIUM",
                  title: "Pitch for Seed Funding",
                  desc: "Student startups in tech, robotics or software present their product, their customers and their plans to a panel of investors, who may offer seed funding.",
                  access: "STARTUP TEAMS",
                  status: "CONFIRMED"
                }
              ]
            },
            {
              name: "Talent & Internship Expo",
              tag: "JOBS",
              timeOrSpecs: "50+ TECH STARTUPS",
              secSpec: "ON-THE-SPOT RESUME REVIEWS",
              summary: "Walk-in interviews and resume reviews for internships and entry-level jobs at tech startups.",
              actionText: "REGISTER",
              blocks: [
                {
                  featured: true,
                  badge: "// INTERNSHIPS & JOBS",
                  tagChip: "HIRING",
                  meta: "CAREER PLAZA",
                  title: "Interviews for Engineering Roles",
                  desc: "Quick interviews for roles in AI, embedded systems, backend development and mechanical design.",
                  access: "OPEN TO ALL",
                  status: "CONFIRMED"
                }
              ]
            }
          ]
        },
        {
          code: "SEC-08",
          title: "FAQ",
          subtitle: "HELP & GUIDELINES",
          codename: "HELP & GUIDELINES",
          threat: "HELP",
          statusWord: "HELP",
          desc: "Answers to common questions about registration, eligibility, stay and rules.",
          subs: [
            {
              name: "General & Registration FAQ",
              tag: "FAQ",
              timeOrSpecs: "COMMON QUESTIONS",
              secSpec: "HELP DESK",
              summary: "Eligibility, teams, students from other colleges and festival entry.",
              actionText: "READ MORE",
              blocks: [
                {
                  isFaq: true,
                  featured: true,
                  badge: "// FAQ: ELIGIBILITY",
                  meta: "RULES",
                  title: "Who can take part in PRAGYAA 2027?",
                  desc: "Any student currently studying in a recognised school, polytechnic, undergraduate or postgraduate course, with a valid student ID card, can take part in all events.",
                  access: "OPEN TO ALL",
                  status: "OPEN"
                },
                {
                  isFaq: true,
                  featured: false,
                  badge: "// FAQ: TEAMS",
                  meta: "RULES",
                  title: "Can a team have members from different colleges?",
                  desc: "Yes. Main events such as the 36-Hour Hackathon and RoboWars allow teams with members from different colleges.",
                  access: "OPEN TO ALL",
                  status: "OPEN"
                },
                {
                  isFaq: true,
                  featured: false,
                  badge: "// FAQ: STAY",
                  meta: "ACCOMMODATION",
                  title: "Is accommodation available on campus?",
                  desc: "Yes. Separate hostels for boys and girls are available on campus if you book in advance. Meals and transport are included.",
                  access: "OPEN TO ALL",
                  status: "OPEN"
                }
              ]
            }
          ]
        },
        {
          code: "SEC-09",
          title: "Sponsors",
          subtitle: "OUR SPONSORS",
          codename: "OUR SPONSORS",
          threat: "PARTNERS",
          statusWord: "PARTNERS",
          desc: "The companies and partners who support PRAGYAA 2027.",
          subs: [
            {
              name: "Our Partners",
              tag: "PARTNERS",
              timeOrSpecs: "TITLE & PLATINUM SPONSORS",
              secSpec: "TECH COMPANIES",
              summary: "Tech companies that provide cloud credits, hardware kits, prize money and job opportunities.",
              actionText: "BECOME A SPONSOR",
              blocks: [
                {
                  featured: true,
                  badge: "// CLOUD & AI",
                  tagChip: "TITLE SPONSOR",
                  meta: "PARTNER",
                  title: "Cloud & AI Partners",
                  desc: "They give hackathon participants free cloud computing (GPU) credits and developer API access.",
                  access: "PARTNER",
                  status: "CONFIRMED"
                },
                {
                  featured: false,
                  badge: "// HARDWARE",
                  meta: "HARDWARE LABS",
                  title: "Robotics Parts & 3D Printing",
                  desc: "They provide motors, speed controllers, carbon sheets and 3D printing near the RoboWars area.",
                  access: "PARTNER",
                  status: "CONFIRMED"
                }
              ]
            }
          ]
        },
        {
          code: "SEC-10",
          title: "Guests",
          subtitle: "GUEST SPEAKERS",
          codename: "GUEST SPEAKERS",
          threat: "TALKS",
          statusWord: "TALKS",
          desc: "Scientists, engineers and industry experts who will give talks at PRAGYAA 2027.",
          subs: [
            {
              name: "Keynote Speakers",
              tag: "SPEAKERS",
              timeOrSpecs: "KEYNOTES & TALKS",
              secSpec: "MAIN STAGE",
              summary: "Research leaders and industry experts talking about aerospace and artificial intelligence.",
              actionText: "RESERVE SEAT",
              blocks: [
                {
                  featured: true,
                  badge: "// KEYNOTE",
                  tagChip: "DEFENCE TECH",
                  meta: "AUDITORIUM A — 10:00 AM",
                  title: "Aerospace & Drone Scientist",
                  desc: "A talk on self-flying aircraft, how planes recover from faults, and secure satellite communication.",
                  access: "OPEN TO ALL",
                  status: "CONFIRMED"
                },
                {
                  featured: false,
                  badge: "// SPECIAL LECTURE",
                  meta: "AUDITORIUM B — 3:00 PM",
                  title: "AI Chip Designer",
                  desc: "A talk on low-power AI chips, brain-inspired computing and touch sensors for humanoid robots.",
                  access: "OPEN TO ALL",
                  status: "CONFIRMED"
                }
              ]
            }
          ]
        }
      ];

      // Active state
      let activeSectionIdx = 4; // Schedule (SEC-05) default
      let activeSubIdx = 0;
      let activeItem = null;

      // Site sections (ITEMS in doomsday-app.js) use a simpler sub format:
      // { name, tag, timeOrSpecs, details, actionText }. Convert them for the popup.
      function siteSubToDossier(sub, sectionTitle) {
        return {
          name: sub.name,
          tag: sub.tag,
          timeOrSpecs: sub.timeOrSpecs,
          secSpec: sub.secSpec || String(sectionTitle || '').toUpperCase(),
          summary: sub.details,
          actionText: sub.actionText,
          // events from src/events/EventData.jsx also carry these
          tabTitle: sub.tabTitle,
          tabSub: sub.tabSub,
          blocks: sub.blocks,
          regSlug: sub.regSlug,
          regUrl: sub.regUrl,
        };
      }
      function dossierFromSite(siteItem) {
        return {
          code: siteItem.code,
          title: siteItem.title,
          subtitle: siteItem.subtitle,
          codename: siteItem.subtitle || siteItem.title,
          threat: siteItem.threat || 'CONFIRMED',
          desc: siteItem.desc,
          subs: (siteItem.subs || []).map((sb) => siteSubToDossier(sb, siteItem.title)),
        };
      }
      // Events → Department / Institute level: all events of the level's sections as tabs
      function dossierForLevel(levelKey) {
        const cfg = EVENT_LEVELS[levelKey];
        if (!cfg) return null;
        // the level's events come straight from src/events/EventData.jsx
        const levelEvents = cfg.category ? pickEvents(cfg.category) : [];
        if (levelEvents.length) {
          const label = cfg.label.toUpperCase();
          return {
            code: 'SEC-03',
            title: cfg.label,
            subtitle: `EVENTS // ${label}`,
            codename: `EVENTS // ${label}`,
            threat: `${levelEvents.length} EVENTS`,
            desc: cfg.desc,
            subs: levelEvents.map((ev) => siteSubToDossier(eventToSiteSub(ev, label), cfg.label)),
          };
        }
        const sections = cfg.sections
          .map((t) => ITEMS.find((it) => it.title === t))
          .filter(Boolean);
        if (!sections.length) return null;
        return {
          code: 'SEC-03',
          title: cfg.label,
          subtitle: `EVENTS // ${cfg.label.toUpperCase()}`,
          codename: `EVENTS // ${cfg.label.toUpperCase()}`,
          threat: `${sections.reduce((n, it) => n + (it.subs || []).length, 0)} EVENTS`,
          desc: cfg.desc,
          subs: sections.flatMap((it) => (it.subs || []).map((sb) => siteSubToDossier(sb, it.title))),
        };
      }
      function getDossierItem(sectionIdx) {
        const level = document.body.dataset.litLevel;
        const levelItem = level ? dossierForLevel(level) : null;
        if (levelItem) return levelItem;
        if (DOSSIER_ITEMS[sectionIdx]) return DOSSIER_ITEMS[sectionIdx];
        // Sections that exist only on the sphere (Flagship, Departmental, Creative, ...)
        if (ITEMS[sectionIdx] && ITEMS[sectionIdx].subs && ITEMS[sectionIdx].subs.length) {
          return dossierFromSite(ITEMS[sectionIdx]);
        }
        return DOSSIER_ITEMS[4];
      }
      let typewriterTimer = null;
      let threatBarTimer = null;
      // Stagger offset for the decrypt reveals: when a dossier first opens the
      // sub-section waits for the header/heading; switching tabs starts at 0.
      let encryptBase = 0;

      // ---- Encrypted-text reveals (run after dossier.js has written the text) ----
      function encryptDossierHeader() {
        const plate = document.getElementById('litPlate');
        if (!plate) return;
        sweepEncrypted();
        // header / branding (static text → replay on every open)
        encryptAll(plate, '.dz2-brand-main', { start: 0, duration: 520, variant: 'title', restart: true });
        encryptAll(plate, '.dz2-brand .dz2-neon, .dz2-badge-status', { start: 90, step: 80, duration: 360, restart: true });
        encryptText(document.getElementById('litHeroCode'), { delay: 140, duration: 320 });
        encryptText(document.getElementById('litHeroSub'), { delay: 200, duration: 620 });
        // page heading
        encryptText(document.getElementById('litHeroSubCodename'), { delay: 220, duration: 520 });
        encryptText(document.getElementById('litHeroTitle'), { delay: 280, duration: 900, variant: 'title' });
        // event category
        encryptText(document.getElementById('litHeroThreat'), { delay: 440, duration: 480 });
        encryptText(document.getElementById('litMasterTag'), { delay: 500, duration: 420 });
        encryptAll(plate, '.dz2-directive-tag, .dz2-selector-lbl, .dz2-intel-hdr-title', { start: 420, step: 90, duration: 420, restart: true });
        // event details
        encryptText(document.getElementById('litMasterDesc'), { delay: 560, duration: 1300, variant: 'body' });
        encryptText(document.getElementById('litPhaseCount'), { delay: 620, duration: 420 });
        // navigation: vector tabs
        encryptAll(document.getElementById('litSubList'), '.dz2-tab-status, .dz2-tab-title, .dz2-tab-sub', { start: 660, step: 45, duration: 460 });
      }

      function encryptSubDetail(base) {
        sweepEncrypted();
        // tab statuses that selectSub just rewrote (unchanged ones keep their reveal)
        encryptAll(document.getElementById('litSubList'), '.dz2-tab-status', { start: base, step: 40, duration: 380 });
        encryptText(document.getElementById('litDetailTag'), { delay: base + 40, duration: 420 });
        encryptText(document.getElementById('litDetailName'), { delay: base + 90, duration: 760, variant: 'title' });
        encryptText(document.getElementById('litDetailSpecsSec'), { delay: base + 160, duration: 480 });
        // CTA
        encryptText(document.getElementById('litActionBtnText'), { delay: base + 520, duration: 620, variant: 'cta' });
      }

      function encryptCards(stackEl, base) {
        if (!stackEl) return;
        sweepEncrypted();
        stackEl.querySelectorAll('.dz2-card').forEach((card, idx) => {
          const s = base + idx * 140;
          encryptAll(card, '.dz2-spec-badge, .dz2-card-meta, .dz2-tag-chip, .dz2-access-lvl, .dz2-card-status', { start: s, step: 40, duration: 380 });
          encryptText(card.querySelector('.dz2-card-title'), { delay: s + 120, duration: 620, variant: 'title' });
          encryptText(card.querySelector('.dz2-card-desc, .dz2-accordion-body'), { delay: s + 220, duration: 1000, variant: 'body' });
        });
      }

      // Typewriter utility for spec pill
      function typeSpecText(element, text) {
        if (!element) return;
        if (typewriterTimer) clearInterval(typewriterTimer);
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          element.textContent = text;
          return;
        }
        element.textContent = '';
        let i = 0;
        typewriterTimer = setInterval(() => {
          element.textContent += text.charAt(i);
          i++;
          if (i >= text.length) {
            clearInterval(typewriterTimer);
            typewriterTimer = null;
          }
        }, 16);
      }

      // Animate threat percentage bar
      function animateThreat(targetPercent) {
        const valEl = document.getElementById('litThreatVal');
        const barEl = document.getElementById('litThreatBar');
        if (!valEl && !barEl) return;

        let current = 0;
        if (barEl) {
          barEl.classList.toggle('high', targetPercent >= 70);
        }
        if (threatBarTimer) clearInterval(threatBarTimer);

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          if (valEl) valEl.textContent = targetPercent + '%';
          if (barEl) barEl.style.width = targetPercent + '%';
          return;
        }

        const stepTime = 16;
        const totalSteps = 24;
        let step = 0;
        threatBarTimer = setInterval(() => {
          step++;
          const progress = Math.min(1, step / totalSteps);
          const ease = 1 - Math.pow(1 - progress, 3);
          const currentVal = Math.round(targetPercent * ease);
          if (valEl) valEl.textContent = currentVal + '%';
          if (barEl) barEl.style.width = (targetPercent * ease).toFixed(1) + '%';
          if (step >= totalSteps) {
            clearInterval(threatBarTimer);
            threatBarTimer = null;
          }
        }, stepTime);
      }

      // Render info cards stack for the selected sub
      function renderCardsStack(sub, revealBase = 0) {
        const stackEl = document.getElementById('litDetailDossier');
        if (!stackEl) return;

        // Apply 200ms glitch-fade transition
        stackEl.classList.add('dz2-glitch-fade');
        setTimeout(() => {
          stackEl.innerHTML = '';
          const blocks = sub.blocks && sub.blocks.length ? sub.blocks : [
            {
              featured: true,
              badge: `// ${sub.timeOrSpecs || 'DETAILS'}`,
              tagChip: sub.tag || 'EVENT',
              meta: sub.secSpec || '',
              title: sub.name,
              desc: sub.summary || sub.details || 'More details will be announced soon.',
              access: 'OPEN TO ALL',
              status: 'CONFIRMED'
            }
          ];

          blocks.forEach((blk, idx) => {
            const isFeatured = blk.featured || (idx === 0);
            const card = document.createElement('article');
            card.className = `dz2-card${isFeatured ? ' featured' : ''} dz2-enter`;
            card.style.animationDelay = `${idx * 70}ms`;

            if (blk.isFaq) {
              card.innerHTML = `
                <div class="dz2-card-row1">
                  <div class="dz2-card-left">
                    <span class="dz2-spec-badge">${blk.badge || '// FAQ'}</span>
                    <span class="dz2-card-meta">${blk.meta || 'FAQ'}</span>
                  </div>
                  <div class="dz2-card-right">
                    <span class="dz2-access-lvl">${blk.access || 'OPEN TO ALL'}</span>
                    <span class="dz2-card-status">${blk.status || 'OPEN'}</span>
                  </div>
                </div>
                <div class="dz2-accordion-item open">
                  <div class="dz2-accordion-hdr">
                    <h3 class="dz2-card-title">${blk.title}</h3>
                    <span class="dz2-accordion-marker">−</span>
                  </div>
                  <p class="dz2-accordion-body" style="display:block;">${blk.desc}</p>
                </div>
              `;
              const hdr = card.querySelector('.dz2-accordion-hdr');
              const body = card.querySelector('.dz2-accordion-body');
              const marker = card.querySelector('.dz2-accordion-marker');
              if (hdr && body && marker) {
                hdr.addEventListener('click', () => {
                  const isOpen = body.style.display !== 'none';
                  body.style.display = isOpen ? 'none' : 'block';
                  marker.textContent = isOpen ? '+' : '−';
                });
              }
            } else {
              card.innerHTML = `
                <div class="dz2-card-row1">
                  <div class="dz2-card-left">
                    <span class="dz2-spec-badge">${blk.badge || `// ${sub.timeOrSpecs}`}</span>
                    <span class="dz2-card-meta">${blk.meta || ''}</span>
                    ${blk.tagChip ? `<span class="dz2-tag-chip">${blk.tagChip}</span>` : ''}
                  </div>
                  <div class="dz2-card-right">
                    <span class="dz2-access-lvl">${blk.access || ''}</span>
                    <span class="dz2-card-status ${blk.status === 'RESTRICTED' || blk.status === 'SEATS RESTRICTED' ? 'restricted' : ''}">${blk.status || 'CONFIRMED'}</span>
                  </div>
                </div>
                <h3 class="dz2-card-title">${blk.title}</h3>
                <p class="dz2-card-desc">${blk.desc}</p>
              `;
            }
            stackEl.appendChild(card);
          });

          stackEl.classList.remove('dz2-glitch-fade');
          // event cards: staggered decrypt, card by card
          encryptCards(stackEl, revealBase);
        }, 150);
      }

      // Select a sub tab
      function selectSub(subIdx) {
        const item = activeItem;
        if (!item || !item.subs || !item.subs[subIdx]) return;
        activeSubIdx = subIdx;
        const sub = item.subs[subIdx];

        // Update tab button states
        const tabs = document.querySelectorAll('#litSubList .dz2-sub-tab');
        tabs.forEach((tab, idx) => {
          const isActive = (idx === subIdx);
          tab.classList.toggle('active', isActive);
          tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
          const s = item.subs[idx];
          const statusEl = tab.querySelector('.dz2-tab-status');
          if (statusEl) {
            statusEl.textContent = `[ ${isActive ? 'SELECTED' : (s.tabStatus || 'VIEW')} ]`;
          }
          const dotEl = tab.querySelector('.dz2-tab-dot');
          if (dotEl) {
            dotEl.textContent = isActive ? '◆' : '•';
          }
        });

        // Update scrubber fill width
        const scrubberFill = document.getElementById('litScrubberFill');
        if (scrubberFill && item.subs.length > 0) {
          const pct = ((subIdx + 1) / item.subs.length) * 100;
          scrubberFill.style.width = `${pct.toFixed(1)}%`;
        }

        // Update Intel Specification header chip
        const detailTag = document.getElementById('litDetailTag');
        if (detailTag) detailTag.textContent = sub.intelChip ? sub.intelChip : (sub.tag || 'DETAILS');

        // Update Sub Headline & Spec Pill
        const detailName = document.getElementById('litDetailName');
        if (detailName) detailName.textContent = sub.name;

        const detailSpecsText = document.getElementById('litDetailSpecsText');
        if (detailSpecsText) typeSpecText(detailSpecsText, sub.timeOrSpecs);

        const detailSpecsSec = document.getElementById('litDetailSpecsSec');
        if (detailSpecsSec) detailSpecsSec.textContent = sub.secSpec || sub.tag || '';

        // Update action links in utilities row
        const utilLinksContainer = document.getElementById('litUtilLinks');
        if (utilLinksContainer) {
          if (sub.actionLinks && sub.actionLinks.length) {
            utilLinksContainer.innerHTML = sub.actionLinks.map(l => `
              <a href="${l.href || '#'}" class="dz2-util-link"><span class="dz2-green-bullet">■</span> ${l.text}</a>
            `).join('<span class="dz2-util-sep"></span>');
          } else {
            utilLinksContainer.innerHTML = `
              <button class="dz2-util-btn" id="litActionBtn">
                <span class="dz2-green-bullet">■</span>
                <span id="litActionBtnText">${sub.actionText || 'MORE DETAILS SOON'}</span>
              </button>
              <span class="dz2-util-sep"></span>`;
          }
        }

        // Registrable events: point the action button at the real registration page.
        applyRegistrationTarget(sub.name, sub.regSlug, sub.regUrl);

        // Decrypt the sub-section heading, category chips and CTA
        const revealBase = encryptBase;
        encryptSubDetail(revealBase);

        // Render info cards stack for this sub
        renderCardsStack(sub, revealBase + 180);

        // Animate threat bar with consistent seeded calculation
        const targetThreat = 45 + ((activeSectionIdx * 19 + subIdx * 27) % 52);
        animateThreat(targetThreat);
      }

      // Render the complete Schedule Dossier reference inside #litPlate
      function renderScheduleDossier(sectionIdx) {
        if (!(sectionIdx >= 0)) sectionIdx = 4;
        activeSectionIdx = sectionIdx;
        activeSubIdx = 0;
        const item = getDossierItem(sectionIdx);
        activeItem = item;

        // 1. Pinned Header
        const heroCode = document.getElementById('litHeroCode');
        if (heroCode) heroCode.textContent = item.code;
        const heroSub = document.getElementById('litHeroSub');
        if (heroSub) heroSub.textContent = item.subtitle;

        // 2. Hero Section
        const heroSubCodename = document.getElementById('litHeroSubCodename');
        if (heroSubCodename) heroSubCodename.textContent = item.codename;
        const heroTitle = document.getElementById('litHeroTitle');
        if (heroTitle) heroTitle.textContent = item.title;
        const heroThreat = document.getElementById('litHeroThreat');
        if (heroThreat) heroThreat.textContent = item.threat;

        // 3. Directive Banner
        const masterTag = document.getElementById('litMasterTag');
        if (masterTag) masterTag.textContent = item.threat;
        const masterDesc = document.getElementById('litMasterDesc');
        if (masterDesc) masterDesc.textContent = item.desc;

        // 4. Vector Selector & Tabs
        const selectorEl = document.getElementById('litVectorSelector');
        const scrubberWrap = document.getElementById('litScrubberWrap');
        const subList = document.getElementById('litSubList');
        const phaseCount = document.getElementById('litPhaseCount');

        const subsCount = item.subs ? item.subs.length : 0;
        if (subsCount <= 1) {
          if (selectorEl) selectorEl.style.display = 'none';
          if (scrubberWrap) scrubberWrap.style.display = 'none';
        } else {
          if (selectorEl) selectorEl.style.display = 'flex';
          if (scrubberWrap) scrubberWrap.style.display = 'flex';
          if (phaseCount) phaseCount.textContent = `${subsCount} OPTIONS`;
        }

        if (subList) {
          subList.innerHTML = '';
          subList.className = `dz2-sub-grid${subsCount <= 3 ? ' cols-3' : ''}`;
          if (item.subs && item.subs.length) {
            item.subs.forEach((sub, sIdx) => {
              const btn = document.createElement('button');
              btn.type = 'button';
              btn.className = `dz2-sub-tab${sIdx === 0 ? ' active' : ''}`;
              btn.setAttribute('role', 'tab');
              btn.setAttribute('aria-selected', sIdx === 0 ? 'true' : 'false');
              btn.innerHTML = `
                <div class="dz2-tab-top">
                  <span class="dz2-tab-status">[ ${sIdx === 0 ? 'SELECTED' : (sub.tabStatus || 'VIEW')} ]</span>
                  <span class="dz2-tab-dot">${sIdx === 0 ? '◆' : '•'}</span>
                </div>
                <div class="dz2-tab-title">${sub.tabTitle || `${sub.tag} // ${sub.name.split('//')[0].trim()}`}</div>
                <div class="dz2-tab-sub">${sub.tabSub || sub.timeOrSpecs}</div>
                <div class="dz2-tab-bar"></div>
              `;
              btn.addEventListener('click', () => {
                selectSub(sIdx);
              });
              subList.appendChild(btn);
            });
          }
        }

        // Trigger Sub 0 (its reveals wait for the header/heading to decrypt)
        encryptBase = 760;
        selectSub(0);
        encryptBase = 0;

        // Decrypt header, heading, category, details and navigation
        encryptDossierHeader();

        // Header and Body Staggered Entrance
        const bodyEl = document.querySelector('.dz2-body');
        if (bodyEl) {
          bodyEl.scrollTop = 0;
        }
      }

      // Hook into card clicks and modal openings
            document.addEventListener('click', (e) => {
        const rail = e.target.closest('.sec[data-card-idx]');
        window.__railOpen = !!rail;
        if (rail) {
          const idx = parseInt(rail.dataset.cardIdx, 10);
          if (!isNaN(idx)) {
            requestAnimationFrame(() => {
              renderScheduleDossier(idx);
            });
          }
        }
      }, true);

      // Listen for body.lit mutations (when opened by FLIP engine)
      let wasLit = document.body.classList.contains('lit');
      const observer = new MutationObserver(() => {
        const isLit = document.body.classList.contains('lit');
        if (isLit && !wasLit) {
          const litIdx = parseInt(document.body.dataset.litIdx, 10);
          renderScheduleDossier(isNaN(litIdx) ? activeSectionIdx : litIdx);
        }
        wasLit = isLit;
      });
      observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });

      // Keyboard navigation: ArrowUp, ArrowDown, Escape
      window.addEventListener('keydown', (e) => {
                   if (document.body.classList.contains('lit') && window.__railOpen) return;
        if (e.target.closest && e.target.closest('input, textarea, select, [contenteditable="true"]')) return;
        if (!window.__railOpen) return;
        const item = activeItem;
        if (!item || !item.subs || item.subs.length <= 1) return;

        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          const next = (activeSubIdx + 1) % item.subs.length;
          selectSub(next);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          const prev = (activeSubIdx - 1 + item.subs.length) % item.subs.length;
          selectSub(prev);
        }
      });

      // Transmit warning button toast action
      document.addEventListener('click', (e) => {
        const btn = e.target.closest('#litActionBtn');
        if (btn && handleRegisterClick(btn)) return;
        if (btn) {
          const toast = document.getElementById('dzToast');
          if (toast) {
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 2400);
          }
          const textEl = document.getElementById('litActionBtnText');
          if (textEl && !btn.dataset.busy) {
            btn.dataset.busy = '1';
            // data-enc-text holds the real label if it is mid-decrypt
            const orig = textEl.dataset.encText || textEl.textContent;
            textEl.textContent = 'MORE DETAILS COMING SOON';
            setTimeout(() => {
              textEl.textContent = orig;
              delete btn.dataset.busy;
            }, 2000);
          }
        }
      });

      // Initial render check
      if (document.body.classList.contains('lit')) {
        renderScheduleDossier(activeSectionIdx);
      }
    }