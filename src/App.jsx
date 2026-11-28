import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Menu, X, Zap, Cpu, Factory,
  Bot, CircuitBoard, Wifi, Gauge, ShieldCheck, Lightbulb, Wrench,
  ChevronRight, Mail, Phone, Instagram, Linkedin, Youtube, Github,
  Facebook, Send, ExternalLink, Volume2, VolumeX, Sparkles, Layers3,
  Globe2, Settings2, Clock3, CheckCircle2, Upload, MessageCircle, MoveUpRight
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const EMAIL = "contact.rminnovationx@gmail.com";
const PHONE = "9764314703";
const INSTAGRAM = "https://instagram.com/raviraj_mahajan_31";
const WHATSAPP = `https://wa.me/91${PHONE}`;
const tagline = "Powering Innovation. Engineering Intelligence. Transforming Industries.";

const navItems = [
  ["Home", "/"], ["About", "/about"], ["Services", "/services"],
  ["Projects", "/projects"], ["Products", "/products"], ["Industries", "/industries"],
  ["Innovation", "/innovation"], ["Careers", "/careers"], ["Contact", "/contact"]
];

const services = [
  { icon: Factory, no: "01", title: "Industrial Electrical & Power", desc: "Electrical installation, system design, power distribution, energy management and industrial maintenance.", tags: ["Electrification", "Power systems", "Maintenance"] },
  { icon: Settings2, no: "02", title: "Industrial Automation", desc: "Control panels, PLC programming, SCADA concepts, factory automation and modernization.", tags: ["PLC", "SCADA", "Control panels"] },
  { icon: Bot, no: "03", title: "Robotics & Intelligent Systems", desc: "Robotic systems, autonomous machines, motion control and intelligent engineering concepts.", tags: ["Robotics", "Motion", "Automation"] },
  { icon: Cpu, no: "04", title: "Electronics & Product Development", desc: "Embedded systems, microcontrollers, PCB design, IoT devices and smart electrical products.", tags: ["Embedded", "PCB", "IoT"] },
  { icon: Lightbulb, no: "05", title: "Engineering & R&D", desc: "Prototyping, technical research, product development and practical engineering problem-solving.", tags: ["Prototyping", "R&D", "Design"] },
  { icon: CircuitBoard, no: "06", title: "Education & Technical Support", desc: "Technical learning resources, engineering demonstrations and project-focused support.", tags: ["Learning", "Projects", "Support"] }
];

const projects = [
  { id:"smart-factory", no:"PX-01", title:"Smart Industrial Automation System", category:"Industrial Automation", status:"Concept", desc:"A connected factory concept bringing together sensor data, control systems, machine status and centralized monitoring.", stack:["PLC / Control","Industrial IoT","HMI / SCADA"], accent:"blue", icon:Factory },
  { id:"autonomous-rover", no:"PX-02", title:"Autonomous Industrial Rover", category:"Robotics", status:"Concept", desc:"A mobile robotics concept designed to navigate structured industrial environments and support material movement workflows.", stack:["Embedded Systems","Sensors","Autonomous Navigation"], accent:"cyan", icon:Bot },
  { id:"energy-monitor", no:"PX-03", title:"Smart Energy Monitoring System", category:"Energy & IoT", status:"Concept", desc:"A monitoring concept for visualizing electrical parameters, energy usage patterns and system-level insights.", stack:["Energy Measurement","IoT","Dashboard"], accent:"orange", icon:Gauge },
  { id:"intelligent-lighting", no:"PX-04", title:"Intelligent Electrical Automation", category:"Embedded Systems", status:"Concept", desc:"A smart control concept for connected lighting and electrical loads using voice-assisted and sensor-based interaction.", stack:["Microcontroller","Wireless Control","Relays"], accent:"blue", icon:Zap },
  { id:"robotic-arm", no:"PX-05", title:"Robotic Arm Development", category:"Robotics", status:"Concept", desc:"A modular robotic-arm concept exploring controlled movement, mechanical design and embedded motion systems.", stack:["Servo / Motion","Mechanical Design","Embedded Control"], accent:"cyan", icon:Bot },
  { id:"voltwise", no:"PX-06", title:"VoltWise Transformer Design Tool", category:"Engineering Software", status:"In Development", desc:"A transformer calculation tool concept for supporting common design calculations and learning workflows.", stack:["Web Application","Electrical Calculations","UI Design"], accent:"orange", icon:CircuitBoard }
];

const products = [
  ["Smart Electrical Monitor","Energy Management","A connected device concept for electrical parameter monitoring.",Gauge],
  ["Industrial IoT Gateway","IoT & Monitoring","A gateway concept for collecting and organizing machine data.",Wifi],
  ["Intelligent Control Unit","Automation","A modular control product concept for connected electrical systems.",Cpu],
  ["Robotics Platform","Robotics","A configurable base concept for educational and industrial robotics.",Bot]
];

const industries = [
  ["Manufacturing & Factories","Connected production, process automation and electrical modernization.",Factory],
  ["Electrical & Power","Power systems, electrical infrastructure and energy monitoring.",Zap],
  ["Automotive","Automation concepts, intelligent machines and production support.",Settings2],
  ["Infrastructure & Construction","Reliable electrical systems and smart infrastructure concepts.",Layers3],
  ["Healthcare & Smart Buildings","Building automation, monitoring and intelligent electrical systems.",ShieldCheck],
  ["Agriculture","Smart monitoring, efficient electrical solutions and automation concepts.",Wifi],
  ["Education & Research","Practical engineering projects, prototypes and technical learning.",Lightbulb]
];

const values = ["Innovation","Engineering Excellence","Reliability","Safety","Sustainability","Continuous Learning","Customer Focus","Integrity"];

function useReveal(deps=[]) {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".reveal").forEach((el) => {
        gsap.fromTo(el, { y: 34, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true }
        });
      });
    });
    return () => ctx.revert();
  }, deps);
}

function Brand({ small=false }) {
  return <Link to="/" className={`brand ${small ? "brand-small" : ""}`} aria-label="RM InnovationX home">
    <span className="brand-mark"><span>R</span><span>M</span><i /></span>
    <span className="brand-copy"><b>RM <em>INNOVATION</em><strong>X</strong></b><small>IDEAS • INNOVATION • REALITY</small></span>
  </Link>;
}

function SoundControl() {
  const [enabled,setEnabled] = useState(false);
  const [volume,setVolume] = useState(0.18);
  const audioRef = useRef(null);
  const play = () => {
    if (!enabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!audioRef.current) audioRef.current = new AudioCtx();
      const ctx = audioRef.current;
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = "sine"; osc.frequency.setValueAtTime(640,ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(420,ctx.currentTime+0.09);
      gain.gain.setValueAtTime(Math.max(0.001,volume*0.12),ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+0.11);
      osc.connect(gain); gain.connect(ctx.destination); osc.start(); osc.stop(ctx.currentTime+0.12);
    } catch {}
  };
  useEffect(() => { window.__rmSound = play; return () => { delete window.__rmSound; }; },[enabled,volume]);
  return <div className="sound-control">
    <button className="icon-button" aria-label={enabled ? "Mute interface sounds" : "Enable interface sounds"} onClick={()=>setEnabled(!enabled)}>
      {enabled ? <Volume2 size={17}/> : <VolumeX size={17}/>}
    </button>
    <input aria-label="Sound volume" type="range" min="0" max="1" step=".05" value={volume} onChange={e=>setVolume(Number(e.target.value))}/>
  </div>;
}

function Intro({onDone}) {
  const [visible,setVisible] = useState(!sessionStorage.getItem("rm-intro-seen"));
  const [progress,setProgress] = useState(0);
  useEffect(() => {
    if (!visible) { onDone(); return; }
    let n=0; const timer=setInterval(()=>{ n+=4; setProgress(Math.min(n,100)); if(n>=100){clearInterval(timer); setTimeout(()=>{sessionStorage.setItem("rm-intro-seen","1");setVisible(false);onDone();},450);} },55);
    return ()=>clearInterval(timer);
  },[]);
  if(!visible) return null;
  return <div className="intro-screen">
    <div className="intro-grid"/>
    <div className="intro-orbit orbit-one"/><div className="intro-orbit orbit-two"/>
    <div className="intro-logo">
      <div className="intro-symbol"><span>R</span><span>M</span><i/></div>
      <div className="intro-name">RM <b>INNOVATION<span>X</span></b></div>
      <div className="intro-line">ELECTRIFYING INDUSTRIES · AUTOMATING THE FUTURE</div>
    </div>
    <div className="intro-circuit"><i/><i/><i/><i/><i/></div>
    <div className="intro-bottom"><span>INITIALIZING ENGINEERING SYSTEMS</span><span>{String(progress).padStart(2,"0")}%</span></div>
    <div className="intro-progress"><span style={{width:`${progress}%`}}/></div>
    <button className="intro-skip" onClick={()=>{sessionStorage.setItem("rm-intro-seen","1");setVisible(false);onDone();}}>Skip intro <ArrowUpRight size={14}/></button>
  </div>;
}

function HeroScene() {
  const mount = useRef(null);
  useEffect(() => {
    const el=mount.current; if(!el) return;
    let renderer, scene, camera, frame, observer;
    try {
      scene=new THREE.Scene(); scene.background=null;
      camera=new THREE.PerspectiveCamera(38,el.clientWidth/el.clientHeight,.1,100);
      camera.position.set(0,5.5,15);
      renderer=new THREE.WebGLRenderer({alpha:true,antialias:true});
      renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6));
      renderer.setSize(el.clientWidth,el.clientHeight); renderer.outputColorSpace=THREE.SRGBColorSpace;
      el.appendChild(renderer.domElement);
      scene.add(new THREE.AmbientLight(0x9fcfff,1.6));
      const key=new THREE.PointLight(0x3dbdff,65,40); key.position.set(4,8,7); scene.add(key);
      const orange=new THREE.PointLight(0xff944d,25,25); orange.position.set(-7,3,-2); scene.add(orange);
      const grid=new THREE.GridHelper(26,32,0x1b7eb0,0x12334c); grid.position.y=-1.2; scene.add(grid);
      const mat=(color,metalness=.65,roughness=.35)=>new THREE.MeshStandardMaterial({color,metalness,roughness});
      const blue=mat(0x176a9d), dark=mat(0x102a40), silver=mat(0x91b8cf,.8,.24), glow=new THREE.MeshBasicMaterial({color:0x43c9ff});
      // Industrial buildings and machine blocks.
      for(let i=0;i<7;i++){
        const h=1.2+(i%3)*.7;
        const b=new THREE.Mesh(new THREE.BoxGeometry(1.35,h,1.5),i%2?blue:dark);
        b.position.set(-6.4+i*2.1,-.4+h/2,-2.7); scene.add(b);
        const strip=new THREE.Mesh(new THREE.BoxGeometry(1.38,.045,1.54),glow); strip.position.set(b.position.x,b.position.y+.3,b.position.z); scene.add(strip);
      }
      // Transformer / substation silhouettes.
      for(let i=0;i<3;i++){
        const x=-6+i*1.4;
        const body=new THREE.Mesh(new THREE.BoxGeometry(.8,.85,.8),silver); body.position.set(x,-.3,-5); scene.add(body);
        for(let j=0;j<3;j++){const coil=new THREE.Mesh(new THREE.TorusGeometry(.22,.045,8,24),blue);coil.rotation.x=Math.PI/2;coil.position.set(x,-.15+j*.28,-5);scene.add(coil);}
      }
      // Robotic arm on the right.
      const arm=new THREE.Group(); arm.position.set(4.1,-1,1); scene.add(arm);
      const base=new THREE.Mesh(new THREE.CylinderGeometry(.8,.95,.3,32),dark); base.position.y=.15; arm.add(base);
      const joint1=new THREE.Mesh(new THREE.SphereGeometry(.38,24,24),silver); joint1.position.set(0,.55,0); arm.add(joint1);
      const link1=new THREE.Mesh(new THREE.BoxGeometry(.38,2.15,.38),blue); link1.position.set(.48,1.55,0); link1.rotation.z=-.42; arm.add(link1);
      const joint2=new THREE.Mesh(new THREE.SphereGeometry(.3,24,24),glow); joint2.position.set(.91,2.48,0); arm.add(joint2);
      const link2=new THREE.Mesh(new THREE.BoxGeometry(.3,1.65,.3),silver); link2.position.set(1.35,3.12,0); link2.rotation.z=.48; arm.add(link2);
      const tool=new THREE.Mesh(new THREE.BoxGeometry(.7,.22,.4),glow); tool.position.set(1.78,3.75,0); arm.add(tool);
      // Floating circuit rings.
      const ring=new THREE.Mesh(new THREE.TorusGeometry(3.6,.018,8,120),new THREE.MeshBasicMaterial({color:0x1e8ec0,transparent:true,opacity:.55}));
      ring.rotation.x=1.12; ring.position.set(0,1.4,-1); scene.add(ring);
      const ring2=new THREE.Mesh(new THREE.TorusGeometry(4.4,.012,8,120),new THREE.MeshBasicMaterial({color:0xff9a48,transparent:true,opacity:.45}));
      ring2.rotation.x=1.05; ring2.rotation.y=.5; ring2.position.set(0,1.2,-1); scene.add(ring2);
      const particles=new THREE.Group();
      for(let i=0;i<80;i++){const p=new THREE.Mesh(new THREE.SphereGeometry(.025+(i%4)*.006,6,6),new THREE.MeshBasicMaterial({color:i%5===0?0xffa15b:0x57d2ff}));p.position.set((Math.random()-.5)*15,Math.random()*7-1,(Math.random()-.5)*9-2);particles.add(p);}
      scene.add(particles);
      const resize=()=>{if(!el.clientWidth)return;camera.aspect=el.clientWidth/el.clientHeight;camera.updateProjectionMatrix();renderer.setSize(el.clientWidth,el.clientHeight);};
      observer=new ResizeObserver(resize); observer.observe(el);
      let t=0;
      const animate=()=>{frame=requestAnimationFrame(animate);t+=.006;arm.rotation.y=Math.sin(t)*.12;arm.children[2].rotation.z=-.42+Math.sin(t*1.3)*.08;ring.rotation.z+=.0018;ring2.rotation.z-=.0012;particles.rotation.y+=.00045;camera.position.x=Math.sin(t*.4)*.25;camera.lookAt(0,1,0);renderer.render(scene,camera);};
      animate();
    } catch(e) { console.warn("3D scene unavailable",e); }
    return ()=>{cancelAnimationFrame(frame);observer?.disconnect();if(renderer){renderer.dispose();renderer.domElement.remove();}};
  },[]);
  return <div className="hero-scene" ref={mount} aria-label="Abstract 3D industrial automation scene" role="img"/>;
}

function Navbar() {
  const [open,setOpen]=useState(false);
  const [scrolled,setScrolled]=useState(false);
  useEffect(()=>{const fn=()=>setScrolled(window.scrollY>32);window.addEventListener("scroll",fn);fn();return()=>window.removeEventListener("scroll",fn);},[]);
  const close=()=>setOpen(false);
  return <header className={`navbar ${scrolled?"scrolled":""}`}>
    <div className="nav-inner"><Brand/>
      <nav className={open?"nav-links open":"nav-links"} aria-label="Main navigation">
        {navItems.map(([label,path])=><NavLink key={path} to={path} onClick={close} end={path==="/"}>{label}</NavLink>)}
        <Link className="nav-cta" to="/contact" onClick={close}>Start a Project <ArrowUpRight size={15}/></Link>
      </nav>
      <div className="nav-actions"><SoundControl/><button className="menu-button" aria-label={open?"Close menu":"Open menu"} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>
    </div>
  </header>;
}

function Cursor() {
  const ref=useRef(null);
  useEffect(()=>{
    if(window.matchMedia("(pointer: coarse)").matches) return;
    const move=e=>{if(ref.current){ref.current.style.transform=`translate3d(${e.clientX}px,${e.clientY}px,0)`;}};
    const over=e=>{if(ref.current)ref.current.classList.toggle("cursor-active",!!e.target.closest("a,button,.project-card,.service-card"));};
    window.addEventListener("mousemove",move);document.addEventListener("mouseover",over);
    return()=>{window.removeEventListener("mousemove",move);document.removeEventListener("mouseover",over);};
  },[]);
  return <div className="custom-cursor" ref={ref}/>;
}

function ScrollProgress() {
  const [p,setP]=useState(0);
  useEffect(()=>{const fn=()=>{const d=document.documentElement;setP(d.scrollHeight-d.clientHeight?d.scrollTop/(d.scrollHeight-d.clientHeight)*100:0);};window.addEventListener("scroll",fn,{passive:true});fn();return()=>window.removeEventListener("scroll",fn);},[]);
  return <div className="scroll-progress"><span style={{width:`${p}%`}}/></div>;
}

function SectionHeading({eyebrow,title,desc,light=false}) {
  return <div className={`section-heading reveal ${light?"light":""}`}><span className="eyebrow"><i/>{eyebrow}</span><h2>{title}</h2>{desc&&<p>{desc}</p>}</div>;
}

function ButtonLink({to,children,secondary=false}) {
  return <Link className={`button-link ${secondary?"button-secondary":""}`} to={to}>{children}<ArrowUpRight size={16}/></Link>;
}

function Footer() {
  return <footer className="footer">
    <div className="footer-top"><div><Brand/><p className="footer-tag">{tagline}</p></div><div className="footer-cta"><span className="eyebrow">HAVE AN IDEA?</span><h3>Let's engineer<br/><em>what's next.</em></h3><ButtonLink to="/contact">Start a Project</ButtonLink></div></div>
    <div className="footer-grid">
      <div><span className="footer-label">EXPLORE</span>{navItems.slice(1,7).map(([n,p])=><Link key={p} to={p}>{n}</Link>)}</div>
      <div><span className="footer-label">CAPABILITIES</span>{services.slice(0,5).map(s=><Link key={s.no} to="/services">{s.title}</Link>)}</div>
      <div><span className="footer-label">CONTACT</span><a href={`mailto:${EMAIL}`}>{EMAIL}</a><a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp: +91 {PHONE}</a><a href={INSTAGRAM} target="_blank" rel="noreferrer">@raviraj_mahajan_31</a><Link to="/contact">Send an enquiry <ArrowUpRight size={13}/></Link></div>
      <div><span className="footer-label">FOLLOW THE JOURNEY</span><div className="social-row"><a href="#" aria-label="LinkedIn placeholder"><Linkedin/></a><a href="#" aria-label="YouTube placeholder"><Youtube/></a><a href="https://github.com/ravirajmahajan23-maker" aria-label="GitHub"><Github/></a><a href="#" aria-label="Facebook placeholder"><Facebook/></a><a href="#" aria-label="X placeholder">𝕏</a><a href={INSTAGRAM} aria-label="Instagram"><Instagram/></a></div><p className="tiny-note">Social profiles will be connected as official accounts are established.</p></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} RM InnovationX. All rights reserved.</span><div><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link><Link to="/disclaimer">Disclaimer</Link><Link to="/enquiry-terms">Enquiry Terms</Link></div><button onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}>Back to top ↑</button></div>
  </footer>;
}

function Assistant() {
  const [open,setOpen]=useState(false),[messages,setMessages]=useState([{from:"bot",text:"Welcome to RM InnovationX. I can help you explore our services, project concepts and enquiry process."}]);
  const options=[
    ["Explore services","We cover industrial electrical systems, automation, robotics, embedded electronics, IoT, engineering R&D and technical learning. Visit the Services page for details."],
    ["View project concepts","Our portfolio currently presents concept work and selected work in development. Each project is labelled clearly so its status is transparent."],
    ["Upcoming products","Our Products page introduces planned smart electrical, IoT, automation and robotics product categories. They are marked Coming Soon."],
    ["Start an enquiry","Use the project enquiry form to share your idea, category, requirements and optional timeline or budget. You can also contact us by email or WhatsApp."]
  ];
  return <div className="assistant-wrap">
    {open&&<div className="assistant-panel"><div className="assistant-head"><div><span className="online-dot"/> RM InnovationX Assistant <small>Guided website assistant</small></div><button onClick={()=>setOpen(false)} aria-label="Close assistant"><X/></button></div>
      <div className="assistant-messages">{messages.map((m,i)=><div key={i} className={`assistant-message ${m.from}`}>{m.text}</div>)}
