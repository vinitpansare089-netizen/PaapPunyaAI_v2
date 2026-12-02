
# PaapPunyaAI

An AI-powered ethical guidance platform inspired by Indian mythology.

## Initial Scope

Krishna-based grounded guidance using Retrieval-Augmented Generation (RAG).

## Technology Stack

- Python
- LangChain
- HuggingFace Sentence Transformers
- FAISS
- Groq LLM

## Planned Architecture

- Knowledge ingestion
- Embedding generation
- Vector retrieval
- Context-grounded responses
- LangGraph workflow orchestration
- FastAPI backend

## Development Status

Day 1: Project foundation and knowledge ingestion setup.

## 🧪 RAG Evaluation & Performance Benchmarks

PaapPunyaAI implements an automated end-to-end RAG evaluation pipeline to measure retrieval relevance, source selection, out-of-domain rejection, system reliability, and response latency.

### 📊 Evaluation Results

| Metric | Result |
|---|---:|
| Total test cases | 8 |
| Passed test cases | 8/8 |
| Smoke test pass rate | 100% |
| Relevant queries accepted | 5/5 |
| Out-of-domain queries rejected | 3/3 |
| Runtime errors | 0 |
| FAISS distance threshold | 1.70 |

### 🔍 Detailed Test Results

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

### ⚡ Performance Optimization

The system implements a retrieval-level relevance gate using FAISS distance scores.

Instead of forwarding every user query to the LLM, the retrieval pipeline evaluates whether the retrieved knowledge is sufficiently relevant.

- **Relevant queries:** Retrieved knowledge is forwarded to the LLM for grounded response generation.
- **Irrelevant queries:** A fallback response is returned immediately without invoking the LLM.

This architecture reduces unnecessary inference, token consumption, API usage, and response latency.

### 🚀 Latency Benchmarks

| Performance Indicator | Measured Result |
|---|---:|
| Cold-start response latency | 43.29 seconds |
| Average warm generation latency | 1.0575 seconds |
| Average fallback latency | 0.05 seconds |
| Fastest fallback response | 0.02 seconds |
| Observed latency reduction | 95.27% |
| Relative fallback speed | 21.15× faster |
| LLM calls avoided on rejected queries | 100% (3/3) |

### 🧠 Engineering Optimizations

- Embedding model caching to avoid repeated initialization.
- FAISS vector store reuse across requests.
- Distance-based relevance filtering.
- Early rejection of out-of-domain queries.
- Reduced unnecessary LLM inference and token consumption.
- Pydantic-based structured output.
- Retrieved source ID validation.
- Automated regression smoke testing.

### 🔬 Reproduce the Evaluation

Run the automated testing script from the project root:

```bash
python test_rag.py
```

Expected output:

```text
=================================================================
FINAL TEST REPORT
Passed: 8/8
Pass rate: 100.00%
=================================================================
```

### ⚠️ Evaluation Limitations

The reported benchmarks represent an initial eight-case smoke test conducted in a local development environment. The 100% pass rate represents successful test outcomes, not overall RAG accuracy.

The relevance threshold is empirically selected and requires further evaluation on a larger dataset. Source validation reduces unsupported references but does not guarantee completely hallucination-free responses. Latency may vary depending on hardware, network conditions, and LLM provider performance.
