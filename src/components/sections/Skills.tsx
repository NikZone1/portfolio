import { motion } from 'framer-motion'
import { portfolioData } from '../../data/portfolio'
import { Database, Layers3, ListOrdered } from 'lucide-react'

const iconSlugs: Record<string, string> = {
  JavaScript: 'javascript', Python: 'python', 'Node.js': 'nodedotjs', 'Express.js': 'express', 'React.js': 'react', Flask: 'flask', MongoDB: 'mongodb', PostgreSQL: 'postgresql', Redis: 'redis', Kafka: 'apachekafka', Docker: 'docker', Kubernetes: 'kubernetes', Jenkins: 'jenkins', 'GitHub Actions': 'githubactions', Azure: 'microsoftazure', Nginx: 'nginx', Linux: 'linux', 'REST APIs': 'swagger', Git: 'git', Postman: 'postman', 'Selenium WebDriver': 'selenium'
}

const conceptIcons: Record<string, typeof Database> = { SQL: Database, BullMQ: ListOrdered, Microservices: Layers3 }
const iconSources: Record<string, string> = { Azure: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg' }

export default function Skills() {
  return <section id="skills" className="skills section-pad">
    <div className="skills-intro"><span className="section-index">03 / Skills</span><h2>Built for the<br /><i>backend.</i></h2><p>My strongest interest is backend development: designing APIs, working with data, improving reliability, and shipping applications that solve real problems.</p></div>
    <div className="skill-grid">{portfolioData.skills.map((group, index) => <motion.article key={group.category} className="skill-card" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .08 }}><span>{group.number}</span><h3>{group.category}</h3><div>{group.items.map(item => { const ConceptIcon = conceptIcons[item]; return <b key={item}>{ConceptIcon ? <ConceptIcon className="skill-concept-icon" aria-hidden="true" /> : iconSources[item] ? <img src={iconSources[item]} alt="Microsoft Azure" aria-hidden="true" /> : iconSlugs[item] ? <img src={`https://cdn.simpleicons.org/${iconSlugs[item]}/b8b8b0`} alt="" aria-hidden="true" /> : null}{item}</b> })}</div></motion.article>)}</div>
  </section>
}
