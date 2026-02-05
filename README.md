1. Recycling Production Line Manager Evaluation System:-



This project is a standalone candidate evaluation and ranking system developed as part of an internship assessment. It demonstrates the complete flow of candidate data generation, mock AI-based evaluation, automated ranking, and frontend visualization using modern web technologies.



The focus of this project is on "system design, logical flow, clarity, and correctness", rather than real AI or backend deployment.





Project Overview:-



The system evaluates candidates for a "Recycling Production Line Manager" role based on three key competencies:



\- Crisis Management  

\- Sustainability Knowledge  

\- Team Motivation  



Candidate profiles are generated automatically, evaluated using mock AI logic guided by predefined prompts, ranked based on total scores, and displayed on a React-based dashboard.





2\. Tech Stack:-

&nbsp;1: MySQL – Database design and storage  

&nbsp;2: Node.js – Evaluation and ranking scripts  

&nbsp;3: Faker.js – Automated candidate data generation  

&nbsp;4: React + Vite – Frontend application  

&nbsp;5: Mantine UI – UI components and styling  





3\. Project Structure:-



recycling-manager-evaluation/

├── database/

│ ├── schema.sql

│ ├── seed.sql

│ ├── faker\_seed.sql

│ ├── generateCandidates.js

│ ├── evaluateCandidates.js

│ ├── rankCandidates.js

│ └── package.json

│

├── ai-prompts/

│ └── prompts.md

│

├── frontend/

│ └── recycling-ui/

│ ├── src/

│ ├── package.json

│ └── vite.config.js

│

└── README.md







4\. AI Evaluation Design:-



AI evaluation is intentionally "mocked", as allowed by the assessment.



\- Clear evaluation prompts are defined in 'ai-prompts/prompts.md'.

\- Each candidate receives a score between 1–10 for each competency.

\- Scores are generated using mock logic to simulate AI responses.

\- This approach ensures reproducibility and avoids external dependencies.





5\. How To Run The Project:-



1\) Database Setup:-

Import the following files into MySQL in order:



1\. 'schema.sql' – creates tables.  

2\. 'seed.sql' – inserts initial sample data.

3\. 'faker\_seed.sql' – inserts generated candidate data. 





2\)Generate Mock AI Evaluations:-

&nbsp;    Inside Bash/Terminal type:-

&nbsp;                 node evaluateCandidates.js



3)Generate Candidate Rankings:-

&nbsp;    Inside Bash/Terminal type:-

&nbsp;                 node rankCandidates.js



4)Run The Frontend:-

&nbsp;    Inside Bash/Terminal type:-

&nbsp;                 cd frontend/recycling-ui

&nbsp;                 npm install

&nbsp;                 npm run dev



5)The application runs locally at:-

&nbsp;    http://localhost:5173



5\. Frontend Features:-



* Top 10 candidate leaderboard



* Rank, candidate name, and total score display



* Clean and responsive UI using Mantine



* Fast development setup using Vite



* Screenshots of the UI are included in the repository
* A screen-recorded demo video demonstrates:



&nbsp;   A. npm run dev execution



&nbsp;   B. Working frontend



&nbsp;   C. Functional “Share Candidate” button





6\. Bonus Feature:-



* A “Share Candidate” button is included to simulate a real HR workflow.



* Clicking the button displays a confirmation message



* Feature is UI-only (no backend integration)



* Demonstrates how shortlisted candidates could be forwarded for review





7\. Conclusion:-

This project demonstrates a complete evaluation pipeline—from candidate generation and evaluation to ranking and visualization—implemented in a modular and maintainable way. It serves as a functional prototype showcasing system design, data handling, and frontend integration.







