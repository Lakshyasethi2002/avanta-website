(function(){
"use strict";
/* ---- CONFIG: set your real details here ---- */
var CONTACT_EMAIL = "Info@avantaglobal.ae"; // fallback if the form endpoint is not set
var SHEETS_ENDPOINT = "https://script.google.com/macros/s/AKfycbwiYmHHCkHGvPTbDSqNlgFrGLg8boGjTlcjXTCWg3HZcfynNokjmb0DUOlpKbwmKaik/exec"; // paste your Google Apps Script web app URL here (see google-sheets/SETUP.md)
var FORM_ENDPOINT = ""; // optional alternative: Formspree or similar URL, e.g. https://formspree.io/f/xxxx
/* ------------------------------------------- */
document.documentElement.classList.remove("no-js");
var btn=document.querySelector(".burger"), dr=document.querySelector(".drawer");
function setMenu(o){ if(!btn||!dr) return; btn.setAttribute("aria-expanded",o); dr.classList.toggle("open",o); document.body.style.overflow=o?"hidden":""; btn.setAttribute("aria-label",o?"Close menu":"Open menu"); }
if(btn){ btn.addEventListener("click",function(){ setMenu(btn.getAttribute("aria-expanded")!=="true"); });
 dr.querySelectorAll("a").forEach(function(a){ a.addEventListener("click",function(){ setMenu(false); }); });
 document.addEventListener("keydown",function(e){ if(e.key==="Escape") setMenu(false); });
 window.matchMedia("(min-width:1025px)").addEventListener("change",function(){ setMenu(false); }); }
/* marquee: duplicate content for a seamless loop */
document.querySelectorAll(".mq").forEach(function(m){ var c=m.innerHTML; m.insertAdjacentHTML("beforeend",c); Array.prototype.slice.call(m.children,m.children.length/2).forEach(function(n){ n.setAttribute("aria-hidden","true"); }); });
/* reveal on scroll */
var rv=document.querySelectorAll(".rv");
if("IntersectionObserver" in window){ var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } }); },{rootMargin:"0px 0px -8% 0px",threshold:.08}); rv.forEach(function(el){ io.observe(el); }); } else { rv.forEach(function(el){ el.classList.add("in"); }); }
/* count-up numbers */
document.querySelectorAll("[data-count]").forEach(function(el){ var to=+el.getAttribute("data-count"), suf=el.getAttribute("data-suffix")||"", done=false;
 function run(){ if(done) return; done=true; if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){ el.textContent=to+suf; return; } var t0=null; function st(ts){ if(t0===null) t0=ts; var p=Math.min(1,(ts-t0)/1400), e=1-Math.pow(1-p,3); el.textContent=Math.round(to*e)+suf; if(p<1) requestAnimationFrame(st); } requestAnimationFrame(st); }
 if("IntersectionObserver" in window){ var o=new IntersectionObserver(function(es){ if(es[0].isIntersecting){ run(); o.disconnect(); } },{threshold:.6}); o.observe(el); } else run(); });
/* contact form */
var f=document.getElementById("quote-form");
if(f){ var note=f.querySelector(".note");
 f.addEventListener("submit",function(e){ e.preventDefault();
  if(f.hp.value) return;
  if(!f.checkValidity()){ f.reportValidity(); return; }
  var d={name:f.name.value.trim(),company:f.company.value.trim(),email:f.email.value.trim(),phone:f.phone.value.trim(),message:f.message.value.trim()};
  function done(){ note.className="note ok"; note.textContent="Thank you. We have your request and will reply with stock, pricing and delivery."; f.reset(); }
  function fallback(){ var body="Name: "+d.name+"\nCompany: "+d.company+"\nEmail: "+d.email+"\nPhone: "+d.phone+"\n\nProducts needed:\n"+d.message;
   window.location.href="mailto:"+CONTACT_EMAIL+"?subject="+encodeURIComponent("Enquiry from "+d.name)+"&body="+encodeURIComponent(body);
   note.className="note ok"; note.textContent="Your email app should open with the request ready to send."; }
  if(SHEETS_ENDPOINT){ note.className="note"; note.textContent="Sending..."; var sb=f.querySelector("button[type=submit]"); sb.disabled=true;
   var p=new URLSearchParams(); ["name","company","email","phone","message"].forEach(function(k){ p.append(k,d[k]); }); p.append("page",location.href);
   fetch(SHEETS_ENDPOINT,{method:"POST",mode:"no-cors",body:p}).then(done).catch(function(){ note.className="note err"; note.textContent="Could not send. Please email us directly."; }).then(function(){ sb.disabled=false; });
  } else if(FORM_ENDPOINT){ note.className="note"; note.textContent="Sending...";
   fetch(FORM_ENDPOINT,{method:"POST",headers:{"Accept":"application/json","Content-Type":"application/json"},body:JSON.stringify(d)}).then(function(r){ if(r.ok) done(); else throw 0; }).catch(function(){ note.className="note err"; note.textContent="Could not send. Please email us directly."; });
  } else fallback();
 }); }
})();
