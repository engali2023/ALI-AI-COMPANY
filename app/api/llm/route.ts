import { NextRequest, NextResponse } from 'next/server';
export const runtime='nodejs';
type P='groq'|'openrouter'|'nvidia'|'cohere';
const endpoints:Record<P,string>={groq:'https://api.groq.com/openai/v1/chat/completions',openrouter:'https://openrouter.ai/api/v1/chat/completions',nvidia:'https://integrate.api.nvidia.com/v1/chat/completions',cohere:'https://api.cohere.com/v2/chat'};
export async function POST(req:NextRequest){
 try{const b=await req.json();const p=b.provider as P;const key=String(b.key||'').trim();const model=String(b.model||'').trim();
 if(!['groq','openrouter','nvidia','cohere'].includes(p)||!key||!model)return NextResponse.json({error:'Provider, API key and model required'},{status:400});
 const system=String(b.system||'').slice(0,2000),user=String(b.user||'').slice(0,5000),temperature=Math.max(0,Math.min(1,Number(b.temperature??.35))),max_tokens=Math.max(128,Math.min(800,Number(b.max_tokens??600)));
 const payload={model,messages:[{role:'system',content:system},{role:'user',content:user}],temperature,max_tokens};
 const res=await fetch(endpoints[p],{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(45000)});
 const raw=await res.text();if(!res.ok)return NextResponse.json({error:raw.slice(0,900),provider:p,status:res.status},{status:res.status});
 const data=JSON.parse(raw);const output=p==='cohere'?(data.message?.content||[]).map((x:any)=>x.text||'').join('\n'):data.choices?.[0]?.message?.content;
 if(!output?.trim())return NextResponse.json({error:'Empty provider response'},{status:502});return NextResponse.json({output});
 }catch(e:any){return NextResponse.json({error:e?.message||'Proxy error'},{status:500});}
}