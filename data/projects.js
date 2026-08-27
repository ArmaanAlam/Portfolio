export const projects = [
  {
  id: 1,

  number: "01",

  title: "Production RAG System",

  description:
    "A production-oriented Retrieval-Augmented Generation system designed to provide accurate, context-aware answers from a private knowledge base using document ingestion, semantic retrieval, and LLM generation.",

  image: "assets/rag_system.jpg",

  technologies: [
    "Python",
    "LangChain",
    "RAG",
    "LLM",
    "Vector Database",
    "Embeddings",
    "FastAPI"
  ],

  highlights: [
    "End-to-end production RAG pipeline",
    "Document ingestion and preprocessing",
    "Semantic vector search and retrieval",
    "Context-aware LLM response generation",
    "Modular and scalable architecture",
    "Retrieval pipeline designed for grounded responses"
  ],

  overview:
    "A production-focused RAG application that combines document processing, embedding generation, vector retrieval, and large language models to build a reliable question-answering system over private knowledge.",

  problem:
    "General-purpose LLMs can struggle to answer questions about private or domain-specific information because the required knowledge may not exist in their training data and responses can become inaccurate without relevant context.",

  solution:
    "Built an end-to-end RAG pipeline that ingests domain-specific documents, processes and embeds their content, stores the resulting vectors for semantic retrieval, and injects the most relevant context into LLM prompts before generating grounded answers.",

  architecture:
    "Documents → Ingestion Pipeline → Text Processing → Embeddings → Vector Store → Retriever → Context Assembly → LLM → Grounded Response.",

  challenges: [
    "Designing a reliable document ingestion and retrieval pipeline",
    "Improving retrieval quality through effective chunking and embeddings",
    "Managing context passed to the LLM within token limitations",
    "Reducing hallucinations by grounding responses in retrieved information",
    "Structuring the system for maintainability and production scalability"
  ],

  learned: [
    "Production-grade RAG system design",
    "Vector embeddings and semantic retrieval",
    "Document chunking and knowledge-base construction",
    "LLM context management and prompt engineering",
    "Building modular AI application architectures"
  ],

  github: "https://github.com/ArmaanAlam/Production-RAG",

  demo: "",
},



  {
  id: 2,

  number: "02",

  title: "Multi-Document Analysis",

  description:
    "An AI-powered document analysis system that enables users to upload multiple documents, retrieve relevant information, and generate context-aware answers using Retrieval-Augmented Generation.",

  image: "assets/multi_document.jpg",

  technologies: [
    "Python",
    "LangChain",
    "RAG",
    "LLM",
    "Vector Database",
    "Document Processing"
  ],

  highlights: [
    "Multi-document question answering",
    "Retrieval-Augmented Generation pipeline",
    "Semantic document search",
    "Context-aware LLM responses",
    "Document ingestion and text processing",
    "Scalable knowledge-base architecture"
  ],

  overview:
    "An intelligent document analysis platform that transforms multiple documents into a searchable knowledge base and uses retrieval-augmented generation to answer user questions using relevant document context.",

  problem:
    "Finding and understanding information across multiple large documents can be time-consuming, especially when users need precise answers without manually searching through every file.",

  solution:
    "Developed a RAG-based document analysis pipeline that processes uploaded documents, converts their content into searchable representations, retrieves the most relevant information for each query, and provides grounded responses through an LLM.",

  architecture:
    "Documents → Document Loader → Text Splitting → Embeddings → Vector Database → Retriever → LLM → Context-Aware Response.",

  challenges: [
    "Processing and extracting useful information from multiple documents",
    "Designing effective document chunking and retrieval strategies",
    "Maintaining relevant context while generating LLM responses",
    "Reducing irrelevant retrieval results and improving answer quality"
  ],

  learned: [
    "Retrieval-Augmented Generation architecture",
    "Document processing and semantic search",
    "Vector embeddings and similarity-based retrieval",
    "LLM prompt engineering and context management",
    "Building practical AI-powered knowledge systems"
  ],

  github: "https://github.com/ArmaanAlam/Multi-Document-Analysis",

  demo: "",
},


{
  id: 3,

  number: "03",

  title: "AI Mock Interviewer",

  description:
    "An AI-powered technical interview simulator that conducts realistic voice-based interviews using LLMs, speech-to-text, and text-to-speech models across coding, machine learning, and system design topics.",

  image: "assets/mock_interviewer.jpg",

  technologies: [
    "Python",
    "Gradio",
    "LLM",
    "Groq",
    "OpenAI",
    "Whisper",
    "Text-to-Speech",
    "Speech-to-Text"
  ],

  highlights: [
    "Real-time voice-based interview experience",
    "LLM-powered AI interviewer",
    "Speech-to-text and text-to-speech pipeline",
    "Streaming AI responses for low-latency interaction",
    "Support for coding, ML, and system design interviews",
    "Flexible support for cloud and local AI models",
    "Interactive Gradio-based interface"
  ],

  overview:
    "An AI mock interview platform designed to simulate realistic technical interviews through natural voice conversations. The system combines an LLM interviewer with speech recognition and text-to-speech models to create an interactive interview experience.",

  problem:
    "Traditional interview preparation often lacks realistic interviewer interaction and immediate conversational feedback. Candidates need a way to practice explaining technical concepts and responding to follow-up questions in a realistic interview environment.",

  solution:
    "Built a speech-first AI interviewer that uses an LLM to conduct technical interviews while integrating speech-to-text for understanding spoken responses and text-to-speech for generating spoken interviewer responses. The architecture supports multiple model providers and streaming inference for more natural conversations.",

  architecture:
    "User Voice → Speech-to-Text → LLM Interviewer → Streaming Response → Text-to-Speech → Voice Response → User.",

  challenges: [
    "Creating a natural conversational flow between the candidate and AI interviewer",
    "Integrating LLM, speech-to-text, and text-to-speech models into a unified pipeline",
    "Reducing perceived latency through streaming model responses",
    "Supporting multiple AI providers and locally hosted models",
    "Designing a flexible configuration system for different model backends"
  ],

  learned: [
    "LLM-powered conversational AI systems",
    "Speech-to-text and text-to-speech integration",
    "Real-time streaming AI applications",
    "Multi-model and provider abstraction",
    "Voice-based user interface design",
    "Building interactive AI applications with Gradio"
  ],

  github: "https://github.com/ArmaanAlam/Interviewer",
},


  {
    id: 4,

    number: "04",

    title: "Transformer From Scratch",

    description:
      "A from-scratch PyTorch implementation of the original Transformer architecture for English-to-French machine translation, with custom attention mechanisms, memory-efficient training, and a FastAPI + Streamlit inference interface.",

    image: "assets/transformer.jpg",

    technologies: [
      "Python",
      "PyTorch",
      "NumPy",
      "BPE Tokenization",
      "FastAPI",
      "Streamlit"
    ],

    highlights: [
      "Custom encoder-decoder Transformer architecture",
      "Multi-head scaled dot-product attention",
      "Sinusoidal positional encoding",
      "Causal and padding attention masks",
      "Memory-efficient BPE tokenization pipeline",
      "Mixed-precision training with gradient accumulation",
      "Checkpoint and resume training support",
      "FastAPI inference server with Streamlit UI"
    ],

    overview:
      "An end-to-end English-to-French neural machine translation system implementing the original Transformer architecture from scratch in PyTorch, without using nn.Transformer. The project covers data preprocessing, tokenization, model training, inference, and API-based deployment.",

    problem:
      "Modern Transformer models are often used as black boxes, making it difficult to understand how attention, positional encoding, encoder-decoder interactions, and autoregressive generation work internally.",

    solution:
      "Implemented the complete Transformer architecture manually, including embeddings, sinusoidal positional encoding, multi-head attention, encoder and decoder blocks, masking, teacher-forced training, and greedy decoding. Built a memory-efficient preprocessing pipeline using BPE tokenization and NumPy memory-mapped arrays, followed by FastAPI and Streamlit interfaces for inference.",

    architecture:
      "Parallel Corpus → BPE Tokenization → Memory-Mapped Dataset → Transformer Encoder → Transformer Decoder → Greedy Decoding → FastAPI → Streamlit UI.",

    challenges: [
      "Implementing multi-head attention and masking correctly from mathematical foundations",
      "Processing multi-GB translation datasets without loading the entire corpus into RAM",
      "Building stable training with mixed precision, gradient accumulation, clipping, and checkpoint recovery",
      "Implementing autoregressive decoding and encoder-decoder attention from scratch",
      "Connecting the trained model to a production-style inference API and web interface"
    ],

    learned: [
      "Transformer architecture and attention mechanisms",
      "Scaled dot-product and multi-head attention",
      "Encoder-decoder sequence-to-sequence modeling",
      "BPE tokenization and efficient dataset preprocessing",
      "PyTorch model training and optimization techniques",
      "Autoregressive inference and model serving with FastAPI"
    ],

    github: "https://github.com/ArmaanAlam/Transformer-from-Scratch",

    demo: "",
  },


  {
    id: 5,

    number: "05",

    title: "AI Codebase Assistant",

    description:
      "An AI-powered developer tool that analyzes local codebases using RAG and LLMs to answer code questions, detect bugs, measure complexity, generate documentation, and assist with file creation.",

    image: "assets/codebase_assistant.jpg",

    technologies: [
      "Python",
      "FastAPI",
      "LangChain",
      "Google Gemini",
      "Groq",
      "ChromaDB",
      "RAG",
      "GitHub MCP"
    ],

    highlights: [
      "RAG-powered codebase question answering",
      "AI-powered bug detection and code review",
      "Cyclomatic complexity analysis with Radon",
      "Automatic documentation and README generation",
      "AI-assisted file creation",
      "GitHub MCP integration with 44 tools",
      "Interactive CLI with optional REST API"
    ],

    overview:
      "An AI-powered local developer assistant that ingests software repositories, converts code into searchable vector representations, and uses retrieval-augmented generation to provide context-aware answers and automated code analysis.",

    problem:
      "Understanding large codebases requires manually navigating files, tracing dependencies, identifying bugs, and maintaining documentation. Developers need a faster way to understand and work with unfamiliar repositories.",

    solution:
      "Built a RAG-based developer assistant that loads supported source files, performs language-aware chunking, generates Gemini embeddings, stores them in ChromaDB, and retrieves relevant code context for LLM-powered analysis. The system also provides bug detection, complexity analysis, function explanations, documentation generation, AI file creation, and GitHub MCP integration.",

    architecture:
      "User → CLI / FastAPI → Repository Loader → Code Splitter → Gemini Embeddings → ChromaDB → Retriever → RAG Chain → LLM (Groq / Gemini) → Context-Aware Response.",

    challenges: [
      "Designing an effective RAG pipeline for source-code retrieval",
      "Preserving file and line-level metadata during code chunking",
      "Preventing stale repository data from contaminating new vector stores",
      "Supporting multiple LLM providers through a common abstraction layer",
      "Integrating asynchronous GitHub MCP tools safely with the application"
    ],

    learned: [
      "Retrieval-Augmented Generation architecture",
      "Vector embeddings and semantic code search",
      "LLM abstraction and prompt engineering",
      "Building AI-powered developer tools",
      "Code analysis using AST and cyclomatic complexity",
      "GitHub MCP integration and asynchronous workflows"
    ],

    github: "https://github.com/ArmaanAlam/CodeBase-Assistant",

    demo: "",
  },
];
