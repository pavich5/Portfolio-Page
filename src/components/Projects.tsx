import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { personalProjects, type Project } from '../data/portfolio';

const repositories = 'https://github.com/pavich5?tab=repositories';

function ProjectImage({ image, alt }: { image: string; alt: string }) {
  const path = `/assets/project-${image}`;
  return (
    <img src={`${path}-720.webp`}
      srcSet={`${path}-720.webp 720w, ${path}-1440.webp 1440w`}
      sizes="auto, (max-width: 600px) 90vw, 520px"
      alt={alt} loading="lazy" width="720" height="480" />
  );
}

export function ProjectDetails({ project, personal = false }: { project: Project; personal?: boolean }) {
  return (
    <details className="project-details" name={personal ? 'personal-projects' : undefined}
      onToggle={({ currentTarget }) => {
        // Opening a project can collapse a tall panel above the current row.
        if (currentTarget.open && currentTarget.getBoundingClientRect().top < 78) {
          currentTarget.scrollIntoView({ block: 'start' });
        }
      }}>
      <summary>
        {personal ? 'Details' : (
          <><span className="more">Project details</span><span className="less">Hide details</span></>
        )}
        <span className="sr-only"> for {project.title}</span>
        <ChevronDown aria-hidden="true" size={15} />
      </summary>
      <div>
        {personal && <strong>{project.title}</strong>}
        <p>{project.description}</p>
      </div>
    </details>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section container" aria-labelledby="projects-title">
      <h2 id="projects-title">Personal projects</h2>
      <div className="project-grid">
        {personalProjects.map(project => (
          <article key={project.title}>
            <a className="project-preview" href={project.links[0].url} target="_blank" rel="noopener noreferrer">
              <ProjectImage image={project.image} alt={`${project.title} — ${project.links[0].label}`} />
            </a>
            <h3>{project.title}</h3>
            <p>{project.summary}</p>
            <div className="project-actions">
              <ProjectDetails project={project} personal />
              <div className="project-links">
                {project.links.map(({ label, url }) => (
                  <a href={url} key={url} target="_blank" rel="noopener noreferrer"
                    aria-label={`${label} for ${project.title}`}>
                    {label} <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </article>
        ))}
        <article>
          <a className="project-preview" href={repositories} target="_blank" rel="noopener noreferrer">
            <ProjectImage image="github" alt="Browse my GitHub repositories" />
          </a>
          <h3>More on GitHub</h3>
          <p>Browse my other repositories, experiments, and work in progress.</p>
          <a className="text-link" href={repositories} target="_blank" rel="noopener noreferrer">
            View repositories <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </article>
      </div>
    </section>
  );
}
