# Nova — Cool Sign-In Website

A responsive, animated sign-in page built with plain HTML, CSS, and JavaScript.

## Run locally

Open `index.html` in a browser, or use any simple local server.

## Host on GitHub Pages

1. Create a new GitHub repository.
2. Upload `index.html`, `style.css`, and `script.js`.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select your main branch and `/ (root)`.
6. Save. GitHub will publish the site.

## Important: real authentication

This project includes a working front-end sign-in experience and validation, but it does **not** authenticate users against a database. The successful sign-in message is intentionally a demo.

For real accounts, connect the form to an authentication service/backend such as Supabase, Firebase Authentication, Auth0, or your own API. Never store real passwords in localStorage or in browser JavaScript.
