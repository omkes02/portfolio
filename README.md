# portfolio

Minimalist developer portfolio for **Om Kesarwani** (`index.html`, `styles.css`, `portfolio-data.js`, `script.js`).

## Deploy to GitHub Pages (`omkes02/portfolio`)

1. Rename this folder to `portfolio` and push to a public GitHub repository named `portfolio`:

```powershell
Rename-Item "c:\Users\ayush\Downloads\new_project" "portfolio"
Set-Location "c:\Users\ayush\Downloads\portfolio"
git init
git add .
git commit -m "Initial portfolio site"
git branch -M main
git remote add origin https://github.com/omkes02/portfolio.git
git push -u origin main
```

2. On GitHub, open **Settings → Pages**, choose **Deploy from a branch**, select **`main` / `(root)`**, and click **Save**.
3. Your site will be live at `https://omkes02.github.io/portfolio/` *(or `https://omkes02.github.io/` if you name the repo `omkes02.github.io`)*.
