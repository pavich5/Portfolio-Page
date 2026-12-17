import { Download, Mail } from 'lucide-react';
import { email, profiles, resume } from '../data/portfolio';

export function Hero() {
  return (
    <section id="about" aria-labelledby="intro-title">
      <div className="container intro">
        <h1 id="intro-title">Hi, I’m Antonio Pavic.<br />Full-stack <span>software engineer.</span></h1>
        <p>
          I started coding in 2018 while I was still in high school. I landed my first software engineering job in 2022
          and now have 4 years of experience building web and mobile apps.
          Today, I’m based in Skopje, North Macedonia,
          where I use React and Rust to build insurance software at <a href="#experience">Ludotech</a>.
        </p>
        <div className="intro-links">
          {profiles.map(({ name, url, icon: Icon }) => (
            <a key={name} href={url} aria-label={name} title={name} target="_blank" rel="noopener noreferrer">
              <Icon size={21} aria-hidden="true" />
            </a>
          ))}
          <a href={`mailto:${email}`} aria-label="Email Antonio" title="Email Antonio"><Mail size={22} aria-hidden="true" /></a>
          <a className="resume-link" href={resume} download="Antonio-Pavic-CV.pdf">
            <Download size={16} aria-hidden="true" /> Download CV
          </a>
        </div>
      </div>
      <div className="container photos">
        <div className="harbor"><img src="/photos/harbor.webp" alt="Antonio overlooking the harbor" /></div>
        <div><img src="/photos/phone-booth.webp" alt="Antonio reading in a red telephone booth" /></div>
        <div className="team"><img src="/photos/team.webp" alt="Team photo in a timber-framed meeting room" /></div>
        <div><img src="/photos/sunset.webp" alt="Antonio in the hills at sunset" /></div>
        <div><img src="/photos/garden.webp" alt="Antonio walking through a formal garden" /></div>
      </div>
    </section>
  );
}
