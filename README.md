# AI Resume Analyzer

AI Resume Analyzer is a full-stack web application that evaluates resumes against job descriptions and calculates an ATS (Applicant Tracking System) compatibility score.

The system parses uploaded PDF resumes, extracts technical skills, compares them with job requirements, and highlights missing keywords to help users optimize their resumes.

## Features

- Resume upload and PDF parsing
- ATS score calculation
- Skill detection from resume
- Missing skill identification
- Resume improvement suggestions
- Resume section detection (Education, Projects, Experience, Skills)
- Keyword strength visualization
- Interactive React dashboard

## Tech Stack

Frontend  
React.js, CSS, Vite

Backend  
Node.js, Express.js

Processing  
PDF-Parse, JavaScript keyword analysis

## Installation

Clone the repository

git clone https://github.com/ayushisingh51/AI-Resume-Analyzer.git

Install backend dependencies

cd backend  
npm install

Install frontend dependencies

cd ../frontend  
npm install

Run backend

node index.js

Run frontend

npm run dev
