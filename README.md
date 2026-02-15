# TextFlow ML - Advanced Text Processing Platform

A mobile-responsive web application with animations and 3D effects for machine learning-powered text processing. This application allows users to upload various file types and apply advanced ML transformations to text content.

## Features

### 📁 File Upload Support
- **PDF files** - Upload and extract text from PDF documents
- **Images** - Upload images with text content (OCR simulation)
- **Text files** - Direct text file upload (.txt format)
- **Drag & Drop** - Intuitive file upload interface

### 🤖 ML Processing Tools
- **Rephrase** - Rewrite text using advanced ML algorithms
- **Summarize** - Extract key points and create concise summaries
- **Humanize** - Convert formal/technical language to natural, conversational text
- **Bullets** - Transform text into bullet-point format
- **Numbers** - Convert text into numbered lists
- **Highlight** - Identify and highlight key statements and important points

### 📊 Output Features
- **Real-time Processing** - Watch as ML models process your text
- **Multiple Formats** - View results in various formats (paragraphs, bullets, numbers)
- **Key Point Highlighting** - Important statements are automatically highlighted for easy learning
- **Export Options** - Download processed text as PDF or plain text files
- **History Tracking** - Keep track of all processed texts with timestamps

### 🎨 UI/UX Features
- **Mobile Responsive** - Fully responsive design that works on all devices
- **3D Effects** - Toggle between 2D and 3D viewing modes
- **Animations** - Smooth animations using Framer Motion
- **Dark/Light Mode Ready** - Clean, modern interface with proper contrast
- **Real-time Stats** - Character/word counts and processing statistics
- **Drag & Drop** - Intuitive file handling

## Technology Stack

- **React 19** - Modern React with latest features
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library for React
- **React Dropzone** - File upload handling
- **Lucide React** - Beautiful icon library
- **React Hot Toast** - Notification system

## Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd textflow-ml
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## Project Structure

```
src/
├── components/           # Reusable React components
│   ├── FileUploadCard.tsx
│   ├── ProcessingButton.tsx
│   └── ProcessedTextCard.tsx
├── utils/               # Utility functions
│   ├── cn.ts           # Class name utility
│   └── mlProcessing.ts # ML processing functions
├── App.tsx             # Main application component
├── main.tsx           # Application entry point
└── index.css          # Global styles and animations
```

## ML Processing Functions

The application includes simulated ML processing functions that demonstrate how real ML APIs would work:

### `rephraseText(text: string)`
Rewrites text using synonym replacement and sentence restructuring algorithms.

### `summarizeText(text: string)`
Extracts key sentences based on importance scoring and creates concise summaries.

### `humanizeText(text: string)`
Converts formal/technical language to natural, conversational text.

### `convertToBullets(text: string)`
Transforms paragraphs into organized bullet points.

### `convertToNumbers(text: string)`
Converts text into numbered lists for sequential information.

### `highlightKeyPoints(text: string)`
Identifies and highlights important statements using keyword detection algorithms.

## Usage Guide

1. **Upload Content**
   - Drag & drop files or click to upload
   - Supported: PDF, Images (PNG, JPG, JPEG, GIF, WebP), Text files
   - Or type/paste text directly into the input area

2. **Choose Processing Method**
   - Select from 6 ML processing tools
   - Each tool applies different transformations
   - Processing happens in real-time with visual feedback

3. **View & Export Results**
   - Switch between input/output tabs
   - View highlighted key points
   - Download results as PDF or text files
   - Clear history when needed

## Responsive Design

The application is fully responsive and optimized for:
- **Mobile phones** (320px and up)
- **Tablets** (768px and up)
- **Desktop** (1024px and up)
- **Large screens** (1440px and up)

## Animation Features

- **3D Perspective** - Toggle 3D mode for immersive experience
- **Floating Elements** - Animated UI elements
- **Smooth Transitions** - All state changes are animated
- **Loading States** - Visual feedback during processing
- **Drag & Drop Animations** - Interactive file upload experience

## Future Enhancements

Potential features for future development:
- Real ML API integration
- Additional file format support (Word, Excel, PowerPoint)
- Batch processing
- Custom ML model training
- Collaboration features
- Advanced export options (HTML, Markdown)
- User accounts and cloud storage

## License

This project is built for demonstration purposes. The ML processing functions are simulated and would need to be replaced with actual ML API calls for production use.

## Acknowledgments

- Icons by [Lucide](https://lucide.dev/)
- Animations by [Framer Motion](https://www.framer.com/motion/)
- UI components built with [Tailwind CSS](https://tailwindcss.com/)
- Development with [Vite](https://vitejs.dev/)