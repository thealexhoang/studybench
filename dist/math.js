// Put inline TeX between \( and \), or a standalone equation between \[ and \].
// Write doubled backslashes inside JSON/JS strings (e.g. "\\(\\frac{1}{2}\\)").
import katex from "./katex-0.19.1.mjs";

export function mathParts(text) {
 const parts=[];
 const delimiters=/\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g;
 let from=0;
 for(const match of text.matchAll(delimiters)){
  if(match.index>from) parts.push({text:text.slice(from,match.index)});
  parts.push({tex:match[1]??match[2],display:match[2]!==undefined});
  from=match.index+match[0].length;
 }
 if(from<text.length) parts.push({text:text.slice(from)});
 return parts;
}

export function mathOptions(displayMode=false) {
 return {output:"mathml",displayMode,trust:false,strict:"error",maxExpand:100,maxSize:18,throwOnError:true};
}

export function typeset(parent,text){
 for(const part of mathParts(text)){
  if(part.tex===undefined){parent.append(document.createTextNode(part.text));continue;}
  const span=document.createElement("span");
  span.className=part.display?"math-display":part.tex.length>42?"math-inline math-wide":"math-inline";
  try{katex.render(part.tex,span,mathOptions(part.display));}
  catch{span.textContent=part.tex;}
  parent.append(span);
 }
 return parent;
}
