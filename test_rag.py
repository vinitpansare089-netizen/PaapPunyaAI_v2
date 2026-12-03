import time

from app.services.krishna_service import get_krishna_response

test_cases = [
    ("I am confused about my duties and responsibilities.", True),
    ("I feel jealous of my successful friends.", True),
    ("How can I resolve a conflict peacefully?", True),
    ("I have become arrogant because of my success.", True),
    ("How can I show kindness towards others?", True),
    ("Explain binary search in Python.", False),
    ("How does quantum computing work?", False),
    ("What are black holes?", False),
]

passed = 0

for index, (question, expected_relevant) in enumerate(test_cases, 1):

    print("\n" + "=" * 65)
    print(f"TEST {index}: {question}")

    start = time.perf_counter()

    try:
        response = get_krishna_response(question)

        sources = response.get("sources", [])
        actual_relevant = bool(sources)

        success = actual_relevant == expected_relevant
        
    

        if success:
            passed += 1

        print("Expected:", "Relevant" if expected_relevant else "Fallback")
        print("Actual:", "Relevant" if actual_relevant else "Fallback")
        print("Sources:", sources)
        print("Latency:", round(time.perf_counter() - start, 2), "seconds")
        print("Result:", "PASS" if success else "FAIL")

    except Exception as error:
        print("Result: ERROR")
        print("Error:", error)

print("\n" + "=" * 65)
print("FINAL TEST REPORT")
print(f"Passed: {passed}/{len(test_cases)}")
print(f"Pass rate: {passed / len(test_cases) * 100:.2f}%")