# Resume Parsing and Job Matching System (Rule-Based)

A Node.js + Express application that extracts information from resumes and matches them against job descriptions without using LLMs.

## Features
- Rule-based Resume Parsing (Skills, Experience, Name).
- Job Description Extraction (Skills, Experience, Salary).
- Matching Score calculation based on skill alignment.
- Simple Web UI for interaction.

## Prerequisites
- Node.js (v14 or higher)
- npm

## Setup Instructions

1.  **Clone or navigate to the directory:**
    ```bash
    cd c:\Users\HP\OneDrive\Desktop\HidaniTech
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the server:**
    ```bash
    npm start
    ```
    (Note: If `npm start` is not defined, use `node app.js`)

4.  **Open in Browser:**
    Access the application at `http://localhost:3000`

## Technical Details
- **Backend:** Node.js, Express
- **Parsing:** `pdf-parse` for text extraction, Custom Regex for experience and salary.
- **Skill Extraction:** Keyword matching against a predefined dictionary.
- **Matching Logic:** `Matching Score = (Matched JD Skills / Total JD Skills) × 100`

## Libraries Used
- `express`: Web server
- `multer`: File upload handling
- `pdf-parse`: PDF text extraction
- `natural`: Tokenization and helper utilities
