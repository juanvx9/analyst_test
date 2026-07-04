# E-commerce Funnel Diagnostic Web Report

Static web report ready for Vercel.

## Local preview

Open `index.html` directly in a browser, or run a simple static server:

```powershell
python -m http.server 3000
```

Then open `http://localhost:3000`.

## Vercel deploy

Deploy the `web_report` folder as a static project. No build step is required.

The LaTeX report is included at:

```text
assets/report/case_study_report.tex
```

The image files required by the LaTeX report are included in:

```text
assets/report/figures
```
