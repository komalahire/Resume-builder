import { useState } from "react";
import "./App.css";
import { initialResumeData } from "./data/initialResumeData";
import ResumeForm from "./components/ResumeForm";
import TemplatePreview from "./components/TemplatePreview";

function App() {
  const [resumeData, setResumeData] = useState(initialResumeData);
  const [selectedTemplate, setSelectedTemplate] = useState("flat");

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header no-print">
        <h1>📝 Resume Builder</h1>
        <p>Create your professional resume using JSON Resume standard</p>
      </header>

      {/* Template Selector */}
      <div className="template-selector no-print">
        <h3>Select Template:</h3>
        <div className="template-buttons">
          <button
            className={`template-btn ${selectedTemplate === "flat" ? "active" : ""}`}
            onClick={() => setSelectedTemplate("flat")}
          >
            Flat
          </button>
          <button
            className={`template-btn ${selectedTemplate === "modern" ? "active" : ""}`}
            onClick={() => setSelectedTemplate("modern")}
          >
            Modern
          </button>
          <button
            className={`template-btn ${selectedTemplate === "elegant" ? "active" : ""}`}
            onClick={() => setSelectedTemplate("elegant")}
          >
            Elegant
          </button>
          <button
            className={`template-btn ${selectedTemplate === "kendall" ? "active" : ""}`}
            onClick={() => setSelectedTemplate("kendall")}
          >
            Kendall
          </button>
          <button
            className={`template-btn ${selectedTemplate === "stackoverflow" ? "active" : ""}`}
            onClick={() => setSelectedTemplate("stackoverflow")}
          >
            Stackoverflow
          </button>
          <button
            className={`template-btn ${selectedTemplate === "even" ? "active" : ""}`}
            onClick={() => setSelectedTemplate("even")}
          >
            Even
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="app-content">
        <div className="form-panel no-print">
          <ResumeForm resumeData={resumeData} setResumeData={setResumeData} />
        </div>

        <div className="preview-panel">
          <TemplatePreview
            resumeData={resumeData}
            selectedTemplate={selectedTemplate}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
