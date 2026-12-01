'use client';
import {useEffect,useState} from 'react';
import {Play,ClipboardList,CheckCircle2,AlertTriangle,Loader2,Trash2,RefreshCw} from 'lucide-react';
type Provider='groq'|'openrouter'|'nvidia'|'cohere';
type Step={agent:string,status:string,result?:string,error?:string};
type Task={id:string,title:string,agent:string,status:'queued'|'running'|'completed'|'failed'|'cancelled',created:number,result?:string,steps?:Step[],error?:string,phase?:string};
const roster=[
{name:'CEO Agent',role:'المنسق التنفيذي',system:'أنت CEO Agent في شركة ذكاء اصطناعي. ضع خطة موجزة، وزّع المهام على التخصصات المناسبة، ثم اجمع النتائج. لا تدّع تنفيذ بحث مباشر أو إجراءات خارجية لم تحدث.'},
{name:'Research Agent',role:'البحث والتحقق',system:'أنت محلل بحث. قدم تحليلاً منظماً، وافصل الحقائق المعروفة عن الافتراضات. لا تدّع تصفحاً مباشراً ولا تخترع مصادر.'},
{name:'Creative Agent',role:'الإبداع والمحتوى',system:'أنت استراتيجي إبداعي محترف. أنتج أفكاراً أصلية ومخرجات متقنة وعملية ومحددة.'},
{name:'CTO Agent',role:'التقنية والهندسة',system:'أنت CTO ومهندس برمجيات كبير. قدم الحل التقني، المعمارية، التنفيذ، الأمن والاختبارات بشكل عملي.'},
{name:'COO Agent',role:'العمليات',system:'أنت مدير عمليات. ضع خطط التنفيذ، سير العمل، الأولويات، الجدول الزمني، وضبط الجودة.'},
{name:'CMO Agent',role:'التسويق',system:'أنت مدير تسويق. حلل الجمهور والتموضع والرسائل والاستراتيجية والمقاييس.'}];
const defaults:Record<Provider,string>={groq:'llama-3.3-70b-versatile',openrouter:'openrouter/auto',nvidia:'meta/llama-3.1-70b-instruct',cohere:'command-r'};
function readConfig(){if(typeof window==='undefined')return {keys:{},models:{}};try{const keys=JSON.parse(localStorage.getItem('ali-company-keys')||'{}'),models=JSON.parse(localStorage.getItem('ali-company-models')||'{}');return {keys:keys&&typeof keys==='object'?keys:{},models:models&&typeof models==='object'?models:{}}}catch{return {keys:{},models:{}}}}
async function invoke(p:Provider,key:string,model:string,system:string,user:string,temperature=.35){
 const body={model,messages:[{role:'system',content:system},{role:'user',content:user}],temperature};
 const urls:Record<Provider,string>={groq:'https://api.groq.com/openai/v1/chat/completions',openrouter:'https://openrouter.ai/api/v1/chat/completions',nvidia:'https://integrate.api.nvidia.com/v1/chat/completions',cohere:'https://api.cohere.com/v2/chat'};
 const headers:Record<string,string>={Authorization:'Bearer '+key,'Content-Type':'application/json'};
 const payload=p==='cohere'?{model,messages:[{role:'system',content:system},{role:'user',content:user}],temperature}:body;
 let response:Response;
 try{response=await fetch(urls[p],{method:'POST',headers,body:JSON.stringify(payload)})}catch(e:any){throw new Error('تعذر الاتصال: '+(e?.message||'network error'))}
 if(!response.ok){const detail=(await response.text()).slice(0,600);throw new Error(p+' HTTP '+response.status+': '+detail)}
 const j=await response.json();
 if(p==='cohere'){const out=(j.message?.content||[]).map((x:any)=>x.text||'').join('\n').trim();if(!out)throw new Error('Cohere returned empty response');return out}
 const out=j.choices?.[0]?.message?.content;if(typeof out!=='string'||!out.trim())throw new Error('استجابة فارغة من '+p);return out;
}
export default function TaskRunner(){
 const [input,setInput]=useState(''),[agent,setAgent]=useState('Auto • الشركة'),[busy,setBusy]=useState(false),[tasks,setTasks]=useState<Task[]>([]),[expanded,setExpanded]=useState<string|null>(null),[ready,setReady]=useState(false),[activeId,setActiveId]=useState<string|null>(null);
 useEffect(()=>{try{const saved=JSON.parse(localStorage.getItem('ali-company-executions')||'[]');setTasks(Array.isArray(saved)?saved:[])}catch{}setReady(true)},[]);
 useEffect(()=>{if(ready)try{localStorage.setItem('ali-company-executions',JSON.stringify(tasks))}catch{}},[tasks,ready]);
 const update=(id:string,fn:(t:Task)=>Task)=>setTasks(prev=>prev.map(t=>t.id===id?fn(t):t));
 const execute=async(title:string,selected:string,id:string)=>{
 if(busy)return;const cfg=readConfig();const available=(Object.keys(cfg.keys) as Provider[]).filter(p=>typeof cfg.keys[p]==='string'&&cfg.keys[p].trim());
 if(!available.length){alert('أضف مفتاح API واحداً على الأقل من إعدادات API أولاً.');return}
 setBusy(true);setActiveId(id);update(id,t=>({...t,status:'running',error:undefined,result:undefined,phase:'تهيئة التنفيذ',steps:[]}));
 const call=async(system:string,user:string,temp=.35)=>{
  const failures:string[]=[];
  for(const p of available){const model=(cfg.models[p]||defaults[p]) as string;
   for(let attempt=0;attempt<2;attempt++){try{return await invoke(p,cfg.keys[p],model,system,user,temp)}catch(e:any){const msg=e?.message||String(e);failures.push(p+' (محاولة '+(attempt+1)+'): '+msg);const retryable=/HTTP (429|500|502|503|504)|network|تعذر الاتصال/i.test(msg);if(!retryable||attempt===1)break;}}
  }
  throw new Error('تعذّر استخدام المزودين المتاحين:\n'+failures.join('\n'));
 };
 const addStep=(step:Step)=>update(id,t=>({...t,steps:[...(t.steps||[]),step]}));
 try{
  let final='',steps:Step[]=[];
  if(selected==='Auto • الشركة'){
   update(id,t=>({...t,phase:'CEO: تخطيط المهمة'}));
   const plan=await call(roster[0].system,'مهمة المستخدم: '+title+'\nاكتب خطة تنفيذ بالعربية في نص عادي (ليس JSON): الهدف، خطوات التنفيذ، وأسماء 2 إلى 3 تخصصات مناسبة من القائمة فقط: Research Agent, Creative Agent, CTO Agent, COO Agent, CMO Agent. اذكر الأسماء حرفياً.',.25);
   steps.push({agent:'CEO Agent • التخطيط',status:'completed',result:plan});update(id,t=>({...t,steps,phase:'اختيار التخصصات'}));
   let names:string[]=[];for(const r of roster.slice(1)){if(plan.toLowerCase().includes(r.name.toLowerCase()))names.push(r.name)}
   if(!names.length){names=['Research Agent','Creative Agent'];}
   names=[...new Set(names)].slice(0,3);
   for(const name of names){const r=roster.find(x=>x.name===name)!;update(id,t=>({...t,phase:'تنفيذ '+name}));try{const result=await call(r.system,'المهمة: '+title+'\nخطة CEO: '+plan+'\nقدم مساهمتك التخصصية باللغة العربية، بشكل مكتمل ومفيد.',name==='Creative Agent'?.75:.3);steps.push({agent:name,status:'completed',result});addStep(steps[steps.length-1]);}catch(e:any){const step={agent:name,status:'failed',error:e?.message||String(e)};steps.push(step);addStep(step);}}
   const reports=steps.filter(s=>s.result).map(s=>'## '+s.agent+'\n'+s.result).join('\n\n');
   update(id,t=>({...t,phase:'CEO: تجميع ومراجعة النتائج'}));
   final=await call(roster[0].system,'المهمة الأصلية: '+title+'\nخطة التنفيذ: '+plan+'\nمساهمات الفريق (قد تكون بعض المساهمات غير متاحة):\n'+reports+'\n\nأنتج الآن مخرجاً نهائياً متكاملاً بالعربية. لا تذكر نجاح خطوات فاشلة وكأنها نجحت. إذا لم تصل مساهمة فاستكمل بالمتاح، ووضح أي حدود فقط.',.3);
   steps=[{agent:'CEO Agent • التخطيط',status:'completed',result:plan},...steps.slice(1),{agent:'CEO Agent • الدمج',status:'completed',result:final}];
  }else{
   const r=roster.find(x=>x.name===selected)||roster[1];update(id,t=>({...t,phase:'تنفيذ '+r.name}));
   final=await call(r.system,'المهمة: '+title+'\nقدم مخرجاً متكاملاً وقابلاً للتطبيق باللغة العربية.',selected==='Creative Agent'?.8:.35);steps=[{agent:r.name,status:'completed',result:final}];
  }
  update(id,t=>({...t,status:'completed',phase:'اكتمل التنفيذ',result:final,steps}));
 }catch(e:any){update(id,t=>({...t,status:'failed',phase:'تعثر التنفيذ',error:e?.message||'Execution failed'}))}
 finally{setBusy(false);setActiveId(null)}
 };
 const run=()=>{if(!input.trim()||busy)return;const title=input.trim(),id=Date.now().toString();setTasks(prev=>[{id,title,agent,status:'queued',created:Date.now(),steps:[]},...prev]);setInput('');execute(title,agent,id)};
 const retry=(t:Task)=>execute(t.title,t.agent,t.id);
 const clear=()=>{if(busy)return;setTasks([]);try{localStorage.removeItem('ali-company-executions')}catch{}};
 const providers=(Object.entries(readConfig().keys).filter(([k,v])=>!!v).map(([k])=>k).join(' • '))||'لم تُضف مفاتيح بعد';
 return <section className="taskRunner professionalRunner"><div className="runnerHead"><div className="runnerIcon"><ClipboardList size={20}/></div><div><h3>مركز تنفيذ المهام</h3><small>تنفيذ متدرج • تعافي عند فشل الوكيل • تبديل مزود • سجل محلي</small></div></div><div className="runnerControls"><label>آلية الإسناد</label><select value={agent} disabled={busy} onChange={e=>setAgent(e.target.value)}><option>Auto • الشركة</option>{roster.map(r=><option key={r.name}>{r.name}</option>)}</select><label>المهمة</label><textarea value={input} disabled={busy} onChange={e=>setInput(e.target.value)} placeholder="صف النتيجة المطلوبة. في الوضع التلقائي يخطط CEO، وينفذ المختصون، ثم يدمج النتائج حتى عند تعثر أحدهم." rows={4}/><button disabled={busy||!input.trim()} onClick={run}>{busy?<><Loader2 className="spin" size={16}/> جارٍ التنفيذ...</>:<><Play size={16}/> تنفيذ المهمة</>}</button></div><div className="runnerInfo">المزودون: {providers}. يجرب مزوداً آخر عند تعذر الطلب، مع إعادة محاولة محدودة لأخطاء الشبكة أو الخدمة. لا يتوفر تصفح مباشر أو تنفيذ إجراءات خارج API النموذج. مفاتيح API الحالية محفوظة في التخزين المحلي للمتصفح، وهو غير آمن للاستخدام الحساس.</div><div className="taskHistoryHead"><h4>سجل التنفيذ ({tasks.length})</h4><button onClick={clear} disabled={busy||!tasks.length}><Trash2 size={15}/> مسح السجل</button></div>{tasks.map(t=><article className={'executionItem '+t.status} key={t.id}><div className="executionSummary" onClick={()=>setExpanded(expanded===t.id?null:t.id)}><div className="executionStatus">{t.status==='completed'?<CheckCircle2/>:t.status==='failed'?<AlertTriangle/>:t.status==='running'?<Loader2 className="spin"/>:<ClipboardList/>}</div><div className="executionTitle"><b>{t.title}</b><small>{t.agent} • {new Date(t.created).toLocaleString('ar')} {t.phase?' • '+t.phase:''}</small></div><span className="executionBadge">{t.status==='completed'?'مكتملة':t.status==='failed'?'فشلت':t.status==='running'?'قيد التنفيذ':'قيد الانتظار'}</span></div>{expanded===t.id&&<div className="executionDetail">{t.error&&<p className="executionError">{t.error}</p>}{t.steps?.map((s,i)=><section className="agentStep" key={i}><h5>{s.agent} — {s.status==='completed'?'نجح':s.status==='failed'?'تعثر':''}</h5>{s.error&&<p className="executionError">{s.error}</p>}{s.result&&<pre>{s.result}</pre>}</section>)}{t.result&&<section className="finalResult"><h5>النتيجة النهائية</h5><pre>{t.result}</pre></section>}{t.status==='failed'&&!busy&&<button className="retryExecution" onClick={()=>retry(t)}><RefreshCw size={15}/> إعادة المحاولة</button>}</div>}</article>)}</section>;
}
