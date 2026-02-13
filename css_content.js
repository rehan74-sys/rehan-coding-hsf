const cssLessons = [
    {
        title: "CSS Kya Hai?",
        content: "CSS aapki website ke liye 'paint' ki tarah hai.",
        practice: "Sab kuch laal karne ke liye `* { color: red; }` type karein.",
        goal: "* {\n  color: red;\n}",
        explanation: "CSS se aap tags ko colorful aur stylish bana sakte hain. '*' ka matlab hai 'saari cheezein'.",
        initialCode: "",
        solution: "color"
    },
    {
        title: "H1 Style 3: Background",
        content: "H1 ke peeche ka rang badlein.",
        practice: "`h1 { background-color: yellow; }` type karein.",
        goal: "h1 {\n  background-color: yellow;\n}",
        explanation: "Background-color se text ke peeche ka pura area color ho jata hai.",
        initialCode: "",
        solution: "background-color"
    },
    {
        title: "H1 Style 4: Border",
        content: "H1 ke chaaron taraf border banayein.",
        practice: "`h1 { border: 2px solid black; }` type karein.",
        goal: "h1 {\n  border: 2px solid black;\n}",
        explanation: "Border se tag ko ek boundary milti hai.",
        initialCode: "",
        solution: "border"
    },
    {
        title: "H1 Style 5: Padding",
        content: "H1 ke andar space badhayein.",
        practice: "`h1 { padding: 20px; }` type karein.",
        goal: "h1 {\n  padding: 20px;\n}",
        explanation: "Padding border aur text ke bich ki jagah hoti hai.",
        initialCode: "",
        solution: "padding"
    },
    {
        title: "H1 Style 6: Text Shadow",
        content: "H1 mein parchaayi (shadow) dekar use 3D banayein.",
        practice: "`h1 { text-shadow: 2px 2px 5px grey; }` type karein.",
        goal: "h1 {\n  text-shadow: 2px 2px 5px grey;\n}",
        explanation: "Text-shadow se heading cool aur modern dikhti hai.",
        initialCode: "",
        solution: "text-shadow"
    },
    {
        title: "H1 Style 7: Uppercase",
        content: "Font ko sabase bade letters mein badlein.",
        practice: "`h1 { text-transform: uppercase; }` type karein.",
        goal: "h1 {\n  text-transform: uppercase;\n}",
        explanation: "Text-transform se aap bina content badle letters ko capitalization change kar sakte hain.",
        initialCode: "",
        solution: "uppercase"
    },
    {
        title: "H1 Style 8: Letter Spacing",
        content: "Aksharon ke bich ki doori badhayein.",
        practice: "`h1 { letter-spacing: 5px; }` type karein.",
        goal: "h1 {\n  letter-spacing: 5px;\n}",
        explanation: "Letter-spacing se text zyada readable aur stylish lagta hai.",
        initialCode: "",
        solution: "letter-spacing"
    },
    {
        title: "H1 Style 9: Opacity",
        content: "Heading ko thoda transparent banayein.",
        practice: "`h1 { opacity: 0.5; }` type karein.",
        goal: "h1 {\n  opacity: 0.5;\n}",
        explanation: "Opacity 0 (khali) se 1 (pura solid) tak hoti hai.",
        initialCode: "",
        solution: "opacity"
    },
    {
        title: "H1 Style 10: Rotate",
        content: "H1 ko thoda tedha (rotate) karein.",
        practice: "`h1 { transform: rotate(-5deg); }` type karein.",
        goal: "h1 {\n  transform: rotate(-5deg);\n}",
        explanation: "Transform property se aap tags ko move, scale ya rotate kar sakte hain.",
        initialCode: "",
        solution: "rotate"
    },
    // Body Styles (Granularity)
    {
        title: "Body Style 1: Full Background",
        content: "Pure page ka background rang badlein.",
        practice: "`body { background-color: #f0f0f0; }` type karein.",
        goal: "body {\n  background-color: #f0f0f0;\n}",
        explanation: "Hex codes (#) se aap lakon rang chun sakte hain.",
        initialCode: "",
        solution: "background-color"
    },
    {
        title: "Body Style 2: Background Image",
        content: "CSS se background mein image lagayein.",
        practice: "`body { background-image: url('bg.jpg'); }` type karein.",
        goal: "body {\n  background-image: url('bg.jpg');\n}",
        explanation: "Url() function se hum image ka path batate hain.",
        initialCode: "",
        solution: "background-image"
    },
    {
        title: "Body Style 3: Background Repeat",
        content: "Image ko repeat hone se rokein.",
        practice: "`body { background-repeat: no-repeat; }` type karein.",
        goal: "body {\n  background-repeat: no-repeat;\n}",
        explanation: "No-repeat se photo ek hi baar dikhti hai, baar baar nahi.",
        initialCode: "",
        solution: "no-repeat"
    },
    {
        title: "Body Style 4: Background Size",
        content: "Photo ko puri screen par phailayein.",
        practice: "`body { background-size: cover; }` type karein.",
        goal: "body {\n  background-size: cover;\n}",
        explanation: "Cover se photo screen ke hisab se apne aap adjust ho jati hai.",
        initialCode: "",
        solution: "cover"
    },
    {
        title: "Body Style 5: Linear Gradient",
        content: "Ek se zyada rangon ka mix (gradient) lagayein.",
        practice: "`body { background: linear-gradient(to right, red, yellow); }` type karein.",
        goal: "body {\n  background: linear-gradient(to right, red, yellow);\n}",
        explanation: "Gradients website ko bahut modern look dete hain.",
        initialCode: "",
        solution: "linear-gradient"
    },
    {
        title: "Body Style 6: Height setup",
        content: "Body ko puri screen ki height dein.",
        practice: "`body { min-height: 100vh; }` type karein.",
        goal: "body {\n  min-height: 100vh;\n}",
        explanation: "vh matlab 'Viewport Height'. 100vh puri screen ki unchai hoti hai.",
        initialCode: "",
        solution: "100vh"
    },
    {
        title: "Body Style 7: Center Content",
        content: "Page ke saare content ko beech mein layein.",
        practice: "`body { display: flex; justify-content: center; }` type karein.",
        goal: "body {\n  display: flex;\n  justify-content: center;\n}",
        explanation: "Flexbox se layouts banana bahut asaan ho jata hai.",
        initialCode: "",
        solution: "justify-content"
    }
];

export default cssLessons;
