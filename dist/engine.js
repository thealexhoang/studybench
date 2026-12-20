export function mix(xs,rng=Math.random){const out=[...xs];for(let i=out.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}
export function buildSet(rows,limit=10,rng=Math.random,groupBy=row=>row[0]){
 const groups=new Map();for(const row of mix(rows,rng)){const k=groupBy(row);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(row);}
 const result=[];while(groups.size&&result.length<limit){for(const [k,group] of groups){if(result.length===limit)break;const row=group.shift();result.push({row,choices:mix(row[2].map((text,i)=>({text,isCorrect:i===row[3]})),rng)});if(!group.length)groups.delete(k);}}
 return result;
}
export function scoreSet(questions,answers){const missed=questions.filter((q,i)=>!q.choices[answers[i]]?.isCorrect);return {points:questions.length-missed.length,missed};}