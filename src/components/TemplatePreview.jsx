import FlatTemplate from "../templates/FlatTemplate";
import ModernTemplate from "../templates/ModernTemplate";
import ElegantTemplate from "../templates/ElegantTemplate";
import KendallTemplate from "../templates/KendallTemplate";
import StackoverflowTemplate from "../templates/StackoverflowTemplate";
import EvenTemplate from "../templates/EvenTemplate";
import "./TemplatePreview.css";

function TemplatePreview({ resumeData, selectedTemplate }) {
  const handleDownloadPDF = () => {
    window.print();
  };

  const renderTemplate = () => {
    switch (selectedTemplate) {
      case "flat":
        return <FlatTemplate data={resumeData} />;
      case "modern":
        return <ModernTemplate data={resumeData} />;
      case "elegant":
        return <ElegantTemplate data={resumeData} />;
      case "kendall":
        return <KendallTemplate data={resumeData} />;
      case "stackoverflow":
        return <StackoverflowTemplate data={resumeData} />;
      case "even":
        return <EvenTemplate data={resumeData} />;
      default:
        return <FlatTemplate data={resumeData} />;
    }
  };

  return (
    <div className="template-preview">
      <div className="preview-header no-print">
        <h2>Preview</h2>
        <button className="download-btn" onClick={handleDownloadPDF}>
          📄 Download PDF
        </button>
      </div>

      <div className="preview-content">{renderTemplate()}</div>
    </div>
  );
}

export default TemplatePreview;
