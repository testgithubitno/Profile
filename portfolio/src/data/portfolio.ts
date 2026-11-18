export type SkillGroup = {
  category: string;
  items: string[];
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  contributions: string[];
  technologies: string[];
};

export type ProjectItem = {
  slug: string;
  title: string;
  category: string;
  problem: string;
  overview: string;
  contribution: string;
  technologies: string[];
  visual?: {
    src: string;
    alt: string;
    caption: string;
    sourceUrl: string;
    width: number;
    height: number;
  };
  keyFeatures: string[];
  workflow: string[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  overview: string;
  challenge: string;
  solution: string;
  outcome: string;
};

export const profile = {
  name: 'Bommana Anvesh',
  role: 'AI/ML Developer',
  headline: 'Applied AI and computer vision for engineering work.',
  intro:
    'I work across document extraction, local RAG, and industrial image analysis. My day-to-day tools include Python, OpenCV, PyMuPDF, SentenceTransformers, and FAISS.',
  email: 'anveshbommana1234@gmail.com',
  phone: '+91 9381755869',
  location: 'Hyderabad, India',
  linkedin: 'https://www.linkedin.com/in/anvesh-bommana/',
  github: 'https://github.com/test-account-aimatwhiz',
};

export const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Experience', to: '/experience' },
  { label: 'Skills', to: '/skills' },
  { label: 'Projects', to: '/projects' },
  { label: 'Case Studies', to: '/case-studies' },
  { label: 'Contact', to: '/contact' },
];

export const strengths = [
  'PDF extraction with OCR and layout-aware parsing',
  'Local retrieval using embeddings and FAISS',
  'Image segmentation and contour analysis',
  'Canny edge detection and RANSAC measurement',
  'Python APIs and application integration',
  'Linux and AWS deployment workflows',
];

export const experience: ExperienceItem[] = [
  {
    company: 'MatWhiz Ingenuity Private Limited',
    role: 'AI & ML Developer',
    period: 'January 2025 – Present',
    location: 'Hyderabad, India',
    summary:
      'Develops document-processing, retrieval, and computer-vision workflows for technical documents and industrial image analysis.',
    contributions: [
      'Developed a PDF data-extraction agent using PyMuPDF, Tesseract OCR, and BeautifulSoup to preserve superscripts, subscripts, Greek symbols, and structured formatting into semantic HTML.',
      'Designed a local Retrieval-Augmented Generation (RAG) workflow using SentenceTransformers for embeddings, FAISS for vector indexing, and Flan-T5-base for CPU-based inference.',
      'Automated LLM workflows in Google Colab covering dependency handling, tokenization, model loading, embedding generation, and output generation.',
      'Built computer vision pipelines with OpenCV for industrial image processing, including object segmentation, edge detection, and dimension measurement.',
      'Implemented YOLO-based segmentation and compared it with Active Contour (Snake) segmentation approaches for industrial image analysis.',
      'Applied adaptive Canny edge detection and RANSAC-based circle fitting for precise inner diameter measurement in millimetre-scale images.',
      'Tested segmentation under reflections, noise, and lighting variation.',
      'Used Hugging Face Transformers, FAISS, and SentenceTransformers in self-hosted workflows.',
    ],
    technologies: ['Python', 'PyMuPDF', 'Tesseract', 'OpenCV', 'YOLO', 'RAG', 'FAISS', 'SentenceTransformers', 'Flan-T5', 'Google Colab'],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: 'Programming Languages',
    items: ['Python', 'C++', 'SQL', 'JavaScript', 'TypeScript', 'HTML', 'CSS'],
  },
  {
    category: 'AI & Machine Learning',
    items: ['Machine Learning', 'Deep Learning', 'CNN', 'LSTM', 'NLP', 'Predictive Modeling', 'Model Evaluation', 'Feature Engineering', 'Data Preprocessing'],
  },
  {
    category: 'Generative AI & RAG',
    items: ['RAG Systems', 'LLM Integration', 'Prompt Engineering', 'Embeddings', 'Semantic Search', 'Document Intelligence', 'Retrieval Pipelines'],
  },
  {
    category: 'Computer Vision',
    items: ['OpenCV', 'Image Processing', 'Object Detection', 'Image Segmentation', 'SAM', 'YOLO', 'Edge Detection', 'RANSAC', 'Annotation Workflows'],
  },
  {
    category: 'Frontend Development',
    items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    category: 'Backend & APIs',
    items: ['Python', 'FastAPI', 'REST APIs', 'Streamlit', 'Authentication', 'API Design', 'Backend Integration'],
  },
  {
    category: 'Cloud & DevOps',
    items: ['AWS', 'EC2', 'S3', 'Docker', 'Linux', 'Nginx', 'Cloud Deployment', 'Application Monitoring'],
  },
  {
    category: 'Data & Tools',
    items: ['NumPy', 'Pandas', 'Matplotlib', 'MySQL', 'Hugging Face Transformers', 'FAISS', 'Google Colab', 'Unity'],
  },
];

export const projects: ProjectItem[] = [
  {
    slug: 'rag-document-processing',
    title: 'RAG-Based Intelligent Document Processing',
    category: 'Generative AI | RAG | NLP | Backend Development',
    problem: 'Technical PDFs can lose equations, symbols, and structure when converted to plain text.',
    overview:
      'A document workflow combining PDF parsing, OCR, semantic HTML, embeddings, vector search, and a local language model.',
    contribution:
      'Worked on extraction and preprocessing, embedding generation, FAISS retrieval, local model integration, and API wiring.',
    technologies: ['Python', 'PyMuPDF', 'Tesseract OCR', 'SentenceTransformers', 'FAISS', 'Flan-T5', 'FastAPI', 'Semantic Search'],
    keyFeatures: ['Document upload and text extraction', 'Chunking and embedding generation', 'Semantic retrieval with vector search', 'LLM-grounded answer generation', 'Context-aware response workflow'],
    workflow: ['Document Upload', 'Text Extraction', 'Preprocessing & Chunking', 'Embedding Generation', 'Vector Database', 'Semantic Retrieval', 'LLM Integration', 'Contextual Response'],
  },
  {
    slug: 'segment-anything-sam',
    title: 'Computer Vision Using Segment Anything Model (SAM)',
    category: 'Computer Vision | Deep Learning | Image Segmentation',
    problem: 'Objects in industrial images can be difficult to isolate when lighting, reflections, and noise vary.',
    overview:
      'An image-segmentation workflow comparing model-based masks with classical image-processing and contour methods.',
    contribution:
      'Worked on preprocessing, segmentation, contour analysis, annotations, and integration with the surrounding application.',
    technologies: ['OpenCV', 'Python', 'Image Processing', 'SAM', 'YOLO', 'Deep Learning', 'Computer Vision', 'GPU-based inference'],
    visual: {
      src: 'https://github.com/test-account-aimatwhiz/sam2Testing/blob/main/test.jpeg?raw=true',
      alt: 'Industrial scrap in a collection truck, provided as a test image in the SAM2 project repository',
      caption: 'Test input image · SAM2 project repository',
      sourceUrl: 'https://github.com/test-account-aimatwhiz/sam2Testing',
      width: 868,
      height: 1156,
    },
    keyFeatures: ['Image preprocessing', 'Prompt-based segmentation', 'Mask generation and refinement', 'Contour analysis', 'Industrial annotation support'],
    workflow: ['Input Image', 'Image Preprocessing', 'Model Inference', 'Prompting / Localization', 'Segmentation Masks', 'Post-processing', 'Annotated Output'],
  },
  {
    slug: 'industrial-scrap-detection',
    title: 'Industrial Scrap Detection and Classification',
    category: 'Industrial AI | Computer Vision | Deep Learning',
    problem: 'Scrap inspection depends on identifying material types and visible contamination consistently.',
    overview:
      'A computer-vision workflow for preparing, annotating, and evaluating industrial scrap images.',
    contribution:
      'Contributed image processing, dataset preparation, annotation, model evaluation, and classification/segmentation integration.',
    technologies: ['Python', 'OpenCV', 'Image Classification', 'Object Detection', 'Segmentation', 'YOLO', 'Deep Learning', 'Industrial AI'],
    visual: {
      src: 'https://github.com/test-account-aimatwhiz/ScrapLabel/blob/main/scrap11.jpeg?raw=true',
      alt: 'Close view of mixed metal scrap used as an input image in the ScrapLabel repository',
      caption: 'Example image input · ScrapLabel repository',
      sourceUrl: 'https://github.com/test-account-aimatwhiz/ScrapLabel',
      width: 2560,
      height: 1707,
    },
    keyFeatures: ['Industrial image analysis', 'Scrap material classification', 'Contamination identification', 'AI inference pipeline', 'Backend integration'],
    workflow: ['Image Input', 'Image Processing', 'AI Model', 'Classification / Segmentation', 'Contamination Analysis', 'Results', 'Dashboard'],
  },
  {
    slug: 'tool-steel-property-prediction',
    title: 'Tool Steel Property Prediction Application',
    category: 'Machine Learning | Predictive Analytics | Industrial Applications',
    problem: 'Estimating tool-steel properties requires validated input data and a consistent prediction workflow.',
    overview:
      'A Python prediction interface built around cleaned material data and machine-learning models.',
    contribution:
      'Worked on data validation, feature engineering, model evaluation, and the Streamlit interface.',
    technologies: ['Python', 'Machine Learning', 'Streamlit', 'Data Cleaning', 'Feature Engineering', 'Prediction Workflow', 'Data Validation'],
    keyFeatures: ['Structured material data analysis', 'Prediction history and validation', 'Python application workflow', 'Streamlit-driven interface', 'Industrial decision support'],
    workflow: ['Material Data', 'Data Validation', 'Feature Processing', 'ML Model', 'Property Prediction', 'Results Dashboard'],
  },
  {
    slug: 'hse-permit-to-work-ocr',
    title: 'HSE Permit-to-Work OCR Application',
    category: 'OCR | Document Processing | HSE',
    problem: 'Permit-to-work information needs to be read from HSE documents.',
    overview: 'An OCR application for HSE Permit-to-Work documents.',
    contribution: 'Developed an OCR application focused on HSE Permit-to-Work documents.',
    technologies: ['OCR', 'Document Processing'],
    keyFeatures: ['OCR for Permit-to-Work documents'],
    workflow: ['Permit-to-Work Document', 'OCR', 'Extracted Text'],
  },
  {
    slug: 'material-recommendation-system',
    title: 'AI-Powered Material Recommendation System',
    category: 'Applied AI | Machine Learning | Full-Stack Development',
    problem: 'Material recommendations are easier to use when model outputs are available through a clear application interface.',
    overview:
      'A prototype connecting material data, recommendation logic, APIs, and a React interface.',
    contribution:
      'Worked on data processing, model integration, prediction APIs, and the frontend-to-backend flow.',
    technologies: ['Python', 'Machine Learning', 'React', 'API Integration', 'Backend Development', 'Prediction Engine', 'Data Management'],
    keyFeatures: ['Material recommendation workflow', 'Prediction APIs', 'Frontend data display', 'Recommendation logic', 'Application deployment'],
    workflow: ['Data Processing', 'ML Model', 'Recommendation Engine', 'Backend API', 'React Interface', 'User Output'],
  },
  {
    slug: 'full-stack-ai-application',
    title: 'Full-Stack AI Application Development',
    category: 'Full-Stack Engineering | React | Python | FastAPI',
    problem: 'Model inference needs a clear path from user input through an API to a useful result.',
    overview:
      'A full-stack pattern connecting a React interface to Python APIs and model inference.',
    contribution:
      'Worked across interface development, API design, file handling, model integration, and application validation.',
    technologies: ['React', 'TypeScript', 'Python', 'FastAPI', 'REST API', 'Database', 'Authentication', 'AI Integration'],
    keyFeatures: ['React frontend', 'Python backend', 'FastAPI endpoints', 'AI inference integration', 'Database and storage workflow'],
    workflow: ['React Frontend', 'REST API', 'Python / FastAPI', 'AI / ML Inference', 'Database / Storage', 'API Response', 'Frontend Visualization'],
  },
  {
    slug: 'aws-ai-deployment',
    title: 'AWS AI Application Deployment',
    category: 'Cloud Engineering | AWS | Docker | Deployment',
    problem: 'AI applications need repeatable setup and deployment beyond a local development environment.',
    overview:
      'A deployment workflow using AWS, Linux, Docker, and Nginx.',
    contribution:
      'Worked on Linux hosting, container setup, reverse-proxy configuration, and environment management.',
    technologies: ['AWS', 'EC2', 'S3', 'Docker', 'Linux', 'Nginx', 'Cloud Deployment', 'Application Monitoring'],
    keyFeatures: ['Cloud hosting', 'Dockerized services', 'Nginx proxy', 'Environment configuration', 'Operational monitoring'],
    workflow: ['User', 'Domain / HTTPS', 'Nginx', 'Frontend', 'Backend API', 'AI Inference Service', 'Storage / Database'],
  },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: 'pdf-data-extraction-agent',
    title: 'PDF Data Extraction Agent',
    overview: 'A workflow for extracting structured content from technical PDFs.',
    challenge: 'Plain-text extraction can lose superscripts, subscripts, Greek symbols, and document structure.',
    solution: 'Combined PyMuPDF, Tesseract OCR, and HTML parsing to retain structure for later search and processing.',
    outcome: 'Produced semantic HTML that can be used by downstream retrieval workflows.',
  },
  {
    slug: 'industrial-segmentation-workflow',
    title: 'Industrial Segmentation and Defect Analysis',
    overview: 'An image-analysis workflow for segmenting industrial parts and measuring inner diameters.',
    challenge: 'Reflections, image noise, and lighting changes make edges and boundaries harder to locate.',
    solution: 'Applied preprocessing, adaptive Canny edges, segmentation comparisons, contour analysis, and RANSAC circle fitting.',
    outcome: 'Evaluated measurement and segmentation approaches under varying image conditions.',
  },
  {
    slug: 'material-prediction-and-recommendation',
    title: 'Material Prediction & Recommendation',
    overview: 'A prototype workflow for predicting material properties and presenting recommendations.',
    challenge: 'Raw material data needs validation and consistent feature preparation before it can be used by a model.',
    solution: 'Combined data cleaning, feature engineering, model evaluation, and an application interface.',
    outcome: 'Connected model outputs to a user-facing prediction workflow.',
  },
];

export const education = [
  {
    degree: 'B.E. in Information Technology',
    institution: 'Vasavi College of Engineering, Hyderabad',
    note: 'CGPA: 8.12',
  },
  {
    degree: 'Board of Intermediate Education',
    institution: 'Sri Chaitanya Junior College, Telangana',
    note: '96.6%',
  },
  {
    degree: 'Board of Secondary Education',
    institution: 'Sri Chaitanya Techno School',
    note: 'CGPA: 9.8',
  },
];

export const certifications = [
  'AWS Cloud Foundation',
  'NPTEL Certified in C++ Programming',
  'Top 10% in IMO Level-1',
  'Runner-Up – Hackathon 2025',
];

export const activities = [
  'Winner – Vasavi Cricket League',
  'Successfully organized Euphoria college event',
];
