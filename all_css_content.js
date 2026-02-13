const allCssCategories = [
    {
        id: "typography",
        title: "Typography (लिखावट)",
        description: "Text ko style karne wali properties.",
        tags: [
            { title: "Color", explanation: "Text ka color badalne ke liye.", goal: "p {\n  color: red;\n}", solution: ["color:", "red"] },
            { title: "Font Size", explanation: "Text ka size chhota ya bada karne ke liye.", goal: "h1 {\n  font-size: 24px;\n}", solution: ["font-size:"] },
            { title: "Font Family", explanation: "Likhne ka style (Font) badalne ke liye.", goal: "body {\n  font-family: Arial;\n}", solution: ["font-family:"] },
            { title: "Text Align", explanation: "Text ko left, right ya center karne ke liye.", goal: "h2 {\n  text-align: center;\n}", solution: ["text-align:"] },
            { title: "Text Decoration", explanation: "Underline ya strike-through ke liye.", goal: "a {\n  text-decoration: none;\n}", solution: ["text-decoration:"] }
        ]
    },
    {
        id: "box-model",
        title: "Box Model (बॉक्स मॉडल)",
        description: "Element ke size aur spacing ko control karne wali properties.",
        tags: [
            { title: "Width & Height", explanation: "Box ki chaudai aur unchai set karne ke liye.", goal: "div {\n  width: 100px;\n  height: 50px;\n}", solution: ["width:", "height:"] },
            { title: "Padding", explanation: "Border aur content ke beech ki jagah.", goal: "div {\n  padding: 20px;\n}", solution: ["padding:"] },
            { title: "Margin", explanation: "Element ke bahar ki khali jagah.", goal: "div {\n  margin: 10px;\n}", solution: ["margin:"] },
            { title: "Border", explanation: "Box ke charo taraf border lagane ke liye.", goal: "div {\n  border: 1px solid black;\n}", solution: ["border:"] }
        ]
    },
    {
        id: "layout",
        title: "Layout & Positioning",
        description: "Elements ko page par arrange karne wali properties.",
        tags: [
            { title: "Display", explanation: "Element block hoga, inline hoga ya flex/grid.", goal: "div {\n  display: flex;\n}", solution: ["display:"] },
            { title: "Position", explanation: "Element ko fix, absolute ya relative karne ke liye.", goal: "header {\n  position: fixed;\n}", solution: ["position:"] },
            { title: "Flexbox", explanation: "Items ko row ya column mein asani se sajane ke liye.", goal: "div {\n  display: flex;\n  justify-content: center;\n}", solution: ["flex", "justify-content"] },
            { title: "Grid", explanation: "Complex 2D layout (rows and columns) banane ke liye.", goal: "section {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n}", solution: ["grid", "columns"] }
        ]
    },
    {
        id: "visuals",
        title: "Visual Effects",
        description: "Sundarta badhane wali properties.",
        tags: [
            { title: "Background", explanation: "Background color ya image lagane ke liye.", goal: "body {\n  background-color: #f0f0f0;\n}", solution: ["background-color:"] },
            { title: "Box Shadow", explanation: "Box ke niche parchhayi (shadow) dikhane ke liye.", goal: "div {\n  box-shadow: 2px 2px 10px gray;\n}", solution: ["box-shadow:"] },
            { title: "Opacity", explanation: "Element ko thoda transparent banane ke liye.", goal: "img {\n  opacity: 0.5;\n}", solution: ["opacity:"] },
            { title: "Border Radius", explanation: "Kono ko gol (round) karne ke liye.", goal: "button {\n  border-radius: 8px;\n}", solution: ["border-radius:"] }
        ]
    },
    {
        id: "shapes",
        title: "CSS Shapes (आकृतियां)",
        description: "CSS se alag-alag shapes banane ka tarika.",
        tags: [
            {
                title: "Square (चौकोर)",
                explanation: "Height aur Width barabar rakhne se square banta hai.",
                goal: ".square {\n  width: 100px;\n  height: 100px;\n  background: red;\n}",
                solution: ["width: 100px", "height: 100px"]
            },
            {
                title: "Circle (गोला)",
                explanation: "Square box mein 'border-radius: 50%' lagane se circle banta hai.",
                goal: ".circle {\n  width: 100px;\n  height: 100px;\n  background: blue;\n  border-radius: 50%;\n}",
                solution: ["border-radius: 50%"]
            },
            {
                title: "Rectangle (आयत)",
                explanation: "Width ko height se zyada rakhne par rectangle banta hai.",
                goal: ".rect {\n  width: 200px;\n  height: 100px;\n  background: green;\n}",
                solution: ["width: 200px", "height: 100px"]
            },
            {
                title: "Triangle Up (त्रिकोण)",
                explanation: "Borders ka use karke triangle banaya jata hai (Width/Height zero karke).",
                goal: ".triangle {\n  width: 0;\n  height: 0;\n  border-left: 50px solid transparent;\n  border-right: 50px solid transparent;\n  border-bottom: 100px solid yellow;\n}",
                solution: ["border-left", "border-right", "border-bottom"]
            }
        ]
    },
    {
        id: "hard-shapes",
        title: "Hard Shapes (मुश्किल आकृतियां)",
        description: "Advanced CSS techniques se complex shapes banana.",
        tags: [
            {
                title: "Heart (दिल)",
                explanation: "Ek square aur do circles (::before aur ::after) ko jod kar heart banta hai.",
                goal: ".heart {\n  position: relative;\n  width: 100px;\n  height: 90px;\n}\n.heart::before,\n.heart::after {\n  position: absolute;\n  content: '';\n  left: 50px;\n  top: 0;\n  width: 50px;\n  height: 80px;\n  background: red;\n  border-radius: 50px 50px 0 0;\n  transform: rotate(-45deg);\n  transform-origin: 0 100%;\n}\n.heart::after {\n  left: 0;\n  transform: rotate(45deg);\n  transform-origin: 100% 100%;\n}",
                solution: ["transform: rotate", "border-radius"]
            },
            {
                title: "Glass (शीशा)",
                explanation: "Glassmorphism effect ke liye backdrop-filter blur aur transparent background use hota hai.",
                goal: ".glass {\n  width: 150px;\n  height: 100px;\n  background: rgba(255, 255, 255, 0.2);\n  backdrop-filter: blur(10px);\n  border: 1px solid rgba(255, 255, 255, 0.3);\n  border-radius: 10px;\n}",
                solution: ["backdrop-filter", "blur", "rgba"]
            },
            {
                title: "Human Body (मानव रूप)",
                explanation: "Alag elements se head aur body ka basic structure banana.",
                goal: "/* Head */\n.head {\n  width: 50px;\n  height: 50px;\n  background: #ffdbac;\n  border-radius: 50%;\n  margin-bottom: 5px;\n}\n/* Body */\n.body {\n  width: 60px;\n  height: 80px;\n  background: blue;\n  border-radius: 20px 20px 0 0;\n}",
                solution: ["border-radius: 50%", "margin-bottom"]
            }
        ]
    },
    {
        id: "animations",
        title: "Animations (एनिमेशन)",
        description: "Website elements ko chalta-firta banane ke liye CSS animations.",
        tags: [
            {
                title: "Pulse (धड़कना)",
                explanation: "Element ka size baar-baar bada aur chhota karne ke liye.",
                goal: "@keyframes pulse {\n  0% { transform: scale(1); }\n  50% { transform: scale(1.1); }\n  100% { transform: scale(1); }\n}\n.box {\n  animation: pulse 2s infinite;\n}",
                solution: ["@keyframes", "scale", "infinite"]
            },
            {
                title: "Rotate (घूमना)",
                explanation: "Element ko 360 degree ghumane ke liye.",
                goal: "@keyframes spin {\n  from { transform: rotate(0deg); }\n  to { transform: rotate(360deg); }\n}\n.loader {\n  animation: spin 3s linear infinite;\n}",
                solution: ["rotate(360deg)", "infinite"]
            },
            {
                title: "Bounce (उछलना)",
                explanation: "Upar-niche jump karne wala animation.",
                goal: "@keyframes bounce {\n  0%, 100% { transform: translateY(0); }\n  50% { transform: translateY(-20px); }\n}\n.ball {\n  animation: bounce 0.5s infinite;\n}",
                solution: ["translateY", "infinite"]
            },
            {
                title: "Color Change (रंग बदलना)",
                explanation: "Dhire-dhire rang badalne ke liye.",
                goal: "@keyframes color-shift {\n  0% { background: red; }\n  50% { background: blue; }\n  100% { background: yellow; }\n}\n.bg {\n  animation: color-shift 5s infinite;\n}",
                solution: ["background", "infinite"]
            }
        ]
    },
    {
        id: "easy-anim",
        title: "Easy Animations & Transitions (आसान एनिमेशन)",
        description: "Simple effects jaise zoom, rotate aur smooth change sikhein.",
        tags: [
            {
                title: "Rotate (घूमना)",
                explanation: "Hover karne par element ko ghumane ke liye.",
                goal: ".box:hover {\n  transform: rotate(45deg);\n  transition: 0.5s;\n}",
                solution: ["rotate(", "transition:"]
            },
            {
                title: "Zoom/Scale (बड़ा होना)",
                explanation: "Size ko bada karne ke liye scale ka use hota hai.",
                goal: ".image:hover {\n  transform: scale(1.2);\n  transition: 0.3s;\n}",
                solution: ["scale(", "transition:"]
            },
            {
                title: "Circle Transition (गोला बनना)",
                explanation: "Chokaur se gol banne ka smooth effect.",
                goal: ".box:hover {\n  border-radius: 50%;\n  transition: 0.5s;\n}",
                solution: ["border-radius: 50%", "transition:"]
            },
            {
                title: "Transition Duration (समय)",
                explanation: "Change kitni der mein hoga, ye transition-duration batata hai.",
                goal: ".btn {\n  transition-duration: 2s;\n}\n.btn:hover {\n  background: blue;\n}",
                solution: ["transition-duration:"]
            },
            {
                title: "Smooth Transition",
                explanation: "Sabhi changes ko smooth banane ke liye common property.",
                goal: ".box {\n  transition: all 0.5s ease-in-out;\n}\n.box:hover {\n  width: 200px;\n}",
                solution: ["transition: all"]
            }
        ]
    },
    {
        id: "auto-anim",
        title: "Auto-Looping Effects (लगातार एनिमेशन)",
        description: "Bina mouse chhuye (hover) apne aap chalne wale animation.",
        tags: [
            {
                title: "Infinite Spin (लगातार घूमना)",
                explanation: "Ye element bina ruke gol-gol ghumta rehta hai (Loading spinner ki tarah).",
                goal: "@keyframes spin {\n  from { transform: rotate(0deg); }\n  to { transform: rotate(360deg); }\n}\n.loader {\n  animation: spin 2s linear infinite;\n}",
                solution: ["infinite", "linear"]
            },
            {
                title: "Breathing Glow (चमकना)",
                explanation: "Shadow ka size kam-zyada hokar 'glow' effect deta hai.",
                goal: "@keyframes glow {\n  0% { box-shadow: 0 0 5px red; }\n  50% { box-shadow: 0 0 20px red; }\n  100% { box-shadow: 0 0 5px red; }\n}\n.box {\n  animation: glow 3s infinite;\n}",
                solution: ["box-shadow", "infinite"]
            },
            {
                title: "Auto-Slide (सरकना)",
                explanation: "Element ek side se dusri side move karta rehta hai.",
                goal: "@keyframes slide {\n  0% { transform: translateX(0); }\n  100% { transform: translateX(100px); }\n}\n.slider {\n  animation: slide 2s alternate infinite;\n}",
                solution: ["translateX", "alternate", "infinite"]
            },
            {
                title: "Heart Beat (धड़कन)",
                explanation: "Heart shape par apply karne ke liye real dhadkan wala effect.",
                goal: "@keyframes beat {\n  0%, 100% { transform: scale(1); }\n  20% { transform: scale(1.2); }\n  40% { transform: scale(1.1); }\n}\n.heart {\n  animation: beat 1s infinite;\n}",
                solution: ["scale", "infinite"]
            },
            {
                title: "3D Flip (3D में घूमना)",
                explanation: "Element ko 3D axis par lagatar ghumane ke liye (Y-axis flip).",
                goal: "@keyframes flip3d {\n  from { transform: rotateY(0deg); }\n  to { transform: rotateY(360deg); }\n}\n.card {\n  animation: flip3d 4s linear infinite;\n  perspective: 1000px;\n}",
                solution: ["rotateY", "infinite"]
            }
        ]
    },
    {
        id: "background-image",
        title: "Background Image (बैकग्राउंड इमेज)",
        description: "Page ya element ke background mein image aur patterns lagane wali properties.",
        tags: [
            {
                title: "Background Image",
                explanation: "Element ke peeche image lagane ke liye. Aap url('image_path') ka use karke internet ya local files se image load kar sakte hain. Ye website ko visually attractive banata hai.",
                goal: "body {\n  background-image: url('image.jpg');\n}",
                solution: ["background-image:"]
            },
            {
                title: "Background Repeat",
                explanation: "Agar image chhoti hai toh browser use automatic repeat (tile) kar deta hai. 'no-repeat' se image sirf ek baar dikhti hai, aur 'repeat-x' ya 'repeat-y' se horizontal ya vertical repeat control hota hai.",
                goal: "body {\n  background-repeat: no-repeat;\n}",
                solution: ["background-repeat:"]
            },
            {
                title: "Background Size",
                explanation: "'cover' ka matlab hai image poore area ko fill karegi (bitegi nahi). 'contain' se puri image bina kate dikhegi. Aap % ya px mein bhi size de sakte hain.",
                goal: "body {\n  background-size: cover;\n}",
                solution: ["background-size:"]
            },
            {
                title: "Background Position",
                explanation: "Image ko background mein kahan rakhna hai? 'center' se beech mein, 'top left' se upar kone mein. Isse focus point set kiya jata hai.",
                goal: "body {\n  background-position: center;\n}",
                solution: ["background-position:"]
            },
            {
                title: "Background Attachment",
                explanation: "'fixed' lagane se image wahi ruk jati hai jabki content scroll hota hai (Parallax effect). 'scroll' default hota hai jisme image bhi upar chali jati hai.",
                goal: "body {\n  background-attachment: fixed;\n}",
                solution: ["background-attachment:"]
            }
        ]
    },
    {
        id: "background-animation",
        title: "Background Animation (बैकग्राउंड एनिमेशन)",
        description: "Background image aur colors ko animate karke website ko dynamic banane ka tarika.",
        tags: [
            {
                title: "Scrolling Background",
                explanation: "Isme background image lagatar chalti rehti hai. 'background-position' ko animate karke aisa lagta hai jaise camera move ho raha ho. Games ya hero sections mein ye effect bahut cool lagta hai.",
                goal: "@keyframes scrollBg {\n  from { background-position: 0 0; }\n  to { background-position: 100% 0; }\n}\n.sliding-bg {\n  animation: scrollBg 10s linear infinite;\n}",
                solution: ["background-position", "infinite"]
            },
            {
                title: "Gradient Shift",
                explanation: "Background ke colors ko dhire-dhire badalne ke liye. Gradient ke colors change hote hain toh website premium aur soft lagti hai. Isme background-size ko bada karke position move ki jati hai.",
                goal: "@keyframes gradient-move {\n  0% { background-position: 0% 50%; }\n  50% { background-position: 100% 50%; }\n  100% { background-position: 0% 50%; }\n}\n.gradient-bg {\n  background: linear-gradient(270deg, #ff9a9e, #fad0c4);\n  background-size: 400% 400%;\n  animation: gradient-move 5s ease infinite;\n}",
                solution: ["linear-gradient", "infinite"]
            },
            {
                title: "Zoom Background",
                explanation: "Hover karne par ya automatic background image ko thoda zoom (scale) karne ke liye. Isse focus badhta hai. Background image ko element ke andar hi zoom kiya jata hai.",
                goal: "@keyframes zoomBg {\n  0% { transform: scale(1); }\n  100% { transform: scale(1.1); }\n}\n.zoom-box {\n  overflow: hidden;\n}\n.zoom-box:hover .image {\n  animation: zoomBg 2s forwards;\n}",
                solution: ["scale", "forwards"]
            }
        ]
    }
];

export default allCssCategories;
