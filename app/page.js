'use client';

import { useEffect, useState } from 'react';
import { resources, subjects } from './data';
import PdfLibrary from './pdf-library';

const storageKey = 'gate-workbench-revised';
const upscPdf = '/pdfs/upsc-study-document.pdf';
const upscDocument = 'https://docs.google.com/document/u/0/d/1t7X_ac56XIeI7oWp0u-uj7q7gCOO7t0rI1yiRnanDV4/mobilebasic';

function Icon({ name }) {
  return <span className={`icon icon-${name}`} aria-hidden="true"><i /></span>;
}

export default function Home() {
  const [exam, setExam] = useState('gate');
  const [revised, setRevised] = useState([]);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [storageAvailable, setStorageAvailable] = useState(true);

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(storageKey) ?? '[]');
      if (Array.isArray(saved)) {
        setRevised(subjects.map(([id]) => id).filter(id => saved.includes(id)));
      }
    } catch {
      // A fresh checklist is still usable when stored data cannot be read.
    }
  }, []);

  function toggleSubject(id) {
    const next = revised.includes(id) ? revised.filter(item => item !== id) : [...revised, id];
    setRevised(next);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
      setStorageAvailable(true);
    } catch {
      setStorageAvailable(false);
    }
  }

  const visibleSubjects = subjects.filter(([id, name, code, topics]) => {
    const isRevised = revised.includes(id);
    const matchesFilter = filter === 'all' || (filter === 'revised' ? isRevised : !isRevised);
    return matchesFilter && `${name} ${code} ${topics}`.toLowerCase().includes(search.trim().toLowerCase());
  });

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="header">
        <div className="wrap header-inner">
          <a href="#" className="brand"><span className="brand-mark" aria-hidden="true">⌘</span><span>GATE<span className="brand-accent"> Workbench</span></span></a>
          <div className="header-controls">
            <div className="segments exam-switch" role="group" aria-label="Choose an exam">
              <button type="button" aria-pressed={exam === 'gate'} aria-controls="gate-view" onClick={() => setExam('gate')}>GATE</button>
              <button type="button" aria-pressed={exam === 'upsc'} aria-controls="upsc-view" onClick={() => setExam('upsc')}>UPSC</button>
            </div>
            {exam === 'gate' && <nav aria-label="GATE navigation"><a href="#resources">Resources</a><a href="#subjects">Subject tracker</a></nav>}
          </div>
        </div>
      </header>
      <main className="wrap" id="main">
        <div id="gate-view" hidden={exam !== 'gate'}>
          <section className="hero" aria-labelledby="hero-title">
            <div className="hero-copy">
              <p className="eyebrow"><span className="signal" /> GATE COMPUTER SCIENCE</p>
              <h1 id="hero-title">Your GATE CSE<br /><em>study workbench.</em></h1>
              <p className="hero-description">Build your fundamentals, solve past questions, and keep track of what you’ve revised.</p>
              <div className="actions"><a className="button primary" href="#resources">Explore resources</a><a className="button secondary" href="#subjects">Track revision</a></div>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="orbit orbit-outer" /><div className="orbit orbit-inner" />
              <div className="chip"><span>&lt;/&gt;</span></div>
              <div className="art-tag tag-a">MCQ</div><div className="art-tag tag-b">PYQ</div>
              <div className="art-spark spark-a">+</div><div className="art-spark spark-b">+</div>
            </div>
          </section>
          <section className="section" id="resources" aria-labelledby="resources-title">
            <div className="section-heading">
              <h2 id="resources-title">Study resources</h2>
              <p>Start with textbook exercises, work through past questions, then try a timed mock.</p>
            </div>
            <div className="cards">
              {resources.map(resource => (
                <article className={`card card-${resource.icon}`} key={resource.title}>
                  <div className="card-top"><Icon name={resource.icon} /><span className="source">{resource.source}</span></div>
                  <p className="resource-type">{resource.type}</p>
                  <h3>{resource.title}</h3>
                  <p className="card-description">{resource.description}</p>
                  {resource.href.startsWith('#') ? (
                    <a className="resource-link" href={resource.href}>{resource.action}</a>
                  ) : (
                    <a className="resource-link" href={resource.href} target="_blank" rel="noopener noreferrer" aria-label={`${resource.action} (opens in a new tab)`}>{resource.action}</a>
                  )}
                </article>
              ))}
            </div>
          </section>
          <PdfLibrary />
          <section className="section tracker-section" id="subjects" aria-labelledby="subjects-title">
            <div className="section-heading">
              <h2 id="subjects-title">Subject tracker</h2>
              <p>Check off subjects as you revise them. Your progress stays in this browser.</p>
            </div>
            <div className="tracker">
              <div className="tracker-header">
                <div className="progress-label"><strong>Revision progress</strong><span aria-live="polite">{revised.length} of {subjects.length} revised</span></div>
                <progress aria-label="Revision progress" max={subjects.length} value={revised.length} />
                {!storageAvailable && <p role="status">Browser storage is unavailable. Changes last until you leave this page.</p>}
                <div className="filters">
                  <input type="search" aria-label="Search subjects or topics" placeholder="Search subjects or topics" value={search} onChange={event => setSearch(event.target.value)} />
                  <div className="segments" role="group" aria-label="Filter by revision status">
                    {[['all', 'All'], ['pending', 'To revise'], ['revised', 'Revised']].map(([id, label]) => <button type="button" aria-pressed={filter === id} key={id} onClick={() => setFilter(id)}>{label}</button>)}
                  </div>
                </div>
              </div>
              <ul className="subject-list">
                {visibleSubjects.map(([id, name, code, topics]) => <li key={id}>
                  <label className="subject">
                    <span className="subject-code" aria-hidden="true">{code}</span>
                    <span className="subject-info"><strong>{name}</strong><small>{topics}</small></span>
                    <input type="checkbox" checked={revised.includes(id)} onChange={() => toggleSubject(id)} aria-label={`Mark ${name} as revised`} />
                  </label>
                </li>)}
              </ul>
              {!visibleSubjects.length && <p className="empty" role="status">No subjects match this view.</p>}
            </div>
          </section>
        </div>
        <section className="section" id="upsc-view" hidden={exam !== 'upsc'} aria-labelledby="upsc-title">
          <div className="section-heading">
            <h1 className="upsc-title" id="upsc-title">UPSC preparation</h1>
          </div>
          <div className="pdf-library">
            <div className="pdf-toolbar">
              <a href={upscPdf} target="_blank" rel="noopener noreferrer">Open PDF in a new tab</a>
              <a href={upscPdf} download>Download PDF</a>
              <a href={upscDocument} target="_blank" rel="noopener noreferrer">Open Google Doc</a>
            </div>
            {exam === 'upsc' && (
              <div className="pdf-preview">
                <iframe title="UPSC study document" src={upscPdf} />
              </div>
            )}
          </div>
        </section>
      </main>
      <footer><div className="wrap footer-inner"><span className="brand">GATE Workbench</span><a href="#main">Back to top</a></div></footer>
    </>
  );
}
