import random

class PDFQuizGenerator:
    def extract_text_from_pdf(self, pdf_path, max_chars=5000):
        # Dummy text since we're not using real PDFs for now
        return "Python is a programming language. It supports multiple paradigms including procedural, object-oriented, and functional programming."

    def build_sample_quiz(self, context, difficulty):
        level_hint = {
            "Easy": "factual and direct",
            "Medium": "conceptual and intermediate",
            "Hard": "analytical and tricky"
        }.get(difficulty, "factual")

        # Generate 10 fake questions
        questions = []
        for i in range(1, 11):
            correct_letter = random.choice(["A", "B", "C", "D"])
            questions.append({
                "question": f"({difficulty}) What is question number {i} about {level_hint} material?",
                "options": {
                    "A": "Option A",
                    "B": "Option B",
                    "C": "Option C",
                    "D": "Option D"
                },
                "correct_answer": correct_letter,
                "explanation": f"This is a {level_hint} question. The correct answer is {correct_letter}."
            })
        return {"questions": questions}

    def generate_quiz(self, pdf_path, difficulty="Easy"):
        try:
            context = self.extract_text_from_pdf(pdf_path)
            return self.build_sample_quiz(context, difficulty)
        except Exception as e:
            return {"error": f"Quiz generation failed: {str(e)}"}
