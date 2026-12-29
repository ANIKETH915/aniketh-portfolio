/**
 * The long version of each project, shown on its Explore page.
 * `stack` says what each tool does in that project and `flow` follows one action through it.
 * Everything here was checked against the project's own source code.
 */
export const DETAILS = {
  virtual_bank: {
    tour: [
      [5,"You see the account and the amount once more. Nothing moves until you enter the PIN."],
      [7,"The receipt you get at the end. The other person sees the same payment in their history."],
    ],
    architecture: {
      nodes: ["Browser","Spring Boot","PostgreSQL"],
      caption: "The browser only sends the details. The server checks the PIN and the balance, and PostgreSQL saves both sides of the payment together.",
    },
    stack: [
      ["Java and Spring Boot", "The server. Every deposit, transfer and card setting is checked here, not in the browser."],
      ["Spring Security and JWT", "After you sign in, the browser gets a signed token and sends it with each request."],
      ["BCrypt", "Passwords and PINs are saved as hashes, so the real ones are never in the database."],
      ["PostgreSQL", "Holds accounts, balances and transactions. Both sides of a transfer are saved together or not at all."],
      ["Spring Data JPA and Hibernate", "Lets me work with Java classes instead of writing SQL for every simple query. It also locks accounts during a transfer."],
      ["HTML, CSS and JavaScript", "The pages. There is no framework here, only plain JavaScript calling the API."],
      ["Docker and Maven", "Maven builds the project. Docker packs it so the hosting runs the same thing I run."],
    ],
    flow: [
      {
        title: "Fill in the transfer",
        steps: [
          ["Recipient", "Enter the other person’s account number and the amount."],
          ["Review", "Check both before going ahead."],
          ["PIN", "Enter your four-digit transaction PIN."],
        ],
      },
      {
        title: "Move the money",
        steps: [
          ["Account checks", "The server checks the PIN, the balance and that the account isn’t frozen."],
          ["Transfer", "It locks both accounts, then takes from one and adds to the other in one go."],
          ["History", "Both people see it in their history."],
        ],
      },
    ],
  },
  tradeflow: {
    tour: [
      [0,"The order form is next to the chart, so you can see the price while you decide."],
      [3,"These orders are waiting for their price. The app checks them every time the price changes."],
    ],
    architecture: {
      nodes: ["React","Spring Boot","PostgreSQL"],
      caption: "The server makes up the prices and sends them to the browser over WebSocket. When a price reaches your limit, the server fills the order and saves the trade.",
    },
    stack: [
      ["Java and Spring Boot", "The server decides the price, the cash you have left and whether an order goes through."],
      ["BigDecimal", "Used for all money. double can’t store many decimals exactly, and small errors add up."],
      ["PostgreSQL and Flyway", "PostgreSQL keeps accounts, orders and price history. Flyway keeps the tables the same everywhere."],
      ["WebSocket", "Tells the page when prices change, so it doesn’t have to keep asking."],
      ["Spring Security and JWT", "Every order belongs to the person who signed in."],
      ["React and Tailwind CSS", "The list, the chart and the order form all have to change together when you pick a stock. React handles that."],
      ["Java Swing", "The first version. It still works offline and saves to files on the computer."],
    ],
    flow: [
      {
        title: "Place an order",
        steps: [
          ["Virtual cash", "Every account starts with ₹1,00,000."],
          ["Pick a stock", "Choose one of the five and look at its chart."],
          ["Order preview", "See what your cash and shares will be after the trade."],
        ],
      },
      {
        title: "Wait for the price",
        steps: [
          ["Order checks", "The server checks that you have enough cash or shares."],
          ["Price changes", "At each new price, it checks which waiting orders can go through."],
          ["Portfolio", "See how much you’re up or down on each stock."],
        ],
      },
    ],
  },
  grand_azure: {
    tour: [
      [3,"Each row is a room and each column is a day. An empty box means the room is free."],
      [6,"The same guest on the desktop app. Staff can add extras here and take a part payment."],
    ],
    architecture: {
      nodes: ["Web and desktop","Spring Boot","PostgreSQL"],
      caption: "Both apps use the same server, so the rules are the same in both. If two people book the last room together, the database takes only one.",
    },
    stack: [
      ["Java and Spring Boot", "One server for both apps. The rules for bookings and bills are written once."],
      ["PostgreSQL", "It can refuse two bookings for the same room and dates by itself. That is why I moved to it from MySQL."],
      ["Spring JDBC", "Bills and bookings need exact queries, so I write the SQL myself here."],
      ["Flyway", "Each change to the tables is a numbered file, so every copy of the database matches."],
      ["React", "The browser version: front desk, calendar, rooms, billing and reports."],
      ["Java Swing and FlatLaf", "The desktop version for the front desk. FlatLaf gives Swing a modern look."],
      ["Spring Security and JWT", "Staff and administrators see different pages. Prices, reports and refunds are only for administrators."],
    ],
    flow: [
      {
        title: "Book a room",
        steps: [
          ["Guest and dates", "Pick the guest and the dates."],
          ["Free rooms", "Only rooms that are free for the whole stay are shown."],
          ["Confirm", "The database checks once more that nobody else has those dates."],
        ],
      },
      {
        title: "During the stay",
        steps: [
          ["Check-in", "The room now shows as occupied in both apps."],
          ["Guest bill", "Room, extras and tax are on one bill. The guest can pay in parts."],
          ["Final invoice", "After it’s issued, nobody can change it."],
        ],
      },
    ],
  },
  game_forge: {
    tour: [
      [2,"This is Sky Courier. The round runs fully on your computer, so your internet speed doesn’t matter."],
      [8,"Rounds also count towards the daily challenges. The server adds the coins."],
    ],
    architecture: {
      nodes: ["Java desktop app","Spring Boot","MySQL"],
      caption: "The game runs on the player’s computer. After each round the server checks the score, then adds the coins and saves the history.",
    },
    stack: [
      ["Java Swing and Java2D", "The lobby and all five games are drawn in plain Java, without a game engine."],
      ["Spring Boot", "Sits between the game and the database. It decides how many coins a round is worth."],
      ["MySQL and Flyway", "MySQL keeps accounts, scores, coins and skins. Flyway creates and updates the tables."],
      ["Spring Data JPA and JDBC", "JPA for simple records, and JDBC where I want to write the query myself."],
      ["Spring Security and JWT", "Each player can open only their own profile and history."],
      ["Maven", "Builds the game and the server, and runs the tests, including the Forge Leap level solver."],
    ],
    flow: [
      {
        title: "Play a round",
        steps: [
          ["Game lobby", "Sign in and pick one of the five games."],
          ["The round", "Play it. Nothing is sent while you’re playing."],
          ["Result", "The app sends the score and how long you played."],
        ],
      },
      {
        title: "Get the coins",
        steps: [
          ["Score check", "The server checks if that score is possible in that time."],
          ["Rewards", "You get coins, XP and progress on your challenges."],
          ["No connection?", "The app keeps the round and sends it later."],
        ],
      },
    ],
  },
  digidine: {
    tour: [
      [1,"Check the items and the total here. Once you order, it goes straight to the waiter’s list."],
      [4,"The status changes by itself when the waiter updates it. No refresh needed."],
    ],
    architecture: {
      nodes: ["React","Express API","Firestore"],
      caption: "The API checks who is allowed to change an order. Firestore saves the change, and the student’s screen picks it up on its own.",
    },
    stack: [
      ["React", "Students, staff and admins each get their own pages in one app."],
      ["Node.js and Express", "The API. It checks who you are and what you’re allowed to change."],
      ["Firebase Firestore", "Stores the menu and orders. The page can listen to an order, so its status changes without a refresh."],
      ["Razorpay", "For paying online. Paying by cash also works."],
      ["Tailwind CSS", "The styling. Most people would order from a phone, so that size matters most."],
      ["Recharts and jsPDF", "Recharts draws the sales charts. jsPDF makes the bill as a PDF."],
    ],
    flow: [
      {
        title: "Order the food",
        steps: [
          ["Place an order", "The student picks items and places the order."],
          ["Goes to a waiter", "The server saves it and gives it to one of the staff."],
          ["Preparation", "They mark it as preparing, then ready."],
        ],
      },
      {
        title: "Pick it up",
        steps: [
          ["Live tracking", "The student sees each change on their phone."],
          ["Pickup", "Show the pickup code at the counter and take the food."],
          ["Sales summary", "The admin sees the day’s orders and total sales."],
        ],
      },
    ],
  },
  car_insurance: {
    tour: [
      [2,"A driver with a high score. Past claims and traffic points push it up."],
      [3,"The claim check. It’s only an estimate, and a person still has to decide."],
    ],
    architecture: {
      nodes: ["React","Node.js","Python model"],
      caption: "Node.js handles sign-in and company data. For a claim, it passes the details to Python, gets the answer back and saves it in MongoDB.",
    },
    stack: [
      ["Python, Scikit-learn and XGBoost", "Used to train the claim model on past claims."],
      ["SMOTE", "Some results were rare in the data. SMOTE adds examples of them so the model doesn’t ignore them."],
      ["Node.js and Express", "The API for sign-in, companies and history. For a claim check it runs a Python script and reads the answer."],
      ["MongoDB", "Stores companies, employees and every saved prediction."],
      ["React and Recharts", "The forms, the three dashboards and the charts."],
      ["PDFKit", "Turns a result into a report you can download."],
    ],
    flow: [
      {
        title: "Check a driver",
        steps: [
          ["Company sign-in", "The employee signs in under their company."],
          ["Driver profile", "Enter the driver and vehicle details."],
          ["Risk score", "Fixed rules add up things like age, past claims and traffic points."],
        ],
      },
      {
        title: "Check a claim",
        steps: [
          ["Claim details", "Enter what happened in the accident."],
          ["Model estimate", "The trained model says if the claim is likely to be approved."],
          ["Report", "The result is saved, and you can download it as a PDF."],
        ],
      },
    ],
  },
  ocuvision: {
    tour: [
      [0,"The home page. Sign in from here to upload a photo."],
      [2,"The three steps, from upload to result. This screenshot was taken before the model was trained."],
    ],
    architecture: {
      nodes: ["React","Flask","PyTorch"],
      caption: "Flask crops and resizes the photo and gives it to the model. MongoDB keeps the history and ReportLab makes the PDF.",
    },
    stack: [
      ["PyTorch", "Runs the model I trained, a ConvNeXt-Small. I trained it on Google Colab."],
      ["Flask", "A small Python API. The model is in Python, so the API is too."],
      ["MongoDB", "Keeps accounts and past uploads."],
      ["React and Tailwind CSS", "The pages for uploading, history and results."],
      ["ReportLab", "Creates the PDF report."],
    ],
    flow: [
      {
        title: "Upload a photo",
        steps: [
          ["Photo upload", "Sign in and choose a JPG or PNG photo of the retina."],
          ["Crop", "The app cuts away the black border around the eye."],
          ["Resize", "The photo is made 512 × 512, the size the model was trained on."],
        ],
      },
      {
        title: "Read the result",
        steps: [
          ["Grade", "You get a grade from 0 (none) to 4 (most serious) and the score for each. It’s not a diagnosis."],
          ["Report", "The result stays in your history, and you can download it as a PDF."],
        ],
      },
    ],
  },
  agrove: {
    tour: [
      [1,"Every day’s work is listed here, so you can check what was done and when."],
      [0,"The advice page for crops."],
    ],
    architecture: {
      nodes: ["Dashboard","Activity log","Crop advice"],
      caption: "These are pages of one React app. React Router moves between them without a reload.",
    },
    stack: [
      ["React", "Builds the pages: dashboard, activities, advice and profile."],
      ["React Router", "Moves between those pages without reloading."],
      ["Tailwind CSS", "The layout and styling of the pages."],
    ],
    flow: [
      {
        title: "Write down the work",
        steps: [
          ["Farm dashboard", "Sign in and you land on the dashboard."],
          ["Daily activity", "Add what was done on the farm that day."],
        ],
      },
      {
        title: "Look back later",
        steps: [
          ["Crop advice", "Read the advice for your crop."],
          ["Past records", "Check old entries before planning new work."],
        ],
      },
    ],
  },
  grade_tracker: {
    tour: [
      [1,"The sheet is shown before it’s saved, so a wrong entry can be caught here."],
      [2,"Students in order of marks. The pass rate and grades are on the dashboard."],
    ],
    architecture: {
      nodes: ["Vaadin pages","Spring Boot","PostgreSQL"],
      caption: "It’s Java from the page down to the database. Online it uses PostgreSQL, and on my laptop it uses H2.",
    },
    stack: [
      ["Java and Spring Boot", "Runs the whole app and does the grade calculations."],
      ["Vaadin", "Lets me build web pages in Java, so I didn’t need a separate JavaScript frontend."],
      ["PostgreSQL", "Stores the data online. On my own computer it runs on H2, which needs no setup."],
      ["Apache POI", "Reads and writes Excel files."],
      ["BCrypt", "Stores teachers’ passwords as hashes."],
      ["Docker", "Packs the app so it runs the same on the hosting."],
    ],
    flow: [
      {
        title: "Add the class",
        steps: [
          ["Teacher account", "Each teacher signs in to their own account."],
          ["Student list", "Add students one by one, or import a CSV or Excel file."],
          ["Import preview", "Look through the rows before saving."],
        ],
      },
      {
        title: "See the result",
        steps: [
          ["Grade calculation", "Marks are turned into percentages and grades."],
          ["Class overview", "See the pass rate, how many got each grade, and the top students."],
          ["Export", "Filter the list and export only those rows."],
        ],
      },
    ],
  },
  academic_ai: {
    tour: [
      [0,"Each subject is kept separate, so an answer only uses the papers and notes of that subject."],
      [2,"Questions that came in more than one year, even when the wording changed."],
    ],
    architecture: {
      nodes: ["PDFs + OCR","Embeddings","ChromaDB"],
      caption: "It reads the text from each paper, with OCR for scans. Each question becomes a set of numbers, and close numbers mean similar questions.",
    },
    stack: [
      ["Python and FastAPI", "The PDF and language tools I needed are in Python. FastAPI puts them behind an API."],
      ["Tesseract OCR", "Reads scanned papers, where the text is only a picture."],
      ["Sentence Transformers", "Turns a question into numbers that hold its meaning, so reworded questions still match."],
      ["ChromaDB", "Stores those numbers and finds the closest ones quickly."],
      ["Answers from the text itself", "The answer is put together from the passages it found, so it only says what’s in your papers. No language model writes it."],
      ["React", "The pages for uploading, asking and seeing repeated questions."],
    ],
    flow: [
      {
        title: "Add the papers",
        steps: [
          ["Subject", "Make one for each subject."],
          ["Course material", "Upload old papers and your notes."],
          ["Question extraction", "It picks out each question from the paper."],
        ],
      },
      {
        title: "Plan revision",
        steps: [
          ["Compare papers", "See which questions came in more than one year."],
          ["What to study first", "Topics that come often are at the top."],
          ["Ask a question", "The answer shows which paper or page it came from."],
        ],
      },
    ],
  },
};
