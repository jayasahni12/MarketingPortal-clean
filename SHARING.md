# How to Share This Project

You have two main options to share this project with your group mates:

## Option 1: Using GitHub (Recommended)

This is the professional way to share code. It tracks changes and makes collaboration easier.

1.  **Initialize Git** (if not already done):
    ```bash
    git init
    ```
2.  **Commit your changes**:
    ```bash
    git add .
    git commit -m "Initial project setup"
    ```
3.  **Push to GitHub**:
    - Create a new repository on GitHub.
    - Follow the instructions to push an existing repository:
      ```bash
      git remote add origin <your-github-repo-url>
      git branch -M main
      git push -u origin main
      ```
4.  **Share the Link**: Give your group mates the GitHub URL.

## Option 2: Zipping the Folder (Quickest)

If you just want to send a file:

1.  **IMPORTANT: Delete `node_modules` folders first!**
    - usage of `npm install` creates thousands of files in `node_modules`. Zipping these takes forever and creates a huge file.
    - Delete `marketing-portal/backend/node_modules`
    - Delete `marketing-portal/frontend/node_modules`
2.  **Zip the `marketing-portal` folder**.
3.  **Send the Zip file** via email, Drive, or WhatsApp.

---

## How Your Group Mates Specific Run It

Whether they download from GitHub or unzip your folder, they must do the following:

### 1. Prerequisite
Ensure they have **Node.js** and **MongoDB** installed.

### 2. Install Dependencies (Crucial!)
They must reinstall the libraries you deleted.

**Terminal 1 (Backend):**
```bash
cd marketing-portal/backend
npm install
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd marketing-portal/frontend
npm install
npm start
```

### 3. Environment Variables
Share your `.env` file contents securely (e.g., via private message) as it is not included in the git repository for security reasons. They should create their own `.env` file in the `backend` folder with:
```
MONGODB_URI=mongodb://localhost:27017/marketing_eportal
JWT_SECRET=some_secret_key
PORT=5000
```
