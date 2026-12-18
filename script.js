// script.js

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    const titles = {
        dashboard: "Dashboard",
        analyzer: "Resume Analyzer",
        career: "Career Guidance",
        interview: "Mock Interview",
        assistant: "AI Assistant"
    };

    document.getElementById("page-title").textContent = titles[pageId];
}

// Resume Analyzer
async function analyzeResume() {
    const file = document.getElementById("resume-file").files[0];
    const result = document.getElementById("result-panel");

    if (!file) {
        alert("Please upload your resume.");
        return;
    }

    result.innerHTML = "Analyzing resume...";

    let text = "";

    try {
        if (file.name.toLowerCase().endsWith(".pdf")) {
            const buffer = await file.arrayBuffer();
            const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;

            for (let i = 1; i <= pdf.numPages; i++) {
                const page = await pdf.getPage(i);
                const content = await page.getTextContent();
                text += content.items.map(item => item.str).join(" ") + " ";
            }
        } else if (file.name.toLowerCase().endsWith(".docx")) {
            const buffer = await file.arrayBuffer();
            const data = await mammoth.extractRawText({ arrayBuffer: buffer });
            text = data.value;
        } else {
            result.innerHTML = "Please upload a PDF or DOCX file.";
            return;
        }

        const skills = [
            "Python", "Java", "JavaScript", "HTML", "CSS",
            "React", "SQL", "Machine Learning", "Communication",
            "Teamwork", "Leadership", "C++", "Django", "Flask"
        ];

        const foundSkills = skills.filter(skill =>
            text.toLowerCase().includes(skill.toLowerCase())
        );

        const sections = [
            "education", "experience", "skills",
            "projects", "certifications"
        ];

        const foundSections = sections.filter(section =>
            text.toLowerCase().includes(section)
        );

        let score = 30 + foundSections.length * 10 + foundSkills.length * 3;
        score = Math.min(score, 100);

        result.innerHTML = `
            <h2>Resume Analysis Report</h2>
            <h1>${score}/100</h1>
            <p><b>File:</b> ${file.name}</p>
            <p><b>Word Count:</b> ${text.trim().split(/\s+/).filter(Boolean).length}</p>
            <p><b>Skills Found:</b> ${foundSkills.join(", ") || "No matching skills found"}</p>
            <p><b>Sections Found:</b> ${foundSections.join(", ") || "No common sections found"}</p>
            <h3>Suggestions</h3>
            <ul>
                <li>Add measurable achievements to your experience.</li>
                <li>Include relevant technical skills.</li>
                <li>Add projects and certifications if applicable.</li>
                <li>Use clear headings and consistent formatting.</li>
            </ul>
            <small>Note: This is a basic rule-based demo score, not an AI evaluation.</small>
        `;

    } catch (error) {
        result.innerHTML = "Unable to read this file. Please try another PDF or DOCX.";
        console.error(error);
    }
}

// Mock Interview
const questions = {
    technical: [
        "What is the difference between Python and Java?",
        "Explain object-oriented programming.",
        "What is a database?",
        "What is an API?"
    ],
    hr: [
        "Tell me about yourself.",
        "What are your strengths?",
        "Why should we hire you?",
        "Where do you see yourself in five years?"
    ],
    general: [
        "Tell me about your education.",
        "Describe a project you have worked on.",
        "How do you solve problems?",
        "What are your career goals?"
    ]
};

let currentQuestion = 0;

function startInterview() {
    currentQuestion = 0;
    displayQuestion();
}

function displayQuestion() {
    const type = document.getElementById("interview-type").value;
    const questionList = questions[type];

    document.getElementById("interview-question").textContent =
        questionList[currentQuestion];
}

function nextQuestion() {
    const type = document.getElementById("interview-type").value;

    currentQuestion++;

    if (currentQuestion >= questions[type].length) {
        document.getElementById("interview-question").textContent =
            "Interview completed! Great job.";
        return;
    }

    displayQuestion();
}

// Career Assistant - Demo responses
function sendMessage() {
    const input = document.getElementById("chat-input");
    const messages = document.getElementById("chat-messages");
    const question = input.value.trim();

    if (!question) return;

    messages.innerHTML += `
        <div class="message user"><b>You:</b> ${escapeHTML(question)}</div>
    `;

    let answer = "Keep learning, building projects, and practicing your skills.";

    const q = question.toLowerCase();

    if (q.includes("resume")) {
        answer = "Use clear headings, relevant skills, projects, education, and measurable achievements in your resume.";
    } else if (q.includes("interview")) {
        answer = "Practice introducing yourself, explaining your projects, and answering technical questions clearly.";
    } else if (q.includes("python")) {
        answer = "Start with Python basics, then learn functions, OOP, file handling, and build small projects.";
    } else if (q.includes("job")) {
        answer = "Build a strong portfolio, prepare your resume, and apply for roles that match your skills.";
    }

    messages.innerHTML += `
        <div class="message"><b>CareerAI:</b> ${answer}</div>
    `;

    messages.scrollTop = messages.scrollHeight;
    input.value = "";
}

function escapeHTML(value) {
    return value.replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}