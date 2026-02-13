const jsLessons = [
    {
        title: "Your First Code",
        content: "JavaScript aapki site ka 'dimag' hai.",
        practice: "Editor mein `100` type karein aur 'Run Code' click karein.",
        goal: "100",
        explanation: "Ek simple number bhi code hai! JS ise samajh leta hai.",
        initialCode: "",
        solution: ""
    },
    {
        title: "H1 JS 3: changing innerHTML",
        content: "JS se aap kisi tag ka text badal sakte hain.",
        practice: "`document.body.innerHTML = '&lt;h1&gt;New Text&lt;/h1&gt;';` type karein.",
        goal: "document.body.innerHTML = '<h1>New Text</h1>';",
        explanation: "innerHTML property se aap pure tag ke andar ka content replace kar sakte hain.",
        initialCode: "",
        solution: ["innerHTML", "<h1>"]
    },
    {
        title: "H1 JS 4: createElement",
        content: "Naya element computer ki memory mein banayein.",
        practice: "`let myTag = document.createElement('h1');` type karein.",
        goal: "let myTag = document.createElement('h1');",
        explanation: "createElement se ek naya empty tag banta hai.",
        initialCode: "",
        solution: ["createElement", "'h1'"]
    },
    {
        title: "H1 JS 5: set textContent",
        content: "Tag ke andar text daalein.",
        practice: "`myTag.textContent = 'Hello';` type karein.",
        goal: "myTag.textContent = 'Hello';",
        explanation: "textContent property sirf text change karne ke liye use hoti hai.",
        initialCode: "",
        solution: "textContent"
    },
    {
        title: "H1 JS 6: document.write",
        content: "Direct page par text likhne ka purana tareeka.",
        practice: "`document.write('&lt;h1&gt;Direct&lt;/h1&gt;');` type karein.",
        goal: "document.write('<h1>Direct</h1>');",
        explanation: "Document.write seedhe HTML stream mein content daal deta hai.",
        initialCode: "",
        solution: ["document.write", "<h1>"]
    },
    {
        title: "H1 JS 7: template literals",
        content: "Asani se HTML strings banane ka modern tareeka.",
        practice: "Type karein: `` let html = `&lt;h1&gt;Template&lt;/h1&gt;`; ``.",
        goal: "let html = `<h1>Template</h1>`;",
        explanation: "Backticks `` ` `` ka use karke aap multi-line HTML likh sakte hain.",
        initialCode: "",
        solution: ["`", "<h1>"]
    },
    {
        title: "H1 JS 8: style via JS",
        content: "JS se tag ka color badlein.",
        practice: "`myTag.style.color = 'blue';` type karein.",
        goal: "myTag.style.color = 'blue';",
        explanation: "Style object se aap CSS properties ko JS se control kar sakte hain.",
        initialCode: "",
        solution: ["style.color", "'blue'"]
    },
    {
        title: "H1 JS 9: add class via JS",
        content: "Tag par class lagayein.",
        practice: "`myTag.classList.add('heading');` type karein.",
        goal: "myTag.classList.add('heading');",
        explanation: "ClassList se aap CSS classes ko toggle ya add kar sakte hain.",
        initialCode: "",
        solution: ["classList.add", "'heading'"]
    },
    {
        title: "H1 JS 10: append to body",
        content: "Element ko page par dikhane ke liye body mein jodein.",
        practice: "`document.body.appendChild(myTag);` type karein.",
        goal: "document.body.appendChild(myTag);",
        explanation: "AppendChild se element actually page par visible ho jata hai.",
        initialCode: "",
        solution: "appendChild"
    },
    // Body JS Drills (Granularity)
    {
        title: "Body JS 1: Background Color",
        content: "JS se bina CSS ke background badlein.",
        practice: "`document.body.style.backgroundColor = 'purple';` type karein.",
        goal: "document.body.style.backgroundColor = 'purple';",
        explanation: "Style object se hum direct CSS properties badal sakte hain.",
        initialCode: "",
        solution: "backgroundColor"
    },
    {
        title: "Body JS 2: Add Class",
        content: "Body par theme badalne ke liye class lagayein.",
        practice: "`document.body.classList.add('active');` type karein.",
        goal: "document.body.classList.add('active');",
        explanation: "Class add karne se pehle se likhi CSS apply ho jati hai.",
        initialCode: "",
        solution: "classList.add"
    },
    {
        title: "Body JS 3: Scroll to Top",
        content: "Page ko upar scroll karein.",
        practice: "`window.scrollTo(0, 0);` type karein.",
        goal: "window.scrollTo(0, 0);",
        explanation: "ScrollTo se aap page ko kisi bhi position par bhej sakte hain.",
        initialCode: "",
        solution: "scrollTo(0, 0)"
    },
    {
        title: "Body JS 4: Add Click Event",
        content: "Body par click karne par kuch ho.",
        practice: "`document.body.onclick = () => alert('Clicked Body');` type karein.",
        goal: "document.body.onclick = () => alert('Clicked Body');",
        explanation: "Event listeners se website me jaan aati hai.",
        initialCode: "",
        solution: "onclick"
    }
];

export default jsLessons;
