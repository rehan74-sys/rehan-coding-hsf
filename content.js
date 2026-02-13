import htmlLessons from './html_content.js';
import cssLessons from './css_content.js';
import jsLessons from './js_content.js';
import allTagsLessons from './all_tags_content.js';
import allCssLessons from './all_css_content.js';
import allJsLessons from './all_js_content.js';

const content = {
    en: {
        welcomeTitle: "Start Your Webdev Journey!",
        welcomeSub: "Master HTML, CSS, and JS from zero to hero.",
        startLearning: "Start Learning",
        typeThis: "Type This Code:",
        courses: [
            {
                id: "html",
                title: "HTML Foundation",
                description: "Learn the skeleton of the web.",
                lessons: [
                    {
                        title: "Root: &lt;html&gt;",
                        content: "Every HTML file starts and ends with the &lt;html&gt; tag.",
                        practice: "Type `&lt;html&gt;&lt;/html&gt;`.",
                        goal: "<html>\n</html>",
                        explanation: "The root element of the document. Everything goes inside it.",
                        initialCode: "",
                        solution: ["<html>", "</html>"]
                    }
                ]
            },
            {
                id: "css",
                title: "CSS Styling",
                description: "Make your pages look beautiful.",
                lessons: [
                    {
                        title: "Universal Selector",
                        content: "Use '*' to target all elements.",
                        practice: "Type `* { color: red; }`.",
                        goal: "* {\n  color: red;\n}",
                        explanation: "Changes text color of all elements to red.",
                        initialCode: "",
                        solution: "color"
                    }
                ]
            },
            {
                id: "js",
                title: "JS Logic",
                description: "Add brain to your website.",
                lessons: [
                    {
                        title: "Numbers",
                        content: "JavaScript can understand numbers directly.",
                        practice: "Type `100`.",
                        goal: "100",
                        explanation: "A simple number is a valid expression.",
                        initialCode: "",
                        solution: ""
                    }
                ]
            },
            {
                id: "all-tags",
                title: "HTML All Tags",
                description: "Master every single HTML tag from basic to advanced.",
                lessons: allTagsLessons
            },
            {
                id: "all-css",
                title: "CSS All Properties",
                description: "Quick reference for all CSS properties by category.",
                lessons: allCssLessons
            },
            {
                id: "all-js",
                title: "JS All Concepts",
                description: "Master JavaScript basics and advanced concepts in one place.",
                lessons: allJsLessons
            }
        ]
    },
    hi: {
        welcomeTitle: "Sikhein Coding Shuru Se!",
        welcomeSub: "HTML, CSS, aur JS ko bhasha ki rukawat ke bina sikhein.",
        startLearning: "Sikhna Shuru Karein",
        typeThis: "Yeh Code Type Karein:",
        courses: [
            {
                id: "html",
                title: "HTML Foundation",
                description: "Website ka dhancha banana seekhein.",
                lessons: htmlLessons
            },
            {
                id: "css",
                title: "CSS Styling",
                description: "Website ko sundar banayein.",
                lessons: cssLessons
            },
            {
                id: "js",
                title: "JS Logic",
                description: "Website ko chalna sikhayein.",
                lessons: jsLessons
            },
            {
                id: "all-tags",
                title: "HTML All Tags",
                description: "Basic se lekar advanced tak ke sabhi HTML tags sikhein.",
                lessons: allTagsLessons
            },
            {
                id: "all-css",
                title: "CSS All Properties",
                description: "Saari CSS properties ko categories mein dekhein.",
                lessons: allCssLessons
            },
            {
                id: "all-js",
                title: "JS All Concepts",
                description: "JavaScript ke har concept ka quick reference.",
                lessons: allJsLessons
            }
        ]
    }
};

export default content;
