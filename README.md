[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/2WEVFWWf)

Weclome to Melodyhub! 
There are some steps for you to run this demo:

1. Download the code:
   git clone https://github.com/UOA-CS732-S1-2025/cs732-assignment-Susie682.git YourProjectName

2. Inter the root directory of the project:
   cd cs732-assignment-Susie682/melodyhub

3. Install some program:
   If your machine has never run a Python project before, and when you download my code and open it in VS Code, you should do the following to get up and running:

   3.1 Install the Python interpreter
   Download and install Python (e.g. 3.13) from https://www.python.org/.
   After installation, verify by running python --version (or python3 --version) in a terminal.

   3.2 Install the Python extension in VS Code
   Open VS Code, go to the Extensions pane, and install “Python” (by Microsoft).

   This extension provides syntax highlighting, IntelliSense (autocomplete), debugging support, 		linting (e.g. Pylint), and formatting (e.g. Black, autopep8).
   Optionally, install “Pylance” for even better type checking and completions.

   3.3 Select your Python interpreter in VS Code

   Press Ctrl+Shift+P (on Windows) or Command+Shift+P (on Mac) to open the Command Palette.

   Choose “Python: Select Interpreter” and pick the Python you just installed.

   3.4 Create and activate a virtual environment
   In your project’s root directory (cd cs732-assignment-Susie682/melodyhub), run:
   # macOS / Linux
   python3 -m venv .venv
   source .venv/bin/activate

   # Windows (PowerShell)
   python -m venv .venv
   .\.venv\Scripts\Activate.ps1

   
   3.5 Install project dependencies
   
   In your project’s root directory (cd cs732-assignment-Susie682/melodyhub), run:
   npm install
   
   In your project’s backend directory (cd cs732-assignment-Susie682/melodyhub/backend), run:
   pip install -r requirements.txt
   requirements.txt include the version information of Flask and Werzeug, which are the core library in the Python ecosystem for building web applications. Their relationship is that Flask is a “micro‑framework,” while Werkzeug is the WSGI toolkit on which Flask depends under the hood.
   
   3.6 Start both the frontend and backend simultaneously
   As in my launch.json of root directory， I add this command：

    "scripts": {
              "dev": "concurrently \"cd backend && python app.py\" \"cd frontend && npm run dev\""
       },
   
   you can in the root directory (cd cs732-assignment-Susie682/melodyhub), install concurrently:
   npm install --save-dev concurrently

   So, you can input the command below, and you can run frontend and backend application simultaneously:
   npm run dev

   



   