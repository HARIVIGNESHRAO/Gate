import { useState } from 'react';

const release = 'https://github.com/GATEOverflow/GO-PDFs/releases/tag/gatecse-2026';
const download = 'https://github.com/GATEOverflow/GO-PDFs/releases/download/gatecse-2026';
const volumes = [
  { file: 'volume1.pdf', title: 'Volume 1 · Mathematics & Aptitude' },
  { file: 'volume2.pdf', title: 'Volume 2 · Core Computer Science' },
];

export default function PdfLibrary() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="section" id="pdf-library" aria-labelledby="pdf-title">
      <div className="section-heading">
        <h2 id="pdf-title">Previous-year question PDFs</h2>
        <p>Choose a volume from the <a href={release}>GATE Overflow 2026 edition</a>.</p>
      </div>
      <div className="pdf-library">
        <ul className="pdf-volumes" aria-label="PDF volumes">
          {volumes.map(volume => (
            <li key={volume.file}>
              <button type="button" aria-pressed={selected === volume} onClick={() => setSelected(volume)}>
                {volume.title}
              </button>
              <a href={`${download}/${volume.file}`} aria-label={`Download ${volume.title}`}>Download PDF</a>
            </li>
          ))}
        </ul>
        {selected && (
          <div className="pdf-preview">
            <div className="pdf-toolbar">
              <a href={`/pdfs/${selected.file}`} target="_blank" rel="noopener noreferrer">Open PDF in a new tab</a>
              <button type="button" onClick={() => setSelected(null)}>Close reader</button>
            </div>
            <iframe key={selected.file} title={selected.title} src={`/pdfs/${selected.file}`} />
          </div>
        )}
      </div>
    </section>
  );
}
