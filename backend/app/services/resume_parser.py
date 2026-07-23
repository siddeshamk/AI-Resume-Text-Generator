import fitz  # PyMuPDF
from docx import Document


def extract_text_from_pdf(file_path):
    text = ""

    pdf = fitz.open(file_path)

    for page in pdf:
        text += page.get_text()

    pdf.close()
    return text


def extract_text_from_docx(file_path):
    doc = Document(file_path)

    return "\n".join([para.text for para in doc.paragraphs])


def extract_resume_text(file_path):
    if file_path.endswith(".pdf"):
        return extract_text_from_pdf(file_path)

    elif file_path.endswith(".docx"):
        return extract_text_from_docx(file_path)

    raise Exception("Unsupported File Format")