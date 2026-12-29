import { useCallback, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Download, ExternalLink, FileText, Maximize2, Send, X } from "lucide-react";
import page from "@/assets/images/resume-page.webp";
import pageSmall from "@/assets/images/resume-page-sm.webp";
import SectionHead from "@/components/ui/SectionHead";
import { SITE_PROFILE } from "@/data/siteProfile";
import { useDialogA11y } from "@/hooks/useDialogA11y";
import { useInView } from "@/hooks/useInView";
import { useScrollLock } from "@/hooks/useScrollLock";
import "./resume.css";

const Viewer = ({ onClose }) => {
  const ref = useRef(null);
  useDialogA11y({ isOpen: true, onClose, dialogRef: ref });
  return createPortal(
    <div ref={ref} className="cv-view" role="dialog" aria-modal="true" aria-label="Resume" tabIndex={-1}>
      <div className="cv-bar">
        <button type="button" className="btn btn-clear" onClick={onClose}>
          <X aria-hidden="true" />
          Close
        </button>
        <a className="btn btn-clear" href={SITE_PROFILE.resumeHref} target="_blank" rel="noopener noreferrer">
          <ExternalLink aria-hidden="true" />
          Open the PDF
        </a>
        <a className="btn btn-sun" href={SITE_PROFILE.resumeHref} download={SITE_PROFILE.resumeFilename}>
          <Download aria-hidden="true" />
          Download
        </a>
      </div>
      <img src={page} alt="Resume of Aniketh M Shringeshwar. The PDF version has selectable text." width="1100" height="1555" />
    </div>,
    document.body
  );
};

const ResumeSection = () => {
  const root = useInView();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  useScrollLock(open);

  return (
    <section ref={root} className="sec" aria-labelledby="resume-title">
      <SectionHead id="resume-title" title="Resume">Read it here or download the PDF.</SectionHead>
      <div className="cv rise" style={{ "--i": 1 }}>
        <div className="cv-pocket">
          <div className="cv-copy">
            <div className="cv-flight" aria-hidden="true">
              <svg viewBox="0 0 100 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeDasharray="4 4">
                <path d="M3 38C29 3 57 52 37 40S57 51 91 7" />
              </svg>
              <Send strokeWidth={1.5} />
            </div>
            <h3>Everything on <em>one page.</em></h3>
            <p>My internship, education, skills and three main projects, with links to their code and live demos.</p>
            <div className="actions">
              <button type="button" className="btn btn-sun" onClick={() => setOpen(true)} aria-haspopup="dialog">
                <FileText aria-hidden="true" />
                View Resume
              </button>
              <a className="btn btn-clear" href={SITE_PROFILE.resumeHref} download={SITE_PROFILE.resumeFilename}>
                <Download aria-hidden="true" />
                Download PDF
              </a>
            </div>
          </div>
          <span className="cv-stamp" aria-hidden="true">Dombivli<small>Station</small></span>
        </div>
        <div className="cv-mount">
          <button type="button" className="cv-sheet" onClick={() => setOpen(true)} aria-label="Open the resume preview" aria-haspopup="dialog">
            <img src={pageSmall} srcSet={`${pageSmall} 620w, ${page} 1100w`} sizes="(max-width: 767px) 84vw, 400px" alt="" width="1100" height="1555" loading="lazy" decoding="async" />
            <Maximize2 size={20} aria-hidden="true" />
            <i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" />
          </button>
        </div>
      </div>
      {open && <Viewer onClose={close} />}
    </section>
  );
};

export default ResumeSection;
