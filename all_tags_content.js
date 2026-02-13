const allTagsCategories = [
    {
        id: "structure",
        title: "Basic Structure (ढंचा)",
        description: "Website ka basic structure banane wale tags jo har file mein hote hain.",
        tags: [
            {
                title: "The Root: &lt;html&gt;",
                explanation: "Yeh HTML document ka root element hai. Sab kuch iske andar aata hai.",
                goal: "<html>\n</html>",
                solution: ["<html>", "</html>"]
            },
            {
                title: "Metadata: &lt;head&gt;",
                explanation: "Yeh tag meta-information ke liye hota hai jo screen par nahi dikhti.",
                goal: "<head>\n</head>",
                solution: ["<head>", "</head>"]
            },
            {
                title: "Page Title: &lt;title&gt;",
                explanation: "Browser tab mein dikhne wala naam.",
                goal: "<title>My Page</title>",
                solution: ["<title>", "My Page", "</title>"]
            },
            {
                title: "Visual Body: &lt;body&gt;",
                explanation: "Website ka sara visual content isi tag ke andar dikhta hai.",
                goal: "<body>\n</body>",
                solution: ["<body>", "</body>"]
            },
            {
                title: "Container: &lt;div&gt;",
                explanation: "Generic division ya container jo layout banane mein kaam aata hai.",
                goal: "<div>Content</div>",
                solution: ["<div>", "</div>"]
            }
        ]
    },
    {
        id: "headings",
        title: "Headings (H1 - H6)",
        description: "Main titles aur sub-titles ke liye use hone wale tags.",
        tags: [
            { title: "Heading 1: &lt;h1&gt;", explanation: "Sabse badi main heading.", goal: "<h1>Heading 1</h1>", solution: ["<h1>", "</h1>"] },
            { title: "Heading 2: &lt;h2&gt;", explanation: "Section heading.", goal: "<h2>Heading 2</h2>", solution: ["<h2>", "</h2>"] },
            { title: "Heading 3: &lt;h3&gt;", explanation: "Subsection heading.", goal: "<h3>Heading 3</h3>", solution: ["<h3>", "</h3>"] },
            { title: "Heading 4: &lt;h4&gt;", explanation: "Chhoti heading.", goal: "<h4>Heading 4</h4>", solution: ["<h4>", "</h4>"] },
            { title: "Heading 5: &lt;h5&gt;", explanation: "Aur chhoti heading.", goal: "<h5>Heading 5</h5>", solution: ["<h5>", "</h5>"] },
            { title: "Heading 6: &lt;h6&gt;", explanation: "Sabse chhoti heading.", goal: "<h6>Heading 6</h6>", solution: ["<h6>", "</h6>"] }
        ]
    },
    {
        id: "text",
        title: "Formatting & Text",
        description: "Text ko style karne aur formatting ke liye tags.",
        tags: [
            { title: "Paragraph: &lt;p&gt;", explanation: "Text paragraph likhne ke liye.", goal: "<p>Text here</p>", solution: ["<p>", "</p>"] },
            { title: "Bold: &lt;b&gt;", explanation: "Text ko simple bold karne ke liye.", goal: "<b>Bold</b>", solution: ["<b>", "</b>"] },
            { title: "Important: &lt;strong&gt;", explanation: "Text ko bold aur important mark karne ke liye.", goal: "<strong>Important</strong>", solution: ["<strong>", "</strong>"] },
            { title: "Italic: &lt;i&gt;", explanation: "Text ko italic karne ke liye.", goal: "<i>Italic</i>", solution: ["<i>", "</i>"] },
            { title: "Emphasize: &lt;em&gt;", explanation: "Text par zor dalne ke liye.", goal: "<em>Emphasize</em>", solution: ["<em>", "</em>"] },
            { title: "Underline: &lt;u&gt;", explanation: "Text ke niche line khichne ke liye.", goal: "<u>Underline</u>", solution: ["<u>", "</u>"] },
            { title: "Line Break: &lt;br&gt;", explanation: "Paragraph ke bich mein line badalne ke liye.", goal: "Line 1<br>Line 2", solution: ["<br>"] },
            { title: "Horizontal Line: &lt;hr&gt;", explanation: "Ek horizontal line kheechne ke liye.", goal: "<hr>", solution: ["<hr>"] }
        ]
    },
    {
        id: "lists",
        title: "Lists (Suchee)",
        description: "Bullet points ya numbered lists banane ke liye tags.",
        tags: [
            {
                title: "Unordered List: &lt;ul&gt;",
                explanation: "Bullet points wali list.",
                goal: "<ul>\n  <li>Item</li>\n</ul>",
                solution: ["<ul>", "<li>", "</li>", "</ul>"]
            },
            {
                title: "Ordered List: &lt;ol&gt;",
                explanation: "Numbered (1. 2. 3.) list.",
                goal: "<ol>\n  <li>Step</li>\n</ol>",
                solution: ["<ol>", "<li>", "</li>", "</ol>"]
            },
            { title: "List Item: &lt;li&gt;", explanation: "List ke har ek item ke liye use hota hai.", goal: "<li>Single Item</li>", solution: ["<li>", "</li>"] }
        ]
    },
    {
        id: "media",
        title: "Links & Media",
        description: "Images, video aur links jodne wale tags.",
        tags: [
            { title: "Anchor/Link: &lt;a&gt;", explanation: "Dusri sites par jane ke liye link.", goal: "<a href='#'>Link</a>", solution: ["<a href=", "</a>"] },
            { title: "Image: &lt;img&gt;", explanation: "Photo dikhane ke liye.", goal: "<img src='pic.jpg' alt='Photo'>", solution: ["<img", "src=", "alt="] },
            { title: "Video: &lt;video&gt;", explanation: "Video player ke liye.", goal: "<video controls></video>", solution: ["<video", "controls", "video>"] },
            { title: "Audio: &lt;audio&gt;", explanation: "Music ya audio file chalane ke liye.", goal: "<audio controls></audio>", solution: ["<audio", "controls", "audio>"] }
        ]
    },
    {
        id: "forms",
        title: "Forms & Inputs",
        description: "User input aur forms banane wale tags.",
        tags: [
            { title: "Form Container: &lt;form&gt;", explanation: "Sabhi input fields ka container.", goal: "<form>\n</form>", solution: ["<form>", "form>"] },
            { title: "Plain Input: &lt;input type='text'&gt;", explanation: "Text likhne ke liye box.", goal: "<input type='text'>", solution: ["type='text'"] },
            { title: "Password: &lt;input type='password'&gt;", explanation: "Chhupa hua text (dots) dikhane ke liye.", goal: "<input type='password'>", solution: ["type='password'"] },
            { title: "Label: &lt;label&gt;", explanation: "Input field ko naam dene ke liye.", goal: "<label>Name:</label>", solution: ["<label>", "label>"] },
            { title: "Button: &lt;button&gt;", explanation: "Click karne wala button.", goal: "<button>Submit</button>", solution: ["<button>", "button>"] },
            { title: "Textarea: &lt;textarea&gt;", explanation: "Multiple lines likhne ke liye bada box.", goal: "<textarea></textarea>", solution: ["<textarea", "textarea>"] },
            { title: "Dropdown: &lt;select&gt;", explanation: "Options chunne ke liye menu.", goal: "<select>\n  <option>1</option>\n</select>", solution: ["<select>", "<option>", "select>"] }
        ]
    },
    {
        id: "tables",
        title: "Tables (Talika)",
        description: "Data ko row aur column mein sajane ke liye tags.",
        tags: [
            { title: "Table: &lt;table&gt;", explanation: "Table ki shuruat isi se hoti hai.", goal: "<table>\n</table>", solution: ["<table>", "table>"] },
            { title: "Table Row: &lt;tr&gt;", explanation: "Horizontal row banane ke liye.", goal: "<tr>\n</tr>", solution: ["<tr>", "tr>"] },
            { title: "Table Data: &lt;td&gt;", explanation: "Single cell (data) ke liye.", goal: "<td>Cell Content</td>", solution: ["<td>", "td>"] },
            { title: "Table Heading: &lt;th&gt;", explanation: "Header row ki cells ke liye.", goal: "<th>Header</th>", solution: ["<th>", "th>"] }
        ]
    },
    {
        id: "semantic",
        title: "Semantic Layout",
        description: "Layout ko meaning dene wale modern tags.",
        tags: [
            { title: "Header: &lt;header&gt;", explanation: "Top section jaise logo aur menu.", goal: "<header></header>", solution: ["<header>", "header>"] },
            { title: "Nav: &lt;nav&gt;", explanation: "Sirf navigation links ke liye.", goal: "<nav></nav>", solution: ["<nav>", "nav>"] },
            { title: "Footer: &lt;footer&gt;", explanation: "Page ka sabse nichla hissa.", goal: "<footer></footer>", solution: ["<footer>", "footer>"] },
            { title: "Section: &lt;section&gt;", explanation: "Content ke alag-alag hisson ke liye.", goal: "<section></section>", solution: ["<section>", "section>"] }
        ]
    },
    {
        id: "advanced",
        title: "Advanced Tags",
        description: "Interactive aur complex functionality wale tags.",
        tags: [
            { title: "Details: &lt;details&gt;", explanation: "Collapse aur expand hone wala box.", goal: "<details>\n<summary>Title</summary>\nContent\n</details>", solution: ["<details>", "<summary>", "details>"] },
            { title: "Progress: &lt;progress&gt;", explanation: "Bar jo kitna kaam hua hai dikhati hai.", goal: "<progress value='50' max='100'></progress>", solution: ["<progress", "value=", "max="] },
            { title: "IFrame: &lt;iframe&gt;", explanation: "Ek page ke andar dusra page dikhane ke liye.", goal: "<iframe src='site.com'></iframe>", solution: ["<iframe", "src="] },
            { title: "Canvas: &lt;canvas&gt;", explanation: "Graphics aur animations ke liye coding space.", goal: "<canvas></canvas>", solution: ["<canvas", "canvas>"] }
        ]
    }
];

export default allTagsCategories;
