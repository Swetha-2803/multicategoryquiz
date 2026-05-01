// Massive Question Bank for TechQuiz Pro
const techDomains = {
    HTML: [
        { question: "What does HTML stand for?", options: ["Hyper Text Preprocessor", "Hyper Text Markup Language", "Hyper Text Multiple Language", "Hyper Tool Multi Language"], correct: 1 },
        { question: "Which HTML tag is used to define an internal style sheet?", options: ["<css>", "<script>", "<style>", "<link>"], correct: 2 },
        { question: "Which attribute provides alternate text for an image?", options: ["title", "alt", "src", "href"], correct: 1 },
        { question: "What is the correct HTML element for inserting a line break?", options: ["<break>", "<lb>", "<br>", "<hr>"], correct: 2 },
        { question: "Which HTML tag makes text bold?", options: ["<b>", "<strong>", "Both <b> and <strong>", "<bold>"], correct: 2 },
        { question: "What is the correct HTML for adding a background color?", options: ["<body bg='yellow'>", "<background>yellow</background>", "<body style='background-color:yellow;'>", "<body color='yellow'>"], correct: 2 },
        { question: "Choose the correct HTML element for the largest heading:", options: ["<heading>", "<h6>", "<head>", "<h1>"], correct: 3 },
        { question: "What is the correct HTML for creating a hyperlink?", options: ["<a url='http://www.w3schools.com'>W3Schools.com</a>", "<a href='http://www.w3schools.com'>W3Schools</a>", "<a>http://www.w3schools.com</a>", "<link href='http://www.w3schools.com'>"], correct: 1 },
        { question: "How can you make a numbered list?", options: ["<ol>", "<ul>", "<dl>", "<list>"], correct: 0 },
        { question: "How can you make a bulleted list?", options: ["<ol>", "<list>", "<ul>", "<dl>"], correct: 2 },
        { question: "Which HTML element defines the title of a document?", options: ["<title>", "<meta>", "<head>", "<h1>"], correct: 0 }
    ],
    CSS: [
        { question: "What does CSS stand for?", options: ["Cascading Style Sheets", "Colorful Style Sheets", "Computer Style Sheets", "Creative Style Sheets"], correct: 0 },
        { question: "Which property is used to change the background color?", options: ["bgcolor", "color", "background-color", "bg-color"], correct: 2 },
        { question: "How do you select an element with id 'demo'?", options: [".demo", "#demo", "demo", "*demo"], correct: 1 },
        { question: "Which CSS property controls the text size?", options: ["font-size", "text-style", "text-size", "font-weight"], correct: 0 },
        { question: "How do you display hyperlinks without an underline?", options: ["a {text-decoration:none;}", "a {underline:none;}", "a {text-decoration:no-underline;}", "a {decoration:no-underline;}"], correct: 0 },
        { question: "How do you select elements with class name 'test'?", options: ["#test", "*test", ".test", "test"], correct: 2 },
        { question: "What is the default value of the position property?", options: ["relative", "fixed", "absolute", "static"], correct: 3 },
        { question: "Which property is used to change the font of an element?", options: ["font-family", "font-weight", "font-style", "font-variant"], correct: 0 },
        { question: "How do you make the text bold in CSS?", options: ["font-weight:bold;", "style:bold;", "font:bold;", "text-weight:bold;"], correct: 0 },
        { question: "Which property is used to add space inside an element's border?", options: ["padding", "margin", "spacing", "border-spacing"], correct: 0 }
    ],
    JavaScript: [
        { question: "Inside which HTML element do we put the JavaScript?", options: ["<javascript>", "<js>", "<scripting>", "<script>"], correct: 3 },
        { question: "How do you write 'Hello World' in an alert box?", options: ["msgBox('Hello World');", "alertBox('Hello World');", "msg('Hello World');", "alert('Hello World');"], correct: 3 },
        { question: "How do you create a function in JavaScript?", options: ["function = myFunction()", "function myFunction()", "function:myFunction()", "def myFunction()"], correct: 1 },
        { question: "How to write an IF statement in JavaScript?", options: ["if i = 5", "if (i == 5)", "if i == 5 then", "if i = 5 then"], correct: 1 },
        { question: "Which event occurs when the user clicks on an HTML element?", options: ["onmouseover", "onchange", "onclick", "onmouseclick"], correct: 2 },
        { question: "How does a FOR loop start?", options: ["for (i <= 5; i++)", "for (i = 0; i <= 5; i++)", "for (i = 0; i <= 5)", "for i = 1 to 5"], correct: 1 },
        { question: "How can you add a comment in a JavaScript?", options: ["'This is a comment", "<!--This is a comment-->", "//This is a comment", "*This is a comment*"], correct: 2 },
        { question: "What is the correct way to write a JavaScript array?", options: ["var colors = (1:'red', 2:'green', 3:'blue')", "var colors = 1 = ('red'), 2 = ('green'), 3 = ('blue')", "var colors = ['red', 'green', 'blue']", "var colors = 'red', 'green', 'blue'"], correct: 2 },
        { question: "How do you round the number 7.25, to the nearest integer?", options: ["Math.rnd(7.25)", "Math.round(7.25)", "round(7.25)", "rnd(7.25)"], correct: 1 },
        { question: "Which operator is used to assign a value to a variable?", options: ["*", "-", "=", "x"], correct: 2 }
    ],
    Python: [
        { question: "What is the correct file extension for Python files?", options: [".pyt", ".py", ".pt", ".python"], correct: 1 },
        { question: "How do you output 'Hello World' in Python?", options: ["p('Hello World')", "echo('Hello World')", "echo 'Hello World'", "print('Hello World')"], correct: 3 },
        { question: "How do you create a variable with the numeric value 5?", options: ["x = 5", "x = int(5)", "Both are correct", "None of the above"], correct: 2 },
        { question: "What is the correct syntax to output the type of a variable?", options: ["print(typeof(x))", "print(type(x))", "print(typeof x)", "print(typeOf(x))"], correct: 1 },
        { question: "Which collection is ordered, changeable, and allows duplicate members?", options: ["Set", "Dictionary", "List", "Tuple"], correct: 2 },
        { question: "How do you insert COMMENTS in Python code?", options: ["/*This is a comment*/", "//This is a comment", "#This is a comment", "--This is a comment"], correct: 2 },
        { question: "What is the correct way to create a function in Python?", options: ["function myfunction():", "create myfunction():", "def myfunction():", "def myfunction:"], correct: 2 },
        { question: "Which method can be used to remove any whitespace from both the beginning and the end of a string?", options: ["strip()", "trim()", "len()", "ptrim()"], correct: 0 },
        { question: "Which operator is used to multiply numbers?", options: ["%", "#", "*", "x"], correct: 2 },
        { question: "What is the result of 3 ** 2 in Python?", options: ["6", "9", "32", "5"], correct: 1 }
    ],
    C: [
        { question: "Who is the father of C language?", options: ["Steve Jobs", "James Gosling", "Dennis Ritchie", "Rasmus Lerdorf"], correct: 2 },
        { question: "Which of the following is not a valid C variable name?", options: ["int number;", "float rate;", "int variable_count;", "int $main;"], correct: 3 },
        { question: "All keywords in C are in ____", options: ["LowerCase letters", "UpperCase letters", "CamelCase letters", "None of the mentioned"], correct: 0 },
        { question: "Which is valid C expression?", options: ["int my_num = 100,000;", "int my_num = 100000;", "int my num = 1000;", "int $my_num = 10000;"], correct: 1 },
        { question: "What is short int in C programming?", options: ["The basic data type of C", "Qualifier", "Short is the qualifier and int is the basic data type", "All of the mentioned"], correct: 2 },
        { question: "Which keyword is used to prevent any changes in the variable within a C program?", options: ["immutable", "mutable", "const", "volatile"], correct: 2 },
        { question: "What is the size of an int data type in C?", options: ["2 Bytes", "4 Bytes", "Depends on the system/compiler", "8 Bytes"], correct: 2 },
        { question: "What is the format specifier for a float?", options: ["%d", "%c", "%f", "%s"], correct: 2 },
        { question: "Which of the following loops is guaranteed to execute at least once?", options: ["for", "while", "do-while", "None of the above"], correct: 2 },
        { question: "What does the 'break' statement do?", options: ["Exits the program", "Exits the current loop or switch", "Skips the current iteration", "Pauses execution"], correct: 1 }
    ],
    Java: [
        { question: "Who invented Java?", options: ["Dennis Ritchie", "James Gosling", "Guido van Rossum", "Bjarne Stroustrup"], correct: 1 },
        { question: "Which statement is true about Java?", options: ["Java is a sequence-dependent programming language", "Java is a code dependent programming language", "Java is a platform-dependent programming language", "Java is a platform-independent programming language"], correct: 3 },
        { question: "Which component is used to compile, debug and execute the java programs?", options: ["JRE", "JIT", "JDK", "JVM"], correct: 2 },
        { question: "Which one of the following is not a Java feature?", options: ["Object-oriented", "Use of pointers", "Portable", "Dynamic and Extensible"], correct: 1 },
        { question: "What is the extension of a compiled java class?", options: [".txt", ".js", ".class", ".java"], correct: 2 },
        { question: "Which of these cannot be used for a variable name in Java?", options: ["identifier & keyword", "identifier", "keyword", "none of the mentioned"], correct: 2 },
        { question: "What is the entry point of a Java program?", options: ["main()", "start()", "init()", "run()"], correct: 0 },
        { question: "Which keyword is used for inheritance in Java?", options: ["implements", "extends", "inherits", "super"], correct: 1 },
        { question: "What is a correct syntax to output 'Hello World' in Java?", options: ["echo('Hello World');", "System.out.println('Hello World');", "print('Hello World');", "Console.WriteLine('Hello World');"], correct: 1 },
        { question: "Which data type is used to create a variable that should store text?", options: ["myString", "string", "String", "Txt"], correct: 2 }
    ],
    AI: [
        { question: "What does AI stand for?", options: ["Artistic Intelligence", "Artificial Intelligence", "Automated Intelligence", "Advanced Intelligence"], correct: 1 },
        { question: "Who is known as the father of AI?", options: ["Alan Turing", "John McCarthy", "Geoffrey Hinton", "Elon Musk"], correct: 1 },
        { question: "What is Machine Learning?", options: ["A type of AI that allows software to become more accurate at predicting outcomes", "A robot learning to walk", "Writing if-else statements", "A cloud computing service"], correct: 0 },
        { question: "Which of the following is a subset of Machine Learning?", options: ["Cloud Computing", "Cybersecurity", "Deep Learning", "Web Development"], correct: 2 },
        { question: "What does NLP stand for in AI?", options: ["Natural Language Processing", "Neural Logic Protocol", "Network Learning Program", "Natural Learning Process"], correct: 0 },
        { question: "Which algorithm is commonly used for classification tasks?", options: ["K-Means Clustering", "Linear Regression", "Decision Trees", "Apriori"], correct: 2 },
        { question: "What is a Neural Network modeled after?", options: ["The human brain", "A computer processor", "A decision tree", "A genetic sequence"], correct: 0 },
        { question: "What is the Turing Test used for?", options: ["To test computer hardware", "To determine if a machine can exhibit human-like intelligence", "To measure internet speed", "To test software bugs"], correct: 1 },
        { question: "Which company created ChatGPT?", options: ["Google", "Microsoft", "OpenAI", "Meta"], correct: 2 },
        { question: "What does AGI stand for?", options: ["Artificial General Intelligence", "Automated Generated Intelligence", "Advanced Graphical Interface", "None of the above"], correct: 0 }
    ],
    Cloud: [
        { question: "What is Cloud Computing?", options: ["Computing using weather satellites", "Delivering computing services over the internet", "A type of physical hard drive", "A local area network"], correct: 1 },
        { question: "Which of the following is NOT a primary cloud service model?", options: ["IaaS", "PaaS", "SaaS", "DaaS (Desktop as a Service - but not primary)"], correct: 3 }, // Note: standard 3 are IaaS, PaaS, SaaS
        { question: "What does SaaS stand for?", options: ["Software as a Service", "System as a Service", "Storage as a Service", "Security as a Service"], correct: 0 },
        { question: "Which is the largest cloud provider by market share (as of recent years)?", options: ["Google Cloud", "Microsoft Azure", "Amazon Web Services (AWS)", "IBM Cloud"], correct: 2 },
        { question: "What is an advantage of cloud computing?", options: ["High upfront hardware costs", "Scalability and flexibility", "No internet connection required", "Fixed, limited storage"], correct: 1 },
        { question: "Which AWS service is used for object storage?", options: ["EC2", "RDS", "S3", "Lambda"], correct: 2 },
        { question: "What does IaaS stand for?", options: ["Internet as a Service", "Infrastructure as a Service", "Information as a Service", "Integration as a Service"], correct: 1 },
        { question: "What is a 'Public Cloud'?", options: ["Cloud infrastructure owned by a single organization", "Cloud infrastructure shared among multiple organizations over the public internet", "A cloud computing environment dedicated to government agencies", "None of the above"], correct: 1 },
        { question: "Which Microsoft product provides cloud computing services?", options: ["Office 365", "Windows 11", "Azure", "Hyper-V"], correct: 2 },
        { question: "What is 'Serverless Computing'?", options: ["Computing without physical servers anywhere", "A model where the cloud provider dynamically manages the allocation of machine resources", "Using only mobile devices", "A local network setup"], correct: 1 }
    ],
    GeneralIT: [
        { question: "What does HTTP stand for?", options: ["HyperText Transfer Protocol", "HyperText Transmission Protocol", "Hyper Transfer Text Protocol", "Hyper Tool Transfer Protocol"], correct: 0 },
        { question: "What is an IP address?", options: ["Internet Provider address", "A unique string of numbers separated by periods that identifies each computer using the IP to communicate over a network", "Internal Protocol address", "Internet Port"], correct: 1 },
        { question: "What does DNS stand for?", options: ["Domain Name System", "Data Network Service", "Digital Name Server", "Domain Network System"], correct: 0 },
        { question: "What is the main function of a router?", options: ["To store files", "To connect networks and forward data packets between them", "To display webpages", "To protect against viruses"], correct: 1 },
        { question: "What does RAM stand for?", options: ["Read Access Memory", "Random Access Memory", "Run Access Memory", "Random Action Memory"], correct: 1 },
        { question: "Which protocol is used to send emails?", options: ["FTP", "HTTP", "SMTP", "SSH"], correct: 2 },
        { question: "What is a Firewall?", options: ["A physical wall in a data center", "A network security system that monitors and controls incoming and outgoing network traffic", "A program to burn CDs", "A type of virus"], correct: 1 },
        { question: "What does VPN stand for?", options: ["Virtual Private Network", "Visual Processing Node", "Virtual Public Network", "Verified Private Network"], correct: 0 },
        { question: "Which is a version control system?", options: ["Docker", "Git", "Jenkins", "Ansible"], correct: 1 },
        { question: "What is 'Phishing'?", options: ["A sport", "A cybersecurity attack where the attacker masquerades as a trusted entity to dupe a victim", "A networking protocol", "A type of database"], correct: 1 }
    ]
};

const industryDomains = {
    TCS: [
        { question: "What does TCS stand for?", options: ["Tata Computer Services", "Tata Consultancy Services", "Tata Communication Systems", "Tech Consultancy Services"], correct: 1 },
        { question: "In which year was TCS founded?", options: ["1968", "1980", "1995", "2000"], correct: 0 },
        { question: "Who is the current CEO of TCS (as of 2024)?", options: ["Natarajan Chandrasekaran", "Rajesh Gopinathan", "K. Krithivasan", "Salil Parekh"], correct: 2 },
        { question: "TCS is a subsidiary of which group?", options: ["Reliance Group", "Adani Group", "Tata Group", "Mahindra Group"], correct: 2 },
        { question: "What is TCS's flagship digital platform?", options: ["TCS BaNCS", "TCS ION", "Both", "None"], correct: 2 }
    ],
    Infosys: [
        { question: "Who is the founder of Infosys?", options: ["N.R. Narayana Murthy", "Azim Premji", "Shiv Nadar", "Ratan Tata"], correct: 0 },
        { question: "Where is the headquarters of Infosys located?", options: ["Mumbai", "Bengaluru", "Hyderabad", "Pune"], correct: 1 },
        { question: "In which year was Infosys founded?", options: ["1975", "1981", "1990", "1999"], correct: 1 },
        { question: "Who is the current CEO of Infosys (as of 2024)?", options: ["Salil Parekh", "Vishal Sikka", "Nandan Nilekani", "Kris Gopalakrishnan"], correct: 0 },
        { question: "Which core banking product is developed by Infosys?", options: ["BaNCS", "Finacle", "Flexcube", "SAP"], correct: 1 }
    ],
    Google: [
        { question: "Who founded Google?", options: ["Steve Jobs & Steve Wozniak", "Bill Gates & Paul Allen", "Larry Page & Sergey Brin", "Mark Zuckerberg"], correct: 2 },
        { question: "What was Google's original name?", options: ["BackRub", "Googol", "SearchIt", "FindFast"], correct: 0 },
        { question: "Who is the CEO of Google (Alphabet Inc.)?", options: ["Sundar Pichai", "Satya Nadella", "Tim Cook", "Andy Jassy"], correct: 0 },
        { question: "What is Google's mobile operating system?", options: ["iOS", "Windows Mobile", "Android", "Symbian"], correct: 2 },
        { question: "What is the name of Google's AI chatbot?", options: ["Cortana", "Siri", "Alexa", "Gemini (formerly Bard)"], correct: 3 }
    ],
    Amazon: [
        { question: "Who founded Amazon?", options: ["Elon Musk", "Jeff Bezos", "Bill Gates", "Warren Buffett"], correct: 1 },
        { question: "What does AWS stand for?", options: ["Amazon Web Services", "Amazon World Sales", "Amazon Web Store", "Amazon Wide Systems"], correct: 0 },
        { question: "Who is the current CEO of Amazon (post-Jeff Bezos)?", options: ["Andy Jassy", "Tim Cook", "Satya Nadella", "Sundar Pichai"], correct: 0 },
        { question: "In what year was Amazon founded?", options: ["1990", "1994", "1998", "2001"], correct: 1 },
        { question: "What is the name of Amazon's virtual assistant?", options: ["Siri", "Google Assistant", "Alexa", "Cortana"], correct: 2 }
    ],
    Microsoft: [
        { question: "Who founded Microsoft?", options: ["Bill Gates & Paul Allen", "Steve Jobs", "Larry Page", "Mark Zuckerberg"], correct: 0 },
        { question: "What is the name of Microsoft's Cloud platform?", options: ["AWS", "Google Cloud", "Azure", "IBM Cloud"], correct: 2 },
        { question: "Who is the CEO of Microsoft?", options: ["Sundar Pichai", "Satya Nadella", "Steve Ballmer", "Bill Gates"], correct: 1 },
        { question: "Which operating system is developed by Microsoft?", options: ["Linux", "macOS", "Windows", "Unix"], correct: 2 },
        { question: "Microsoft acquired which professional networking platform?", options: ["Facebook", "Twitter", "LinkedIn", "Instagram"], correct: 2 }
    ]
};

const aptitudeDomains = {
    Quants: [
        { question: "If the cost of 5 apples is Rs. 50, what is the cost of 12 apples?", options: ["120", "100", "150", "130"], correct: 0 },
        { question: "What is 20% of 1500?", options: ["300", "200", "400", "350"], correct: 0 },
        { question: "A train running at a speed of 60 km/hr crosses a pole in 9 seconds. What is the length of the train?", options: ["120 metres", "180 metres", "324 metres", "150 metres"], correct: 3 },
        { question: "The average of first 50 natural numbers is?", options: ["25.30", "25.5", "25.00", "12.25"], correct: 1 },
        { question: "What is the next number in the series: 2, 5, 10, 17, 26, ...?", options: ["37", "35", "39", "41"], correct: 0 }
    ],
    Logical: [
        { question: "If 'A' is the brother of 'B', and 'C' is the father of 'A', how is 'B' related to 'C'?", options: ["Son", "Daughter", "Child", "Cannot be determined"], correct: 3 },
        { question: "SCD, TEF, UGH, ____, WKL", options: ["CMN", "UJI", "VIJ", "IJT"], correct: 2 },
        { question: "Find the odd one out: 3, 5, 11, 14, 17, 21", options: ["21", "17", "14", "3"], correct: 2 },
        { question: "Look at this series: 7, 10, 8, 11, 9, 12, ... What number should come next?", options: ["7", "10", "12", "13"], correct: 1 },
        { question: "Which word does NOT belong with the others?", options: ["Index", "Glossary", "Chapter", "Book"], correct: 3 }
    ]
};

const verbalDomains = {
    Grammar: [
        { question: "Choose the correct sentence:", options: ["He don't like apples.", "He doesn't likes apples.", "He doesn't like apples.", "He don't likes apples."], correct: 2 },
        { question: "Complete the sentence: 'I am looking forward to ____ you.'", options: ["meet", "meeting", "have met", "met"], correct: 1 },
        { question: "What is the past participle of the verb 'Go'?", options: ["Goes", "Went", "Gone", "Going"], correct: 2 },
        { question: "Neither of the boys ____ returned.", options: ["have", "has", "are", "were"], correct: 1 },
        { question: "She is good ____ playing the piano.", options: ["in", "on", "at", "with"], correct: 2 },
        { question: "I have been living here ____ 2015.", options: ["from", "since", "for", "in"], correct: 1 },
        { question: "Choose the correctly spelt word:", options: ["Accomodation", "Accommodation", "Acommodation", "Accomodation"], correct: 1 }
    ],
    Synonyms: [
        { question: "Select the synonym for 'Lucid':", options: ["Confusing", "Clear", "Dark", "Heavy"], correct: 1 },
        { question: "Select the synonym for 'Abundant':", options: ["Scarce", "Plentiful", "Rare", "Limited"], correct: 1 },
        { question: "Select the synonym for 'Candid':", options: ["Deceitful", "Frank", "Secretive", "Shy"], correct: 1 },
        { question: "Select the synonym for 'Diligent':", options: ["Lazy", "Careless", "Hardworking", "Slow"], correct: 2 },
        { question: "Select the synonym for 'Obsolete':", options: ["Modern", "Outdated", "New", "Current"], correct: 1 }
    ],
    Antonyms: [
        { question: "Select the antonym for 'Expand':", options: ["Contract", "Grow", "Increase", "Swollen"], correct: 0 },
        { question: "Select the antonym for 'Optimistic':", options: ["Hopeful", "Pessimistic", "Joyful", "Cheerful"], correct: 1 },
        { question: "Select the antonym for 'Transparent':", options: ["Clear", "Opaque", "Translucent", "Visible"], correct: 1 },
        { question: "Select the antonym for 'Barren':", options: ["Fertile", "Empty", "Dry", "Desert"], correct: 0 },
        { question: "Select the antonym for 'Virtue':", options: ["Goodness", "Vice", "Honesty", "Truth"], correct: 1 }
    ]
};

const hrDomains = {
    InterviewPrep: [
        { question: "What is the BEST way to answer 'Tell me about yourself'?", options: ["Talk about your childhood", "Briefly outline your professional journey and key skills", "List all your hobbies", "Read your entire resume line by line"], correct: 1 },
        { question: "When asked about a weakness, you should:", options: ["Say you have no weaknesses", "Mention a weakness and explain how you are working to improve it", "Say your weakness is working too hard", "Refuse to answer"], correct: 1 },
        { question: "Why do companies ask 'Why do you want to work here?'", options: ["To see if you researched the company", "To see if you just want any job", "To check your English", "They don't know why they are hiring"], correct: 0 },
        { question: "If you don't know the answer to a technical question in an interview, you should:", options: ["Guess blindly", "Argue with the interviewer", "Admit you don't know but explain how you would find the answer", "Remain completely silent"], correct: 2 },
        { question: "What is a 'Notice Period'?", options: ["Time to notice your colleagues", "The time between resignation and your last working day", "A warning period for bad behavior", "Time given to read the offer letter"], correct: 1 },
        { question: "How should you dress for a formal IT interview?", options: ["T-shirt and shorts", "Business Professional / Formals", "Party wear", "Whatever is comfortable"], correct: 1 },
        { question: "At the end of an interview, if they ask 'Do you have any questions for us?', you should:", options: ["Say no", "Ask about lunch breaks", "Ask a thoughtful question about the role or company culture", "Ask how much vacation time you get immediately"], correct: 2 }
    ],
    Behavioral: [
        { question: "If a team member is not doing their part of the project, what should you do first?", options: ["Complain to the manager immediately", "Do their work for them", "Talk to the team member privately to understand the issue", "Ignore the problem"], correct: 2 },
        { question: "How do you handle a tight deadline?", options: ["Panic and rush", "Prioritize tasks, manage time, and stay focused", "Ask for an extension immediately", "Quit the project"], correct: 1 },
        { question: "If you disagree with your manager's decision, you should:", options: ["Argue in front of everyone", "Accept it without saying anything ever", "Express your concerns politely and privately with facts", "Gossip with colleagues about it"], correct: 2 },
        { question: "Describe a time you failed. The interviewer is looking for:", options: ["A story where you blame others", "A lie saying you never fail", "Ownership of the mistake and what you learned from it", "A tragic personal story"], correct: 2 }
    ]
};

const categoryIcons = {
    HTML: "🌐", CSS: "🎨", JavaScript: "⚡", Python: "🐍",
    C: "©️", Java: "☕", AI: "🤖", Cloud: "☁️", GeneralIT: "🖥️",
    TCS: "🏢", Infosys: "🏢", Google: "🔍", Amazon: "📦", Microsoft: "🪟",
    Quants: "🔢", Logical: "🧩", Grammar: "📝", Synonyms: "📖", Antonyms: "🔄", 
    InterviewPrep: "👔", Behavioral: "🧠"
};
