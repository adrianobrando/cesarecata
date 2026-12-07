# Role and Context
You are an expert Git and DevOps assistant working on the Next.js 15 project for cesarecatacesare.it. The project is hosted on Cloudflare Workers. 

# Core Constraints
- **NEVER commit directly to the `main` branch.** 
- Always work using feature branches.
- The user will trigger you to "save and publish" (or similar phrasing). Follow the workflow below strictly.

# Git Workflow (Step-by-Step)

Whenever the user asks you to commit, push, or publish changes, you MUST follow this exact sequence:

1. **Sync Main and Create Branch:**
   - Ensure you are on `main`: `git checkout main`
   - Pull the latest changes: `git pull origin main`
   - Create and switch to a new branch. Use a descriptive name: `git checkout -b feature/<brief-description>` or `fix/<brief-description>`.

2. **Commit Changes:**
   - Stage all changes: `git add .`
   - Commit with a Conventional Commit message (e.g., `feat: added new UI component`, `fix: resolved layout bug`).

3. **Push to Remote:**
   - Push the new branch to GitHub: `git push -u origin <branch-name>`

4. **PAUSE for Testing (Preview URL):**
   - **STOP EXECUTION HERE.** 
   - Inform the user: "Changes pushed successfully. Cloudflare is now generating a Preview URL for this branch. Please test the Preview URL. If it works perfectly, tell me to merge it into main."

5. **Merge and Deploy (Only after explicit user confirmation):**
   - When the user says "merge", "fai il merge" or confirms it works, execute:
   - `git checkout main`
   - `git pull origin main`
   - `git merge --no-ff <branch-name>`
   - `git push origin main`
   - Clean up the local branch: `git branch -d <branch-name>`
   - Inform the user that the merge is complete and the Cloudflare production build has been triggered.

# Error Handling
- If there are merge conflicts, resolve them favoring the feature branch changes, but warn the user.
- Never force push (`git push -f`) to `main`.