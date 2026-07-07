# WCB Document Generation Assignment

This project turns two paper-style WCB Manitoba forms into web pages that actually behave like forms — instead of being flat, uneditable PDFs, they are pages you can click on, type into, and change, and the page reacts to you in real time.

There are two projects here, both built using plain HTML, CSS, and JavaScript — no frameworks, no npm install, no build step.

## 1. Worker Progress Report System — `co/`

The Worker Progress Report System is a web-based application designed to track and manage the daily progress of workers in an organization or project. It allows supervisors to monitor task completion, evaluate performance, and maintain accurate records.

**Key Features:**
- Daily and weekly progress tracking
- Task assignment and status updates
- Checkbox-based completion system
- Structured report layout for easy readability
- Dynamic data handling for multiple workers

**Technologies used:** HTML, CSS, JavaScript

**Purpose:** This project helps improve productivity, transparency, and efficient tracking of work progress in a structured manner.

## 2. Medical and Travel Expense Management System — `internship/medical-expense/`

The Medical and Travel Expense Management System is a digital solution designed to record, organize, and manage employee expenses related to medical needs and travel.

**Key Features:**
- Expense entry for medical and travel categories
- Organized form layout for easy data input
- Record maintenance for future reference
- Simple and user-friendly interface
- Accurate calculation and tracking of expenses

**Technologies used:** HTML, CSS, JavaScript

**Purpose:** This project simplifies expense management by providing a centralized system to track and maintain records efficiently, reducing manual errors and improving accessibility.

## How to run it

You don't need to install anything. The easiest way is to just start a simple local server from the project folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/index.html` in your browser.

You can also just double-click the HTML files directly and open them in a browser — that works too, since everything is plain JavaScript with no special server requirements.

## Folder structure

```
assignment/
├── index.html                              landing page
├── co/                                      Worker Progress Report System
│   ├── index.html
│   ├── script.js
│   └── styles.css
└── internship/
    └── medical-expense/                     Medical and Travel Expense Management System
        ├── index.html
        ├── data.js
        ├── script.js
        └── style.css
```
