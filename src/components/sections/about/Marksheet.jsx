import { useRef, useState } from "react";
import { Download, ExternalLink, FileText, GraduationCap, X } from "lucide-react";
import { SEMESTERS } from "@/data/marksheet";

export default function Marksheet() {
  const dialog = useRef(null);
  const sheet = useRef(null);
  const [selected, select] = useState(0);
  const { image, download, size, sgpi, exam } = SEMESTERS[selected];

  return (
    <>
      <button className="pass-open" type="button" aria-haspopup="dialog" onClick={() => dialog.current.showModal()}>
        <FileText size={19} aria-hidden="true" /> View my marksheet
      </button>
      <dialog ref={dialog} className="marks" aria-labelledby="marks-heading">
        <div className="marks-top">
          <GraduationCap size={28} aria-hidden="true" />
          <h2 id="marks-heading">My marksheet</h2>
          <button type="button" aria-label="Close marksheet" onClick={() => dialog.current.close()}><X /></button>
        </div>
        <div className="marks-body">
          <div className="marks-side">
            <h3>Aniketh M. Shringeshwar</h3>
            <p>B.E. in Artificial Intelligence and Data Science, 2023&ndash;2027</p>
            <div className="marks-picker" role="group" aria-label="Choose a semester">
              {SEMESTERS.map((semester, i) => (
                <button type="button" key={i} aria-pressed={selected === i} onClick={() => { select(i); sheet.current.scrollTop = 0; }}>
                  Sem {i + 1} <small>SGPI {semester.sgpi}</small>
                </button>
              ))}
            </div>
            <div className="marks-actions">
              <a href={image} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={18} aria-hidden="true" /> Open sheet
              </a>
              <a href={download}>
                <Download size={18} aria-hidden="true" /> Download
              </a>
            </div>
          </div>
          <div ref={sheet} className="marks-result" role="region" aria-label="Marksheet" tabIndex={0}>
            <p aria-live="polite"><strong>Semester {selected + 1}</strong> &middot; SGPI {sgpi} &middot; {exam}</p>
            <img key={image} src={image} width={size[0]} height={size[1]} loading="lazy" decoding="async"
              alt={`Semester ${selected + 1} marksheet, SGPI ${sgpi}`} />
          </div>
        </div>
      </dialog>
    </>
  );
}
