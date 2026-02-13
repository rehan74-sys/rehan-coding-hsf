const allJsCategories = [
    {
        id: "basics",
        title: "JS Basics (बुनियाद)",
        description: "JavaScript shuru karne ke liye jaruri cheezein.",
        tags: [
            { title: "Variables (let, const)", explanation: "Data store karne ke liye box.", goal: "let name = 'Rehan';\nconst age = 20;", solution: ["let", "const"] },
            { title: "Data Types", explanation: "String, Number, Boolean samajhte hain.", goal: "let score = 100;\nlet isWin = true;", solution: ["let"] },
            { title: "Console Log", explanation: "Kuch bhi screen par print karke check karne ke liye.", goal: "console.log('Hello JS');", solution: ["console.log"] }
        ]
    },
    {
        id: "control-flow",
        title: "Condition & Loops",
        description: "Program mein faisle lene ke liye.",
        tags: [
            { title: "If/Else", explanation: "Decision lene ke liye (Agar... Toh...).", goal: "if (10 > 5) {\n  console.log('Yes');\n} else {\n  console.log('No');\n}", solution: ["if", "else"] },
            { title: "For Loop", explanation: "Ek hi kaam baar-baar karne ke liye.", goal: "for (let i=0; i<5; i++) {\n  console.log(i);\n}", solution: ["for"] },
            { title: "While Loop", explanation: "Jab tak condition sach hai, tab tak chalte raho.", goal: "let x = 0;\nwhile (x < 3) {\n  x++;\n}", solution: ["while"] }
        ]
    },
    {
        id: "functions",
        title: "Functions",
        description: "Code ko ek baar likho aur baar-baar use karo.",
        tags: [
            { title: "Function Declaration", explanation: "Standard tarika function banane ka.", goal: "function sayHi() {\n  return 'Hi';\n}", solution: ["function", "return"] },
            { title: "Arrow Function", explanation: "Modern aur chhota tarika function banane ka.", goal: "const hello = () => 'Hello';", solution: ["=>"] },
            { title: "Parameters", explanation: "Function ke andar value pass karna.", goal: "function add(a, b) {\n  return a + b;\n}", solution: ["add(a, b)"] }
        ]
    },
    {
        id: "dom",
        title: "DOM Manipulation",
        description: "HTML elements ko JavaScript se control karna.",
        tags: [
            { title: "getElementById", explanation: "ID ke zariye HTML element ko pakadna.", goal: "const box = document.getElementById('myBox');", solution: ["getElementById"] },
            { title: "innerHTML", explanation: "HTML element ke andar ka content badalna.", goal: "document.body.innerHTML = 'Hacked!';", solution: ["innerHTML"] },
            { title: "Event Listener", explanation: "Click ya keyboard key press par reaction dena.", goal: "button.addEventListener('click', () => {\n  console.log('Clicked!');\n});", solution: ["addEventListener", "click"] },
            { title: "Style Change", explanation: "JS se CSS badalna.", goal: "box.style.backgroundColor = 'red';", solution: ["style.backgroundColor"] }
        ]
    },
    {
        id: "form-script",
        title: "Form Script (फॉर्म स्क्रिप्ट)",
        description: "Form ke data ko handle karne aur validate karne ke liye JS.",
        tags: [
            {
                title: "Get Input Value",
                explanation: "User ne input box mein kya likha hai, wo nikalne ke liye '.value' ka use hota hai. Isse aap user ka naam, email ya koi bhi info store kar sakte hain variable mein.",
                goal: "const name = document.getElementById('name').value;",
                solution: [".value"]
            },
            {
                title: "Prevent Default",
                explanation: "Aam taur par form submit karne se page refresh ho jata hai. 'e.preventDefault()' browser ko aisa karne se rokta hai taki aap bina refresh kiye data handle kar skein. Modern apps ke liye ye bahut jaruri hai.",
                goal: "form.addEventListener('submit', (e) => {\n  e.preventDefault();\n});",
                solution: ["preventDefault()"]
            },
            {
                title: "Check Checkbox",
                explanation: "Checkbox ke liye '.checked' property true ya false return karti hai. Iska use 'Terms and Conditions' ya select options ko verify karne ke liye kiya jata hai.",
                goal: "const isChecked = document.getElementById('terms').checked;",
                solution: [".checked"]
            },
            {
                title: "Reset Form",
                explanation: "Jab user form bhar leta hai, toh saari fields ko wapas khali karne ke liye '.reset()' function call kiya jata hai. Isse page refresh kiye bina form clean ho jata hai.",
                goal: "document.getElementById('myForm').reset();",
                solution: [".reset()"]
            }
        ]
    }
];

export default allJsCategories;
