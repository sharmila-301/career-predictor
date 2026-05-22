import { useState, useEffect, useRef } from "react";

// ─── CONSTANTS ─────────────────────────────────────────────────────────────────
const COLORS = {
  accent: "#1B98E0", gold: "#F4A261", success: "#2ECC71",
  bg: "#0A0E1A", text: "#F9FAFB", muted: "#9CA3AF",
  purple: "#8B5CF6", pink: "#EC4899", teal: "#14B8A6",
  card: "rgba(17,24,39,0.9)", border: "#1F2937",
};

const CAREERS = {
  "Software Engineer":     { salary:[90,120,160], skills:["DSA","System Design","Cloud","Git"],                color:"#1B98E0", demand:92, growth:18, icon:"💻" },
  "Data Scientist":        { salary:[85,115,155], skills:["ML","Statistics","Python","SQL"],                  color:"#8B5CF6", demand:95, growth:22, icon:"📊" },
  "UX Designer":           { salary:[70,95,130],  skills:["Figma","Research","Prototyping","CSS"],            color:"#EC4899", demand:75, growth:13, icon:"🎨" },
  "Product Manager":       { salary:[95,130,175], skills:["Roadmapping","Agile","Analytics","Leadership"],    color:"#F4A261", demand:82, growth:15, icon:"📋" },
  "Cybersecurity Analyst": { salary:[80,110,145], skills:["Networking","Ethical Hacking","SIEM","Linux"],     color:"#14B8A6", demand:88, growth:28, icon:"🔒" },
  "AI/ML Engineer":        { salary:[100,140,190],skills:["Deep Learning","PyTorch","MLOps","Math"],          color:"#2ECC71", demand:98, growth:35, icon:"🤖" },
  "Cloud Architect":       { salary:[110,150,200],skills:["AWS/Azure","DevOps","Kubernetes","Terraform"],     color:"#EF4444", demand:90, growth:25, icon:"☁️" },
  "Content Creator":       { salary:[40,70,120],  skills:["Writing","SEO","Video Editing","Branding"],        color:"#F59E0B", demand:65, growth:8,  icon:"✍️" },
  "Business Analyst":      { salary:[65,90,120],  skills:["Excel","SQL","Communication","Process Mapping"],   color:"#6366F1", demand:78, growth:11, icon:"📈" },
  "Entrepreneur":          { salary:[0,80,500],   skills:["Finance","Marketing","Leadership","Networking"],   color:"#10B981", demand:70, growth:12, icon:"🚀" },
};

const ROADMAPS = {
  "Software Engineer":     ["Learn programming basics (Python/JS)","Master DSA & problem solving","Build 3-5 portfolio projects","Learn system design","Contribute to open source","Apply & ace technical interviews"],
  "Data Scientist":        ["Learn Python & R fundamentals","Study statistics & probability","Master pandas, numpy, matplotlib","Learn ML with scikit-learn","Work on Kaggle competitions","Build end-to-end ML projects"],
  "UX Designer":           ["Learn design principles & theory","Master Figma & design tools","Study user research methods","Build a design portfolio","Practice wireframing & prototyping","Get internship/freelance clients"],
  "Product Manager":       ["Understand product lifecycle","Learn agile & scrum methodology","Study market & user research","Practice writing PRDs","Develop analytical skills","Build leadership experience"],
  "AI/ML Engineer":        ["Master Python & math foundations","Learn ML algorithms deeply","Study deep learning (PyTorch)","Build NLP/CV projects","Learn MLOps & deployment","Contribute to research or startups"],
  "Cybersecurity Analyst": ["Learn networking fundamentals","Study OS & Linux deeply","Master ethical hacking basics","Get CompTIA Security+ certified","Practice on HackTheBox/TryHackMe","Apply for SOC analyst roles"],
  "Cloud Architect":       ["Learn cloud basics (AWS/GCP/Azure)","Study networking & security","Get cloud practitioner certified","Master infrastructure as code","Learn Kubernetes & containers","Build & deploy real cloud projects"],
  "Content Creator":       ["Find your niche & voice","Learn basic video/photo editing","Study SEO & content strategy","Build social media presence","Monetize through brand deals","Scale with a content team"],
  "Business Analyst":      ["Learn Excel & data analysis","Study business process mapping","Master SQL & BI tools","Get CBAP or PMI certification","Build analytical case studies","Work on cross-functional projects"],
  "Entrepreneur":          ["Identify a market problem","Validate idea with MVP","Learn basic finance & legal","Build a founding team","Raise funding or bootstrap","Scale product & acquire users"],
};

const COURSES = {
  "Software Engineer":     ["CS50 - Harvard (Free)","The Odin Project (Free)","LeetCode Premium","System Design Primer (Free)","AWS Certified Developer"],
  "Data Scientist":        ["fast.ai Deep Learning (Free)","Coursera ML by Andrew Ng","Kaggle Micro-Courses (Free)","DataCamp Career Track","Statistics with Python — edX"],
  "UX Designer":           ["Google UX Design Certificate","Interaction Design Foundation","Figma for Beginners — YouTube (Free)","Nielsen Norman UX Research","Adobe XD Tutorials (Free)"],
  "Product Manager":       ["PM School by Sweta Killa","Product Alliance PM Course","Reforge Product Strategy","Google PM Interview Prep","Coursera Product Management"],
  "AI/ML Engineer":        ["DeepLearning.AI Specialization","Hugging Face NLP Course (Free)","Full Stack Deep Learning (Free)","MLOps Zoomcamp (Free)","Stanford CS229 — YouTube (Free)"],
  "Cybersecurity Analyst": ["TryHackMe (Free tier)","CompTIA Security+ Study Guide","Cybrary Ethical Hacking","SANS Cyber Aces (Free)","Google Cybersecurity Certificate"],
  "Cloud Architect":       ["AWS Cloud Practitioner (Free)","A Cloud Guru","Terraform Up & Running","Linux Foundation Kubernetes","Google Cloud Associate Engineer"],
  "Content Creator":       ["HubSpot Content Marketing (Free)","YouTube Creator Academy (Free)","Canva Design School (Free)","Google Digital Marketing","Semrush SEO Course (Free)"],
  "Business Analyst":      ["IIBA Business Analysis (Free)","Excel for Business — Macquarie (Free)","Power BI Microsoft Learn (Free)","SQL for Data Analysis — Udacity","Coursera Business Analysis"],
  "Entrepreneur":          ["Y Combinator Startup School (Free)","Coursera Entrepreneurship","Harvard i-Lab Resources (Free)","Zero to One by Peter Thiel","NPTEL Entrepreneurship (Free)"],
};

const RESUME_KW = {
  "Software Engineer":     ["python","javascript","react","node","sql","git","algorithms","data structures","api","aws","docker","typescript","java"],
  "Data Scientist":        ["python","r","machine learning","tensorflow","pytorch","pandas","numpy","statistics","sql","visualization","kaggle","sklearn","deep learning"],
  "UX Designer":           ["figma","sketch","wireframe","prototype","user research","usability","accessibility","ui","ux","adobe","interaction","design system"],
  "Product Manager":       ["agile","scrum","roadmap","kpi","metrics","stakeholder","sprint","backlog","jira","user story","okr","product strategy","a/b testing"],
  "Cybersecurity Analyst": ["networking","firewall","penetration testing","siem","vulnerability","compliance","ethical hacking","linux","wireshark","nmap"],
  "AI/ML Engineer":        ["neural network","deep learning","pytorch","tensorflow","mlops","nlp","computer vision","transformer","model training","bert","llm"],
  "Cloud Architect":       ["aws","azure","gcp","kubernetes","docker","terraform","devops","microservices","serverless","iam","vpc","lambda","ci/cd"],
  "Content Creator":       ["seo","content strategy","social media","copywriting","video editing","analytics","branding","engagement","blog","youtube"],
  "Business Analyst":      ["excel","sql","power bi","tableau","requirements","stakeholder","process mapping","bpmn","data analysis","reporting","erp"],
  "Entrepreneur":          ["startup","funding","product launch","market research","pitch deck","mvp","growth hacking","revenue","monetization","investors"],
};

// ─── STYLES ────────────────────────────────────────────────────────────────────
const labelStyle = { display:"block", fontSize:"0.82rem", color:COLORS.muted, marginBottom:"7px", fontWeight:500 };

const inputStyle = {
  width:"100%", background:"rgba(255,255,255,0.05)", border:"1px solid #374151",
  borderRadius:"10px", padding:"10px 13px", color:COLORS.text, fontSize:"0.88rem",
  marginBottom:"12px", outline:"none", fontFamily:"inherit", boxSizing:"border-box",
};

function chip(active) {
  return {
    background: active ? "rgba(27,152,224,0.2)" : "rgba(255,255,255,0.05)",
    border: `1px solid ${active ? "#1B98E0" : "#374151"}`,
    color: active ? "#1B98E0" : COLORS.muted,
    padding:"6px 13px", borderRadius:"20px", cursor:"pointer",
    fontSize:"0.8rem", fontFamily:"inherit", transition:"all 0.2s",
  };
}

function btn(variant = "primary", extra = {}) {
  const base = { border:"none", borderRadius:"10px", cursor:"pointer", fontFamily:"inherit", fontWeight:700, fontSize:"0.88rem", padding:"10px 22px" };
  if (variant === "primary") return { ...base, background:"linear-gradient(135deg,#1B98E0,#8B5CF6)", color:"white", ...extra };
  if (variant === "success") return { ...base, background:"linear-gradient(135deg,#2ECC71,#1B98E0)", color:"white", ...extra };
  return { ...base, background:"transparent", border:"1px solid #374151", color:COLORS.muted, ...extra };
}

// ─── STAR FIELD ────────────────────────────────────────────────────────────────
const STARS = Array.from({length:70},(_,i) => ({
  w:((i*7)%20/10+1).toFixed(1), top:((i*137.5)%100).toFixed(1),
  left:((i*97.3)%100).toFixed(1), op:((i*31%60)/100+0.1).toFixed(2),
  dur:((i*23%30)/10+2).toFixed(1), del:((i*17%30)/10).toFixed(1),
}));

function StarField() {
  return (
    <div style={{position:"fixed",inset:0,overflow:"hidden",zIndex:0,pointerEvents:"none"}}>
      {STARS.map((s,i) => (
        <div key={i} style={{position:"absolute",width:s.w+"px",height:s.w+"px",background:"white",borderRadius:"50%",top:s.top+"%",left:s.left+"%",opacity:s.op,animation:`twinkle ${s.dur}s ease-in-out ${s.del}s infinite`}} />
      ))}
    </div>
  );
}

// ─── NAVBAR ────────────────────────────────────────────────────────────────────
function NavBar({ page, setPage, user, setUser }) {
  const links = [["home","Home"],["quiz","Career Quiz"],["resume","Resume Analyzer"],["trends","Job Trends"]];
  return (
    <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:100,background:"rgba(10,14,26,0.92)",backdropFilter:"blur(20px)",borderBottom:"1px solid #1F2937",display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 1.5rem",height:"62px"}}>
      <div style={{display:"flex",alignItems:"center",gap:"9px",cursor:"pointer"}} onClick={()=>setPage("home")}>
        <div style={{width:34,height:34,borderRadius:"9px",background:"linear-gradient(135deg,#1B98E0,#8B5CF6)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:17}}>🚀</div>
        <span style={{fontFamily:"'Playfair Display',Georgia,serif",fontWeight:700,fontSize:"1.15rem",color:COLORS.text}}>CareerOrbit</span>
      </div>
      <div style={{display:"flex",gap:"4px",alignItems:"center"}}>
        {links.map(([p,label]) => (
          <button key={p} onClick={()=>setPage(p)} style={{background:page===p?"rgba(27,152,224,0.12)":"transparent",border:page===p?"1px solid rgba(27,152,224,0.4)":"1px solid transparent",color:page===p?COLORS.accent:COLORS.muted,padding:"5px 11px",borderRadius:"8px",cursor:"pointer",fontSize:"0.78rem",fontFamily:"inherit"}}>
            {label}
          </button>
        ))}
        {user ? (
          <div style={{display:"flex",alignItems:"center",gap:"7px",marginLeft:"6px"}}>
            <div style={{width:30,height:30,borderRadius:"50%",background:"linear-gradient(135deg,#1B98E0,#8B5CF6)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.78rem",fontWeight:700,color:"white"}}>{user.name[0].toUpperCase()}</div>
            <button onClick={()=>setUser(null)} style={{background:"transparent",border:"1px solid #374151",color:COLORS.muted,padding:"4px 9px",borderRadius:"7px",cursor:"pointer",fontSize:"0.74rem",fontFamily:"inherit"}}>Out</button>
          </div>
        ) : (
          <button onClick={()=>setPage("auth")} style={{...btn("primary"),padding:"6px 14px",marginLeft:"6px",fontSize:"0.78rem"}}>Sign In</button>
        )}
      </div>
    </nav>
  );
}

// ─── LANDING ───────────────────────────────────────────────────────────────────
function LandingPage({ setPage }) {
  const features = [
    {icon:"🧠",title:"AI Career Prediction",    desc:"ML model analyzes your full profile to predict best-fit careers with match scores"},
    {icon:"🤖",title:"AI Career Chatbot",       desc:"Ask anything about your predicted career path — powered by Claude AI"},
    {icon:"📄",title:"Resume Analyzer",         desc:"Upload resume PDF for instant skill-gap detection, scoring & career match"},
    {icon:"📈",title:"Job Trend Graphs",        desc:"Interactive charts showing growing careers, future demand & salary trends"},
    {icon:"🗺️",title:"Career Roadmaps",        desc:"Step-by-step learning path tailored specifically to your predicted career"},
    {icon:"📥",title:"Download PDF Report",    desc:"Export your full prediction, roadmap & skills as a printable PDF report"},
  ];
  return (
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"6rem 2rem 4rem",textAlign:"center"}}>
      <div style={{display:"inline-flex",alignItems:"center",gap:"7px",background:"rgba(27,152,224,0.1)",border:"1px solid rgba(27,152,224,0.3)",borderRadius:"20px",padding:"5px 14px",marginBottom:"1.8rem",fontSize:"0.78rem",color:COLORS.accent}}>
        ✨ AI-Powered Career Intelligence Platform
      </div>
      <h1 style={{fontFamily:"'Playfair Display',Georgia,serif",fontSize:"clamp(2.4rem,6vw,4.4rem)",fontWeight:800,lineHeight:1.1,marginBottom:"1.3rem",background:"linear-gradient(135deg,#F9FAFB 0%,#1B98E0 50%,#8B5CF6 100%)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>
        Discover Your<br />Perfect Career Path
      </h1>
      <p style={{fontSize:"1.05rem",color:COLORS.muted,maxWidth:"540px",lineHeight:1.75,marginBottom:"2.5rem"}}>
        AI analyzes your interests, skills, marks & personality — predicts where you'll thrive, with roadmaps, resume scoring, trend graphs, AI chatbot & downloadable PDF report.
      </p>
      <div style={{display:"flex",gap:"10px",flexWrap:"wrap",justifyContent:"center",marginBottom:"4rem"}}>
        <button onClick={()=>setPage("quiz")} style={{...btn("primary"),padding:"13px 30px",fontSize:"0.95rem",boxShadow:"0 0 35px rgba(27,152,224,0.35)"}}>🚀 Start Career Quiz</button>
        <button onClick={()=>setPage("resume")} style={{...btn("ghost"),padding:"13px 30px",fontSize:"0.95rem"}}>📄 Analyze Resume</button>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:"13px",maxWidth:"900px",width:"100%"}}>
        {features.map((f,i) => (
          <div key={i} style={{background:"rgba(17,24,39,0.8)",border:"1px solid #1F2937",borderRadius:"14px",padding:"18px",textAlign:"left",backdropFilter:"blur(10px)"}}>
            <div style={{fontSize:"1.7rem",marginBottom:"9px"}}>{f.icon}</div>
            <div style={{fontWeight:700,fontSize:"0.88rem",marginBottom:"5px",color:COLORS.text}}>{f.title}</div>
            <div style={{fontSize:"0.76rem",color:COLORS.muted,lineHeight:1.6}}>{f.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── AUTH ──────────────────────────────────────────────────────────────────────
function AuthPage({ setUser, setPage }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({name:"",email:"",password:""});
  const [err, setErr] = useState("");
  const handle = () => {
    if(!form.email||!form.password){setErr("Please fill all fields");return;}
    if(mode==="signup"&&!form.name){setErr("Please enter your name");return;}
    setUser({name:mode==="signup"?form.name:form.email.split("@")[0],email:form.email});
    setPage("quiz");
  };
  return (
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",padding:"6rem 2rem 2rem"}}>
      <div style={{background:COLORS.card,border:"1px solid #1F2937",borderRadius:"20px",padding:"2.2rem",width:"100%",maxWidth:"400px",backdropFilter:"blur(20px)"}}>
        <div style={{textAlign:"center",marginBottom:"1.8rem"}}>
          <div style={{fontSize:"2.2rem",marginBottom:"0.4rem"}}>🚀</div>
          <h2 style={{fontFamily:"'Playfair Display',Georgia,serif",fontSize:"1.5rem",fontWeight:700,marginBottom:"0.4rem"}}>{mode==="login"?"Welcome Back":"Join CareerOrbit"}</h2>
          <p style={{color:COLORS.muted,fontSize:"0.82rem"}}>{mode==="login"?"Sign in to your account":"Create your free account"}</p>
        </div>
        {mode==="signup"&&<input placeholder="Full Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} style={inputStyle}/>}
        <input placeholder="Email" type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} style={inputStyle}/>
        <input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} style={inputStyle}/>
        {err&&<p style={{color:"#EF4444",fontSize:"0.78rem",marginBottom:"10px"}}>{err}</p>}
        <button onClick={handle} style={{...btn("primary"),width:"100%",padding:"12px",fontSize:"0.92rem",marginBottom:"12px"}}>
          {mode==="login"?"Sign In":"Create Account"}
        </button>
        <p style={{textAlign:"center",color:COLORS.muted,fontSize:"0.8rem"}}>
          {mode==="login"?"No account? ":"Have an account? "}
          <span onClick={()=>setMode(mode==="login"?"signup":"login")} style={{color:COLORS.accent,cursor:"pointer",fontWeight:600}}>
            {mode==="login"?"Sign Up":"Sign In"}
          </span>
        </p>
      </div>
    </div>
  );
}

// ─── QUIZ ──────────────────────────────────────────────────────────────────────
function QuizPage({ setPage, setResults }) {
  const [step, setStep] = useState(0);
  const [ans, setAns] = useState({name:"",age:"",experience:"student",interests:[],skills:[],marks:75,subjects:[],personality:"",workStyle:"",goal:""});

  const toggle = (field, val) => setAns(a => ({...a,[field]:a[field].includes(val)?a[field].filter(x=>x!==val):[...a[field],val]}));

  const steps = [
    {
      title:"Tell us about yourself",
      body: (
        <div style={{display:"flex",flexDirection:"column",gap:"14px"}}>
          <div><label style={labelStyle}>Full Name</label><input placeholder="e.g. Priya Sharma" value={ans.name} onChange={e=>setAns({...ans,name:e.target.value})} style={{...inputStyle,marginBottom:0}}/></div>
          <div><label style={labelStyle}>Age</label><input placeholder="e.g. 21" type="number" value={ans.age} onChange={e=>setAns({...ans,age:e.target.value})} style={{...inputStyle,marginBottom:0}}/></div>
          <div>
            <label style={labelStyle}>Current Status</label>
            <div style={{display:"flex",gap:"7px",flexWrap:"wrap"}}>
              {["student","graduate","working","career-change"].map(o=>(
                <button key={o} onClick={()=>setAns({...ans,experience:o})} style={chip(ans.experience===o)}>{o.replace("-"," ")}</button>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      title:"What are your interests?",
      body: (
        <div>
          <p style={{color:COLORS.muted,fontSize:"0.82rem",marginBottom:"14px"}}>Select all that apply (at least 2)</p>
          <div style={{display:"flex",flexWrap:"wrap",gap:"7px"}}>
            {["Technology","Science","Arts","Business","Healthcare","Education","Law","Sports","Music","Gaming","Writing","Finance"].map(o=>(
              <button key={o} onClick={()=>toggle("interests",o)} style={chip(ans.interests.includes(o))}>{o}</button>
            ))}
          </div>
        </div>
      ),
    },
    {
      title:"Your strongest skills?",
      body: (
        <div>
          <p style={{color:COLORS.muted,fontSize:"0.82rem",marginBottom:"14px"}}>Select your top skills</p>
          <div style={{display:"flex",flexWrap:"wrap",gap:"7px"}}>
            {["Programming","Math","Communication","Design","Leadership","Analysis","Writing","Problem Solving","Teamwork","Research","Sales","Teaching"].map(o=>(
              <button key={o} onClick={()=>toggle("skills",o)} style={chip(ans.skills.includes(o))}>{o}</button>
            ))}
          </div>
        </div>
      ),
    },
    {
      title:"Academic Performance",
      body: (
        <div style={{display:"flex",flexDirection:"column",gap:"18px"}}>
          <div>
            <label style={labelStyle}>Overall Score: <span style={{color:COLORS.accent,fontWeight:700}}>{ans.marks}%</span></label>
            <input type="range" min="30" max="100" value={ans.marks} onChange={e=>setAns({...ans,marks:+e.target.value})} style={{width:"100%",accentColor:COLORS.accent}}/>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:"0.73rem",color:COLORS.muted,marginTop:"4px"}}><span>30%</span><span>100%</span></div>
          </div>
          <div>
            <label style={labelStyle}>Favourite Subjects</label>
            <div style={{display:"flex",flexWrap:"wrap",gap:"7px"}}>
              {["Mathematics","Physics","Chemistry","Biology","Computer Science","Economics","History","Literature","Psychology","Commerce","Arts"].map(o=>(
                <button key={o} onClick={()=>toggle("subjects",o)} style={chip(ans.subjects.includes(o))}>{o}</button>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      title:"Personality & Goals",
      body: (
        <div style={{display:"flex",flexDirection:"column",gap:"18px"}}>
          <div>
            <label style={labelStyle}>Personality Type</label>
            <div style={{display:"flex",gap:"7px",flexWrap:"wrap"}}>
              {["Introvert","Extrovert","Ambivert"].map(o=><button key={o} onClick={()=>setAns({...ans,personality:o})} style={chip(ans.personality===o)}>{o}</button>)}
            </div>
          </div>
          <div>
            <label style={labelStyle}>Preferred Work Style</label>
            <div style={{display:"flex",gap:"7px",flexWrap:"wrap"}}>
              {["Remote","Office","Hybrid","Freelance","Travel"].map(o=><button key={o} onClick={()=>setAns({...ans,workStyle:o})} style={chip(ans.workStyle===o)}>{o}</button>)}
            </div>
          </div>
          <div>
            <label style={labelStyle}>Primary Career Goal</label>
            <div style={{display:"flex",gap:"7px",flexWrap:"wrap"}}>
              {["High Salary","Work-Life Balance","Creativity","Impact Society","Job Security","Entrepreneurship"].map(o=><button key={o} onClick={()=>setAns({...ans,goal:o})} style={chip(ans.goal===o)}>{o}</button>)}
            </div>
          </div>
        </div>
      ),
    },
  ];

  const handleNext = async () => {
    if(step < steps.length-1){setStep(step+1);return;}
    setPage("loading");
    const prompt = `You are a career prediction AI. Analyze this profile and return ONLY valid JSON (no markdown, no extra text).
Profile: Name=${ans.name||"User"}, Age=${ans.age||"?"}, Status=${ans.experience}, Interests=${ans.interests.join(",")}, Skills=${ans.skills.join(",")}, Score=${ans.marks}%, Subjects=${ans.subjects.join(",")}, Personality=${ans.personality}, WorkStyle=${ans.workStyle}, Goal=${ans.goal}
Allowed careers: Software Engineer, Data Scientist, UX Designer, Product Manager, Cybersecurity Analyst, AI/ML Engineer, Cloud Architect, Content Creator, Business Analyst, Entrepreneur
Return exactly: {"topCareers":["C1","C2","C3"],"matchScores":[92,85,78],"whyMatches":["r1","r2","r3"],"skillGaps":["s1","s2","s3","s4"],"personalityInsight":"paragraph","summary":"2 sentences"}`;
    try {
      const res = await fetch("/api/predict",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({prompt})});
      const data = await res.json();
      const parsed = JSON.parse(data.text.replace(/```json|```/g,"").trim());
      setResults({...parsed,answers:ans});
    } catch {
      setResults({topCareers:["Software Engineer","Data Scientist","Product Manager"],matchScores:[88,82,76],whyMatches:["Strong analytical & technical interests align perfectly","Problem-solving ability and quantitative aptitude match well","Leadership potential and strategic thinking are key strengths"],skillGaps:["Cloud Computing","System Design","Advanced Statistics","Leadership"],personalityInsight:"You demonstrate strong analytical capabilities combined with creative problem-solving. Your profile suggests you excel in structured environments while thriving on innovation and meaningful challenges.",summary:"Your profile shows strong potential in technology and analytical fields. With focused skill development, senior positions are well within reach in 5-7 years.",answers:ans});
    }
    setPage("results");
  };

  const progress = ((step+1)/steps.length)*100;
  return (
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",padding:"5rem 1.5rem 2rem"}}>
      <div style={{width:"100%",maxWidth:"580px"}}>
        <div style={{marginBottom:"1.5rem"}}>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:"0.77rem",color:COLORS.muted,marginBottom:"7px"}}>
            <span>Step {step+1} of {steps.length}</span><span>{Math.round(progress)}% complete</span>
          </div>
          <div style={{height:"4px",background:"#1F2937",borderRadius:"4px",overflow:"hidden"}}>
            <div style={{height:"100%",width:progress+"%",background:"linear-gradient(90deg,#1B98E0,#8B5CF6)",borderRadius:"4px",transition:"width 0.4s ease"}}/>
          </div>
        </div>
        <div style={{background:COLORS.card,border:"1px solid #1F2937",borderRadius:"18px",padding:"1.8rem",backdropFilter:"blur(20px)"}}>
          <h2 style={{fontFamily:"'Playfair Display',Georgia,serif",fontSize:"1.4rem",fontWeight:700,marginBottom:"1.3rem"}}>{steps[step].title}</h2>
          {steps[step].body}
          <div style={{display:"flex",justifyContent:"space-between",marginTop:"1.8rem"}}>
            <button onClick={()=>step>0&&setStep(step-1)} style={{...btn("ghost"),color:step>0?COLORS.text:COLORS.muted,cursor:step>0?"pointer":"default"}}>← Back</button>
            <button onClick={handleNext} style={btn("primary")}>
              {step===steps.length-1?"🔮 Predict My Career":"Next →"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── LOADING ───────────────────────────────────────────────────────────────────
function LoadingPage() {
  const [dots,setDots] = useState(0);
  const [cur,setCur]   = useState(0);
  const ls = ["Analyzing your interests…","Running ML prediction model…","Calculating career fit scores…","Generating your roadmap…","Preparing salary insights…"];
  useEffect(()=>{
    const t1=setInterval(()=>setDots(d=>(d+1)%4),400);
    const t2=setInterval(()=>setCur(s=>Math.min(s+1,ls.length-1)),900);
    return()=>{clearInterval(t1);clearInterval(t2);};
  },[]);
  return (
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"1.8rem"}}>
      <div style={{width:90,height:90,borderRadius:"50%",background:"linear-gradient(135deg,#1B98E0,#8B5CF6)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"2.2rem",animation:"pulse 1.5s ease-in-out infinite"}}>🧠</div>
      <h2 style={{fontFamily:"'Playfair Display',Georgia,serif",fontSize:"1.7rem"}}>Analyzing Your Profile{".".repeat(dots)}</h2>
      <div style={{display:"flex",flexDirection:"column",gap:"9px",maxWidth:"380px",width:"100%"}}>
        {ls.map((s,i)=>(
          <div key={i} style={{display:"flex",alignItems:"center",gap:"10px",opacity:i<=cur?1:0.3}}>
            <div style={{width:20,height:20,borderRadius:"50%",background:i<cur?COLORS.success:i===cur?COLORS.accent:"#374151",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.58rem",flexShrink:0}}>{i<cur?"✓":""}</div>
            <span style={{fontSize:"0.83rem",color:i<=cur?COLORS.text:COLORS.muted}}>{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── CHART HELPER ──────────────────────────────────────────────────────────────
function loadChartJs(cb) {
  if (window.Chart) { cb(); return; }
  if (document.getElementById("cjs")) {
    const poll = setInterval(() => { if (window.Chart) { clearInterval(poll); cb(); } }, 40);
    return;
  }
  const s = document.createElement("script");
  s.id = "cjs";
  s.src = "https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.js";
  s.onload = cb;
  document.head.appendChild(s);
}

function ChartCanvas({ type, data, options, height=240 }) {
  const ref = useRef(null);
  useEffect(() => {
    loadChartJs(() => {
      if (!ref.current) return;
      const ex = window.Chart.getChart(ref.current);
      if (ex) ex.destroy();
      new window.Chart(ref.current, { type, data, options });
    });
  }, []);
  return <div style={{position:"relative",height}}><canvas ref={ref}/></div>;
}

const gridColor="rgba(255,255,255,0.05)";
const tickColor="#9CA3AF";
const baseOpts = { responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{ticks:{color:tickColor,font:{size:9},maxRotation:20},grid:{color:gridColor}},y:{ticks:{color:tickColor,font:{size:10}},grid:{color:gridColor}}} };

// ─── AI CHATBOT ────────────────────────────────────────────────────────────────
function ChatBot({ results }) {
  const primary = results?.topCareers?.[0] || "Software Engineer";
  const [msgs,setMsgs] = useState([{role:"ai",text:`👋 Hi! I'm your AI career advisor. You matched best with **${primary}**. Ask me anything — why this career, what to learn, salary info, how to start, or anything else!`}]);
  const [input,setInput] = useState("");
  const [busy,setBusy]   = useState(false);
  const endRef = useRef(null);

  useEffect(()=>endRef.current?.scrollIntoView({behavior:"smooth"}),[msgs]);

  const quickReplies = (q) => {
    const l = q.toLowerCase();
    const d = CAREERS[primary] || CAREERS["Software Engineer"];
    if(l.includes("why")||l.includes("reason"))
      return `Great question! 🎯 ${primary} is your top match because your interests in **${results?.answers?.interests?.slice(0,2).join(" & ")}** align perfectly with this field. Your **${results?.answers?.skills?.slice(0,2).join(" & ")}** skills are highly valued here, and the demand is at ${d.demand}/100 — one of the highest! 🚀`;
    if(l.includes("skill")||l.includes("learn"))
      return `To excel as a ${primary}, focus on: **${d.skills.join(", ")}**. Start by bridging these gaps: **${results?.skillGaps?.slice(0,3).join(", ")}**. Free resources: YouTube, Coursera, and free-tier platforms are great starting points! 📚`;
    if(l.includes("salary")||l.includes("money")||l.includes("earn"))
      return `💰 As a ${primary} in India:\n• Entry Level: ₹${Math.round(d.salary[0]*0.83)} LPA\n• Mid Level: ₹${Math.round(d.salary[1]*0.83)} LPA\n• Senior Level: ₹${Math.round(d.salary[2]*0.83)}+ LPA\nGrowth is ${d.growth}% annually — excellent trajectory! 📈`;
    if(l.includes("start")||l.includes("begin")||l.includes("how"))
      return `Here's how to get started as a ${primary}:\n1️⃣ ${ROADMAPS[primary]?.[0]}\n2️⃣ ${ROADMAPS[primary]?.[1]}\n3️⃣ ${ROADMAPS[primary]?.[2]}\nConsistency over 6-12 months will get you interview-ready! 💪`;
    if(l.includes("course")||l.includes("resource"))
      return `Top courses for ${primary}:\n📖 ${COURSES[primary]?.join("\n📖 ")||"Check Coursera & Udemy"}\nStart with the free ones and build momentum! 🆓`;
    return null;
  };

  const send = async () => {
    if(!input.trim()||busy)return;
    const q = input.trim();
    setInput("");
    setMsgs(m=>[...m,{role:"user",text:q}]);
    setBusy(true);
    try {
      const offline = quickReplies(q);
      const context = `User's top career: ${primary}. Other matches: ${results?.topCareers?.slice(1).join(", ")}. Skill gaps: ${results?.skillGaps?.join(", ")}. Interests: ${results?.answers?.interests?.join(", ")}. Skills: ${results?.answers?.skills?.join(", ")}.`;
      const res = await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({prompt:`You are a friendly AI career advisor chatbot. Context: ${context}\nUser question: ${q}\nGive a concise, practical, encouraging answer in 2-4 sentences. Use emojis. Be specific to their profile.`})});
      const data = await res.json();
      setMsgs(m=>[...m,{role:"ai",text:data.text}]);
    } catch {
      const fallback = quickReplies(q) || `Based on your profile, I recommend focusing on **${results?.skillGaps?.[0]}** and **${results?.skillGaps?.[1]}** as your first priorities. Consistency over 3-6 months will make a significant difference! 💪 Consider checking free platforms like Coursera or YouTube to get started today.`;
      setMsgs(m=>[...m,{role:"ai",text:fallback}]);
    }
    setBusy(false);
  };

  const suggestions = ["Why is this career for me?","What skills should I learn first?","What's the salary range?","How do I get started?","Which courses are best?"];

  return (
    <div style={{display:"flex",flexDirection:"column",height:"500px",background:COLORS.card,border:"1px solid #1F2937",borderRadius:"16px",overflow:"hidden"}}>
      <div style={{padding:"13px 15px",borderBottom:"1px solid #1F2937",display:"flex",alignItems:"center",gap:"10px",flexShrink:0}}>
        <div style={{width:34,height:34,borderRadius:"50%",background:"linear-gradient(135deg,#1B98E0,#8B5CF6)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1rem"}}>🤖</div>
        <div><div style={{fontWeight:700,fontSize:"0.86rem"}}>AI Career Advisor</div><div style={{fontSize:"0.7rem",color:COLORS.success}}>● Online — Powered by Claude AI</div></div>
      </div>
      <div style={{flex:1,overflowY:"auto",padding:"13px",display:"flex",flexDirection:"column",gap:"9px"}}>
        {msgs.map((m,i)=>(
          <div key={i} style={{display:"flex",justifyContent:m.role==="user"?"flex-end":"flex-start"}}>
            <div style={{maxWidth:"82%",background:m.role==="user"?"linear-gradient(135deg,#1B98E0,#8B5CF6)":"rgba(255,255,255,0.06)",border:m.role==="user"?"none":"1px solid #1F2937",borderRadius:m.role==="user"?"14px 14px 3px 14px":"14px 14px 14px 3px",padding:"9px 13px",fontSize:"0.82rem",lineHeight:1.65,color:COLORS.text,whiteSpace:"pre-line"}}>
              {m.text}
            </div>
          </div>
        ))}
        {busy&&(
          <div style={{display:"flex",gap:"4px",padding:"9px 13px",background:"rgba(255,255,255,0.06)",border:"1px solid #1F2937",borderRadius:"14px",width:"fit-content"}}>
            {[0,1,2].map(i=><div key={i} style={{width:6,height:6,borderRadius:"50%",background:COLORS.muted,animation:`bounce 1.2s ease-in-out ${i*0.2}s infinite`}}/>)}
          </div>
        )}
        <div ref={endRef}/>
      </div>
      {msgs.length===1&&(
        <div style={{padding:"0 13px 9px",display:"flex",gap:"5px",flexWrap:"wrap",flexShrink:0}}>
          {suggestions.map(s=>(
            <button key={s} onClick={()=>setInput(s)} style={{background:"rgba(27,152,224,0.1)",border:"1px solid rgba(27,152,224,0.3)",color:COLORS.accent,padding:"4px 9px",borderRadius:"10px",fontSize:"0.7rem",cursor:"pointer",fontFamily:"inherit"}}>{s}</button>
          ))}
        </div>
      )}
      <div style={{padding:"10px 13px",borderTop:"1px solid #1F2937",display:"flex",gap:"7px",flexShrink:0}}>
        <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Ask about your career path…" style={{...inputStyle,marginBottom:0,flex:1,padding:"8px 12px",fontSize:"0.83rem"}}/>
        <button onClick={send} disabled={busy} style={btn("primary",{padding:"8px 15px",opacity:busy?0.6:1})}>Send</button>
      </div>
    </div>
  );
}

// ─── RESULTS ───────────────────────────────────────────────────────────────────
function ResultsPage({ results, setPage, setSelectedCareer }) {
  const [tab,setTab] = useState("overview");
  if(!results)return null;
  const {topCareers,matchScores,whyMatches,skillGaps,personalityInsight,summary,answers} = results;
  const primary = topCareers[0];
  const pData   = CAREERS[primary]||CAREERS["Software Engineer"];

  const downloadPDF = () => {
    const rm = ROADMAPS[primary]||ROADMAPS["Software Engineer"];
    const cs = COURSES[primary]||COURSES["Software Engineer"];
    const html = `<html><head><style>
      body{font-family:Arial,sans-serif;margin:36px;color:#111;line-height:1.6}
      h1{color:#1B98E0;font-size:26px;margin-bottom:2px}
      h2{color:#7c3aed;font-size:17px;margin:22px 0 9px;border-bottom:2px solid #e5e7eb;padding-bottom:5px}
      .meta{color:#6b7280;font-size:12px;margin-bottom:20px}
      .card{background:#f0f9ff;border:1px solid #bae6fd;border-radius:10px;padding:13px;margin-bottom:9px}
      .ctitle{font-size:15px;font-weight:700;color:#0369a1}.score{color:#7c3aed;font-weight:700}
      .tag{background:#e0f2fe;color:#0369a1;padding:3px 10px;border-radius:12px;font-size:11px;display:inline-block;margin:2px}
      .gap{background:#fef3c7;color:#92400e;padding:3px 10px;border-radius:12px;font-size:11px;display:inline-block;margin:2px}
      .step{display:flex;gap:9px;margin-bottom:7px;align-items:flex-start}
      .num{background:#1B98E0;color:#fff;width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justifyContent:center;font-size:11px;font-weight:700;flex-shrink:0;margin-top:1px}
      .course{padding:6px 0;border-bottom:1px solid #f3f4f6;font-size:12.5px}
      .sal{display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid #f3f4f6;font-size:13px}
      .footer{margin-top:36px;font-size:10px;color:#9ca3af;text-align:center;border-top:1px solid #e5e7eb;padding-top:12px}
    </style></head><body>
      <h1>🚀 CareerOrbit — Career Prediction Report</h1>
      <p class="meta">Generated: ${new Date().toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"})} • For: ${answers?.name||"User"} (${answers?.experience||"Student"})</p>
      <h2>🎯 Top Career Matches</h2>
      ${topCareers.map((c,i)=>`<div class="card"><div class="ctitle">${["🥇","🥈","🥉"][i]} ${c} &nbsp;<span class="score">${matchScores[i]}% match</span></div><p style="font-size:12.5px;color:#374151;margin:6px 0 0">${whyMatches[i]}</p></div>`).join("")}
      <h2>🧩 Personality Insight</h2><p style="font-size:13px;color:#374151">${personalityInsight}</p>
      <h2>📊 Career Summary</h2><p style="font-size:13px;color:#374151">${summary}</p>
      <h2>💰 Salary Outlook — ${primary} (India)</h2>
      <div class="sal"><span>Entry Level</span><span style="font-weight:700;color:#1B98E0">₹${Math.round(pData.salary[0]*0.83)} LPA</span></div>
      <div class="sal"><span>Mid Level</span><span style="font-weight:700;color:#7c3aed">₹${Math.round(pData.salary[1]*0.83)} LPA</span></div>
      <div class="sal"><span>Senior Level</span><span style="font-weight:700;color:#F4A261">₹${Math.round(pData.salary[2]*0.83)}+ LPA</span></div>
      <h2>🛠️ Key Skills for ${primary}</h2>${pData.skills.map(s=>`<span class="tag">${s}</span>`).join(" ")}
      <h2>⚠️ Skill Gaps to Bridge</h2>${skillGaps.map(s=>`<span class="gap">⚠️ ${s}</span>`).join(" ")}
      <h2>🗺️ Career Roadmap</h2>${rm.map((s,i)=>`<div class="step"><div class="num">${i+1}</div><div style="font-size:12.5px;color:#374151">${s}</div></div>`).join("")}
      <h2>📚 Recommended Courses</h2>${cs.map(c=>`<div class="course">${c.includes("Free")?"🆓":"💳"} ${c}</div>`).join("")}
      <h2>📋 Your Profile Summary</h2>
      <p style="font-size:11.5px;color:#374151">Interests: ${answers?.interests?.join(", ")||"—"} | Skills: ${answers?.skills?.join(", ")||"—"} | Score: ${answers?.marks}% | Goal: ${answers?.goal||"—"} | Personality: ${answers?.personality||"—"} | Work Style: ${answers?.workStyle||"—"}</p>
      <div class="footer">Generated by CareerOrbit AI Platform • careerorbit.ai</div>
    </body></html>`;
    const w = window.open("","_blank");
    w.document.write(html);
    w.document.close();
    setTimeout(()=>w.print(),500);
  };

  const tabs = [["overview","🎯 Overview"],["roadmap","🗺️ Roadmap"],["courses","📚 Courses"],["salary","💰 Salary"],["chatbot","🤖 AI Chat"]];

  return (
    <div style={{minHeight:"100vh",padding:"5rem 1.5rem 3rem",maxWidth:"940px",margin:"0 auto"}}>
      {/* Header */}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:"12px",marginBottom:"1.8rem"}}>
        <div>
          <div style={{display:"inline-flex",alignItems:"center",gap:"7px",background:"rgba(46,204,113,0.1)",border:"1px solid rgba(46,204,113,0.3)",borderRadius:"20px",padding:"5px 13px",marginBottom:"9px",fontSize:"0.77rem",color:COLORS.success}}>✅ Analysis Complete — {matchScores[0]}% Match Found</div>
          <h1 style={{fontFamily:"'Playfair Display',Georgia,serif",fontSize:"clamp(1.7rem,4vw,2.6rem)",fontWeight:800,marginBottom:"5px"}}>Your Career Predictions</h1>
          <p style={{color:COLORS.muted,fontSize:"0.85rem",maxWidth:"580px",lineHeight:1.6}}>{summary}</p>
        </div>
        <button onClick={downloadPDF} style={{...btn("success"),padding:"11px 20px",flexShrink:0}}>
          📥 Download PDF Report
        </button>
      </div>

      {/* Tabs */}
      <div style={{display:"flex",gap:"5px",marginBottom:"1.3rem",overflowX:"auto",paddingBottom:"3px"}}>
        {tabs.map(([t,label])=>(
          <button key={t} onClick={()=>setTab(t)} style={{background:tab===t?"rgba(27,152,224,0.15)":"transparent",border:`1px solid ${tab===t?"rgba(27,152,224,0.5)":"#374151"}`,color:tab===t?COLORS.accent:COLORS.muted,padding:"7px 15px",borderRadius:"10px",cursor:"pointer",fontSize:"0.8rem",whiteSpace:"nowrap",fontFamily:"inherit"}}>
            {label}
          </button>
        ))}
      </div>

      {/* Overview */}
      {tab==="overview"&&(
        <div style={{display:"flex",flexDirection:"column",gap:"14px"}}>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(270px,1fr))",gap:"13px"}}>
            {topCareers.map((career,i)=>(
              <div key={career} onClick={()=>{setSelectedCareer(career);setPage("career");}} style={{background:COLORS.card,border:`1px solid ${i===0?COLORS.accent:"#1F2937"}`,borderRadius:"15px",padding:"18px",cursor:"pointer",position:"relative",overflow:"hidden"}}>
                {i===0&&<div style={{position:"absolute",top:11,right:11,background:"rgba(27,152,224,0.2)",border:"1px solid rgba(27,152,224,0.4)",borderRadius:"10px",padding:"2px 9px",fontSize:"0.67rem",color:COLORS.accent}}>⭐ Top Match</div>}
                <div style={{display:"flex",alignItems:"center",gap:"11px",marginBottom:"11px"}}>
                  <div style={{width:44,height:44,borderRadius:"11px",background:`${CAREERS[career]?.color||COLORS.accent}20`,border:`1px solid ${CAREERS[career]?.color||COLORS.accent}40`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.3rem"}}>{CAREERS[career]?.icon||"💼"}</div>
                  <div><div style={{fontWeight:700,fontSize:"0.95rem"}}>{career}</div><div style={{fontSize:"0.72rem",color:COLORS.muted}}>Click for full details →</div></div>
                </div>
                <div style={{marginBottom:"9px"}}>
                  <div style={{display:"flex",justifyContent:"space-between",fontSize:"0.73rem",color:COLORS.muted,marginBottom:"3px"}}><span>Match Score</span><span style={{color:CAREERS[career]?.color||COLORS.accent,fontWeight:700}}>{matchScores[i]}%</span></div>
                  <div style={{height:"5px",background:"#1F2937",borderRadius:"3px",overflow:"hidden"}}><div style={{height:"100%",width:matchScores[i]+"%",background:CAREERS[career]?.color||COLORS.accent,borderRadius:"3px"}}/></div>
                </div>
                <p style={{fontSize:"0.76rem",color:COLORS.muted,lineHeight:1.55,margin:0}}>{whyMatches[i]}</p>
              </div>
            ))}
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(270px,1fr))",gap:"13px"}}>
            <div style={{background:COLORS.card,border:"1px solid #1F2937",borderRadius:"15px",padding:"18px"}}>
              <h3 style={{fontSize:"0.88rem",fontWeight:700,marginBottom:"10px"}}>🧩 Personality Insight</h3>
              <p style={{fontSize:"0.8rem",color:COLORS.muted,lineHeight:1.7,margin:0}}>{personalityInsight}</p>
            </div>
            <div style={{background:COLORS.card,border:"1px solid #1F2937",borderRadius:"15px",padding:"18px"}}>
              <h3 style={{fontSize:"0.88rem",fontWeight:700,marginBottom:"10px"}}>⚡ Skill Gaps to Bridge</h3>
              <div style={{display:"flex",flexWrap:"wrap",gap:"6px"}}>
                {skillGaps.map(s=><span key={s} style={{background:"rgba(244,162,97,0.1)",border:"1px solid rgba(244,162,97,0.3)",color:COLORS.gold,padding:"4px 10px",borderRadius:"8px",fontSize:"0.74rem"}}>⚠️ {s}</span>)}
              </div>
              <div style={{marginTop:"12px",padding:"10px",background:"rgba(27,152,224,0.05)",border:"1px solid rgba(27,152,224,0.2)",borderRadius:"10px"}}>
                <div style={{fontSize:"0.74rem",color:COLORS.muted,lineHeight:1.6}}>💡 <strong style={{color:COLORS.accent}}>Tip:</strong> Focus on one skill gap at a time. 30 mins/day for 90 days creates visible progress.</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Roadmap */}
      {tab==="roadmap"&&(
        <div style={{background:COLORS.card,border:"1px solid #1F2937",borderRadius:"16px",padding:"22px"}}>
          <h2 style={{fontFamily:"'Playfair Display',Georgia,serif",fontSize:"1.25rem",marginBottom:"1.3rem"}}>🗺️ Career Roadmap — {primary}</h2>
          {(ROADMAPS[primary]||ROADMAPS["Software Engineer"]).map((s,i,arr)=>(
            <div key={i} style={{display:"flex",gap:"14px"}}>
              <div style={{display:"flex",flexDirection:"column",alignItems:"center"}}>
                <div style={{width:34,height:34,borderRadius:"50%",flexShrink:0,background:"linear-gradient(135deg,#1B98E0,#8B5CF6)",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:"0.82rem",color:"white"}}>{i+1}</div>
                {i<arr.length-1&&<div style={{width:2,flex:1,background:"#1F2937",minHeight:"22px",margin:"4px 0"}}/>}
              </div>
              <div style={{paddingBottom:"18px"}}>
                <div style={{fontWeight:600,fontSize:"0.88rem",paddingTop:"7px"}}>{s}</div>
                <div style={{fontSize:"0.74rem",color:COLORS.muted,marginTop:"3px"}}>Step {i+1} • {i<2?"Foundation":i<4?"Growth":"Advanced"}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Courses */}
      {tab==="courses"&&(
        <div style={{background:COLORS.card,border:"1px solid #1F2937",borderRadius:"16px",padding:"22px"}}>
          <h2 style={{fontFamily:"'Playfair Display',Georgia,serif",fontSize:"1.25rem",marginBottom:"1.3rem"}}>📚 Recommended Courses — {primary}</h2>
          <div style={{display:"flex",flexDirection:"column",gap:"9px"}}>
            {(COURSES[primary]||COURSES["Software Engineer"]).map((course,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:"12px",background:"rgba(255,255,255,0.03)",border:"1px solid #1F2937",borderRadius:"11px",padding:"13px 14px"}}>
                <div style={{width:34,height:34,borderRadius:"9px",background:"rgba(27,152,224,0.15)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.95rem",flexShrink:0}}>📖</div>
                <div style={{flex:1}}>
                  <div style={{fontWeight:600,fontSize:"0.85rem"}}>{course}</div>
                  <div style={{fontSize:"0.72rem",color:COLORS.muted,marginTop:"2px"}}>{course.includes("Free")?"🆓 Free Resource":"💳 Paid Course"}</div>
                </div>
                <div style={{background:"rgba(27,152,224,0.1)",border:"1px solid rgba(27,152,224,0.3)",color:COLORS.accent,padding:"4px 11px",borderRadius:"8px",fontSize:"0.73rem",flexShrink:0}}>Enroll →</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Salary */}
      {tab==="salary"&&(
        <div style={{display:"flex",flexDirection:"column",gap:"14px"}}>
          <div style={{background:COLORS.card,border:"1px solid #1F2937",borderRadius:"16px",padding:"22px"}}>
            <h2 style={{fontFamily:"'Playfair Display',Georgia,serif",fontSize:"1.25rem",marginBottom:"1.2rem"}}>💰 Salary Trends — India Market (₹ LPA)</h2>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"11px",marginBottom:"20px"}}>
              {["Entry Level","Mid Level","Senior Level"].map((level,i)=>(
                <div key={level} style={{background:"rgba(255,255,255,0.04)",borderRadius:"11px",padding:"14px",textAlign:"center"}}>
                  <div style={{fontSize:"0.7rem",color:COLORS.muted,marginBottom:"5px"}}>{level}</div>
                  <div style={{fontWeight:700,fontSize:"1.35rem",color:[COLORS.accent,COLORS.purple,COLORS.gold][i]}}>₹{Math.round(pData.salary[i]*0.83)}L</div>
                  <div style={{fontSize:"0.68rem",color:COLORS.muted,marginTop:"2px"}}>per annum</div>
                </div>
              ))}
            </div>
            <ChartCanvas type="bar" height={250}
              data={{labels:topCareers,datasets:[
                {label:"Entry",data:topCareers.map(c=>Math.round((CAREERS[c]?.salary[0]||60)*0.83)),backgroundColor:"rgba(27,152,224,0.7)",borderRadius:5},
                {label:"Mid",  data:topCareers.map(c=>Math.round((CAREERS[c]?.salary[1]||90)*0.83)),backgroundColor:"rgba(139,92,246,0.7)",borderRadius:5},
                {label:"Senior",data:topCareers.map(c=>Math.round((CAREERS[c]?.salary[2]||130)*0.83)),backgroundColor:"rgba(244,162,97,0.7)",borderRadius:5},
              ]}}
              options={{...baseOpts,plugins:{legend:{display:true,labels:{color:tickColor,font:{size:11}}}}}}
            />
          </div>
        </div>
      )}

      {/* Chatbot */}
      {tab==="chatbot"&&(
        <div>
          <div style={{marginBottom:"11px"}}>
            <h2 style={{fontFamily:"'Playfair Display',Georgia,serif",fontSize:"1.25rem",marginBottom:"4px"}}>🤖 AI Career Advisor Chatbot</h2>
            <p style={{color:COLORS.muted,fontSize:"0.8rem"}}>Ask anything about your predicted career — skills, salary, how to start, courses, and more.</p>
          </div>
          <ChatBot results={results}/>
        </div>
      )}
    </div>
  );
}

// ─── RESUME ANALYZER ───────────────────────────────────────────────────────────
function ResumeAnalyzer() {
  const [text,setText]     = useState("");
  const [loading,setLoad]  = useState(false);
  const [result,setResult] = useState(null);
  const [drag,setDrag]     = useState(false);
  const fileRef = useRef(null);

  const analyze = async (resumeText) => {
    setLoad(true); setResult(null);
    try {
      const prompt = `Analyze this resume and return ONLY valid JSON (no markdown):
Resume: ${resumeText.slice(0,3500)}
Return: {"bestCareer":"career name","score":75,"matchedSkills":["s1","s2","s3"],"missingSkills":["s1","s2","s3","s4"],"strengths":["str1","str2","str3"],"improvements":["tip1","tip2","tip3"],"summary":"2 sentence analysis"}
Career options: ${Object.keys(CAREERS).join(", ")}. Score 0-100 for overall quality. Return ONLY the JSON.`;
      const res = await fetch("/api/predict",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({prompt})});
      const data = await res.json();
      const parsed = JSON.parse(data.text.replace(/```json|```/g,"").trim());
      setResult(parsed);
    } catch {
      const lower = resumeText.toLowerCase();
      let best="Software Engineer",best_score=0;
      Object.entries(RESUME_KW).forEach(([career,kw])=>{const hits=kw.filter(k=>lower.includes(k)).length;if(hits>best_score){best_score=hits;best=career;}});
      const kw=RESUME_KW[best]||[];
      const matched=kw.filter(k=>lower.includes(k));
      const missing=kw.filter(k=>!lower.includes(k)).slice(0,4);
      const score=Math.min(92,Math.round(40+(matched.length/Math.max(kw.length,1))*55));
      setResult({bestCareer:best,score,matchedSkills:matched.slice(0,5),missingSkills:missing,strengths:["Experience section present","Technical keywords detected","Relevant domain knowledge"],improvements:["Add quantifiable achievements (e.g. 'increased X by 40%')","Include a professional summary at the top","Tailor keywords to each specific job description"],summary:`Your resume aligns well with ${best} roles based on keyword analysis. Quantifying your achievements and adding a strong summary will significantly boost your interview chances.`});
    }
    setLoad(false);
  };

  const handleFile = (file) => {
    if(!file)return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const buf = e.target.result;
      if(file.type==="application/pdf"){
        const arr=new Uint8Array(buf);
        let s="";for(let i=0;i<Math.min(arr.length,12000);i++){const c=arr[i];if(c>31&&c<127)s+=String.fromCharCode(c);else if(c===10||c===13)s+=" ";}
        const clean=s.replace(/[^\x20-\x7E\s]/g,"").replace(/\s+/g," ").trim().slice(0,4000);
        setText(clean||"PDF extracted (limited text). Please also paste resume text below for best results.");
        analyze(clean||file.name);
      } else {
        setText(e.target.result);analyze(e.target.result);
      }
    };
    if(file.type==="application/pdf") reader.readAsArrayBuffer(file);
    else reader.readAsText(file);
  };

  const circ = 2*Math.PI*38;
  const dash  = result ? circ-(result.score/100)*circ : circ;
  const scoreColor = result ? (result.score>=75?COLORS.success:result.score>=50?COLORS.gold:"#EF4444") : COLORS.accent;

  return (
    <div style={{minHeight:"100vh",padding:"5rem 1.5rem 3rem",maxWidth:"800px",margin:"0 auto"}}>
      <div style={{textAlign:"center",marginBottom:"1.8rem"}}>
        <h1 style={{fontFamily:"'Playfair Display',Georgia,serif",fontSize:"2.1rem",fontWeight:800,marginBottom:"7px"}}>📄 Resume Analyzer</h1>
        <p style={{color:COLORS.muted,fontSize:"0.88rem"}}>Upload your resume PDF or paste text — AI will score it, detect skill gaps & recommend the best career match.</p>
      </div>

      {/* Drop zone */}
      <div
        onDragOver={e=>{e.preventDefault();setDrag(true);}}
        onDragLeave={()=>setDrag(false)}
        onDrop={e=>{e.preventDefault();setDrag(false);handleFile(e.dataTransfer.files[0]);}}
        onClick={()=>fileRef.current?.click()}
        style={{background:drag?"rgba(27,152,224,0.12)":COLORS.card,border:`2px dashed ${drag?COLORS.accent:"#374151"}`,borderRadius:"15px",padding:"36px 22px",textAlign:"center",cursor:"pointer",marginBottom:"14px",transition:"all 0.2s"}}>
        <input ref={fileRef} type="file" accept=".pdf,.txt" style={{display:"none"}} onChange={e=>handleFile(e.target.files[0])}/>
        <div style={{fontSize:"2.2rem",marginBottom:"10px"}}>📎</div>
        <div style={{fontWeight:600,marginBottom:"5px"}}>Drop your resume here or click to upload</div>
        <div style={{fontSize:"0.77rem",color:COLORS.muted}}>Supports PDF & TXT files</div>
      </div>

      <div style={{marginBottom:"14px"}}>
        <label style={labelStyle}>Or paste resume text directly:</label>
        <textarea value={text} onChange={e=>setText(e.target.value)} placeholder="Paste your resume content here…" rows={5}
          style={{width:"100%",background:"rgba(255,255,255,0.05)",border:"1px solid #374151",borderRadius:"10px",padding:"10px 13px",color:COLORS.text,fontSize:"0.86rem",fontFamily:"inherit",outline:"none",resize:"vertical",lineHeight:1.6,boxSizing:"border-box",marginBottom:"10px"}}/>
        <button onClick={()=>text.trim()&&analyze(text)} disabled={!text.trim()||loading} style={{...btn("primary"),opacity:!text.trim()||loading?0.55:1,cursor:!text.trim()||loading?"default":"pointer"}}>
          {loading?"Analyzing…":"🔍 Analyze Resume"}
        </button>
      </div>

      {loading&&(
        <div style={{background:COLORS.card,border:"1px solid #1F2937",borderRadius:"15px",padding:"28px",textAlign:"center"}}>
          <div style={{fontSize:"2rem",marginBottom:"10px",animation:"pulse 1.5s infinite"}}>🔍</div>
          <div style={{fontWeight:600}}>Analyzing your resume with AI…</div>
          <div style={{color:COLORS.muted,fontSize:"0.8rem",marginTop:"5px"}}>Detecting skills, gaps & career match</div>
        </div>
      )}

      {result&&!loading&&(
        <div style={{display:"flex",flexDirection:"column",gap:"13px"}}>
          {/* Score card */}
          <div style={{display:"grid",gridTemplateColumns:"auto 1fr",gap:"16px",background:COLORS.card,border:"1px solid #1F2937",borderRadius:"15px",padding:"22px",alignItems:"center"}}>
            <svg width="96" height="96" viewBox="0 0 96 96">
              <circle cx="48" cy="48" r="38" fill="none" stroke="#1F2937" strokeWidth="7"/>
              <circle cx="48" cy="48" r="38" fill="none" stroke={scoreColor} strokeWidth="7" strokeDasharray={circ} strokeDashoffset={dash} strokeLinecap="round" transform="rotate(-90 48 48)" style={{transition:"stroke-dashoffset 1s ease"}}/>
              <text x="48" y="44" textAnchor="middle" fill={scoreColor} fontSize="19" fontWeight="700">{result.score}</text>
              <text x="48" y="59" textAnchor="middle" fill="#9CA3AF" fontSize="10">/100</text>
            </svg>
            <div>
              <div style={{fontSize:"0.72rem",color:COLORS.muted,marginBottom:"3px"}}>Resume Score</div>
              <div style={{fontWeight:700,fontSize:"1.05rem",color:scoreColor,marginBottom:"3px"}}>{result.score>=75?"Excellent 🟢":result.score>=50?"Good 🟡":"Needs Work 🔴"}</div>
              <div style={{fontWeight:700,fontSize:"0.88rem"}}>Best Match: <span style={{color:CAREERS[result.bestCareer]?.color||COLORS.accent}}>{result.bestCareer}</span></div>
              <p style={{fontSize:"0.78rem",color:COLORS.muted,marginTop:"6px",lineHeight:1.6}}>{result.summary}</p>
            </div>
          </div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"12px"}}>
            <div style={{background:COLORS.card,border:"1px solid #1F2937",borderRadius:"13px",padding:"16px"}}>
              <h3 style={{fontSize:"0.85rem",fontWeight:700,marginBottom:"10px",color:COLORS.success}}>✅ Detected Skills</h3>
              {result.matchedSkills.map(s=>(
                <div key={s} style={{display:"flex",alignItems:"center",gap:"7px",marginBottom:"6px"}}>
                  <div style={{width:5,height:5,borderRadius:"50%",background:COLORS.success,flexShrink:0}}/>
                  <span style={{fontSize:"0.8rem",color:COLORS.muted}}>{s}</span>
                </div>
              ))}
            </div>
            <div style={{background:COLORS.card,border:"1px solid #1F2937",borderRadius:"13px",padding:"16px"}}>
              <h3 style={{fontSize:"0.85rem",fontWeight:700,marginBottom:"10px",color:"#EF4444"}}>❌ Missing Skills</h3>
              {result.missingSkills.map(s=>(
                <div key={s} style={{display:"flex",alignItems:"center",gap:"7px",marginBottom:"6px"}}>
                  <div style={{width:5,height:5,borderRadius:"50%",background:"#EF4444",flexShrink:0}}/>
                  <span style={{fontSize:"0.8rem",color:COLORS.muted}}>{s}</span>
                </div>
              ))}
            </div>
            <div style={{background:COLORS.card,border:"1px solid #1F2937",borderRadius:"13px",padding:"16px"}}>
              <h3 style={{fontSize:"0.85rem",fontWeight:700,marginBottom:"10px",color:COLORS.accent}}>💪 Strengths</h3>
              {result.strengths.map((s,i)=><div key={i} style={{fontSize:"0.79rem",color:COLORS.muted,marginBottom:"6px",paddingLeft:"9px",borderLeft:"2px solid rgba(27,152,224,0.4)"}}>{s}</div>)}
            </div>
            <div style={{background:COLORS.card,border:"1px solid #1F2937",borderRadius:"13px",padding:"16px"}}>
              <h3 style={{fontSize:"0.85rem",fontWeight:700,marginBottom:"10px",color:COLORS.gold}}>🚀 Improvements</h3>
              {result.improvements.map((s,i)=><div key={i} style={{fontSize:"0.79rem",color:COLORS.muted,marginBottom:"6px",paddingLeft:"9px",borderLeft:"2px solid rgba(244,162,97,0.4)"}}>{s}</div>)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── JOB TRENDS ────────────────────────────────────────────────────────────────
function JobTrendsPage() {
  const careerNames   = Object.keys(CAREERS);
  const demandScores  = careerNames.map(c=>CAREERS[c].demand);
  const growthRates   = careerNames.map(c=>CAREERS[c].growth);
  const careerColors  = careerNames.map(c=>CAREERS[c].color);
  const shortNames    = careerNames.map(c=>c.split(" ")[0]);

  const years    = ["2020","2021","2022","2023","2024","2025","2026","2027","2028"];
  const aiData   = [42,56,70,82,93,100,116,135,158];
  const seData   = [75,80,85,90,95,100,104,110,117];
  const cyberData= [50,60,70,78,87,94,104,116,130];
  const cloudData= [55,66,78,87,94,100,110,122,136];

  const stats = [
    {icon:"💼",label:"Global Tech Jobs by 2028",val:"97M+",color:COLORS.accent},
    {icon:"🤖",label:"AI/ML Annual Growth",      val:"+35%", color:COLORS.purple},
    {icon:"🔒",label:"Cybersecurity Demand",     val:"+28%", color:COLORS.teal},
    {icon:"💰",label:"Avg Tech Salary Rise/yr",  val:"+12%", color:COLORS.gold},
  ];

  const insights = [
    {career:"AI/ML Engineer",   color:"#2ECC71",trend:"↑↑↑",note:"Fastest growing. Generative AI explosion driving unprecedented demand. Salaries rising 35% YoY."},
    {career:"Cybersecurity",    color:"#14B8A6",trend:"↑↑↑",note:"Critical talent shortage. Every company needs security. Cloud threats fuel explosive demand."},
    {career:"Cloud Architect",  color:"#EF4444",trend:"↑↑",note:"AWS/Azure/GCP adoption accelerating. Remote-first companies driving cloud-first strategies."},
    {career:"Data Scientist",   color:"#8B5CF6",trend:"↑↑",note:"Mainstream in every industry — finance, healthcare, retail. Python & ML skills essential."},
    {career:"Software Engineer",color:"#1B98E0",trend:"↑",note:"Evergreen demand. Web3, mobile, and SaaS continue growing despite macro headwinds."},
    {career:"UX Designer",      color:"#EC4899",trend:"→",note:"AI tools automating basic design work. Demand stabilizing but senior UX roles stay critical."},
  ];

  const lineOpts = {...baseOpts,plugins:{legend:{display:false}},scales:{x:{ticks:{color:tickColor,font:{size:9},maxRotation:25},grid:{color:gridColor}},y:{ticks:{color:tickColor,font:{size:10}},grid:{color:gridColor}}}};

  return (
    <div style={{minHeight:"100vh",padding:"5rem 1.5rem 3rem",maxWidth:"940px",margin:"0 auto"}}>
      <div style={{textAlign:"center",marginBottom:"1.8rem"}}>
        <h1 style={{fontFamily:"'Playfair Display',Georgia,serif",fontSize:"2.1rem",fontWeight:800,marginBottom:"7px"}}>📈 Job Trend Graphs</h1>
        <p style={{color:COLORS.muted,fontSize:"0.88rem"}}>Explore growing careers, future demand forecasts & where the job market is truly headed.</p>
      </div>

      {/* Stats */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(170px,1fr))",gap:"11px",marginBottom:"20px"}}>
        {stats.map((s,i)=>(
          <div key={i} style={{background:COLORS.card,border:"1px solid #1F2937",borderRadius:"13px",padding:"15px",textAlign:"center"}}>
            <div style={{fontSize:"1.5rem",marginBottom:"5px"}}>{s.icon}</div>
            <div style={{fontWeight:800,fontSize:"1.35rem",color:s.color}}>{s.val}</div>
            <div style={{fontSize:"0.7rem",color:COLORS.muted,marginTop:"3px"}}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Demand & Growth Charts */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"14px",marginBottom:"14px"}}>
        <div style={{background:COLORS.card,border:"1px solid #1F2937",borderRadius:"15px",padding:"18px"}}>
          <h3 style={{fontSize:"0.88rem",fontWeight:700,marginBottom:"3px"}}>🔥 Market Demand Index</h3>
          <p style={{fontSize:"0.72rem",color:COLORS.muted,marginBottom:"13px"}}>Out of 100 — higher = more open jobs right now</p>
          <ChartCanvas type="bar" height={220}
            data={{labels:shortNames,datasets:[{data:demandScores,backgroundColor:careerColors.map(c=>c+"cc"),borderRadius:5}]}}
            options={{...baseOpts,scales:{x:{ticks:{color:tickColor,font:{size:8},maxRotation:25},grid:{color:gridColor}},y:{max:100,ticks:{color:tickColor,font:{size:9}},grid:{color:gridColor}}}}}
          />
        </div>
        <div style={{background:COLORS.card,border:"1px solid #1F2937",borderRadius:"15px",padding:"18px"}}>
          <h3 style={{fontSize:"0.88rem",fontWeight:700,marginBottom:"3px"}}>📊 Annual Job Growth Rate</h3>
          <p style={{fontSize:"0.72rem",color:COLORS.muted,marginBottom:"13px"}}>Year-over-year % growth in job openings by career</p>
          <ChartCanvas type="bar" height={220}
            data={{labels:shortNames,datasets:[{data:growthRates,backgroundColor:careerColors.map(c=>c+"bb"),borderRadius:5}]}}
            options={{...baseOpts,scales:{x:{ticks:{color:tickColor,font:{size:8},maxRotation:25},grid:{color:gridColor}},y:{ticks:{color:tickColor,font:{size:9},callback:v=>v+"%"},grid:{color:gridColor}}}}}
          />
        </div>
      </div>

      {/* Forecast Line Chart */}
      <div style={{background:COLORS.card,border:"1px solid #1F2937",borderRadius:"15px",padding:"18px",marginBottom:"14px"}}>
        <h3 style={{fontSize:"0.88rem",fontWeight:700,marginBottom:"3px"}}>🚀 Future Demand Forecast (2020–2028)</h3>
        <p style={{fontSize:"0.72rem",color:COLORS.muted,marginBottom:"10px"}}>Projected growth index for fastest-growing tech careers</p>
        <div style={{display:"flex",gap:"14px",flexWrap:"wrap",marginBottom:"12px"}}>
          {[["AI/ML Engineer","#2ECC71"],["Software Eng","#1B98E0"],["Cybersecurity","#14B8A6"],["Cloud Arch","#EF4444"]].map(([l,c])=>(
            <span key={l} style={{display:"flex",alignItems:"center",gap:"5px",fontSize:"0.72rem",color:COLORS.muted}}>
              <span style={{width:10,height:3,background:c,borderRadius:"2px",display:"inline-block"}}/>{l}
            </span>
          ))}
        </div>
        <ChartCanvas type="line" height={240}
          data={{labels:years,datasets:[
            {label:"AI/ML",   data:aiData,   borderColor:"#2ECC71",backgroundColor:"rgba(46,204,113,0.08)", fill:true,tension:0.4,borderWidth:2.5,pointRadius:3},
            {label:"SE",      data:seData,   borderColor:"#1B98E0",backgroundColor:"rgba(27,152,224,0.08)",  fill:true,tension:0.4,borderWidth:2.5,pointRadius:3},
            {label:"Cyber",   data:cyberData,borderColor:"#14B8A6",backgroundColor:"rgba(20,184,166,0.06)",  fill:true,tension:0.4,borderWidth:2.5,pointRadius:3},
            {label:"Cloud",   data:cloudData,borderColor:"#EF4444",backgroundColor:"rgba(239,68,68,0.05)",   fill:true,tension:0.4,borderWidth:2.5,pointRadius:3},
          ]}}
          options={lineOpts}
        />
      </div>

      {/* Outlook */}
      <div style={{background:COLORS.card,border:"1px solid #1F2937",borderRadius:"15px",padding:"18px"}}>
        <h3 style={{fontSize:"0.88rem",fontWeight:700,marginBottom:"13px"}}>🌍 Career Outlook Summary</h3>
        <div style={{display:"flex",flexDirection:"column",gap:"9px"}}>
          {insights.map((item,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:"12px",padding:"11px 13px",background:"rgba(255,255,255,0.03)",border:"1px solid #1F2937",borderRadius:"11px"}}>
              <div style={{width:4,height:36,background:item.color,borderRadius:"2px",flexShrink:0}}/>
              <div style={{flex:1}}>
                <div style={{fontWeight:700,fontSize:"0.85rem"}}>{item.career}</div>
                <div style={{fontSize:"0.75rem",color:COLORS.muted,marginTop:"2px",lineHeight:1.55}}>{item.note}</div>
              </div>
              <div style={{fontWeight:800,fontSize:"1.05rem",color:item.color,flexShrink:0}}>{item.trend}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── CAREER DETAIL ─────────────────────────────────────────────────────────────
function CareerDetailPage({ career, setPage }) {
  if(!career)return null;
  const data    = CAREERS[career]  || CAREERS["Software Engineer"];
  const roadmap = ROADMAPS[career] || ROADMAPS["Software Engineer"];
  const courses = COURSES[career]  || COURSES["Software Engineer"];
  return (
    <div style={{minHeight:"100vh",padding:"5rem 1.5rem 3rem",maxWidth:"780px",margin:"0 auto"}}>
      <button onClick={()=>setPage("results")} style={{...btn("ghost"),marginBottom:"1.3rem",fontSize:"0.8rem"}}>← Back to Results</button>
      <div style={{background:`linear-gradient(135deg,${data.color}15,${data.color}05)`,border:`1px solid ${data.color}30`,borderRadius:"18px",padding:"24px",marginBottom:"16px"}}>
        <div style={{fontSize:"2.2rem",marginBottom:"8px"}}>{data.icon}</div>
        <h1 style={{fontFamily:"'Playfair Display',Georgia,serif",fontSize:"1.9rem",fontWeight:800,marginBottom:"7px"}}>{career}</h1>
        <p style={{color:COLORS.muted,fontSize:"0.88rem",lineHeight:1.7,margin:0}}>Explore what it means to be a {career} — from daily work and salary expectations to the exact roadmap to get there.</p>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"11px",marginBottom:"15px"}}>
        {["Entry","Mid","Senior"].map((level,i)=>(
          <div key={level} style={{background:COLORS.card,border:"1px solid #1F2937",borderRadius:"12px",padding:"14px",textAlign:"center"}}>
            <div style={{fontSize:"0.7rem",color:COLORS.muted}}>{level} Level</div>
            <div style={{fontWeight:700,fontSize:"1.25rem",color:data.color,margin:"4px 0"}}>₹{Math.round(data.salary[i]*0.83)}L</div>
            <div style={{fontSize:"0.68rem",color:COLORS.muted}}>per year</div>
          </div>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"14px",marginBottom:"13px"}}>
        <div style={{background:COLORS.card,border:"1px solid #1F2937",borderRadius:"14px",padding:"18px"}}>
          <h3 style={{fontSize:"0.87rem",fontWeight:700,marginBottom:"11px"}}>🛠️ Key Skills</h3>
          {data.skills.map(s=><div key={s} style={{display:"flex",alignItems:"center",gap:"7px",marginBottom:"7px"}}><div style={{width:5,height:5,borderRadius:"50%",background:data.color}}/><span style={{fontSize:"0.8rem",color:COLORS.muted}}>{s}</span></div>)}
        </div>
        <div style={{background:COLORS.card,border:"1px solid #1F2937",borderRadius:"14px",padding:"18px"}}>
          <h3 style={{fontSize:"0.87rem",fontWeight:700,marginBottom:"11px"}}>📈 Career Progression</h3>
          {["Junior → Mid","Mid → Senior","Senior → Lead","Lead → Director"].map((s,i)=>(
            <div key={s} style={{display:"flex",justifyContent:"space-between",marginBottom:"7px"}}>
              <span style={{fontSize:"0.77rem",color:COLORS.muted}}>{s}</span>
              <span style={{fontSize:"0.74rem",color:data.color,fontWeight:600}}>{[2,3,4,5][i]}+ yrs</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{background:COLORS.card,border:"1px solid #1F2937",borderRadius:"14px",padding:"18px",marginBottom:"13px"}}>
        <h3 style={{fontSize:"0.87rem",fontWeight:700,marginBottom:"14px"}}>🗺️ Roadmap to Become a {career}</h3>
        {roadmap.map((s,i)=>(
          <div key={i} style={{display:"flex",gap:"11px",alignItems:"flex-start",marginBottom:i<roadmap.length-1?"11px":0}}>
            <div style={{width:26,height:26,borderRadius:"50%",background:data.color+"25",border:`1px solid ${data.color}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.72rem",fontWeight:700,color:data.color,flexShrink:0}}>{i+1}</div>
            <div style={{paddingTop:"3px",fontSize:"0.83rem",color:COLORS.muted,lineHeight:1.55}}>{s}</div>
          </div>
        ))}
      </div>
      <div style={{background:COLORS.card,border:"1px solid #1F2937",borderRadius:"14px",padding:"18px"}}>
        <h3 style={{fontSize:"0.87rem",fontWeight:700,marginBottom:"11px"}}>📚 Top Courses</h3>
        {courses.map((c,i)=>(
          <div key={i} style={{display:"flex",alignItems:"center",gap:"9px",padding:"9px 0",borderBottom:i<courses.length-1?"1px solid #1F2937":"none"}}>
            <span style={{fontSize:"0.83rem",color:COLORS.muted,flex:1}}>{c}</span>
            <span style={{fontSize:"0.7rem",color:c.includes("Free")?COLORS.success:COLORS.gold,flexShrink:0}}>{c.includes("Free")?"Free":"Paid"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── APP ROOT ──────────────────────────────────────────────────────────────────
export default function App() {
  const [page,setPage]             = useState("home");
  const [user,setUser]             = useState(null);
  const [results,setResults]       = useState(null);
  const [selectedCareer,setSC]     = useState(null);

  return (
    <div style={{minHeight:"100vh",background:COLORS.bg,color:COLORS.text,fontFamily:"'DM Sans','Segoe UI',system-ui,sans-serif",position:"relative"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400;500;600;700&display=swap');
        *{margin:0;padding:0;box-sizing:border-box}
        @keyframes twinkle{0%,100%{opacity:0.1}50%{opacity:0.8}}
        @keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
        @keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
        ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:#0A0E1A}::-webkit-scrollbar-thumb{background:#374151;border-radius:3px}
        input[type=range]{-webkit-appearance:none;height:4px;background:#1F2937;border-radius:2px;width:100%}
        input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:17px;height:17px;background:linear-gradient(135deg,#1B98E0,#8B5CF6);border-radius:50%;cursor:pointer}
      `}</style>
      {/* Chart.js loaded dynamically by ChartCanvas */}
      <StarField/>
      <div style={{position:"relative",zIndex:1}}>
        <NavBar page={page} setPage={setPage} user={user} setUser={setUser}/>
        {page==="home"    && <LandingPage setPage={setPage}/>}
        {page==="auth"    && <AuthPage setUser={setUser} setPage={setPage}/>}
        {page==="quiz"    && <QuizPage setPage={setPage} setResults={setResults}/>}
        {page==="loading" && <LoadingPage/>}
        {page==="results" && <ResultsPage results={results} setPage={setPage} setSelectedCareer={setSC}/>}
        {page==="career"  && <CareerDetailPage career={selectedCareer} setPage={setPage}/>}
        {page==="resume"  && <ResumeAnalyzer/>}
        {page==="trends"  && <JobTrendsPage/>}
      </div>
    </div>
  );
}
