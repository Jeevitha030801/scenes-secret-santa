# Scene's Secret Santa — Netlify edition

Deploy the entire project via a GitHub repository connected to Netlify (not just the public folder or a static drag-and-drop upload). No database credentials or environment variables are required. Netlify Blobs stores each message separately in the site's shared persistent store.

1. Extract the ZIP. Upload the contents of the extracted folder to a new GitHub repository, keeping the directory structure.
2. In Netlify choose Add new project / Import an existing project, connect GitHub and select the repository.
3. Netlify reads netlify.toml: publish directory public, functions directory netlify/functions. Leave build command empty; dependency installation is automatic. Deploy.
4. Open the deployed URL, post a test dare, then open the same URL in a private browser window or another phone. Verify the dare and reply are visible in both.

Alternative: from the extracted project directory run `npm install`, `npx netlify-cli login`, `npx netlify-cli init`, then `npx netlify-cli deploy --prod --dir=public --functions=netlify/functions`. Follow prompts to link/create a site. Use the same site for future deployments to preserve messages.

No sender names are collected by the application; hosting infrastructure may retain request logs. Anyone with the URL can read and post messages and replies. No moderation, authentication or anti-spam protection is included. Use only for a trusted group. Free plan usage limits apply. Existing Python/SQLite messages are not migrated. The deployed site has not been live-tested by the author.
