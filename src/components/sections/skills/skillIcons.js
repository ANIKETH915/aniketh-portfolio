import { AppWindow, ArrowLeftRight, Boxes, BrainCircuit, ChartScatter, Database, KeyRound, List, MessageSquareText, Palette, Plug, Radio, ShieldAlert, Waypoints } from "lucide-react";
import { FaJava } from "react-icons/fa";
import {
  SiApachemaven, SiCss, SiDocker, SiFlyway, SiGit, SiGithub, SiHibernate, SiHtml5, SiJavascript, SiJsonwebtokens, SiMysql, SiPostgresql, SiPostman, SiReact, SiSpring, SiSpringboot, SiSpringsecurity, SiTailwindcss,
} from "react-icons/si";

/** Brand marks where they exist, plain symbols for concepts. */
export const SKILL_ICONS = {
  Java: [FaJava, "#ed4c28"],
  SQL: [Database, "#046ba8"],
  JavaScript: [SiJavascript, "#e9ba00"],
  "Spring Boot": [SiSpringboot, "#4b9e12"],
  "Spring MVC": [SiSpring, "#64ae19"],
  "Spring Security": [SiSpringsecurity, "#409120"],
  "REST APIs": [Waypoints, "#8444be"],
  WebSocket: [Radio, "#0089a2"],
  "Spring Data JPA": [SiSpring, "#508e24"],
  Hibernate: [SiHibernate, "#917238"],
  JDBC: [Plug, "#e98335"],
  "React.js": [SiReact, "#008baa"],
  HTML5: [SiHtml5, "#e44d26"],
  CSS3: [SiCss, "#235eb2"],
  "Tailwind CSS": [SiTailwindcss, "#0899b4"],
  "Java Swing": [AppWindow, "#d36926"],
  FlatLaf: [Palette, "#8662cf"],
  PostgreSQL: [SiPostgresql, "#31648a"],
  MySQL: [SiMysql, "#00758f"],
  JWT: [SiJsonwebtokens, "#c54797"],
  BCrypt: [KeyRound, "#c68011"],
  "Object-Oriented Programming": [Boxes, "#296db4"],
  "Collections Framework": [List, "#108575"],
  "Exception Handling": [ShieldAlert, "#dc5427"],
  "Transaction Management": [ArrowLeftRight, "#714cb9"],
  Git: [SiGit, "#f05032"],
  GitHub: [SiGithub, "#171d24"],
  Maven: [SiApachemaven, "#bd2667"],
  Docker: [SiDocker, "#1684da"],
  Flyway: [SiFlyway, "#c82a31"],
  Postman: [SiPostman, "#f56932"],
  "Artificial Intelligence": [BrainCircuit, "#7447bb"],
  "Machine Learning": [ChartScatter, "#088468"],
  "Natural Language Processing": [MessageSquareText, "#3167ad"],
};

