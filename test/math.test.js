import test from "node:test";
import assert from "node:assert/strict";
import {bank} from "../dist/bank.js";
import {mathParts,mathOptions} from "../dist/math.js";
import katex from "../dist/katex-0.19.1.mjs";

test("math delimiters keep surrounding content as text, including literal dollars",()=>{
 const parts=mathParts(String.raw`A price of $4, and \(x^2\), followed by \[\frac{1}{2}\].`);
 assert.deepEqual(parts,[
  {text:"A price of $4, and "},{tex:"x^2",display:false},{text:", followed by "},
  {tex:String.raw`\frac{1}{2}`,display:true},{text:"."}
 ]);
});

test("all marked question-bank math compiles to native MathML with trust disabled",()=>{
 let formulas=0;
 for(const [i,[,prompt,choices,,explanation]] of bank.entries()){
  for(const value of [prompt,...choices,explanation]){
   for(const part of mathParts(value)){
    if(part.tex===undefined){
     assert.doesNotMatch(part.text,/\\[()[\]]/,"Unmatched math delimiter in item "+i);
     continue;
    }
    const output=katex.renderToString(part.tex,mathOptions(part.display));
    assert.match(output,/<math\b/,"MathML missing in item "+i);
    assert.doesNotMatch(output,/<(?:a|img|style|script)\b|\sstyle=/i,"Unexpected HTML in item "+i);
    formulas++;
   }
  }
 }
 assert.ok(formulas>400,"Expected the existing question bank to be annotated");
 assert.equal(mathOptions().trust,false);
});
