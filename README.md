# Resume Builder

A modern, interactive Resume Builder web application built with React and
following the [JSON Resume](https://jsonresume.org/) standard.

## 🚀 Features

- **JSON Resume Standard**: All resume data follows the official JSON Resume
  schema
- **6 Professional Templates**:
  - **Flat**: Clean and minimalist design with clear sections
  - **Modern**: Eye-catching two-column layout with gradient sidebar
  - **Elegant**: Sophisticated serif-based design with timeline elements
  - **Kendall**: Professional two-column with dark sidebar (inspired by JSON
    Resume themes)
  - **Stackoverflow**: Developer-focused with orange accents
  - **Even**: Minimal and balanced two-column layout
- **Live Preview**: See your changes in real-time as you edit
- **Easy Editing**: Tabbed form interface for managing resume sections
- **PDF Export**: Download your resume as PDF using browser print functionality
- **Fully Responsive**: Works great on desktop and mobile devices

## 🛠️ Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and development server
- **JSON Resume Schema** - Standardized resume data structure
- **CSS3** - Styling with modern features

## 📁 Project Structure

```
resume-builder/
├── src/
│   ├── components/          # React components
│   │   ├── ResumeForm.jsx       # Form for editing resume data
│   │   ├── ResumeForm.css
│   │   ├── TemplatePreview.jsx  # Preview and download component
│   │   └── TemplatePreview.css
│   ├── templates/           # Resume templates
│   │   ├── FlatTemplate.jsx     # Flat/minimalist template
│   │   ├── FlatTemplate.css
│   │   ├── ModernTemplate.jsx   # Modern two-column template
│   │   ├── ModernTemplate.css
│   │   ├── ElegantTemplate.jsx  # Elegant serif template
│   │   ├── ElegantTemplate.css
│   │   ├── KendallTemplate.jsx  # Kendall professional template
│   │   ├── KendallTemplate.css
│   │   ├── StackoverflowTemplate.jsx  # Developer-focused template
│   │   ├── StackoverflowTemplate.css
│   │   ├── EvenTemplate.jsx     # Minimal balanced template
│   │   └── EvenTemplate.css
│   ├── data/
│   │   └── initialResumeData.js # Sample resume data (JSON Resume format)
│   ├── App.jsx              # Main application component
│   ├── App.css
│   ├── main.jsx            # Application entry point
│   └── index.css
├── package.json
└── vite.config.js
```

## 🏃‍♂️ Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository or download the code
2. Navigate to the project directory:

   ```bash
   cd resume-builder
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open your browser and visit `http://localhost:5173`

## 📝 Usage

1. **Edit Your Information**:
   - Click through the tabs (Basics, Work Experience, Skills)
   - Fill in your personal information, work history, and skills
   - Changes appear in real-time in the preview panel

2. **Select a Template**:
   - Choose from 6 professional templates: Flat, Modern, Elegant, Kendall,
     Stackoverflow, or Even
   - The preview updates instantly

3. **Download as PDF**:
   - Click the "Download PDF" button
   - Use your browser's print dialog to save as PDF
   - Recommended: Remove headers/footers in print settings for best results

## 🎨 Templates

### Flat Template

- Clean, minimalist design
- Strong section separators
- Easy to scan layout
- Best for: Traditional industries

### Modern Template

- Two-column layout
- Gradient purple sidebar
- Circular avatar placeholder
- Skill tags with modern styling
- Best for: Tech and creative roles

### Elegant Template

- Serif fonts for sophistication
- Timeline-style work experience
- Two-column content layout
- Refined typography
- Best for: Executive and senior positions

### Kendall Template

- Professional two-column design
- Dark sidebar with white text
- Skills organized by category
- Inspired by popular JSON Resume theme
- Best for: Professional services and consulting

### Stackoverflow Template

- Developer-focused design
- Orange accent colors (Stack Overflow branding)
- Skill tags with tech-style badges
- Clean, readable layout
- Best for: Developers and tech professionals

### Even Template

- Minimal and balanced design
- Clean two-column layout
- Strong typography with uppercase headers
- Black and white aesthetic
- Best for: Designers and creative professionals

## 📄 JSON Resume Schema

The application uses the official [JSON Resume](https://jsonresume.org/schema/)
schema, which includes:

- **basics**: Name, title, contact info, summary, location
- **work**: Work experience with highlights
- **education**: Academic background
- **skills**: Categorized skill sets
- **languages**: Language proficiencies
- And more optional sections

## 🚀 Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment.

## 📦 Deployment

You can deploy this application to any static hosting service:

- **Netlify**: Drag and drop the `dist` folder
- **Vercel**: Connect your repository for automatic deployments
- **GitHub Pages**: Push the `dist` folder to a `gh-pages` branch
- **AWS S3**: Upload the `dist` folder contents

## 🎯 Future Enhancements

Potential features to add:

- More templates
- Custom color schemes
- Import/export JSON resume files
- Social media profile integration
- Custom sections
- Real PDF generation (not just print)
- Cloud storage integration

## 📚 Learn More

- [JSON Resume Official Site](https://jsonresume.org/)
- [JSON Resume Schema](https://jsonresume.org/schema/)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vite.dev/)

## 📄 License

This is a demo project. Feel free to use and modify as needed.

---

Built with ❤️ using React and the JSON Resume standard
