# WCB Document Generation Assignment

This project is about turning two paper-style WCB Manitoba forms into web pages that actually work like forms — instead of being flat, uneditable PDFs, they are pages you can click on, type into, and change, and the page reacts to you in real time.

There are two forms in this project:

| Exercise | Form | Folder |
|---|---|---|
| 1 | Worker Progress Report | `exercise-1-worker-progress-report/` |
| 2 | Medical & Travel Expense Request | `exercise-2-medical-travel-expense/` |

Everything is built using plain HTML, CSS, and JavaScript. There is no React, no Vue, no npm install, and no build step. You can literally just open the HTML file in a browser and it works.

## What makes it "dynamic"

The main idea the assignment is testing is this: can the page change itself based on what the user does, without anything being hardcoded?

So in both forms:

- Checkboxes can be ticked and unticked, and they behave like "choose one" groups — picking a new option clears the old one.
- Text boxes and comment fields are fully editable, and if you type a long answer, the box grows and can push content onto the next page.
- The expense form lets you add or remove rows from tables (like Prescription Drugs, Mileage, Bus/Taxi Fare, and so on), and the total amount at the bottom recalculates automatically.
- Page numbers like "Page 1 of 3" are not fixed — they are calculated fresh every time, based on how much content actually exists at that moment. So a short form might only need one page, while a form full of long answers and many rows can stretch to several pages, and the page count updates instantly as you edit.

## How to run it

You don't need to install anything. The easiest way is to just start a simple local server from the project folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/index.html` in your browser.

You can also just double-click the HTML files directly and open them in a browser — that works too, since everything is plain JavaScript with no special server requirements.

## How it actually works (explained simply)

It helps to think of the whole thing as a small loop that keeps repeating every time you interact with the page:

1. **You do something** — you tick a box, type a sentence, or add a new row to a table.
2. **The form's data updates.** Behind the scenes, every form keeps all its current answers stored in one simple JavaScript object, almost like a notebook that remembers everything you've filled in so far.
3. **The page rebuilds itself from that data.** Instead of trying to patch the existing page, the whole content is redrawn fresh from the updated data, so it's always an accurate reflection of what's actually been entered.
4. **The content gets measured and split into pages.** Each little section of the form (a heading, a question, a table row) is treated as a block. The code measures how tall each block actually renders on screen, then fills up a page with blocks until it's full, and starts a new page for whatever is left over.
5. **The screen updates**, page numbers and all, while keeping your cursor exactly where it was so typing doesn't feel interrupted.

That loop is basically: **you interact → data changes → page redraws → content splits into pages → you see the result.**

## Shared engine, separate forms

Both forms are different (one is a progress report, the other is an expense request with tables), but they both need the exact same underlying ability to measure content and split it across pages. So instead of writing that logic twice, it lives in one shared place, and each form just plugs its own questions and layout into it.

```
shared/        →  the reusable engine: builds elements, measures them, splits pages, redraws safely
exercise-1/    →  Worker Progress Report: its own questions, data, and layout
exercise-2/    →  Medical & Travel Expense Request: its own categories, tables, and totals
```

## Folder structure

```
assignment/
├── index.html                              landing page linking both forms
├── shared/                                  the reusable engine both forms use
│   ├── styles.css                          how the page looks, form controls, print rules
│   ├── dom.js                              small helper that builds HTML elements from JS
│   ├── paginate.js                         measures content and splits it across pages
│   ├── render.js                           builds each page's header and footer
│   ├── live-render.js                      redraws the page without losing your cursor focus
│   └── logo.svg
├── exercise-1-worker-progress-report/
│   ├── index.html
│   ├── data.js                             sample data to fill the form with
│   └── app.js                              the form's own logic and fields
└── exercise-2-medical-travel-expense/
    ├── index.html
    ├── data.js                             expense categories and sample data
    └── app.js                              table logic — adding/removing rows, totals
```

## A few honest notes on decisions made

- The reference PDFs looked like forms that had already been submitted and signed off. Here, that same content is treated as a starting point that you can still go back and edit, since the assignment specifically asked for working checkboxes and live, changeable data.
- The WCB Manitoba logo wasn't available as an actual source file, so `shared/logo.svg` is a simple placeholder made in a similar visual style. It can be swapped out easily if the real logo is needed later.
- On the expense form, "Total Amount Requested" isn't something that existed on the original PDF — it's calculated live from whatever expense rows are currently filled in, mainly to show off that the data is truly dynamic and not just displayed.
- Expense categories with no entries (like no bus fare expenses at all) are simply left out of the page rather than shown as an empty table, matching how the original form behaves. They can always be added back using the "Add expense category" option.
- Checkboxes marked "Select one" behave like radio buttons on purpose — choosing a new option clears whatever was picked before in that same group.
