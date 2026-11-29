// PRAGYAA 2027 events: the single source for the Events page (events.html) and the
// event lists on the homepage (sphere cards and the Events dropdown).
// Edit events here. Fields: id (unique), title, tagline, description, venue, icon
// ("Users" | "Trophy" | "Star"), prizePool, entryFee, members (team size),
// coordinators [{ name, phone }], faculty, registerLink ("/home" = use the site's
// registration page; see src/events/eventUtils.js).
const eventData = {
  Departmental: {
    name: "Departmental Events",
    events: [
      {
        id: "ChemTrek (IDP)",
        title: "ChemTrek (IDP)",
        tagline: "Industry Defined Problem (IDP)",
        description:
          "Industry Defined Problem (IDP): A real-life challenge where students apply chemical engineering knowledge to solve industry-sourced problems and present practical solutions.",
          venue: "Chemical Engineering Department",
          icon: "Users",
          prizePool: 10000,
          entryFee: 199,
          members:4,
          coordinators: [
            {
              name: "Mr. Harshit Mengre ",
              phone: "7720950041"
            },
            {
              name: "Atharva Bhosale",
              phone: "7499478708"
            }
          ],
          faculty:"Dr. A. P. Chauhan",
          registerLink: "/home"

      },
      {
        id: "ChemTrek (Quiztillation)",
        title: "ChemTrek (Quiztillation)",
        tagline: "The Ultimate Chemical Quiz",
        description:
          "Quiztillation: A fast-paced quiz focused on core chemical engineering topics tested through multiple rounds.       ",
        icon: "Users",
        venue: "Chemical Engineering Department",
        prizePool: 3000,
          entryFee: 49,
          members:1,
          coordinators: [
            {
              name: "Mr. Harshit Mengre ",
              phone: "7720950041"
            },
            {
              name: "Atharva Bhosale",
              phone: "7499478708"
            }
          ],
          faculty:"Dr. A. P. Chauhan",
          registerLink: "/home"

      },
      {
        id: "Mechaverse (Contraption Cascade)",
        title: "Mechaverse (Contraption Cascade)",
        tagline: "Battle of the Bots",
        description:
          "Contraption: A creativity-driven event where participants design and construct an elaborate mechanical setup to solve industry ready challenges.",
        icon: "Users",
        venue: "Mechanical Engineering Department",
        prizePool: 5000,
          entryFee: 199,
          members:4,
          coordinators: [
            {
              name: "Mr. Balaji Kasture",
              phone: "7249438491"
            },
            {
              name: "Balaji Kalyankar",
              phone: "9699536593"
            }
          ],
          faculty:"Prof. M. D. Sukre",
          registerLink: "/home"

      },
      {
        id: "Mechaverse (CAD-WAR)",
        title: "Mechaverse (CAD-WAR)",
        tagline: "Design. Innovate. Dominate.",
        description:
          "A design-oriented challenge where participants use CAD software to solve mechanical design problems under time constraints, testing accuracy, speed, and conceptual understanding.",
        icon: "Users",
        venue: "Mechanical Engineering Department",
        prizePool: 5000,
          entryFee: 99,
          members:4,
          coordinators: [
            {
              name: "Mr. Balaji Kasture",
              phone: "7249438491"
            },
            {
              name: "Balaji Kalyankar",
              phone: "9699536593"
            }
          ],
          faculty:"Prof. M. D. Sukre",
          registerLink: "/home"
      },
      {
        id: "Mechaverse (Marketing Mania) ",
        title: "Mechaverse (Marketing Mania) ",
        tagline: "Solve.Innovate.Dominate.",
        description:
          "A mechanical puzzle event focused on gear assemblies, where participants analyze, identify, and solve gear-based challenges testing mechanical intuition and problem-solving.",
        icon: "Users",
        venue: "Mechanical Engineering Department",
        prizePool:5000,
        members:2,
        coordinators: [
          {
            name: "Mr. Balaji Kasture",
            phone: "7249438491"
          },
          {
            name: "Balaji Kalyankar",
            phone: "9699536593"
          }
        ],
        faculty:"Prof. M. D. Sukre",
        registerLink: "/home"
      },
      {
        id: "TESA-Texplorer2 ",
        title: "TESA-Texplorer ",
        tagline: "Style your partner",
        description:
          "Style Your Partner: A fun and creative event where participants design and style their partners using textile materials, showcasing innovation in fabric draping, color coordination, and trendsetting looks",
        icon: "Users",
        venue: "Textile Engineering Department",
        prizePool: 12000,
          entryFee: 199,
          members:2,
          coordinators: [
            {
              name: "Mr. Hanuman Kadam",
              phone: "9067277491"
            },
            {
              name: "Jaydeep Kadam",
              phone: "8637763753"
            }
          ],
          faculty:"Prof. Devashish Patil",
          registerLink: "/home"
      },
      {
        id: "TESA-Texplorer ",
        title: "TESA-Texplorer ",
        tagline: "Draw your design",
        description:
          "Draw Your Design: A creative contest where participants sketch original textile or garment designs, emphasizing artistic skills, fabric texture representation, color schemes, and contemporary styling.",
        icon: "Users",
        venue: "Textile Engineering Department",
        prizePool: 5000,
          entryFee: 99,
          members:2,
          coordinators: [
            {
              name: "Mr. Hanuman Kadam",
              phone: "9067277491"
            },
            {
              name: "Jaydeep Kadam",
              phone: "8637763753"
            }
          ],
          faculty:"Prof. Devashish Patil",
          registerLink: "/home"
      },
      {
        id: "TESA-Texplorer1 ",
        title: "TESA-Texplorer ",
        tagline: "TexQuiz",
        description:
          "TexQuiz: A competitive quiz focusing on textile science, technology, and industry trends that tests participants' knowledge of fibers, fabrics, manufacturing processes, and fashion history.",
        icon: "Users",
        venue: "Textile Engineering Department",
        prizePool: 3000,
          entryFee: 49,
          members:1,
          coordinators: [
            {
              name: "Mr. Hanuman Kadam",
              phone: "9067277491"
            },
            {
              name: "Jaydeep Kadam",
              phone: "8637763753"
            }
          ],
          faculty:"Prof. Devashish Patil",
          registerLink: "/home"
      },
      {
        id: "CESA-Cenfest",
        title: "CESA-Cenfest",
        tagline: "Bridge Building",
        description:
          "Bridge Building: Classic engineering challenge-design & construct a strong bridge using ice-cream sticks. Show your structural skills and compete for maximum load capacity.",
        icon: "Users",
        venue: "Civil Engineering Department",
        prizePool: 5000,
          entryFee: 199,
          members:4,
          coordinators: [
            {
              name: "Mr. Omkar Dalvi",
              phone: "7823058329"
            },
            {
              name: "Ayush Gulhane",
              phone: "9665082890"
            }
          ],
          faculty:"Dr Atul Shinde",
          registerLink: "/home"
      },
      {
        id: "CESA-Cenfest1",
        title: "CESA-Cenfest",
        tagline: "CAD - WAR",
        description:
          " Convert a single-line plan into a professional double-line plan using CAD tools. Speed, accuracy, and drafting skills will decide the winner.",
        icon: "Users",
        venue: "Civil Engineering Department",
        prizePool: 5000,
          entryFee: 49,
          members:1,
          coordinators: [
            {
              name: "Mr. Omkar Dalvi",
              phone: "7823058329"
            },
            {
              name: "Ayush Gulhane",
              phone: "9665082890"
            }
          ],
          faculty:"Dr Atul Shinde",
          registerLink: "/home"
      },
      {
        id: "CESA-Cenfest3",
        title: "CESA-Cenfest",
        tagline: "Build Blind",
        description:
          "Build Blind: A fun twist on bridge building! Two members per team - one blindfolded builder, the other guiding. Bridges made with ice-cream sticks & Fevicol. Test your coordination and trust!.",
        icon: "Users",
        venue: "Civil Engineering Department",
        prizePool: 5000,
          entryFee: 99,
          members:2,
          coordinators: [
            {
              name: "Mr. Omkar Dalvi",
              phone: "7823058329"
            },
            {
              name: "Ayush Gulhane",
              phone: "9665082890"
            }
          ],
          faculty:"Dr Atul Shinde",
          registerLink: "/home"
      },
      {
        id: "CESA-Cenfest5",
        title: "CESA-Cenfest",
        tagline: "Float a BO(a)T",
        description:
          "Build a boat with provided materials, then test it by applying weights. How much load can your boat carry before sinking? Put your design to the ultimate test!",
        icon: "Users",
        venue: "Civil Engineering Department",
        prizePool: 5000,
          entryFee: 199,
          members:4,
          coordinators: [
            {
              name: "Mr. Omkar Dalvi",
              phone: "7823058329"
            },
            {
              name: "Ayush Gulhane",
              phone: "9665082890"
            }
          ],
          faculty:"Dr Atul Shinde",
          registerLink: "/home"
      },
      {
        id: "CESA-Cenfest6",
        title: "CESA-Cenfest",
        tagline: "Town Planning",
        description:
          "Design a sustainable, well-structured miniature town layout based on given constraints. Participants must plan roads, utilities, zoning, public spaces, and infrastructure using smart urban-planning principles. Show your creativity, problem-solving, and ability to balance aesthetics with functionality just like a real city planner.",
        icon: "Users",
        venue: "Civil Engineering Department",
        prizePool: 5000,
          entryFee: 199,
          members:4,
          coordinators: [
            {
              name: "Mr. Omkar Dalvi",
              phone: "7823058329"
            },
            {
              name: "Ayush Gulhane",
              phone: "9665082890"
            }
          ],
          faculty:"Dr Atul Shinde",
          registerLink: "/home"
      },
      {
        id: "EESA - Electrospark1",
        title: "EESA - Electrospark",
        tagline: "Voltage Voyage",
        description:
          "It is technical quize competition on all the core electrical concepts as well as the fundamentals.",
        icon: "Users",
        venue: "Electrical Engineering Department",
        prizePool: 5000,
          entryFee: 99,
          members:3,
          coordinators: [
            {
              name: "Mr. Shubham Tayde",
              phone: "9075066926"
            }
          ],
          faculty:"Dr. P. S. Jamwal",
          registerLink: "/home"
      },
      {
        id: "EESA - Electrospark2",
        title: "EESA - Electrospark",
        tagline: "Breadboard Circuit Building",
        description:
          " Breadboard Circuit Building Competition: The competition is based on core electrical/electronics circuits to test your project circuit/any circuit implementation on breadboards .",
        icon: "Users",
        venue: "Electrical Engineering Department",
        prizePool: 5000,
          entryFee: 49,
          members:1,
          coordinators: [
            {
              name: "Mr. Shubham Tayde",
              phone: "9075066926"
            }
          ],
          faculty:"Dr. P. S. Jamwal",
          registerLink: "/home"
      },
      {
        id: "ITSA",
        title: "ITSA",
        tagline: "DSA Knockout",
        description:
          " CodeQuest 2.0: DSA coding competition, is a competitive programming contest focused on Data Structures and Algorithms. Its aim is to improve logic building, time bound coding skills, and prepare students for coding interviews.",
        icon: "Users",
        venue: "CCF/Language Lab",
        prizePool: 7000,
          entryFee: 99,
          members:1,
          coordinators: [
            {
              name: "Mr. Om Rakhade",
              phone: "7057676048"
            },
            {
              name: "Krushna Ingle",
              phone: "7972484842"
            }
          ],
          faculty:"Dr. A. D. Sawarkar",
          registerLink: "/home"
      },
      {
        id: "Math-E-Magic ",
        title: "Math-E-Magic",
        tagline: "(By Bhaskaracharya Maths  Club)",
        description:
          "Math-E-Magic: A competition with different rounds to check how good you are at math and logic.Includes both standard quiz questions and hard problems that make you think.You have to use math to find the right answers before the time runs out",
        icon: "Users",
        venue: "Admin Building",
        prizePool: 5000,
          entryFee: 49,
          members:1,
          coordinators: [
            {
              name: "Mr. Shailesh Dhoke",
              phone: "8999101169"
            },
            {
              name: "Piyush Mudhol",
              phone: "8421608031"
            }
          ],
          faculty:"Dr. Nilesh khandekar",
          registerLink: "/home"
      },
    ],
  },

  creative: {
    name: "Creative Events",
    events: [

      {
        id: "HACKIT",
        title: "HACKIT",
        tagline: "Code Clash 2.0",
        description:
          " Code Clash 2.0 is a 3-stage technical challenge designed to test participants' logic, coding ability, and real-time problem solving. The event includes:    A)Tech Quiz-A fast test of cybersecurity, programming, and technical fundamentals.  B)Scenario-Based Coding - Participants write code to solve given problem statements.   C)Surprise Round-Guess-the-output and rapid-fire questions.",
        icon: "Users",
        venue: "CCF/Language Lab",
        prizePool: 7000,
          entryFee: 99,
          members:2,
          coordinators: [
            {
              name: "Mr. Aditya Ghuge",
              phone: "9356606201"
            },
            {
              name: "Sainikesh Kokle",
              phone: "8390199418"
            }
          ],
          faculty:"Dr. Rupsingh P. Matwale",
          registerLink: "/home"
      },
      {
        id: "E-Venture- IPL Auction",
        title: "E-Venture (IPL Auction)",
        tagline: "Business strategy competition modeled on IPL auction",
        description:
          "E Venture - A dynamic entrepreneurship track in PRAGYAA that celebrates innovation, strategy, and business thinking.IPL Auction: A fun and strategic simulation of the Indian Premier League auction, where participants bid on players and form teams testing negotiation and planning skills.",
        icon: "Trophy",
        venue: "A4 Hall",
        prizePool: 10000,
        entryFee: 199,

        coordinators: [
          {
            name: "Mr. Darshan Singh",
            phone: "9322199877"
          }
        ],
        faculty:"Dr. Milind Bhalerao",
        registerLink: "/home"

      },
      {
        id: "E-Venture- Startup Expo ",
        title: "E-Venture (Startup Expo)",
        tagline: "Startup Expo for innovative ventures",
        description:
          "E Venture - A dynamic entrepreneurship track in PRAGYAA that celebrates innovation, strategy, and business thinking.Startup Expo: Showcase your startup ideas and connect with investors and mentors. ",
        icon: "Trophy",
        venue: "PMC-CAD Road",

          entryFee: 199,
          members:4,
          coordinators: [
            {
              name: "Mr. Darshan Singh",
              phone: "9322199877"
            }
          ],
          faculty:"Dr. Milind Bhalerao",
          registerLink: "/home"
      },
      {
        id: "E-Venture ",
        title: "E-Venture (Lightning Pitch)",
        tagline: "Lightning pitch competition for startups",
        description:
          "E Venture - A dynamic entrepreneurship track in PRAGYAA that celebrates innovation, strategy, and business thinking.Lightning Pitch: Quick, impactful startup idea presentations testing creativity and persuasion. ",
        icon: "Trophy",
        venue: "Auditorium",
        prizePool: 30000,
          entryFee: 199,

        coordinators: [
          {
            name: "Mr. Darshan Singh",
            phone: "9322199877"
          }
        ],
        faculty:"Dr. Milind Bhalerao",
          registerLink: "/home"
      },

      {
        id: "Vision Edge",
        title: "Vision Edge ",
        tagline: "National Level Poster Presentation",
        description:
          "A national-level poster presentation competition at PRAGYAA, where students from across the country showcase their innovative ideas and projects. This platform focuses on technology for a sustainable and intelligent future, encouraging creativity, research, and impactful solutions that can shape tomorrow.",
        icon: "Trophy",
        prizePool: 10000,
        entryFee:99,
        members:2,
        coordinators: [
          {
            name: "Dipali Wadwale",
            phone: "9763212227"
          },
          {
            name: "Vijay Shinde",
            phone: "8446250150"
          }
        ],
        faculty:"Dr Atul Shinde",
        registerLink: "/home"

      },
      {
        id: "Inno Verse",
        title: "Inno Verse",
        tagline: "Project Exhibition & Competition.",
        description:
          "InnoVerse in PRAGYAA-Multiverse of Innovation, is a dynamic showcase of engineering talent where students present projects that blend technology, innovation, and multidisciplinary thinking. The expo serves as a platform for emerging technologists to demonstrate working models, research projects, design solutions, and technical creativity that contribute to societal and industrial progress.",
        icon: "Trophy",
        venue: "PMC-EMC Road",
        prizePool: 30000,
          entryFee: 199,
          members:4,
          coordinators: [
            {
              name: "Krishna Gaikwad ",
              phone: "8767154816"
            },
            {
              name: "Hitesh Khandekar",
              phone: "8855953179"
            }
          ],
          faculty:"Dr Atul Shinde",
          registerLink: "/home"
      },
      {
        id: "PRAGYAA Movie Night",
        title: "PRAGYAA Movie Night",
        tagline: "A Journey Through Time & Shadows",
        description:
          "Movies:Interstellar - Embark on a mind-bending journey across space and time.The Dark Knight-Witness the rise of a legend in the battle between justice and chaos.",
        icon: "Star",
        venue: "Auditorium",
        coordinators: [
          {
            name: "Momin Mohammad Talha",
            phone: "8999140169"
          },
          {
            name: "Alankrut Meshram",
            phone: "8087859932"
          }
        ],
        faculty:"Dr Atul Shinde",
        registerLink: "/home"
      },
      {
        id: "FarOath6.0",
        title: "FarOath 6.0",
        tagline: "Treasure Hunt",
        description:
          " A thrilling treasure hunt where participants solve clues, crack codes, and race against time to find hidden treasures. A test of wit, teamwork, and adventure.",
        icon: "Star",
        venue: "Entire Campus",
        prizePool: 5000,
          entryFee: 199,
          members:4,
          coordinators: [
            {
              name: "Krishna Jagdambe",
              phone: "7066658615"
            },
            {
              name: "Krushna Pimple",
              phone: "8459295642"
            }
          ],
          faculty:"Dr Atul Shinde",
          registerLink: "/home"
      },
      {
        id: "CheckMate",
        title: "CheckMate",
        tagline: "Chess Tournament",
        description:
          " A chess competition challenging players' strategy, foresight, and critical thinking in a battle of minds.",
        icon: "Star",
        venue: "Admin GF/Gymnasium",
        prizePool: 5000,
          entryFee: 99,
          members:1,
          coordinators: [
            {
              name: "Vijyot Silare ",
              phone: "9172894479"
            },
            {
              name: "Tanisha Dhoot",
              phone: "8975360958"
            }
          ],
          faculty:"Dr Atul Shinde",
          registerLink: "/home"
      },
    ],
  },
};

export default eventData;
