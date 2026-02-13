const htmlLessons = [
    {
        title: "Root: &lt;html&gt;",
        content: "Har HTML file &lt;html&gt; tag se shuru aur khatam hoti hai. Yeh browser ko batata hai ki yeh ek HTML document hai.",
        practice: "Starting tag `&lt;html&gt;` aur closing tag `&lt;/html&gt;` type karein.",
        goal: "<html>\n</html>",
        explanation: "&lt;html&gt; tag aapki puri web file ki 'Root' hai. Isse ek bade box ki tarah samjhein jisme aapki website ka saara content rehta hai.",
        initialCode: "",
        solution: ["<html>", "</html>"]
    },
    {
        title: "Visible Part: &lt;body&gt;",
        content: "Aapka saara visual content &lt;body&gt; tag ke andar rehta hai.",
        practice: "`&lt;body&gt;` aur `&lt;/body&gt;` type karein.",
        goal: "<body>\n</body>",
        explanation: "Jo bhi hum browser ki screen par dekhte hain (text, images, buttons), woh sab body ke andar hota hai.",
        initialCode: "",
        solution: ["<body>", "</body>"]
    },
    {
        title: "Main Heading: &lt;h1&gt;",
        content: "&lt;h1&gt; sabase badi aur main heading ke liye hota hai.",
        practice: "`&lt;h1&gt;` tag likhein, bich mein 'Welcome' aur phir use `&lt;/h1&gt;` se band karein.",
        goal: "<h1>Welcome</h1>",
        explanation: "H1 tag aapke page ka main title hota hai. Yeh browser aur users ko batata hai ki page kis baare mein hai.",
        initialCode: "",
        solution: ["<h1>", "</h1>", "Welcome"]
    },
    // Drill: 10 ways to do H1 (Granularity)
    {
        title: "H1 Drill 1: Lowercase",
        content: "HTML tags case-insensitive hote hain, par lowercase (chhoti ABCD) best practice hai.",
        practice: "`&lt;h1&gt;Heading&lt;/h1&gt;` type karein lowercase mein.",
        goal: "<h1>Heading</h1>",
        explanation: "Lowercase tag likhna saaf coding ki nishani hai.",
        initialCode: "",
        solution: ["<h1>", "</h1>", "Heading"]
    },
    {
        title: "H1 Drill 2: id attribute",
        content: "Aap &lt;h1&gt; ko ek unique 'id' de sakte hain styling ke liye.",
        practice: "`&lt;h1 id='main-title'&gt;Top Heading&lt;/h1&gt;` type karein.",
        goal: "<h1 id='main-title'>Top Heading</h1>",
        explanation: "ID ek unique pehchan hoti hai jo pure page mein ek hi tag ko milti hai.",
        initialCode: "",
        solution: ["<h1 id='main-title'>", "</h1>", "Top Heading"]
    },
    {
        title: "H1 Drill 3: class attribute",
        content: "Multiple headings ko ek 'class' di ja sakti hai.",
        practice: "`&lt;h1 class='blue-text'&gt;My Title&lt;/h1&gt;` type karein.",
        goal: "<h1 class='blue-text'>My Title</h1>",
        explanation: "Class ka use tab karte hain jab humein ek jaisa style kayi tags par lagana ho.",
        initialCode: "",
        solution: ["<h1 class='blue-text'>", "</h1>", "My Title"]
    },
    {
        title: "H1 Drill 5: style attribute",
        content: "Aap HTML ke andar hi style add kar sakte hain (par yeh best nahi hai).",
        practice: "`&lt;h1 style='color:red'&gt;Red Title&lt;/h1&gt;` type karein.",
        goal: "<h1 style='color:red'>Red Title</h1>",
        explanation: "Inline style se aap turant kisi tag ka color ya font badal sakte hain.",
        initialCode: "",
        solution: ["<h1 style='color:red'>", "</h1>", "Red Title"]
    },
    {
        title: "H1 Drill 6: Center Alignment",
        content: "H1 ko center karne ke liye style use karein.",
        practice: "`&lt;h1 style='text-align:center'&gt;Centered&lt;/h1&gt;` type karein.",
        goal: "<h1 style='text-align:center'>Centered</h1>",
        explanation: "Text-align property se content ko page ke beech mein laya jata hai.",
        initialCode: "",
        solution: ["style='text-align:center'", "Centered"]
    },
    {
        title: "H1 Drill 7: Nesting Bold",
        content: "H1 ke andar dusre tags bhi aa sakte hain.",
        practice: "`&lt;h1&gt;&lt;b&gt;Bold&lt;/b&gt; Title&lt;/h1&gt;` type karein.",
        goal: "<h1><b>Bold</b> Title</h1>",
        explanation: "Nesting ka matlab hai ek tag ke andar doosra tag daalna.",
        initialCode: "",
        solution: ["<h1>", "<b>", "</b>", "</h1>", "Bold"]
    },
    {
        title: "H1 Drill 8: Hidden Attribute",
        content: "'hidden' attribute se tag dikhna band ho jata hai.",
        practice: "`&lt;h1 hidden&gt;Invisible&lt;/h1&gt;` type karein.",
        goal: "<h1 hidden>Invisible</h1>",
        explanation: "Hidden attribute debugging ya dynamic content dikhane ke liye useful hota hai.",
        initialCode: "",
        solution: ["<h1 hidden>", "</h1>", "Invisible"]
    },
    {
        title: "H1 Drill 9: Data Attributes",
        content: "Custom data store karne ke liye 'data-*' use karein.",
        practice: "`&lt;h1 data-value='10'&gt;Item&lt;/h1&gt;` type karein.",
        goal: "<h1 data-value='10'>Item</h1>",
        explanation: "Data attributes developers ko extra information save karne mein madad karte hain.",
        initialCode: "",
        solution: ["data-value='10'", "Item"]
    },
    {
        title: "H1 Drill 10: Dir Attribute",
        content: "Text ki direction badalne ke liye 'dir' use karein.",
        practice: "`&lt;h1 dir='rtl'&gt;Ulta Text&lt;/h1&gt;` type karein.",
        goal: "<h1 dir='rtl'>Ulta Text</h1>",
        explanation: "RTL (Right-to-Left) ka use Arabic ya Hebrew jaisi bhashaon ke liye kiya jata hai.",
        initialCode: "",
        solution: ["dir='rtl'", "Ulta Text"]
    },
    // Body Drills (Granularity)
    {
        title: "Body Drill 1: Background Color",
        content: "Purane HTML mein bgcolor attribute se color badalte the.",
        practice: "`&lt;body bgcolor='yellow'&gt;` type karein.",
        goal: "<body bgcolor='yellow'>",
        explanation: "Bgcolor ek purana attribute hai, par basics samajhne ke liye accha hai.",
        initialCode: "",
        solution: ["bgcolor='yellow'"]
    },
    {
        title: "Body Drill 2: Text Color",
        content: "Pure page ka text color badalne ke liye 'text' attribute.",
        practice: "`&lt;body text='blue'&gt;` type karein.",
        goal: "<body text='blue'>",
        explanation: "Isse body ke andar ka sara text blue ho jayega.",
        initialCode: "",
        solution: ["text='blue'"]
    },
    {
        title: "Body Drill 3: Background Image",
        content: "Background mein photo lagane ke liye 'background' attribute.",
        practice: "`&lt;body background='bg.jpg'&gt;` type karein.",
        goal: "<body background='bg.jpg'>",
        explanation: "Yeh attribute background mein image set kar deta hai.",
        initialCode: "",
        solution: ["background='bg.jpg'"]
    },
    {
        title: "Body Drill 4: Margin attribute",
        content: "Body ke chaaron taraf ki jagah control karein.",
        practice: "`&lt;body topmargin='50'&gt;` type karein.",
        goal: "<body topmargin='50'>",
        explanation: "Topmargin se page ke upar khali jagah ban jati hai.",
        initialCode: "",
        solution: ["topmargin='50'"]
    },
    {
        title: "Body Drill 5: Class for Styling",
        content: "Body ko styling ke liye class dein.",
        practice: "`&lt;body class='dark-theme'&gt;` type karein.",
        goal: "<body class='dark-theme'>",
        explanation: "Is class ka use hum CSS mein dark mode banane ke liye kar sakte hain.",
        initialCode: "",
        solution: ["class='dark-theme'"]
    }
];

export default htmlLessons;
