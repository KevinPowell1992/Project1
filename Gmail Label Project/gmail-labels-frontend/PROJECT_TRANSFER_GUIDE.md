# Gmail Labels Frontend - Project Transfer Guide

## 📦 Steps to Transfer Project to Another Laptop

### Step 1: Current Laptop (Source Machine)

#### Option A: Using Zip File (Recommended)

1. **Delete node_modules folder** (Required - this folder is very large):
   ```bash
   cd /Users/mac/Desktop/gmail-labels-frontend
   rm -rf node_modules
   ```

2. **Create Zip File**:
   ```bash
   cd /Users/mac/Desktop
   zip -r gmail-labels-frontend.zip gmail-labels-frontend
   ```

3. **Transfer the Zip File** to your destination laptop using:
   - USB Drive
   - Email (if file size is small)
   - Google Drive / Dropbox
   - AirDrop (if both are Mac)
   - Any file sharing service

#### Option B: Using Git (Alternative - Better for version control)

1. **Initialize Git** (if not already done):
   ```bash
   cd /Users/mac/Desktop/gmail-labels-frontend
   git init
   git add .
   git commit -m "Initial commit - Gmail Labels Frontend"
   ```

2. **Push to GitHub**:
   - Create a new repository on GitHub
   - Follow GitHub instructions to push your code
   ```bash
   git remote add origin <your-github-repo-url>
   git branch -M main
   git push -u origin main
   ```

---

### Step 2: Destination Laptop (Where backend is running)

#### If you used Zip File:

1. **Extract the Zip File**:
   ```bash
   unzip gmail-labels-frontend.zip
   cd gmail-labels-frontend
   ```

#### If you used Git:

1. **Clone the Repository**:
   ```bash
   git clone <your-github-repo-url>
   cd gmail-labels-frontend
   ```

---

### Step 3: Install Dependencies (On destination laptop)

1. **Verify Node.js is installed**:
   ```bash
   node --version
   npm --version
   ```
   - If not installed, download from: https://nodejs.org/

2. **Install all dependencies**:
   ```bash
   npm install
   ```
   - This command installs all dependencies from `package.json`
   - Takes approximately 2-5 minutes

---

### Step 4: Configure Backend URL

1. **Update API URL** in `src/api/gmailApi.ts`:
   - Current URL: `https://unfeeling-appeasingly-natacha.ngrok-free.dev/api/labels`
   - Change to your local backend URL (if backend is running locally):
     ```typescript
     const API_URL = 'http://localhost:8080/api/labels'; // Your backend URL
     ```

---

### Step 5: Run the Frontend

1. **Start Development Server**:
   ```bash
   npm run dev
   ```

2. **Open in Browser**:
   - Open: `http://localhost:5173` (or whatever port Vite shows)

3. **Test the Application**:
   - Create a label
   - Update a label
   - Delete a label
   - Click on a label to view details

---

## ✅ Verification Checklist

- [ ] Node.js installed
- [ ] Project extracted/cloned
- [ ] `npm install` completed successfully
- [ ] Backend URL updated in `gmailApi.ts`
- [ ] Backend is running
- [ ] Frontend starts with `npm run dev`
- [ ] All CRUD operations working

---

## 🔧 Troubleshooting

### Error: "Cannot find module"
**Solution**: Run `npm install` again

### Error: "Port 5173 already in use"
**Solution**:
- Kill the process using that port, OR
- Vite will automatically use another port (5174, 5175, etc.)

### Error: "Network Error" or API not responding
**Solution**:
- Check if backend is running
- Verify backend URL in `src/api/gmailApi.ts`
- Check CORS settings in backend

### Error: "ngrok warning page"
**Solution**:
- Already handled with `ngrok-skip-browser-warning` header
- If still appears, verify backend ngrok URL is correct

---

## 📁 Project Structure

```
gmail-labels-frontend/
├── src/
│   ├── api/
│   │   └── gmailApi.ts          # Backend API integration
│   ├── components/
│   │   ├── Container.tsx        # Layout container
│   │   ├── LabelDetails.tsx     # Label details page
│   │   ├── LabelForm.tsx        # Create/Update form
│   │   └── LabelList.tsx        # DataGrid with labels
│   ├── hooks/
│   │   └── useGmailLabels.ts    # React Query hooks
│   ├── pages/
│   │   └── Dashboard.tsx        # Main dashboard
│   ├── routes/
│   │   └── AppRoutes.tsx        # React Router config
│   ├── App.tsx
│   └── main.tsx
├── package.json                  # Dependencies
├── vite.config.ts               # Vite configuration
└── tsconfig.json                # TypeScript config
```

---

## 🚀 Important Notes

1. **Never include node_modules** in the zip file - it's very large (100+ MB)
2. **Always run npm install** on the destination laptop
3. **Verify Backend URL** before running frontend
4. **Start Backend first**, then run frontend

---

## 📞 Need Help?

If you face any issues:
1. Check console errors in browser (F12 → Console)
2. Check terminal for error messages
3. Verify all steps above completed successfully

---

Good Luck! 🎉
