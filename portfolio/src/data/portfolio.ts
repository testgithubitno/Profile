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
  role: 'AI/ML Developer | Computer Vision Engineer | Full-Stack AI Developer',
  headline: 'Building Intelligent AI Solutions, Computer Vision Systems & Scalable Software Applications.',
  intro:
    'I am an AI/ML developer focused on building practical intelligent systems that combine machine learning, computer vision, generative AI, backend engineering, and cloud deployment. I enjoy turning complex technical problems into robust applications that work in real-world environments.',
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
  'Machine learning & model integration',
  'Computer vision and industrial image analysis',
  'RAG and LLM-powered workflows',
  'Python backend and REST API development',
  'React frontend and product integration',
  'AWS and application deployment',
];

export const impactStats = [
  { value: 'AI', label: 'Systems built' },
  { value: 'CV', label: 'Vision workflows' },
  { value: 'AWS', label: 'Cloud deployments' },
  { value: 'RAG', label: 'Retrieval pipelines' },
];

export const experience: ExperienceItem[] = [
  {
    company: 'Matwhiz Ingenuity Private Limited',
    role: 'AI & ML Developer',
    period: 'January 2025 – Present',
    location: 'Hyderabad, India',
    summary:
      'Built AI-powered document processing, retrieval systems, and computer vision pipelines with a strong focus on practical industrial applications and deployment-ready software workflows.',
    contributions: [
      'Developed a PDF data-extraction agent using PyMuPDF, Tesseract OCR, and BeautifulSoup to preserve superscripts, subscripts, Greek symbols, and structured formatting into semantic HTML.',
      'Designed a local Retrieval-Augmented Generation (RAG) workflow using SentenceTransformers for embeddings, FAISS for vector indexing, and Flan-T5-base for CPU-based inference.',
      'Automated LLM workflows in Google Colab covering dependency handling, tokenization, model loading, embedding generation, and output generation.',
      'Built computer vision pipelines with OpenCV for industrial image processing, including object segmentation, edge detection, and dimension measurement.',
      'Implemented YOLO-based segmentation and compared it with Active Contour (Snake) segmentation approaches for industrial image analysis.',
      'Applied adaptive Canny edge detection and RANSAC-based circle fitting for precise inner diameter measurement in millimetre-scale images.',
      'Improved segmentation robustness under reflection, noise, and lighting variation to support production-oriented deployment.',
      'Used Hugging Face Transformers, FAISS, and SentenceTransformers to create cost-efficient, self-hosted AI systems.',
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
    problem: 'Document-heavy workflows often require accurate retrieval and contextual reasoning over large, unstructured text sources.',
    overview:
      'This project focuses on building a retrieval-grounded AI workflow for document processing, semantic search, and contextual responses over extracted information.',
    contribution:
      'I contributed to document preprocessing, text extraction, embedding generation, retrieval pipelines, LLM integration, and backend/API development to support grounded answers from large document sets.',
    technologies: ['Python', 'PyMuPDF', 'Tesseract OCR', 'SentenceTransformers', 'FAISS', 'Flan-T5', 'FastAPI', 'Semantic Search'],
    keyFeatures: ['Document upload and text extraction', 'Chunking and embedding generation', 'Semantic retrieval with vector search', 'LLM-grounded answer generation', 'Context-aware response workflow'],
    workflow: ['Document Upload', 'Text Extraction', 'Preprocessing & Chunking', 'Embedding Generation', 'Vector Database', 'Semantic Retrieval', 'LLM Integration', 'Contextual Response'],
  },
  {
    slug: 'segment-anything-sam',
    title: 'Computer Vision Using Segment Anything Model (SAM)',
    category: 'Computer Vision | Deep Learning | Image Segmentation',
    problem: 'Industrial and visual inspection tasks require robust region localization and segmentation under noisy or variable image conditions.',
    overview:
      'This project explores prompt-based and model-driven segmentation workflows using SAM-inspired pipelines to isolate objects and regions of interest from complex images.',
    contribution:
      'I worked on image preprocessing, model inference, prompt-driven segmentation, contour processing, annotation workflows, and backend integration for segmentation-based visual analysis.',
    technologies: ['OpenCV', 'Python', 'Image Processing', 'SAM', 'YOLO', 'Deep Learning', 'Computer Vision', 'GPU-based inference'],
    keyFeatures: ['Image preprocessing', 'Prompt-based segmentation', 'Mask generation and refinement', 'Contour analysis', 'Industrial annotation support'],
    workflow: ['Input Image', 'Image Preprocessing', 'Model Inference', 'Prompting / Localization', 'Segmentation Masks', 'Post-processing', 'Annotated Output'],
  },
  {
    slug: 'industrial-scrap-detection',
    title: 'Industrial Scrap Detection and Classification',
    category: 'Industrial AI | Computer Vision | Deep Learning',
    problem: 'Industrial scrap inspection requires identifying material classes and identifying contamination or anomalies in images for better classification and quality control workflows.',
    overview:
      'This work focuses on building computer vision workflows for scrap inspection, material classification, and contamination analysis using image-based AI pipelines.',
    contribution:
      'I contributed to image processing, dataset preparation, annotation workflows, model evaluation, and integration of classification and segmentation pipelines for industrial inspection use cases.',
    technologies: ['Python', 'OpenCV', 'Image Classification', 'Object Detection', 'Segmentation', 'YOLO', 'Deep Learning', 'Industrial AI'],
    keyFeatures: ['Industrial image analysis', 'Scrap material classification', 'Contamination identification', 'AI inference pipeline', 'Backend integration'],
    workflow: ['Image Input', 'Image Processing', 'AI Model', 'Classification / Segmentation', 'Contamination Analysis', 'Results', 'Dashboard'],
  },
  {
    slug: 'tool-steel-property-prediction',
    title: 'Tool Steel Property Prediction Application',
    category: 'Machine Learning | Predictive Analytics | Industrial Applications',
    problem: 'Material engineering decisions benefit from robust prediction of material properties from structured industrial datasets.',
    overview:
      'This project demonstrates a data-driven predictive workflow for material property estimation using cleaned feature sets and machine learning models.',
    contribution:
      'I worked on data validation, feature engineering, machine learning model training, evaluation, and application development through a Python-based prediction interface.',
    technologies: ['Python', 'Machine Learning', 'Streamlit', 'Data Cleaning', 'Feature Engineering', 'Prediction Workflow', 'Data Validation'],
    keyFeatures: ['Structured material data analysis', 'Prediction history and validation', 'Python application workflow', 'Streamlit-driven interface', 'Industrial decision support'],
    workflow: ['Material Data', 'Data Validation', 'Feature Processing', 'ML Model', 'Property Prediction', 'Results Dashboard'],
  },
  {
    slug: 'material-recommendation-system',
    title: 'AI-Powered Material Recommendation System',
    category: 'Applied AI | Machine Learning | Full-Stack Development',
    problem: 'Material selection can become more efficient when prediction and recommendation systems are translated into a usable interface for domain users.',
    overview:
      'This project combines predictive modeling and recommendation logic into a software system that delivers AI-driven recommendations through a user-friendly interface.',
    contribution:
      'I contributed to material data processing, model integration, prediction APIs, and the interface workflow linking backend logic to front-end interactions.',
    technologies: ['Python', 'Machine Learning', 'React', 'API Integration', 'Backend Development', 'Prediction Engine', 'Data Management'],
    keyFeatures: ['Material recommendation workflow', 'Prediction APIs', 'Frontend data display', 'Recommendation logic', 'Application deployment'],
    workflow: ['Data Processing', 'ML Model', 'Recommendation Engine', 'Backend API', 'React Interface', 'User Output'],
  },
  {
    slug: 'full-stack-ai-application',
    title: 'Full-Stack AI Application Development',
    category: 'Full-Stack Engineering | React | Python | FastAPI',
    problem: 'AI systems need a usable software layer that can take input, process it with models, store or validate results, and present information to users reliably.',
    overview:
      'This project focuses on connecting React interfaces with Python APIs and AI inference services to create end-to-end product workflows.',
    contribution:
      'I contributed to frontend development, backend API design, file processing, AI integration, and application validation for a full product workflow spanning user interface to model-driven outputs.',
    technologies: ['React', 'TypeScript', 'Python', 'FastAPI', 'REST API', 'Database', 'Authentication', 'AI Integration'],
    keyFeatures: ['React frontend', 'Python backend', 'FastAPI endpoints', 'AI inference integration', 'Database and storage workflow'],
    workflow: ['React Frontend', 'REST API', 'Python / FastAPI', 'AI / ML Inference', 'Database / Storage', 'API Response', 'Frontend Visualization'],
  },
  {
    slug: 'aws-ai-deployment',
    title: 'AWS AI Application Deployment',
    category: 'Cloud Engineering | AWS | Docker | Deployment',
    problem: 'AI applications require reliable hosting, environment configuration, and deployment practices for production access and operational stability.',
    overview:
      'This project centres on deploying AI-powered applications using AWS infrastructure and container-based application workflows.',
    contribution:
      'I worked with AWS services, Linux-based hosting, Dockerized deployment workflows, backend setup, reverse proxy configuration, and environment management for production deployment.',
    technologies: ['AWS', 'EC2', 'S3', 'Docker', 'Linux', 'Nginx', 'Cloud Deployment', 'Application Monitoring'],
    keyFeatures: ['Cloud hosting', 'Dockerized services', 'Nginx proxy', 'Environment configuration', 'Operational monitoring'],
    workflow: ['User', 'Domain / HTTPS', 'Nginx', 'Frontend', 'Backend API', 'AI Inference Service', 'Storage / Database'],
  },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: 'pdf-data-extraction-agent',
    title: 'PDF Data Extraction Agent',
    overview: 'A document intelligence workflow designed to preserve mathematical and scientific formatting while extracting structured content from PDFs.',
    challenge: 'PDFs often lose fidelity when scientific notation, symbols, and complex layout structures are converted to plain text.',
    solution: 'The solution used OCR and layout-aware extraction to preserve semantic structure, then converted the extracted content into a retrieval-ready format for downstream AI processing.',
    outcome: 'The workflow enabled structured retrieval and assisted AI-based reasoning on dense technical documents.',
  },
  {
    slug: 'industrial-segmentation-workflow',
    title: 'Industrial Segmentation and Defect Analysis',
    overview: 'A segmentation-driven image analysis workflow to measure geometry and isolate areas of interest under imperfect industrial imaging conditions.',
    challenge: 'Lighting variation, reflections, and noise made consistent segmentation difficult in production environments.',
    solution: 'The system used preprocessing, adaptive edge detection, contour analysis, and segmentation strategies to improve object localization and measurement accuracy.',
    outcome: 'The pipeline improved robustness and supported industrial-grade inspection and analysis workflows.',
  },
  {
    slug: 'material-prediction-and-recommendation',
    title: 'Material Prediction & Recommendation',
    overview: 'A data-driven ML workflow for material analysis, prediction, and recommendation in engineering applications.',
    challenge: 'Material-related decisions require trustworthy analytics, clean feature preparation, and a usable interface for domain users.',
    solution: 'The application used data validation, feature engineering, model evaluation, and prediction workflows within a simple front-end and backend structure.',
    outcome: 'The system turned raw material data into actionable predictive insights and support-driven recommendations.',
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
