import { ArrowUpRight, Github, Linkedin } from 'lucide-react'
import { portfolioData } from '../../data/portfolio'

export default function Contact() {
  return <footer id="contact" className="contact section-pad">
    <span className="section-index">04 / Contact</span>
    <h2>Have a project<br /><i>or idea to explore?</i></h2>
    <a className="email-link" href={`mailto:${portfolioData.contact.email}`}>{portfolioData.contact.email}<ArrowUpRight /></a>
    <div className="footer-bottom"><p>© 2026 Nikhil Sindhe</p><div><a href={portfolioData.contact.github} aria-label="Github" target="_blank" rel="noreferrer"><Github /></a><a href={portfolioData.contact.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin /></a><a href={portfolioData.contact.leetcode} aria-label="LeetCode" target="_blank" rel="noreferrer"><img className="leetcode-icon" src="https://cdn.simpleicons.org/leetcode/141413" alt="" /></a></div><a href="/" className="back-top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>Back to top ↑</a></div>
  </footer>
}
