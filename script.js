const $ = (id) => document.getElementById(id);
const toolNames = {caption:"Caption generator",titles:"YouTube title ideas",summary:"Text summarizer",image:"Image prompt builder"};
document.querySelectorAll(".tool-card").forEach(card => card.addEventListener("click", () => {
  const name = card.dataset.tool;
  document.querySelectorAll(".tool-card").forEach(c => c.classList.toggle("active", c === card));
  Object.keys(toolNames).forEach(key => $(key+"-panel").hidden = key !== name);
  $("tool-title").textContent = toolNames[name];
}));
$("year").textContent = new Date().getFullYear();

function showOutput(id, text) {
  const box = $(id); box.hidden = false; box.replaceChildren();
  const content = document.createElement("div"); content.textContent = text; box.append(content);
  const copy = document.createElement("button"); copy.textContent = "Copy to clipboard";
  copy.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(text); copy.textContent = "Copied!"; }
    catch { copy.textContent = "Copy unavailable — select the text manually."; }
  });
  box.append(copy);
}
function clean(value){return value.trim().replace(/\s+/g," ");}

$("make-caption").addEventListener("click", () => {
  const topic = clean($("caption-topic").value), platform = $("caption-platform").value, tone = $("caption-tone").value;
  if(!topic){$("caption-topic").focus();return;}
  const openers = tone==="Professional" ? ["A practical look at","Here is what to know about","A useful way to think about"] : tone==="Exciting" ? ["Ready to explore","Here is something worth trying","A fresh idea for"] : tone==="Educational" ? ["Let's break down","Learn the basics of","A quick guide to"] : ["A little inspiration for","Let's talk about","Something useful to know about"];
  const tags = topic.toLowerCase().split(/[^a-z0-9]+/).filter(w=>w.length>3).slice(0,3).map(w=>"#"+w).join(" ");
  const result = `${openers[0]} ${topic}.\n\n${openers[1]} ${topic.toLowerCase()}. Save this post and come back when you need a reminder.\n\n${openers[2]} ${topic.toLowerCase()} — try one small step today and build from there.\n\n${platform} draft · ${tags || "#learn #create #share"}`;
  showOutput("caption-output", result);
});
$("make-titles").addEventListener("click", () => {
  const topic=clean($("video-topic").value), audience=clean($("title-audience").value)||"beginners", style=$("title-style").value;
  if(!topic){$("video-topic").focus();return;}
  let titles;
  if(style==="How-to") titles=[`How to Get Started with ${topic}`,`${topic}: A Step-by-Step Guide for ${audience}`,`Learn ${topic} from Scratch — Beginner Guide`];
  else if(style==="List") titles=[`5 Things to Know About ${topic}`,`7 Practical ${topic} Tips for ${audience}`,`The ${topic} Checklist: What Actually Matters`];
  else if(style==="Direct") titles=[`${topic} Explained Simply`,`A Practical Guide to ${topic}`,`What ${audience} Should Know About ${topic}`];
  else titles=[`I Wish I Knew This Before Learning ${topic}`,`The Simple ${topic} Idea That Can Save You Time`,`Is ${topic} Worth Learning? Here's a Practical Look`];
  showOutput("titles-output",titles.map((t,i)=>`${i+1}. ${t}`).join("\n"));
});
const summaryText=$("summary-text");
summaryText.addEventListener("input",()=> $("word-count").textContent=(summaryText.value.trim().match(/\S+/g)||[]).length);
$("make-summary").addEventListener("click",()=>{
  const raw=summaryText.value.trim(); if(!raw){summaryText.focus();return;}
  const sentences=raw.match(/[^.!?]+[.!?]+|[^.!?]+$/g)||[raw];
  const words=s=> (s.toLowerCase().match(/[a-z0-9']+/g)||[]);
  const freq={}; sentences.forEach(s=>words(s).forEach(w=>{if(w.length>3)freq[w]=(freq[w]||0)+1;}));
  const scored=sentences.map((s,i)=>({s:s.trim(),i,score:words(s).reduce((n,w)=>n+(freq[w]||0),0)/(Math.sqrt(words(s).length)||1)}));
  const count=Number($("summary-length").value);
  const chosen=scored.slice().sort((a,b)=>b.score-a.score).slice(0,count).sort((a,b)=>a.i-b.i);
  showOutput("summary-output",chosen.map(x=>x.s).join(" "));
});
$("make-image-prompt").addEventListener("click",()=>{
  const subject=clean($("image-subject").value); if(!subject){$("image-subject").focus();return;}
  const prompt=`Create an image featuring ${subject}. Visual style: ${$("image-style").value}. Lighting: ${$("image-light").value}. Composition: ${$("image-composition").value}. Aspect ratio: ${$("image-ratio").value}. Use a clear focal subject, intentional visual hierarchy, coherent details, and a polished finish. Avoid distorted anatomy, unwanted text, watermarks, and clutter.`;
  showOutput("image-output",prompt);
});