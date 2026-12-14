import * as Tabs from '@radix-ui/react-tabs';
import { ArrowUpRight, Plus } from 'lucide-react';
import { personalProjects, workProjects } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const projectTabs = [
  { value: 'personal', label: 'Personal projects', projects: personalProjects },
  { value: 'work', label: 'Work', projects: workProjects },
];
type Project = (typeof projectTabs)[number]['projects'][number];

export function Projects() {
  return (
    <section id="projects" className="section projects-section container" aria-label="Projects">
      <SectionHeading number="01" label="PORTFOLIO" title="Projects" />
      <Tabs.Root defaultValue="personal">
        <Tabs.List className="project-tabs" aria-label="Project type">
          {projectTabs.map(({ value, label }) => (
            <Tabs.Trigger className="project-tab" key={value} value={value}>
              {label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        {projectTabs.map(({ value, label, projects }) => (
          <Tabs.Content forceMount className="project-panel" key={value} value={value}>
            <p className="project-group-label eyebrow">{label}</p>
            <div className="project-grid">
              {projects.map((project, index) => (
                <ProjectCard key={project.title} project={project} number={index + 1} />
              ))}
            </div>
          </Tabs.Content>
        ))}
      </Tabs.Root>
    </section>
  );
}

function ProjectCard({ project, number }: { project: Project; number: number }) {
  const image = project.image.replace(/\.[^.]+$/, '');

  return (
    <article className="project-card">
      <a className="project-image-link" href={project.links[0].url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.title} (opens in a new tab)`}>
        <img
          src={`${image}-1440.webp`}
          srcSet={`${image}-720.webp 720w, ${image}-1440.webp 1440w`}
          sizes="auto, (max-width: 600px) 100vw, (max-width: 1023px) 50vw, (max-width: 1392px) 33vw, 414px"
          alt={`${project.title} — ${project.subtitle}`}
          loading="lazy"
          decoding="async"
          width="1536"
          height="1024"
        />
        <span className="project-category">{project.category}</span>
        <span className="project-image-arrow"><ArrowUpRight size={21} /></span>
      </a>
      <div className="project-title-row">
        <h3>{project.title}</h3>
        <span className="mono project-index">/{String(number).padStart(2, '0')}</span>
      </div>
      <p className="project-subtitle">{project.subtitle}</p>
      <p className="project-summary">{project.summary}</p>
      <details className="project-details">
        <summary>About the project <Plus size={16} /></summary>
        <div className="project-details-content">
          <p>{project.description}</p>
          <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
        </div>
      </details>
      <div className="project-links">
        {project.links.map((link) => (
          <a href={link.url} key={link.url} target="_blank" rel="noopener noreferrer" aria-label={`${link.label} for ${project.title}`}>
            <link.icon size={14} />{link.label}<ArrowUpRight size={13} />
          </a>
        ))}
      </div>
    </article>
  );
}
