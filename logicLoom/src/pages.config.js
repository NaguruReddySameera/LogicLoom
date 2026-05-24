/**
 * pages.config.js - Page routing configuration
 * 
 * This file is AUTO-GENERATED. Do not add imports or modify PAGES manually.
 * Pages are auto-registered when you create files in the ./pages/ folder.
 * 
 * THE ONLY EDITABLE VALUE: mainPage
 * This controls which page is the landing page (shown when users visit the app).
 * 
 * Example file structure:
 * 
 *   import HomePage from './pages/HomePage';
 *   import Dashboard from './pages/Dashboard';
 *   import Settings from './pages/Settings';
 *   
 *   export const PAGES = {
 *       "HomePage": HomePage,
 *       "Dashboard": Dashboard,
 *       "Settings": Settings,
 *   }
 *   
 *   export const pagesConfig = {
 *       mainPage: "HomePage",
 *       Pages: PAGES,
 *   };
 * 
 * Example with Layout (wraps all pages):
 *
 *   import Home from './pages/Home';
 *   import Settings from './pages/Settings';
 *   import __Layout from './Layout.jsx';
 *
 *   export const PAGES = {
 *       "Home": Home,
 *       "Settings": Settings,
 *   }
 *
 *   export const pagesConfig = {
 *       mainPage: "Home",
 *       Pages: PAGES,
 *       Layout: __Layout,
 *   };
 *
 * To change the main page from HomePage to Dashboard, use find_replace:
 *   Old: mainPage: "HomePage",
 *   New: mainPage: "Dashboard",
 *
 * The mainPage value must match a key in the PAGES object exactly.
 */
import AllInterview from './pages/AllInterview';
import Badges from './pages/Badges';
import Companies from './pages/Companies';
import Contests from './pages/Contests';
import CourseDetail from './pages/CourseDetail';
import Courses from './pages/Courses';
import DailyChallenge from './pages/DailyChallenge';
import Dashboard from './pages/Dashboard';
import Discussions from './pages/Discussions';
import Leaderboard from './pages/Leaderboard';
import ProblemDetail from './pages/ProblemDetail';
import Problems from './pages/Problems';
import Profile from './pages/Profile';
import Roadmap from './pages/Roadmap';
import SettingsPage from './pages/SettingsPage';
import Topics from './pages/Topics';
import LogicBuilding from './pages/LogicBuilding';
import __Layout from './Layout.jsx';
// import __Layout from './components/Layout.jsx';


export const PAGES = {
    "AllInterview": AllInterview,
    "Badges": Badges,
    "Companies": Companies,
    "Contests": Contests,
    "CourseDetail": CourseDetail,
    "Courses": Courses,
    "DailyChallenge": DailyChallenge,
    "Dashboard": Dashboard,
    "Discussions": Discussions,
    "Leaderboard": Leaderboard,
    "ProblemDetail": ProblemDetail,
    "Problems": Problems,
    "Profile": Profile,
    "Roadmap": Roadmap,
    "SettingsPage": SettingsPage,
    "Topics": Topics,
    "LogicBuilding": LogicBuilding,
}

export const pagesConfig = {
    mainPage: "Dashboard",
    Pages: PAGES,
    Layout: __Layout,
};