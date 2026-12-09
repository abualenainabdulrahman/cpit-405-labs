# CPIT 405 lab solutions

Each numbered folder is independently runnable. Start with Labs 8 and 9 if those are your outstanding submissions.

| Labs | What to submit |
| --- | --- |
| 1 | Screenshots from your own setup, GitHub Pages deployment, ngrok phone visit and Postman tests. The instructions name the repository `cpit-405-lab-1`. |
| 2–3 | GitHub Pages links. The instructions explicitly ask you to create a repository for each exercise. |
| 4 | CSS order form. The public lab page gives no submission platform. Check your section’s instructions. |
| 5–7 | A GitHub Pages URL for each lab. The public pages require hosted links but do not explicitly require separate repositories. One Pages repository with a folder per lab can supply separate URLs if your section accepts it. |
| 8–9 | A public CodeSandbox project link for each lab. Create two Node-capable CodeSandbox projects. GitHub repositories and GitHub Pages are optional for these two labs. |
| 10–12 | Source files with your name and student ID in the requested comments. Lab 10 uses PHP and MariaDB. The course currently displays the same assessment for Labs 11 and 12. |

Course instructions are linked from [the CPIT 405 lab index](https://cpit405.com/labs.html).

From PowerShell, run `.\Start-Lab.ps1 -Lab 8` (replace 8 with the lab number) or follow the manual commands below. Import `CPIT405.postman_collection.json` into Postman for the Lab 1, 7 and 9 requests. Fill in the API variables in your own Postman environment.

## Lab 1

1. Check your name in `lab-01/index.html` and run it with VS Code Live Server. Capture the local page.
2. Publish that file from the `cpit-405-lab-1` repository with GitHub Pages. Open the public link and capture it.
3. With your own ngrok account and token, run `ngrok http 5500` (adjust to the Live Server port). Open the tunnel URL on your phone and capture it.
4. In Postman, send GET to `https://httpbin.org/get` and POST to `https://httpbin.org/post`. For POST, use a small JSON body such as `{"course":"CPIT 405"}`. Capture both responses.

## Labs 2–7

Run these under any static HTTP server. When publishing a single lab at the repo root, copy the contents of its folder, including its `index.html`. When sharing one Pages site, keep each folder and submit its specific URL. Lab 5 includes the course starter data from [cpit405/lab-05](https://github.com/cpit405/lab-05). Lab 6 stores one vote and one comment per browser using cookies. Lab 7 requires your Unsplash **Access Key** in the form. Test GET `https://api.unsplash.com/search/photos?query=Jeddah` in Postman with the header `Authorization: Client-ID YOUR_ACCESS_KEY`.

## Labs 8–9

Use Node 22 or newer. In each lab directory run `npm ci` followed by `npm run dev`, then open the printed preview port (default 5173). To run the production build, use `npm run build` followed by `npm start`. When running both locally at once, set `PORT` to a different port for one app.

For CodeSandbox, create one public Node-capable Devbox per lab and copy that lab folder’s contents into its project root, including the hidden `.codesandbox` and `.devcontainer` directories. The task configuration installs dependencies, builds the frontend, and starts the Node server on port 5173. Open the preview to verify it, then use Share to copy each public project link. Enable the sandbox preview environment when you want others to test it.

- **Lab 8:** Test a generated alias, a custom alias, and the About route. The app saves mappings on the server in `links.json`. Short links work while the same sandbox and its data are available. A reset or new copy of the project may remove previous mappings.
- **Lab 9:** Copy `.env.example` to `.env` for local use and add your Spoonacular key. In CodeSandbox, set `SPOONACULAR_API_KEY` as a server environment variable and restart the Node task. Keep the key out of public source. Test a query such as `pasta`, then open a result and check its ingredients and instructions. The search uses `fetch` in the submit handler and the details route fetches with `useEffect`.

## Labs 10–12

Replace the name and student-ID placeholders before submitting. Run `php -S 127.0.0.1:8000` from the directory containing this README and visit `/lab-10/`, `/lab-11/`, or `/lab-12/`. Labs 11 and 12 both fetch JSON from PHP and display it in the console and page.

For Lab 10’s database exercise, enable PHP’s `pdo_mysql` extension and start MariaDB. Configure the server process with `DB_DSN`, `DB_USER` and `DB_PASSWORD` for your local database. The default DSN uses 127.0.0.1 port 3306. Click **List MariaDB databases**.

The `php-homework-example` folder illustrates the project-specific homework using a sample parts catalog. Import `Documents/db-install-statements.sql` into MariaDB. With the same PHP server running, open `/php-homework-example/views/catalog.php`. The catalog defaults to the `cpit405_catalog` database. If setting `DB_DSN` for this project, include `dbname=cpit405_catalog`. The folder includes the sketch and description PDFs for this example. If your course expects your own semester project, apply the same controller, model, SQL and Ajax structure to that project.

