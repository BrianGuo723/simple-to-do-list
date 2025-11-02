# Simple To-Do List App

A clean, simple to-do list application built with vanilla HTML, CSS, and JavaScript. Perfect for learning web development basics and understanding how to deploy a web app!

## Features

- ✅ Create tasks with name and description
- ✅ Mark tasks as complete/incomplete
- ✅ Archive completed tasks
- ✅ View active and archived tasks separately
- ✅ Delete tasks permanently
- ✅ Data persistence using browser localStorage
- ✅ Clean, modern UI with smooth animations
- ✅ Fully responsive design (works on mobile!)

## How to Run Locally

### Option 1: Simple File Opening (Easiest)

1. Simply double-click the `index.html` file
2. It will open in your default browser
3. Start adding tasks!

### Option 2: Using Python HTTP Server (Recommended)

If you have Python installed:

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Then open your browser and go to: `http://localhost:8000`

### Option 3: Using VS Code Live Server

1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Click "Open with Live Server"

## How to Use the App

1. **Add a Task**: Fill in the task name (required) and description (optional), then click "Add Task"
2. **Complete a Task**: Click the "✓ Complete" button on any active task
3. **Archive a Task**: After completing a task, click "📦 Archive" to move it to archived view
4. **View Archived Tasks**: Click the "Archived Tasks" button at the top
5. **Delete a Task**: Click "🗑️ Delete" on any task (will ask for confirmation)
6. **Uncomplete a Task**: In active view, you can mark a completed task as incomplete again

## How to Deploy Online (Free!)

### Option 1: GitHub Pages (Recommended for Beginners)

1. Make sure your code is pushed to GitHub
2. Go to your repository on GitHub
3. Click "Settings" → "Pages"
4. Under "Source", select your branch (usually `main` or `master`)
5. Click "Save"
6. Wait a few minutes, then your app will be live at: `https://yourusername.github.io/repository-name/`

### Option 2: Netlify (Super Easy)

1. Go to [netlify.com](https://netlify.com)
2. Sign up for free
3. Drag and drop your project folder (or connect your GitHub repo)
4. Your app will be live in seconds with a URL like: `https://your-app-name.netlify.app`

**Bonus**: Netlify gives you a custom URL and auto-deploys when you push to GitHub!

### Option 3: Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign up for free
3. Click "New Project" and import your GitHub repository
4. Click "Deploy"
5. Your app will be live at: `https://your-app-name.vercel.app`

### Option 4: Cloudflare Pages

1. Go to [pages.cloudflare.com](https://pages.cloudflare.com)
2. Sign up for free
3. Connect your GitHub repository
4. Deploy!

## Project Structure

```
simple-to-do-list/
├── index.html       # Main HTML structure
├── style.css        # All styling and animations
├── app.js          # JavaScript functionality
└── README.md       # This file!
```

## Technical Details

### Data Storage

- Uses browser's `localStorage` to save tasks
- Data persists even after closing the browser
- Each task includes:
  - Unique ID
  - Name and description
  - Created timestamp
  - Completed timestamp (if completed)
  - Archived status

### Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## Learning Resources

If you want to learn more about the technologies used:

- **HTML**: [MDN HTML Guide](https://developer.mozilla.org/en-US/docs/Web/HTML)
- **CSS**: [MDN CSS Guide](https://developer.mozilla.org/en-US/docs/Web/CSS)
- **JavaScript**: [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- **localStorage**: [MDN localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)

## Future Enhancement Ideas

Want to practice more? Try adding these features:

- [ ] Edit existing tasks
- [ ] Due dates for tasks
- [ ] Priority levels (high, medium, low)
- [ ] Categories/tags
- [ ] Search/filter functionality
- [ ] Dark mode toggle
- [ ] Export tasks to JSON/CSV
- [ ] Drag and drop to reorder tasks
- [ ] Keyboard shortcuts
- [ ] Multiple task lists

## Troubleshooting

**Tasks aren't saving?**
- Make sure you're not in private/incognito mode (localStorage doesn't persist there)
- Check that your browser allows localStorage

**Page looks broken?**
- Make sure all three files (index.html, style.css, app.js) are in the same folder
- Check browser console for errors (F12 → Console tab)

## License

Free to use and modify! This is a learning project.

---

Happy task managing! 🎉

If you have questions or want to add more features, feel free to experiment and learn!
