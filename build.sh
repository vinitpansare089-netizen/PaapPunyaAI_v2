#!/usr/bin/env bash

set -e

echo "Installing Python dependencies..."
python -m pip install -r requirements.txt

echo "Generating Krishna FAISS vector store..."
python -c "from app.services.retrieval_service import create_krishna_vector_store; create_krishna_vector_store()"

echo "Build completed successfully."