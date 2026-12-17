import { skillCategories } from '../data/portfolio';

export function Skills() {
  return (
    <section id="skills" className="section container skills" aria-labelledby="skills-title">
      <div>
        <h2 id="skills-title">Technical skills</h2>
        <p>I like working across the stack, from the first screen someone sees to the database queries behind it.</p>
        <p>These days I’m especially interested in Rust, system design, and automation.</p>
      </div>
      <dl>
        {skillCategories.map(({ title, icon: Icon, skills }) => (
          <div key={title}>
            <dt><Icon size={18} aria-hidden="true" />{title}</dt>
            <dd>{skills.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
