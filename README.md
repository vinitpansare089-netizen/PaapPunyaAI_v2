# 🦚 PaapPunyaAI

### Ancient Wisdom. Modern Intelligence.

**A mythology-inspired ethical guidance platform powered by Retrieval-Augmented Generation (RAG).**

![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![LangChain](https://img.shields.io/badge/LangChain-1C3C3C?style=for-the-badge&logo=langchain&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![HuggingFace](https://img.shields.io/badge/HuggingFace-FFD21E?style=for-the-badge&logo=huggingface&logoColor=black)
![FAISS](https://img.shields.io/badge/FAISS-0467DF?style=for-the-badge)
![Groq](https://img.shields.io/badge/Groq-F55036?style=for-the-badge)
![Pydantic](https://img.shields.io/badge/Pydantic-E92063?style=for-the-badge&logo=pydantic&logoColor=white)

![Tests](https://img.shields.io/badge/Smoke_Tests-8%2F8_Passed-brightgreen?style=flat-square)
![Latency](https://img.shields.io/badge/Warm_Response-1.06s-blue?style=flat-square)
![Fallback](https://img.shields.io/badge/Fallback-50ms-orange?style=flat-square)
![Status](https://img.shields.io/badge/Backend-MVP_Complete-success?style=flat-square)

---

## 🌌 Overview

PaapPunyaAI is an AI-powered ethical guidance platform designed to connect modern human dilemmas with wisdom inspired by Indian mythology.

Unlike conventional chatbots that rely entirely on an LLM's pretrained knowledge, PaapPunyaAI retrieves relevant knowledge from a curated mythology knowledge base before generating responses.

The initial implementation, **KrishnaAI**, provides contextual guidance inspired by Krishna's stories and teachings.

The system combines semantic retrieval, prompt engineering, structured generation, relevance filtering, and source validation to deliver meaningful and context-aware responses.

## 🎯 Project Objectives

- Connect real-world dilemmas with mythology-inspired wisdom.
- Generate context-grounded responses using RAG.
- Reduce unsupported information and fabricated references.
- Reject unrelated queries before invoking the LLM.
- Optimize inference latency and API consumption.
- Build a modular, extensible GenAI architecture.

## ✨ Core Features

| Feature | Description |
|---|---|
| Semantic Search | Retrieves knowledge based on meaning rather than keyword matching. |
| Curated Knowledge Base | Contains 25 structured Krishna stories and teachings. |
| Grounded Generation | Uses retrieved mythology knowledge during response generation. |
| Relevance Gating | Filters retrieved documents using FAISS distance scores. |
| Early Rejection | Avoids LLM invocation for queries without sufficiently relevant knowledge. |
| Structured Output | Uses Pydantic schemas for predictable LLM responses. |
| Source Validation | Validates generated source IDs against retrieved documents. |
| Resource Caching | Reuses initialized embedding models and vector stores. |
| REST API | Exposes the RAG pipeline through FastAPI. |
| Automated Testing | Evaluates source availability, fallback behaviour, and latency. |

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[User Dilemma] --> B[FastAPI Backend]
    B --> C[Query Embedding]
    C --> D[FAISS Vector Search]
    D --> E[Relevance Filtering]
    E --> F{Relevant Knowledge Available?}
    F -->|Yes| G[Context Construction]
    F -->|No| H[Graceful Fallback]
    G --> I[LangChain Prompt Pipeline]
    I --> J[Groq LLM]
    J --> K[Pydantic Structured Output]
    K --> L[Source ID Validation]
    L --> M{Valid Sources?}
    M -->|Yes| N[Krishna-Inspired Guidance]
    M -->|No| H
    N --> O[API Response]
    H --> O
```

## ⚙️ Technology Stack

| Component | Technology |
|---|---|
| Programming Language | Python |
| LLM Framework | LangChain |
| Pipeline Composition | LCEL |
| Embedding Model | all-MiniLM-L6-v2 |
| Embedding Integration | HuggingFace Sentence Transformers |
| Vector Database | FAISS |
| LLM Provider | Groq |
| Language Model | openai/gpt-oss-20b |
| Backend Framework | FastAPI |
| Data Validation | Pydantic |
| Knowledge Storage | JSON |
| API Documentation | Swagger UI |
| Version Control | Git & GitHub |

## 📚 Knowledge Base

The current knowledge base contains 25 curated Krishna stories with structured metadata.

Each knowledge record contains information such as:

```json
{
  "id": "krishna_1",
  "deity": "Krishna",
  "title": "Story title",
  "tags": ["dharma", "duty"],
  "story": "Curated mythology knowledge",
  "teaching": "Core ethical teaching",
  "source": "Source reference when available"
}
```

The knowledge base covers themes including:

- Dharma and responsibilities
- Friendship and compassion
- Humility and arrogance
- Jealousy and comparison
- Conflict resolution
- Devotion and selflessness
- Ethical decision-making

The current corpus consists of curated mythology retellings rather than a comprehensive scripture database.

## 🔄 RAG Pipeline

### 1. Knowledge Ingestion

Structured JSON knowledge is converted into LangChain documents with associated metadata.

### 2. Embedding Generation

The `all-MiniLM-L6-v2` embedding model converts textual knowledge into 384-dimensional dense vectors.

### 3. Vector Indexing

Document embeddings are indexed and persisted using FAISS for efficient similarity search.

### 4. Semantic Retrieval

User queries are converted into embeddings and compared against indexed knowledge using squared L2 distance.

### 5. Relevance Filtering

Retrieved documents are filtered using an empirically selected maximum distance threshold of `1.70`.

Lower distance scores indicate greater proximity in the embedding space.

### 6. Context-Grounded Generation

Relevant knowledge is passed to a LangChain prompt pipeline and processed using the Groq-hosted language model.

### 7. Structured Output

Pydantic schemas enforce a predictable response structure containing:

- Ethical guidance
- Relevant story title
- Story explanation
- Practical connection
- Final reflection
- Used source IDs

### 8. Source Validation

Generated source IDs are checked against retrieved documents before constructing the final API response.

## ⚡ Intelligent Inference Optimization

One of the key engineering features of PaapPunyaAI is its retrieval-level relevance gate.

Conventional RAG pipelines may forward every query to the LLM, even when retrieved documents are unrelated.

PaapPunyaAI conditionally invokes the LLM based on retrieval relevance.

```mermaid
flowchart TD
    A[User Query] --> B[Embedding and FAISS Retrieval]
    B --> C{Relevant Document Within Threshold?}
    C -->|Yes| D[Invoke LLM]
    C -->|No| E[Return Fallback]
    D --> F[Average Warm Latency: 1.06s]
    E --> G[Average Latency: 0.05s]
    F --> H[API Response]
    G --> H
```

### Benefits

- Reduced unnecessary LLM calls.
- Lower token consumption.
- Faster rejection of unrelated requests.
- Reduced external API dependency for fallback responses.
- Improved control over irrelevant context.
- More efficient inference resource utilization.

## 🧪 RAG Evaluation & Performance Benchmarks

An automated end-to-end smoke testing pipeline evaluates relevant query acceptance, source availability, out-of-domain rejection, runtime reliability, and response latency.

### Evaluation Summary

| Metric | Result |
|---|---:|
| Total test cases | 8 |
| Passed test cases | 8/8 |
| Smoke test pass rate | 100% |
| Relevant queries accepted | 5/5 |
| Out-of-domain queries rejected | 3/3 |
| Runtime errors | 0 |
| FAISS distance threshold | 1.70 |

### Detailed Test Results

| Test Query | Selected Knowledge | Latency | Status |
|---|---|---:|---|
| Duties and responsibilities | Krishna guides Arjuna | 43.29s (Cold Start) | ✅ PASS |
| Jealousy | Sudama meets Krishna | 1.19s | ✅ PASS |
| Peaceful conflict resolution | Krishna attempts peace | 1.03s | ✅ PASS |
| Arrogance | The arrogant washerman | 1.00s | ✅ PASS |
| Kindness | Kindness toward Kubja | 1.01s | ✅ PASS |
| Binary search | Rejected before LLM invocation | 0.02s | ✅ PASS |
| Quantum computing | Rejected before LLM invocation | 0.10s | ✅ PASS |
| Black holes | Rejected before LLM invocation | 0.03s | ✅ PASS |

### Retrieval Distance Analysis

| Query | Best FAISS Distance | Decision |
|---|---:|---|
| Responsibilities | 1.5726 | Accepted |
| Jealousy | 1.6089 | Accepted |
| Conflict resolution | 1.1653 | Accepted |
| Arrogance | 1.1446 | Accepted |
| Kindness | 1.1117 | Accepted |
| Binary search | 1.8943 | Rejected |
| Quantum computing | 1.8437 | Rejected |
| Black holes | 1.7720 | Rejected |

All five relevant queries retrieved documents within the configured threshold, while all three unrelated queries exceeded it.

## 🚀 Latency Benchmarks

| Performance Indicator | Measured Result |
|---|---:|
| Cold-start response latency | 43.29s |
| Average warm generation latency | 1.0575s |
| Average fallback latency | 0.05s |
| Fastest fallback response | 0.02s |
| Observed fallback latency reduction | 95.27% |
| Warm generation-to-fallback latency ratio | 21.15× |
| LLM calls avoided on rejected queries | 3/3 |

### Response Latency Comparison

```text
Warm Generation    1.0575s  ██████████████████████████████
Early Rejection    0.0500s  █▍
```

**95.27% lower observed latency for the fallback execution path compared with warm LLM-generated responses.**

The initial request incurs model initialization and other startup overhead. Subsequent requests benefit from embedding model caching and FAISS vector store reuse.

These benchmarks were recorded during a local smoke test and are not production-level performance guarantees.

## 🧠 Engineering Decisions

| Engineering Challenge | Implemented Solution |
|---|---|
| Irrelevant context retrieval | Distance-based relevance filtering |
| Unnecessary LLM inference | Early rejection mechanism |
| Repeated model initialization | Embedding model caching |
| Repeated vector index loading | FAISS vector store caching |
| Unpredictable LLM response format | Pydantic structured output |
| Fabricated source identifiers | Retrieved source ID validation |
| Repeated document indexing | Persistent FAISS index |
| Unsupported mythology claims | Context-grounded prompt instructions |
| System reliability testing | Automated RAG smoke tests |

## 📂 Project Structure

```text
PaapPunyaAI_v2/
│
├── app/
│   ├── data/
│   │   └── krishna/
│   │       └── Krishna_stories.json
│   │
│   ├── services/
│   │   ├── ingestion_service.py
│   │   ├── embedding_service.py
│   │   ├── retrieval_service.py
│   │   └── krishna_service.py
│   │
│   └── main.py
│
├── vector_store/
│   └── krishna_faiss/
│       ├── index.faiss
│       └── index.pkl
│
├── test_rag.py
├── requirements.txt
├── .env
├── .gitignore
└── README.md
```

## 🛠️ Installation & Setup

### Clone the Repository

```bash
git clone https://github.com/vinitpansare089-netizen/PaapPunyaAI_v2.git

cd PaapPunyaAI_v2
```

### Create a Virtual Environment

```bash
python -m venv .venv
```

Activate the environment on Windows:

```powershell
.\.venv\Scripts\Activate.ps1
```

### Install Dependencies

```bash
pip install -r requirements.txt
```

### Configure Environment Variables

Create a `.env` file in the project root.

```env
GROQ_API_KEY=your_groq_api_key
```

Never commit API keys or sensitive credentials to GitHub.

### Build the Vector Index

```bash
python -m app.services.retrieval_service
```

### Start the FastAPI Server

```bash
python -m uvicorn app.main:app --reload
```

### Access API Documentation

```text
http://127.0.0.1:8000/docs
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API status |
| GET | `/health` | Health check |
| POST | `/ask-krishna` | Generate Krishna-inspired guidance |

### Example Request

```json
{
  "question": "I feel jealous of my successful friends."
}
```

### Example Response

Illustrative shortened response:

```json
{
  "answer": "Focus on gratitude and personal growth rather than comparison. The story of Sudama reminds us that genuine friendship is more valuable than material success.",
  "sources": [
    "Sudama meets Krishna — Not specified"
  ]
}
```

### Out-of-Domain Behaviour

For unrelated questions such as programming or quantum computing, the system returns a controlled fallback response when no sufficiently relevant knowledge is retrieved, without invoking the LLM.

## 🔬 Reproduce the Evaluation

Run the automated smoke testing script:

```bash
python test_rag.py
```

Recorded output:

```text
=================================================================
FINAL TEST REPORT
Passed: 8/8
Pass rate: 100.00%
=================================================================
```

## ⚠️ Current Limitations

- The knowledge base currently contains only 25 curated Krishna stories.
- The relevance threshold requires validation on a larger evaluation dataset.
- Some knowledge records lack detailed scripture references.
- Source ID validation does not guarantee complete factual grounding.
- The smoke test does not automatically measure answer faithfulness.
- Initial model loading introduces cold-start latency.
- Response generation depends on Groq API availability.
- The current implementation does not support persistent conversation memory.

The reported 100% pass rate represents eight smoke test outcomes, not overall RAG accuracy.

PaapPunyaAI provides mythology-inspired reflections and is not a substitute for professional advice or personal judgment.

## 🗺️ Development Roadmap

### Phase 1 — RAG Foundation

- [x] Project initialization
- [x] Structured knowledge base
- [x] Document ingestion
- [x] Embedding generation
- [x] FAISS vector indexing
- [x] Semantic retrieval

### Phase 2 — Intelligent Generation

- [x] LangChain integration
- [x] Groq LLM integration
- [x] Context-grounded prompt engineering
- [x] Retrieval relevance filtering
- [x] Structured output
- [x] Source ID validation
- [x] Model and vector store caching
- [x] Early rejection optimization

### Phase 3 — Application Development

- [x] FastAPI backend
- [x] REST API endpoints
- [x] Swagger API documentation
- [x] Automated RAG smoke testing
- [x] Latency benchmarking
- [ ] React frontend
- [ ] Frontend-backend integration
- [ ] Docker containerization
- [ ] Public deployment

### Phase 4 — Future Intelligence

- [ ] Expanded mythology knowledge base
- [ ] Conversation memory
- [ ] Hybrid retrieval
- [ ] Advanced reranking
- [ ] Larger RAG evaluation dataset
- [ ] LangGraph workflow orchestration
- [ ] Multi-perspective ethical guidance
- [ ] Agentic AI workflows

## 🌍 Long-Term Vision

PaapPunyaAI aims to evolve beyond a single mythology-inspired chatbot into an intelligent ethical reflection platform that combines cultural knowledge, modern AI engineering, and multiple philosophical perspectives.

The long-term vision is to explore how artificial intelligence can make traditional wisdom more accessible, contextual, and meaningful in everyday life.

## 👨‍💻 Developer

**Vinit Pansare**

MCA Student | AI/ML & Generative AI Developer

Building practical AI systems with a focus on Retrieval-Augmented Generation, LLM applications, backend engineering, and intelligent automation.

[GitHub](https://github.com/vinitpansare089-netizen)

**A Trinovous AI initiative.**

---

*Building intelligence that connects timeless wisdom with modern human challenges.*
