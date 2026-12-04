import {HyperFormula,FunctionPlugin,FunctionArgumentType,CellError,ErrorType} from 'hyperformula';
// XLOOKUP is not built into HyperFormula: small custom plugin (exact match only, optional if_not_found).
class XL extends FunctionPlugin{
 xlookup(ast,state){return this.runFunction(ast.args,state,this.metadata('XLOOKUP'),(k,a,b,nf)=>{
  const A=a.data.flat(),B=b.data.flat(),eq=x=>typeof x==='string'&&typeof k==='string'?x.toLowerCase()===k.toLowerCase():x===k,i=A.findIndex(eq);
  return i>=0?B[i]:(nf!==undefined?nf:new CellError(ErrorType.NA))})}}
XL.implementedFunctions={XLOOKUP:{method:'xlookup',parameters:[{argumentType:FunctionArgumentType.SCALAR},{argumentType:FunctionArgumentType.RANGE},{argumentType:FunctionArgumentType.RANGE},{argumentType:FunctionArgumentType.SCALAR,optionalArg:true}]}};
try{HyperFormula.registerFunctionPlugin(XL,{enGB:{XLOOKUP:'XLOOKUP'}})}catch(e){}
// Excel lets you type bare TRUE/FALSE; HyperFormula needs TRUE()/FALSE(). Leave quoted text alone.
export const prep=t=>typeof t==='string'&&t[0]==='='?t.split(/("[^"]*")/).map((p,i)=>i%2?p:p.replace(/\b(TRUE|FALSE)\b(?!\s*\()/gi,m=>m.toUpperCase()+'()')).join(''):t;
export const mk=sheets=>HyperFormula.buildFromSheets(sheets,{licenseKey:'gpl-v3'});
export const val=v=>v&&typeof v==='object'?v.value:v??'';
export const unprep=t=>typeof t==='string'?t.replace(/\b(TRUE|FALSE)\(\)/g,'$1'):t;
