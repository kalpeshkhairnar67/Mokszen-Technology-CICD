export const FRONTEND_TASKS = [
  { id: 1, title: "HTML Structure & Semantic Tags", desc: "Build a webpage using semantic HTML5 elements." },
  { id: 2, title: "CSS Flexbox Layout", desc: "Create a responsive layout using Flexbox." },
  { id: 3, title: "CSS Grid Layout", desc: "Design a grid-based page layout." },
  { id: 4, title: "Responsive Design & Media Queries", desc: "Make a webpage fully responsive for mobile/tablet/desktop." },
  { id: 5, title: "JavaScript DOM Manipulation", desc: "Build an interactive UI using vanilla JS DOM methods." },
  { id: 6, title: "JavaScript Events & Forms", desc: "Create a form with validation using JS events." },
  { id: 7, title: "Fetch API & JSON", desc: "Fetch data from a public API and display it." },
  { id: 8, title: "React Components & Props", desc: "Build reusable React components with props." },
  { id: 9, title: "React State & useState", desc: "Create a stateful counter/todo app." },
  { id: 10, title: "React useEffect & Lifecycle", desc: "Fetch API data on component mount using useEffect." },
  { id: 11, title: "React Router", desc: "Build a multi-page React app with routing." },
  { id: 12, title: "React Forms & Controlled Inputs", desc: "Build a controlled form with validation in React." },
  { id: 13, title: "CSS Animations & Transitions", desc: "Add animations and hover transitions to UI elements." },
  { id: 14, title: "Tailwind CSS Styling", desc: "Style a full page using Tailwind CSS utility classes." },
  { id: 15, title: "Context API / State Management", desc: "Manage global state using React Context API." },
  { id: 16, title: "Git & GitHub Workflow", desc: "Push a project to GitHub with proper commits and README." },
  { id: 17, title: "Mini Project – Portfolio Page", desc: "Build a personal portfolio page with all learned skills." },
  { id: 18, title: "Final Project – Full React App", desc: "Build and deploy a complete React application." },
];

export const OTHER_TASKS = [
  { id: 1, title: "Environment Setup", desc: "Set up development environment and tools." },
  { id: 2, title: "Version Control Basics", desc: "Learn Git commands and create a GitHub repo." },
  { id: 3, title: "Programming Fundamentals", desc: "Practice core programming concepts." },
  { id: 4, title: "Data Structures", desc: "Implement arrays, lists, stacks, queues." },
  { id: 5, title: "OOP Concepts", desc: "Apply object-oriented programming principles." },
  { id: 6, title: "Database Basics", desc: "Design and query a simple database." },
  { id: 7, title: "REST API Concepts", desc: "Understand and consume REST APIs." },
  { id: 8, title: "Authentication Basics", desc: "Implement basic login/register flow." },
  { id: 9, title: "CRUD Operations", desc: "Build create, read, update, delete functionality." },
  { id: 10, title: "Error Handling", desc: "Add proper error handling to your code." },
  { id: 11, title: "Unit Testing", desc: "Write unit tests for core functions." },
  { id: 12, title: "Code Review Practice", desc: "Review and refactor existing code." },
  { id: 13, title: "Documentation", desc: "Write clear README and code comments." },
  { id: 14, title: "Deployment Basics", desc: "Deploy your app to a free hosting platform." },
  { id: 15, title: "Performance Optimization", desc: "Identify and fix performance bottlenecks." },
  { id: 16, title: "Security Best Practices", desc: "Apply basic security measures to your app." },
  { id: 17, title: "Mini Project", desc: "Build a small project using learned skills." },
  { id: 18, title: "Final Project", desc: "Build and present a complete project." },
];

export const isFrontend = (role) =>
  ["react", "angular", "ui", "frontend", "front"].some(k => role?.toLowerCase().includes(k));
