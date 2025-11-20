export const questions = [
    {
        q: "Which part of a website does the browser actually render from an HTML file?",
        options: [
            "The DOM generated from HTML",
            "The raw HTML source code",
            "The server’s HTML template",
            "The CSS object model only"
        ],
        answer: 0
    },
    {
        q: "Which tag correctly links an external CSS file in modern HTML?",
        options: [
            "<link rel='stylesheet' href='style.css'>",
            "<script src='style.css'>",
            "<css link='style.css'>",
            "<stylesheet src='style.css'>"
        ],
        answer: 0
    },
    {
        q: "Which CSS rule has the highest specificity?",
        options: [
            ".container .title",
            "#main-title",
            "h1",
            "*"
        ],
        answer: 1
    },
    {
        q: "What will `document.querySelector('#box')` return if no element is found?",
        options: [
            "undefined",
            "null",
            "false",
            "An empty object"
        ],
        answer: 1
    },
    {
        q: "Which one is NOT a primitive data type in JavaScript?",
        options: ["String", "Boolean", "Object", "Symbol"],
        answer: 2
    },
    {
        q: "Which variable declaration prevents both reassigning AND redeclaring?",
        options: ["let", "const", "var", "static"],
        answer: 1
    },
    {
        q: "What is the output of JSON.parse('{\"num\": 10}')?",
        options: [
            "{ num: 10 }",
            "{ 'num': '10' }",
            "{ num: '10' }",
            "An object with a number value"
        ],
        answer: 3
    },
    {
        q: "What does the DOM represent internally?",
        options: [
            "A tree structure representation of the page",
            "A compiled HTML document",
            "A list of accessible CSS rules",
            "The server-side rendering output"
        ],
        answer: 0
    },
    {
        q: "Which hook causes a re-render when its value changes?",
        options: ["useMemo", "useRef", "useState", "useCallback"],
        answer: 2
    },
    {
        q: "When does useEffect run with an empty dependency array?",
        options: [
            "After every render",
            "Only once after initial render",
            "Before the component renders",
            "Only when a state updates"
        ],
        answer: 1
    },
    {
        q: "React is built around which programming paradigm?",
        options: ["Functional programming", "Procedural programming", "OOP only", "Low-level rendering"],
        answer: 0
    },
    {
        q: "Tailwind is considered a utility-first framework because:",
        options: [
            "It has pre-built components",
            "It uses small reusable classes",
            "It auto-generates animations",
            "It compiles into React components"
        ],
        answer: 1
    },
    {
        q: "What does npm primarily do?",
        options: [
            "Manages packages and dependencies",
            "Executes Node apps",
            "Optimizes React code",
            "Creates virtual servers"
        ],
        answer: 0
    },
    {
        q: "Which comparison avoids type coercion entirely?",
        options: ["==", "!=", "===", "=>"],
        answer: 2
    },
    {
        q: "What happens if React’s default port 3000 is already in use?",
        options: [
            "The app crashes",
            "React picks the next free port automatically",
            "You must manually change it",
            "The terminal freezes"
        ],
        answer: 1
    },
    {
        q: "Why does React use `className` instead of `class`?",
        options: [
            "HTML uses className too",
            "class is a reserved keyword in JavaScript",
            "class doesn't support styling",
            "React converts className to CSS variables"
        ],
        answer: 1
    },
    {
        q: "Which array method returns a NEW array without modifying the original?",
        options: ["splice()", "pop()", "shift()", "slice()"],
        answer: 3
    },
    {
        q: "HTTPS encrypts data using which protocol?",
        options: ["SSL/TLS", "FTP", "SSH", "SCP"],
        answer: 0
    },
    {
        q: "Which input correctly restricts values to numbers only?",
        options: [
            "<input type='num'>",
            "<input type='number'>",
            "<input number>",
            "<input mode='numeric'>"
        ],
        answer: 1
    },
    {
        q: "Which best describes how CSS cascades?",
        options: [
            "Most recent rule always wins",
            "Higher specificity overrides lower specificity",
            "Inline styles always lose",
            "ID selectors are weaker than class selectors"
        ],
        answer: 1
    }
];
