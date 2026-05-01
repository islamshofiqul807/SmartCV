import { useResume } from '../../hooks/useResume';
import { TEMPLATES } from './Templates';

export default function CVPreview({ scale = 1 }) {
  const { resume } = useResume();
  const Template = TEMPLATES[resume.templateId]?.component || TEMPLATES.classic.component;

  return (
    <div
      id="cv-preview-wrapper"
      style={{
        width: '794px',         // A4 at 96dpi
        minHeight: '1123px',
        transform: `scale(${scale})`,
        transformOrigin: 'top center',
        boxShadow: '0 4px 32px rgba(0,0,0,0.12)',
        borderRadius: '4px',
        overflow: 'hidden',
        backgroundColor: 'white',
      }}
    >
      <Template resume={resume} />
    </div>
  );
}
