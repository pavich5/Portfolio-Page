import { ArrowDown, ArrowUpRight, BriefcaseBusiness, GraduationCap } from 'lucide-react';
import { education, experiences, resume, workProjects } from '../data/portfolio';
import { ProjectDetails } from './Projects';

export function Experience() {
  return (
    <section id="experience" className="section container experience" aria-labelledby="work-title">
      <div className="work-list">
        <h2 id="work-title">Work projects</h2>
        {workProjects.map(project => (
          <article key={project.title}>
            <h3>
              <a href={project.links[0].url} title={project.links[0].label} target="_blank" rel="noopener noreferrer">
                {project.title} <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </h3>
            <p>{project.summary}</p>
            <ProjectDetails project={project} />
          </article>
        ))}
      </div>
      <div className="background">
        <section className="history" aria-labelledby="experience-title">
          <h2 id="experience-title"><BriefcaseBusiness size={20} aria-hidden="true" />Experience</h2>
          <ol>
            {experiences.map(({ company, period, role, stack }) => (
              <li key={company + period}>
                <h3>{company}</h3>
                <span>{period}</span>
                <p>{role}</p>
                {stack && <p>{stack}</p>}
              </li>
            ))}
          </ol>
          <a href={resume} download="Antonio-Pavic-CV.pdf">Download CV <ArrowDown size={16} aria-hidden="true" /></a>
        </section>
        <section className="history" aria-labelledby="education-title">
          <h2 id="education-title"><GraduationCap size={21} aria-hidden="true" />Education</h2>
          <ol>
            {education.map(({ course, school, period }) => (
              <li key={school}>
                <h3>{course}</h3>
                <span>{period}</span>
                <p>{school}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </section>
  );
}
