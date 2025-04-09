[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/2WEVFWWf)

Weclome to Melodyhub! 
There are some steps for you to run this demo:

1. Download the code:
   git clone https://github.com/UOA-CS732-S1-2025/cs732-assignment-Susie682.git YourProjectName

   Inter the root directory of the project:
   cd cs732-assignment-Susie682/melodyhub

2. Install some program:
   If your machine has never run a Python project before, and when you download my code and open it in VS Code, you should do the following to get up and running:

   2.1 Install the Python interpreter
   Download and install Python (e.g. 3.13) from https://www.python.org/.
   After installation, verify by running python --version (or python3 --version) in a terminal.

   2.2 Install the Python extension in VS Code
   Open VS Code, go to the Extensions pane, and install “Python” (by Microsoft).

   This extension provides syntax highlighting, IntelliSense (autocomplete), debugging support, 		linting (e.g. Pylint), and formatting (e.g. Black, autopep8).
   Optionally, install “Pylance” for even better type checking and completions.

   2.3 Select your Python interpreter in VS Code

   Press Ctrl+Shift+P (on Windows) or Command+Shift+P (on Mac) to open the Command Palette.

   Choose “Python: Select Interpreter” and pick the Python you just installed.

   2.4 Create and activate a virtual environment
   In your project’s root directory (cd cs732-assignment-Susie682/melodyhub), run:
   # macOS / Linux
   python3 -m venv .venv
   source .venv/bin/activate

   # Windows (PowerShell)
   python -m venv .venv
   .\.venv\Scripts\Activate.ps1

   
   2.5 Install project dependencies
   
   In your project’s root directory (cd cs732-assignment-Susie682/melodyhub), run:
   npm install
   
   In your project’s backend directory (cd cs732-assignment-Susie682/melodyhub/backend), run:
   pip install -r requirements.txt
   requirements.txt include the version information of Flask and Werzeug, which are the core library in the Python ecosystem for building web applications. Their relationship is that Flask is a “micro‑framework,” while Werkzeug is the WSGI toolkit on which Flask depends under the hood.
   
   2.6 Start both the frontend and backend simultaneously
   As in my launch.json of root directory， I add this command：

    "scripts": {
              "dev": "concurrently \"cd backend && python app.py\" \"cd frontend && npm run dev\""
       },
   
   you can in the root directory (cd cs732-assignment-Susie682/melodyhub), install concurrently:
   npm install --save-dev concurrently

   So, you can input the command below, and you can run frontend and backend application simultaneously:
   npm run dev

3、Key Features
   1.Fetch & Display a song catalog from Flask API
   
   2.Play Modes:
      Sequential – automatically plays the next track
      Random – picks a random next track
      Single‑loop – repeats the same track
   
   3.Favorites Management:
      Add/remove songs to your in‑memory favorites list
   

4、Tech Stack & Architecture
   Front‑end: 
      React, Context API, CSS Modules, handles UI & state
   Back‑end: 
      1.Python , Flask, expose endpoints and serves static files.
      2.Flask is a Python-based web framework developed using the Python language, providing a suite of tools and interfaces (such as routing, template engines, request-response handling, etc.) for building web applications.
      3.Flask‑CORS allows cross-port requests.
   Static Files: 
      mp3s served from Flask’s static/ folder
   Communication:
      1.treats “music” as a resource accessible via the URL /api/music. 
      2.It uses standard HTTP methods on that endpoint: GET(Fetch)/POST/PATCH/DELETE
      3.All data is sent and received in JSON format over plain HTTP.

   Ports: React on 3000, Flask on 5000

   4.1 Front‑end (React)
   
   State Management：
      Uses Context API (src/contexts/MusicContext.js)
      Stores musicList, currentMusic, favorite music
   
   Component Structure：
      MusicList.jsx – shows all songs
      FavoriteList.jsx – shows in-memory favorites
      MusicPlayer.jsx - <audio>+play-mode logic
      
   Styling：
      CSS Modules (App.module.css) for scoped, maintainable styles.
   


   4.2 Back‑end (Flask)
   
   Entry Point: backend/app.py
      1.Initialize Flask application
      2.Import CORS, enable for all  routes by cross-origin resource sharing.
   Static File serving：
      1.Mp3 files are under backend/static
      2.Client can GET /static/music/<filename>.mp3
   Controller：
      1.music_controller.py provides the catalog of all available tracks.
      2.favorites_controller.py lets the front‑end add, list, and remove tracks from the user’s favorites.
      3.Both are mounted under /api/… in my Flask project, and the React front‑end calls them via fetch (e.g. GET /api/music, POST /api/favorites).
   
   4.3 Communication Flow
   
   On Load：
      1.React calls GET http://127.0.0.1:5000/api/music
      2.Flask returns JSON list of { id, title, artist, file }
   Play a Track：
      1.React sets currentMusic.file as <audio src>
      2.Browser fetches mp3 via http://127.0.0.1:5000/static/music/<file>
   Auto-Advance：
      On <audio> ended event, React picks next song and repeats step 2
   
   Note: I use the browser’s built‑in fetch API to make all HTTP calls between React (port 3000) and Flask (port 5000).
   
## Author

Yanhui Shi (Susie Shi)  
[github.com](https://github.com/UOA-CS732-S1-2025/cs732-assignment-Susie682)  
Email: sshi191@aucklanduni.ac.nz



