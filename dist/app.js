import {exams,topics} from "./catalog.js";
import {bank} from "./bank.js";
import {typeset} from "./math.js";
import {buildSet,scoreSet} from "./engine.js";
const $=id=>document.getElementById(id);
const views=["home","detail","quiz"];
const make=(tag,value="",cls="")=>{const n=document.createElement(tag);n.textContent=value;if(cls)n.className=cls;return n;};
const rich=(tag,value,cls="")=>typeset(make(tag,"",cls),value);
function button(label,action,cls="quiet"){const b=make("button",label,cls);b.type="button";b.addEventListener("click",action);return b;}
function link(label,href){const n=make("a",label);n.href=href;n.rel="noreferrer";return n;}
const key="studybench-history-v1";
let session=null,interval=null,subject=null;
function history(){try{const x=JSON.parse(localStorage.getItem(key));return x&&typeof x==="object"&&!Array.isArray(x)?x:{};}catch{return {};}}
function save(e,points,count){try{const h=history();h[e.id]={points,count};localStorage.setItem(key,JSON.stringify(h));}catch{/* Practice works without persistence. */}}
function show(id){for(const name of views)$(name).hidden=name!==id;if(id!=="home")$(id).focus({preventScroll:true});window.scrollTo(0,0);}
let lastExam=null;
function home(restoreExam=false){
 clearInterval(interval);session=null;show("home");
 const row=restoreExam&&lastExam?document.querySelector('[data-exam="'+lastExam+'"]'):null;
 if(row){row.scrollIntoView({block:"nearest"});row.focus({preventScroll:true});}
 else $("exams").focus({preventScroll:true});
}
function trackLabel(e){return (e.id.startsWith("ap-")?"AP":"CLEP")+" · "+e.subject;}
const unitDrills=new Set(["ap-calculus-ab","ap-calculus-bc","ap-physics-1","ap-physics-2","ap-physics-c-mechanics","ap-physics-c-electricity-and-magnetism"]);
const hasUnits=e=>unitDrills.has(e.id);
const unitNumber=(e,position)=>position+(e.id==="ap-physics-2"?8:e.id==="ap-physics-c-electricity-and-magnetism"?7:0);
function pool(e){return bank.filter(q=>e.scope.includes(q[0]) && (!q[5] || q[5].includes(e.id)) && (!hasUnits(e)||Number.isInteger(q[6])));}
function forSelection(e,slug){return pool(e).filter(q=>!slug||(hasUnits(e) ? q[6]===Number(slug) : q[0]===slug));}
function questionLabel(e,row){return hasUnits(e)&&row[6] ? "Unit "+unitNumber(e,row[6])+" · "+e.outline[row[6]-1][0] : topics[row[0]];}
const subjectNames=["Math","Physics","Biology","All"];
const marks={
 Math:[["path","M7 5h17l-8 11 8 11H7"]],
 Physics:[["ellipse",""],["path","M7 24c0-5 14-19 19-19s-1 9-6 14S7 29 7 24Z"],["circle",""]],
 Biology:[["path","M8 24c2-12 10-16 19-18 0 11-6 20-16 20"],["path","M6 28 21 13"]],
 All:[["rect",""],["rect",""],["rect",""],["rect",""]]
};
function subjectIcon(name){
 const ns="http://www.w3.org/2000/svg";
 const svg=document.createElementNS(ns,"svg");svg.setAttribute("viewBox","0 0 32 32");svg.setAttribute("aria-hidden","true");
 const rects=[[6,6],[18,6],[6,18],[18,18]];
 for(const [i,[tag,path]] of marks[name].entries()){
  const node=document.createElementNS(ns,tag);
  const attrs=tag==="path"?{d:path}:tag==="ellipse"?{cx:16,cy:16,rx:13,ry:5.5,transform:"rotate(42 16 16)"}:tag==="circle"?{cx:16,cy:16,r:1.5}: {x:rects[i][0],y:rects[i][1],width:8,height:8,rx:1.4};
  for(const [k,v] of Object.entries(attrs))node.setAttribute(k,String(v));svg.append(node);
 }
 return svg;
}
function buildSubjectControls(){
 for(const name of subjectNames){
  const pick=button("",()=>{subject=subject===name?null:name;renderCatalog();},"subject-card subject-"+name.toLowerCase());
  pick.dataset.subject=name;pick.setAttribute("aria-controls","exam-results");pick.setAttribute("aria-expanded","false");
  const icon=make("span","","subject-icon");icon.append(subjectIcon(name));const art=subjectIcon(name);art.classList.add("subject-art");pick.append(icon,make("span",name,"subject-label"),art);$("filters").append(pick);
 }
}
function renderCatalog(){
 for(const pick of $("filters").children)pick.setAttribute("aria-expanded",String(pick.dataset.subject===subject));
 const region=$("exam-results");
 region.hidden=subject===null;
 if(!subject){$("catalog").replaceChildren();$("catalog-count").textContent="";return;}
 const subset=exams.filter(e=>subject==="All"||e.subject===subject||(e.subject==="Integrated"&&["Physics","Biology"].includes(subject)));
 $("catalog-heading").textContent=subject==="All"?"All exams":subject+" exams";
 $("catalog-count").textContent=subset.length+" exams";
 const groups=subject==="All"?[["Math",subset.filter(e=>e.subject==="Math")],["Physics",subset.filter(e=>e.subject==="Physics")],["Biology",subset.filter(e=>e.subject==="Biology")],["Integrated science",subset.filter(e=>e.subject==="Integrated")]]:[["AP",subset.filter(e=>e.id.startsWith("ap-"))],["CLEP",subset.filter(e=>!e.id.startsWith("ap-"))]];
 $("catalog").replaceChildren(...groups.filter(([,list])=>list.length).map(([name,list])=>{
  const group=make("section","","exam-group");group.append(make("h3",name));
  const ul=make("ul","","exam-list");
  for(const e of list){
   const row=make("li","","exam-row");
   const control=button("",()=>openExam(e),"exam-row-button");
   control.dataset.exam=e.id;
   const title=make("span",e.title,"exam-title");
   const meta=make("span",pool(e).length+" questions","exam-meta");
   control.append(title,meta);row.append(control);ul.append(row);
  }
  group.append(ul);return group;
 }));
}
function openExam(e){
 const v=$("detail");v.replaceChildren();v.className="view";
 lastExam=e.id;
 v.append(button("Back to exams",()=>home(true)),make("p",trackLabel(e),"eyebrow"),make("h1",e.title));
 const panel=make("section","","panel");panel.append(make("h2","Practice"),make("p","Original questions. Short sets, not full exams. Topics may overlap across courses."));
 const sel=make("select");sel.id="topic";const all=make("option",hasUnits(e)?"All units":"Mixed topics");all.value="";sel.append(all);
 if(hasUnits(e))e.outline.forEach(([title],i)=>{const o=make("option","Unit "+unitNumber(e,i+1)+" · "+title);o.value=String(i+1);sel.append(o);});
 else for(const slug of [...new Set(pool(e).map(q=>q[0]))]){const o=make("option",topics[slug]);o.value=slug;sel.append(o);}
 const field=make("div","","field");const label=make("label",hasUnits(e)?"Unit":"Topic");label.htmlFor=sel.id;field.append(label,sel);panel.append(field);
 const group=make("div","","actions");const practice=button("Start practice",()=>start(e,sel.value,false),"primary");const timed=button("Start timed drill",()=>start(e,sel.value,true));group.append(practice,timed);panel.append(group);
 const count=make("p","","small");count.id="available-count";const refresh=()=>{const total=forSelection(e,sel.value).length;count.textContent=Math.min(total,10)+" questions per set · Timed drill uses the exam’s average pace.";practice.disabled=timed.disabled=total===0;};
 sel.addEventListener("change",refresh);panel.append(count);refresh();
 const last=history()[e.id];if(last&&Number.isInteger(last.points)&&Number.isInteger(last.count)&&last.count>0&&last.points>=0&&last.points<=last.count)panel.append(make("p","Last local result: "+last.points+" / "+last.count,"small"));v.append(panel);
 const outline=make("section","","panel");outline.append(make("h2","Official exam outline"),make("p",(e.weight?"":"About ")+e.count+" questions · "+e.minutes+" min"+(e.weight?" · "+e.weight+" of AP score":"")),make("p",e.notes),make("p",hasUnits(e)?"Approximate weighting. Each unit has an original starter drill.":"Approximate topic weighting; the starter bank does not cover every unit.","small"));
 const ul=make("ul","","outline");for(const [name,weight] of e.outline)ul.append(make("li",name+" · "+weight+"%"));outline.append(ul);
 const links=make("div","","actions");links.append(link("Official exam details",e.url));if(e.course!==e.url)links.append(link("Official course outline",e.course));if(e.weight)links.append(link("AP calculator rules","https://apcentral.collegeboard.org/exam-administration-ordering-scores/administering-exams/exam-policies/calculator-policy"));outline.append(links);v.append(outline);show("detail");
}
function start(e,slug,timed,items=null){
 clearInterval(interval);
 const questions=buildSet(items??forSelection(e,slug),10,Math.random,hasUnits(e)?row=>row[6]:undefined);
 if(!questions.length)return;
 session={e,slug,timed,questions,i:0,selected:null,graded:false,answers:[],deadline:Date.now()+Math.round(e.minutes*60000/e.count*questions.length)};
 show("quiz");renderQuestion();$("question-title").focus({preventScroll:true});if(timed)interval=setInterval(updateClock,250);
}
function updateClock(){
 const s=session;if(!s?.timed)return;
 const left=Math.max(0,Math.ceil((s.deadline-Date.now())/1000));const n=$("timer");
 if(n)n.textContent=Math.floor(left/60)+":"+String(left%60).padStart(2,"0");
 if(!left)finish(true);
}
function deliverAnswer(){
 const s=session;if(s.selected===null||s.graded)return;
 s.answers[s.i]=s.selected;
 if(s.timed){advance();return;}
 s.graded=true;renderQuestion();$("feedback")?.focus();
}
function advance(){const s=session;if(s.i+1===s.questions.length){finish();return;}s.i++;s.selected=null;s.graded=false;renderQuestion();$("question-title").focus();}
function renderQuestion(){
 const s=session;const {row,choices}=s.questions[s.i];const v=$("quiz");v.replaceChildren();v.className="view";
 const bar=make("div","","quizbar");bar.append(button("Exit drill",()=>{clearInterval(interval);session=null;openExam(s.e);}),make("span",s.timed?"Timed drill":"Practice","pill"));v.append(bar,make("p",s.e.title,"eyebrow"));
 const indicator=make("div","","quizbar");indicator.append(make("span","Question "+(s.i+1)+" of "+s.questions.length));if(s.timed){const clock=make("span","","clock");clock.id="timer";clock.setAttribute("role","timer");indicator.append(clock);}v.append(indicator);
 const prog=make("progress");prog.max=s.questions.length;prog.value=s.i+1;prog.setAttribute("aria-label","Question progress");v.append(prog);
 const panel=make("section","","panel");const title=rich("h1",row[1],"questiontitle prompt");title.tabIndex=-1;title.id="question-title";panel.append(make("p",questionLabel(s.e,row),"small"),title);
 const options=make("div","","choices");const buttons=[];
 for(const [idx,c] of choices.entries()){
 const b=button("",()=>{s.selected=idx;buttons.forEach((n,j)=>n.setAttribute("aria-pressed",String(j===idx)));submit.disabled=false;});
 b.append(make("span",String.fromCharCode(65+idx),"choice-letter"),rich("span",c.text,"choice-text"));
 b.setAttribute("aria-pressed",String(idx===s.selected));if(s.graded){b.disabled=true;if(c.isCorrect)b.classList.add("correct");else if(idx===s.selected)b.classList.add("incorrect");}buttons.push(b);options.append(b);
 }
 panel.append(options);
 const submit=button(s.timed?"Lock in answer":"Check answer",deliverAnswer,"primary");submit.disabled=s.selected===null;
 const dock=make("div","","drill-actions");
 if(s.graded){const good=choices[s.selected].isCorrect;const p=rich("p",(good?"Correct. ":"Not quite. ")+row[4],"feedback "+(good?"correct":"incorrect"));p.id="feedback";p.tabIndex=-1;panel.append(p);dock.append(button(s.i+1===s.questions.length?"See results":"Next question",advance,"primary"));}else{dock.append(submit);if(s.timed)dock.append(button("Skip question",advance));}
 panel.append(dock);
 v.append(panel);if(s.timed)updateClock();
}
function finish(expired=false){
 clearInterval(interval);const s=session;if(!s||s.finished)return;s.finished=true;
 const {points,missed}=scoreSet(s.questions,s.answers);save(s.e,points,s.questions.length);const v=$("quiz");v.replaceChildren();v.className="view";
 const h=make("h1","Drill results");h.tabIndex=-1;v.append(h);
 const p=make("section","","panel");p.append(make("p",points+" / "+s.questions.length,"score"),make("p",(expired?"Time expired. Unsubmitted answers count as missed. ":"")+"Raw practice score, not an AP or CLEP score."));
 const actions=make("div","","actions");actions.append(button("New set",()=>start(s.e,s.slug,s.timed),"primary"),button("Back to exam",()=>openExam(s.e)));
 if(missed.length)actions.append(button("Retry missed",()=>start(s.e,s.slug,false,missed.map(m=>m.row))));p.append(actions);v.append(p);const review=make("section","","panel");review.append(make("h2","Answer review"));
 for(const [i,q] of s.questions.entries()){const d=make("details");const c=q.choices[s.answers[i]];d.append(make("summary",(c?.isCorrect?"Correct":c?"Missed":"Unanswered")+" · "+questionLabel(s.e,q.row)),rich("p",q.row[1],"prompt"),rich("p","Your answer: "+(c?.text??"Not submitted")),rich("p","Correct answer: "+q.row[2][q.row[3]]),rich("p",q.row[4]));review.append(d);}v.append(review);h.focus();
}
document.querySelectorAll(".top nav a").forEach(n=>n.addEventListener("click",()=>{if($("home").hidden)home();if(n.hash==="#about")$("about").open=true;}));
$("clear-history").addEventListener("click",()=>{try{localStorage.removeItem(key);$("history-status").textContent="Local history cleared.";}catch{$("history-status").textContent="Local browser storage is unavailable.";}});buildSubjectControls();renderCatalog();