# WCB Document Generation Assignment

Two data-driven, paginated HTML documents modeled on reference WCB Manitoba
PDFs, built with plain **HTML / CSS / JavaScript** — no frameworks, no build
step, no dependencies. Both are **live, editable forms**: checkboxes toggle,
text fields and comment boxes are editable, and expense tables support
adding/removing rows — every change re-paginates the document in real time
(page numbers included), which is the "dynamic behavior" the assignment
asks the demo video to prove out.

| Exercise | Reference PDF | Folder |
|---|---|---|
| 1 | Worker Progress Report | `exercise-1-worker-progress-report/` |
| 2 | Medical & Travel Expense Request | `exercise-2-medical-travel-expense/` |

## Running it

No build tools, no npm install. Any static file server works, e.g.:

```bash
# from the repo root
python -m http.server 8000
# then open:
# http://localhost:8000/index.html
```

Opening the HTML files directly via `file://` also works (all scripts are
plain `<script src>` tags, no ES modules / CORS restrictions).

## What's dynamic

Both documents are rendered entirely from an in-memory JavaScript `state`
object (see each folder's `data.js` for the schema + sample datasets, and
`app.js` for the render/edit logic). Nothing about layout, page count, or
page numbers is hardcoded.

**Exercise 1 - Worker Progress Report**
- Worker name, claim number, worker app ID, submission timestamp
- Every "Select one" checkbox group (Return to Work status, working
  arrangement, recovery status, treatment/medication/home-exercise status)
  and the pain scale (1-10)
- Free-text answers (return-to-work comment, concerns, recovery comment,
  exercises list, other information) — these are `<textarea>`s whose row
  count grows with the text, so a long answer can genuinely push content
  onto a new page
- Certification / privacy checkboxes
- **Page count and "Page X of Y"** — computed from actual rendered content
  height, not fixed at 3 pages like the sample PDF

**Exercise 2 - Medical & Travel Expense Request**
- Worker name, claim number, worker app ID, submission timestamp
- Six expense categories (Prescription Drugs, Over-the-Counter Drugs,
  Bandages/Braces/Supplies, Parking, Mileage, Bus/Taxi Fare), each an
  independently-sized table — 0 rows (category omitted, but re-addable),
  1 row, or many rows
- Add-row / remove-row controls per category, plus an "Add expense
  category" bar for categories with no entries yet
- A computed **Total Amount Requested**, summed live from whichever
  "Paid Amount" columns are present across all populated categories
- **Page count / page numbers**, exactly like Exercise 1

Use the **"Sample data" dropdown** in each page's toolbar to jump between
three preset datasets per exercise (minimal / matches-the-reference-PDF /
heavy), or just start typing and clicking directly — that's the fastest way
to show 1-row vs. 10-row tables in the demo video.

## Architecture

Both exercises share a small rendering "engine" in `shared/`, and each
exercise supplies only its data model and its own field-rendering logic.

```mermaid
flowchart LR
    subgraph Shared engine
        dom["dom.js<br/>h() hyperscript helper"]
        paginate["paginate.js<br/>measure & bin-pack blocks into pages"]
        render["render.js<br/>renderDocument(): header + content + footer per page"]
        live["live-render.js<br/>focus-preserving re-render wrapper"]
        styles["styles.css<br/>page shell, form controls, print rules"]
    end

    subgraph Exercise 1
        data1["data.js<br/>sample datasets"]
        app1["app.js<br/>state, get/set, choice/textField/textBox"]
    end

    subgraph Exercise 2
        data2["data.js<br/>category schema + sample rows"]
        app2["app.js<br/>state, headerBlock/rowBlock, add/remove row"]
    end

    data1 --> app1
    data2 --> app2
    app1 --> dom
    app2 --> dom
    app1 --> live
    app2 --> live
    live --> render
    render --> paginate
    styles -.-> app1
    styles -.-> app2
```

### Data flow on every interaction

```mermaid
sequenceDiagram
    participant User
    participant AppJS as app.js (choice/textField/rowBlock handlers)
    participant State as state (mutable JS object)
    participant Live as live-render.js
    participant Render as render.js
    participant Paginate as paginate.js
    participant DOM

    User->>AppJS: click checkbox / type in field / add row
    AppJS->>State: set(path, value)  (mutate in place)
    AppJS->>Live: rerender()
    Live->>Live: remember focused data-field + caret position
    Live->>Render: renderDocument({headerConfig, footerConfig, blocks})
    Render->>AppJS: buildBlocks()  (rebuilds section/row elements from state)
    Render->>Paginate: paginateBlocks(blocks, maxHeight, width)
    Paginate->>DOM: mount hidden measuring container, read offsetHeight per block
    Paginate-->>Render: [[page1 blocks], [page2 blocks], ...]
    Render->>DOM: build .doc-page shells (header/footer w/ "Page X of Y"), move blocks in
    Live->>DOM: refocus the same data-field + restore caret
    DOM-->>User: updated, re-paginated document
```

### Pagination algorithm (`shared/paginate.js`)

Both documents are built as a flat, ordered list of **blocks** — a section
heading, a "Select one" box, a table header row, a single data row, etc.
Some blocks are marked `keepWithNext` (e.g. a category heading fused with
its table's column header) so the algorithm never stands a heading alone at
the bottom of a page with its content pushed to the next one.

1. Mount every block once into an off-screen container at the exact
   content width real pages use, so text wraps identically.
2. Read each block's rendered `offsetHeight`.
3. Greedily accumulate blocks into a page until the next block would
   exceed the page's content-height budget, then start a new page.
4. Detach the (already-real, not cloned) DOM nodes and move them into
   their assigned page shell — each page repeats the header/footer, and
   the footer's "Page X of Y" is only written once the total page count
   is known.

This is why a table with 1 row and the same table with 10 rows produce a
different number of pages without any special-casing: row count only
changes how many "row" blocks exist, and the same generic packer places them.

## Assumptions

- **Read-only PDF vs. editable app.** The reference PDFs are a snapshot of
  an already-submitted claim ("Submitted: ..." in the footer). This build
  treats that as the *initial* state of an editable form rather than a
  frozen receipt, since the assignment asked for checkboxes that work and
  data that can be altered live.
- **Logo.** The exact WCB Manitoba logo image wasn't available as a source
  file, so `shared/logo.svg` is an original placeholder mark in a similar
  two-tone style — swap that one file to re-brand.
- **Empty expense categories are hidden, not zero-row tables.** A category
  with no submitted rows (e.g. no bus/taxi expenses) is omitted entirely
  rather than shown as an empty table, matching how the source PDF never
  shows a category with zero rows. It can be brought back at any time via
  the "Add expense category" bar.
- **Page size.** Approximated to US Letter (8.5in x 11in) at 96dpi, since
  the source PDFs' exact print metrics weren't recoverable from the
  extracted text/image content.
- **Total Amount Requested.** Not present on the source PDF; added as a
  computed field to demonstrate derived/dynamic data, summed live from all
  "Paid Amount"-style columns across populated categories.
- **Checkbox groups behave like radio buttons** ("Select one" in the
  source form) — selecting one option clears any other in that group;
  clicking the selected option again clears the group entirely.

## Folder structure

```
assignment/
├── index.html                              landing page linking both exercises
├── shared/
│   ├── styles.css                          page shell, form controls, print rules
│   ├── dom.js                               h() hyperscript-style element builder
│   ├── paginate.js                          measurement-based page-splitting engine
│   ├── render.js                            header/footer/page-shell builder
│   ├── live-render.js                       focus-preserving re-render wrapper
│   └── logo.svg
├── exercise-1-worker-progress-report/
│   ├── index.html
│   ├── data.js                             sample datasets
│   └── app.js                              field rendering + edit handlers
└── exercise-2-medical-travel-expense/
    ├── index.html
    ├── data.js                             category schema + sample datasets
    └── app.js                              table rendering + add/remove-row logic
```
#   D i o n a - I n t e r n s h i p -  
 