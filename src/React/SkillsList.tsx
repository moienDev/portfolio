import { useState } from "react";

const CategoryIcons = {
  "Agentic AI & Workflow Automation": (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-app-window-mac text-[var(--sec)]"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="M6 8h.01"/><path d="M10 8h.01"/><path d="M14 8h.01"/></svg>
  ),
  "Product Strategy & Leadership": (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-tablet-smartphone text-[var(--sec)]"><rect width="10" height="14" x="3" y="8" rx="2"/><path d="M5 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2h-2.4"/><path d="M8 18h.01"/></svg>
  ),
  "System Architecture & Engineering": (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-spline-pointer text-[var(--sec)]">
      <path d="M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z"/>
      <path d="M5 17A12 12 0 0 1 17 5"/>
      <circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/>
      </svg>
  ),
  "Languages, Frameworks & Analytics Tools": (
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" 	viewBox="0 0 490 490" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-spline-pointer text-[var(--sec)]">
<path  d="M460,170h15c8.284,0,15-6.716,15-15V75c0-6.826-4.608-12.791-11.214-14.514L249.114,0.572
	c-1.288-0.367-2.648-0.565-4.053-0.571c-0.008,0-0.019,0-0.027,0c-0.012,0-0.023,0-0.034,0s-0.021,0.001-0.034,0
	c-0.009,0-0.019,0-0.027,0c-1.404,0.006-2.765,0.205-4.053,0.571L11.214,60.486C4.609,62.209,0,68.174,0,75v80
	c0,8.284,6.716,15,15,15h15v170H15c-8.284,0-15,6.716-15,15v120c0,8.284,6.716,15,15,15h460c8.284,0,15-6.716,15-15V355
	c0-8.284-6.716-15-15-15h-15V170z M370,63.111V140h-88.787l79.352-79.351L370,63.111z M430,170v78.787L351.213,170H430z M260,34.415
	l66.915,17.456L260,118.787V34.415z M230,34.415v84.372l-66.915-66.916L230,34.415z M120,63.111l9.436-2.462L208.787,140H120V63.111
	z M138.787,170L60,248.787V170H138.787z M30,86.589l60-15.652V140H30V86.589z M60,460H30v-90h30V460z M400,355v105H90V355
	c0-8.284-6.716-15-15-15H60v-48.787L181.213,170h127.574L430,291.214V340h-15C406.716,340,400,346.716,400,355z M460,460h-30v-90h30
	V460z M445,140h-45V70.937l60,15.652V140H445z"/>
  <circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/>
</svg>


    // <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-spline-pointer text-[var(--sec)]">
    // <path d="M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z"/><path d="M5 17A12 12 0 0 1 17 5"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/></svg>
  ),
};

const SkillsList = () => {
  const [openItem, setOpenItem] = useState<string | null>(null);

  const skills = {
    "Agentic AI & Workflow Automation": [
      "AI Coding & Agent Orchestration: Cursor (Parallel Agent Orchestration), Claude Code, Windsurf, OpenAI Codex",
      "AI Product Engineering: AI Agent Prototyping, LLM-Powered QA & Testing Workflows",
      "AI-Ready Documentation: Machine-Readable PRDs & Specs",
    ],
    "Product Strategy & Leadership": [
      "Product Lifecycle: Roadmap Strategy, PRD Engineering, Backlog Prioritization, End-to-End SDLC",
      "Frameworks & Delivery: Shape Up, Agile / Scrum, Cross-Functional Team Leadership, Recruitment & Mentorship",
      "Discovery & Analytics: Market Research, Customer Segmentation, SWOT Analysis, Behavioral Analytics, Recommendation Engines",
    ],
    "System Architecture & Engineering": [
      "Architecture & Infrastructure: System Design, Microservices, Distributed Systems, API Architecture, AWS Services",
      "Data & DevOps: Data Modeling, Automated ML Pipelines, CI/CD Pipelines, Git, PostgreSQL",
      "Application & Mobile Domains: Web3 / Decentralized Platforms, iOS, Android, Progressive Web Apps (PWA)",
    ],
    "Languages, Frameworks & Analytics Tools": [
      "• Languages: Python, Java, C++, JavaScript, Haskell",
      "Frameworks & Libraries: ReactJS, Spring Boot",
      "BI & Data Tools: Tableau, SAS, Jira Xray",
    ],
  };

  const toggleItem = (item: string) => {
    setOpenItem(openItem === item ? null : item);
  };

  return (
    <div className="text-left pt-3 md:pt-9">
      <h3 className="text-[var(--white)] text-3xl md:text-4xl font-semibold md:mb-6">
        What I do?
      </h3>
      <ul className="space-y-4 mt-4 text-lg">
        {Object.entries(skills).map(([category, items]) => (
          <li key={category} className="w-full">
            <div
              onClick={() => toggleItem(category)}
              className="md:w-[500px] w-full bg-[#1414149c] rounded-2xl text-left hover:bg-opacity-80 transition-all border border-[var(--white-icon-tr)] cursor-pointer overflow-hidden"
            >
              <div className="flex items-center gap-3 p-4">
                {CategoryIcons[category as keyof typeof CategoryIcons]}
                <div className="flex items-center gap-2 flex-grow justify-between">
                  <div className="min-w-0 max-w-[200px] md:max-w-none overflow-hidden">
                    <span className="block truncate text-[var(--white)] text-lg">
                      {category}
                    </span>
                  </div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className={`w-6 h-6 text-[var(--white)] transform transition-transform flex-shrink-0 ${
                      openItem === category ? "rotate-180" : ""
                    }`}
                  >
                    <path d="M11.9999 13.1714L16.9497 8.22168L18.3639 9.63589L11.9999 15.9999L5.63599 9.63589L7.0502 8.22168L11.9999 13.1714Z"></path>
                  </svg>
                </div>
              </div>

              <div
                className={`transition-all duration-300 px-4 ${
                  openItem === category
                    ? "max-h-[500px] pb-4 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <ul className="space-y-2 text-[var(--white-icon)] text-sm">
                  {items.map((item, index) => (
                    <div key={index} className="flex items-center">
                      <span className="pl-1">•</span>
                      <li className="pl-3">{item}</li>
                    </div>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SkillsList;
