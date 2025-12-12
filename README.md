# My Music Mosaic

A personal music wall where you can anonymously submit and discover songs from Spotify and YouTube. Share what moves you.

## Getting Started

### Prerequisites
- Node.js & npm installed ([install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating))
- MongoDB Atlas account (free tier available at https://www.mongodb.com/cloud/atlas)

### Installation

```sh
# Step 1: Clone the repository
git clone https://github.com/amanchoudhary1727/my-music-mosaic.git

# Step 2: Navigate to the project directory
cd my-music-mosaic

# Step 3: Install dependencies
npm install

# Step 4: Start the development server
npm run dev
```
# my-music-mosaic
This is the state of the context at this point in the conversation. The view of the workspace structure may be truncated. You can use tools to collect more context if needed.

## Local MongoDB server (API)

This project now includes a simple Express API under `server/` to store and serve submissions from MongoDB.

Quick start (from project root):

1. Create a MongoDB database (Atlas or local) and get the connection string.
2. In your shell set `MONGODB_URI` (or `MONGO_URI`) to the connection string.
3. Start the API server:

```powershell
cd server
npm install
$env:MONGODB_URI = 'your-mongo-connection-string'
npm start
```

4. Start the front-end dev server (in another terminal):

```powershell
npm install
npm run dev
```

Notes:
- API endpoints are served from `http://localhost:4000/api/submissions` by default.
- The front-end now requests `/api/submissions` and posts new submissions to `/api/submissions`.
- Submissions are inserted with `approved: false` (so they won't appear on the walls until approved). You can mark documents `approved: true` in the DB for testing.

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
