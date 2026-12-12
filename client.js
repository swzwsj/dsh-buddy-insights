window.__ModuleLoader__.load({id:'dsh-buddy-insights',factory:require=>{
  const {createElement:h,useState,useEffect,useId,useRef}=require('react');
  const Icon=({name})=>h('span',{'aria-hidden':true},name==='refresh'?'↻':name==='up'?'⌃':'⌄');
    const boardStyle=`    .buddy-compact{--bp-bg:#fff;--bp-soft:#f5f7fa;--bp-text:#171e2b;--bp-muted:#5e6b7b;--bp-line:#e2e7ee;--bp-blue:#215fb7;--bp-green:#087967;--bp-warn:#885c1b;--bp-error:#aa3636;--bp-accent:var(--bp-blue);--bp-tint:color-mix(in srgb,var(--bp-accent) 7%,var(--bp-bg));font:13px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI","Microsoft YaHei",sans-serif;color:var(--bp-text);font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
    @media(prefers-color-scheme:dark){.buddy-compact{--bp-bg:#232529;--bp-soft:#2c3036;--bp-text:#eff2f6;--bp-muted:#b0b9c6;--bp-line:#40464e;--bp-blue:#91bcff;--bp-green:#65d9bf;--bp-warn:#efbf7e;--bp-error:#ffb4aa}}

    .buddy-board{container-type:inline-size;width:100%;min-width:0;position:relative;color:var(--bp-text);font-size:13px}
    .buddy-board .db-head,.buddy-board .db-section,.buddy-board .db-sub,.buddy-board .db-totals,.buddy-board .db-modes,.buddy-board .db-refresh,.buddy-board .db-actions,.buddy-board .db-group{display:flex;align-items:center;gap:10px}
    .buddy-board .db-head,.buddy-board .db-section,.buddy-board .db-sub,.buddy-board .db-group{justify-content:space-between;flex-wrap:wrap}
    .buddy-board .db-head{margin-bottom:12px}
    .buddy-board .db-head h2{font-size:17px;font-weight:650;letter-spacing:-.3px}
    .buddy-board .db-actions{gap:12px}
    .buddy-board .db-modes{border-radius:8px;padding:3px;background:var(--bp-soft);gap:2px}
    .buddy-board .db-modes button{padding:5px 15px;font-size:13px;color:var(--bp-muted)}
    .buddy-board .db-modes [aria-pressed=true]{color:var(--bp-accent);background:var(--bp-bg);box-shadow:0 1px 4px #1118271a;font-weight:600}
    .buddy-board .db-refresh{justify-content:center;padding:6px;border:1px solid var(--bp-line);min-width:32px;min-height:32px;color:var(--bp-muted)}
    .buddy-board .db-totals{display:grid;grid-template-columns:1.25fr 1fr 1fr 1fr;gap:0;background:var(--bp-soft);border-radius:11px;padding:16px 0}
    .buddy-board .db-stat{padding:0 15px;min-width:0;color:var(--bp-muted);font-size:12px}
    .buddy-board .db-stat+.db-stat{border-left:1px solid var(--bp-line)}
    .buddy-board .db-stat strong{display:block;margin-top:4px;font-size:22px;line-height:1.35;font-weight:630;color:var(--bp-text);letter-spacing:-.35px}
    .buddy-board .db-stat:first-child strong{color:var(--bp-accent)}
    .buddy-board .db-stat small{font-size:12px;font-weight:400;color:var(--bp-muted)}
    .buddy-board .db-section{margin:14px 0 6px}
    .buddy-board .db-section h3{font-size:14px;font-weight:600}
    .buddy-board .db-secondary,.buddy-board .db-columns,.buddy-board .db-hint,.buddy-board .db-sub,.buddy-board .db-detail{color:var(--bp-muted);font-size:12px}
    .buddy-board .db-filter{font-size:12px;color:var(--bp-muted);padding:3px 7px}
    .buddy-board .db-filter[aria-pressed=true]{color:var(--bp-accent);background:var(--bp-tint)}
    .buddy-board .db-grid{display:grid;grid-template-columns:minmax(128px,1.4fr) 1fr 1fr .74fr .85fr 14px;gap:12px;align-items:center;text-align:right}
    .buddy-board .db-grid>:first-child{text-align:left}
    .buddy-board .db-columns{padding:5px 9px 8px}
    .buddy-board .db-account{border-top:1px solid var(--bp-line)}
    .buddy-board .db-row{width:100%;min-height:40px;padding:7px 9px;line-height:1.45;color:var(--bp-text);border-radius:5px;font-weight:500}
    .buddy-board .db-id{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-weight:600}
    .buddy-board .db-status{font-size:11px;font-weight:500;display:inline-flex;gap:5px;align-items:center;color:var(--bp-green)}
    .buddy-board .db-status:before{content:'';display:inline-block;width:6px;height:6px;border-radius:50%;background:currentColor}
    .buddy-board .db-warn{color:var(--bp-warn)}
    .buddy-board .db-muted{color:var(--bp-muted)}
    .buddy-board .db-mini{display:block;margin:4px 0 0 auto;width:min(64px,100%);height:3px;border-radius:2px;background:var(--bp-line);overflow:hidden}
    .buddy-board .db-mini i{display:block;height:100%;background:var(--bp-accent)}
    .buddy-board .db-mini[data-high=true] i{background:var(--bp-warn)}
    .buddy-board .db-row svg{color:var(--bp-muted);width:14px}
    .buddy-board .db-detail{padding:11px 13px;margin:0 0 8px;border-radius:7px;background:var(--bp-soft);line-height:1.7}
    .buddy-board .db-detail b{font-weight:600;color:var(--bp-text)}
    .buddy-board .db-group{gap:4px 12px;margin-top:6px;padding-top:6px;border-top:1px solid var(--bp-line)}
    .buddy-board .db-note{padding:9px 12px;margin-top:10px;background:var(--bp-soft);font-size:12px;border-radius:7px;color:var(--bp-warn)}
    .buddy-board .db-hint{padding-top:10px;line-height:1.65;border-top:1px solid var(--bp-line)}
    .buddy-board .db-sub{margin-top:8px;gap:4px 10px}
    .buddy-board .db-empty{padding:18px 12px;text-align:center;background:var(--bp-soft);border-radius:8px;color:var(--bp-muted)}
    .buddy-board .db-mobile{display:none}
    .buddy-board .db-management{display:flex;gap:10px;flex-wrap:wrap;align-items:center;justify-content:space-between;border-top:1px solid var(--bp-line);margin-top:15px;padding:12px 0;color:var(--bp-muted);font-size:12px}
    .buddy-board .db-manage{display:flex;align-items:center;color:var(--bp-blue);gap:4px;padding:4px}
    @container(max-width:555px){
      .buddy-board .db-grid{grid-template-columns:105px 1fr 1fr .72fr .9fr 14px;gap:7px}
      .buddy-board .db-id{gap:4px}
      .buddy-board .db-stat{padding:0 9px}
      .buddy-board .db-stat strong{font-size:19px}
      .buddy-board .db-modes button{padding:5px 9px}
    }
    @container(max-width:445px){
      .buddy-board .db-head{gap:8px}
      .buddy-board .db-head h2{font-size:15px}
      .buddy-board .db-totals{grid-template-columns:1fr 1fr;gap:14px 0;padding:12px 0}
      .buddy-board .db-stat{padding:0 12px}
      .buddy-board .db-stat:nth-child(3){border:0}
      .buddy-board .db-columns{display:none}
      .buddy-board .db-row{grid-template-columns:1fr 1fr;gap:5px 10px;text-align:left;position:relative;padding:10px 6px}
      .buddy-board .db-row .db-id{grid-column:1/-1;gap:10px;padding-right:16px}
      .buddy-board .db-row svg{position:absolute;top:14px;right:6px}
      .buddy-board .db-mobile{display:inline;font-size:12px;color:var(--bp-muted);margin-right:6px}
      .buddy-board .db-mini{display:none}
    }
  `;
  const boardTime=ms=>ms?new Date(ms).toLocaleTimeString('zh-CN',{timeZone:'Asia/Shanghai',hour12:false}):'—';
  const boardNumber=n=>Number.isFinite(n)?n.toLocaleString('zh-CN',{maximumFractionDigits:4}):'—';
  const hitRate=n=>Number.isFinite(n)?(n*100).toFixed(1)+'%':'—';
  const needsReview=r=>r.member&&(r.stale||!r.eligible||r.status!=='ready'||r.failed>0);
  function BoardAccount({r,intl}){
    const [open,setOpen]=useState(false),id=useId();
    const active=r.member&&r.eligible&&!r.stale&&r.status==='ready';
    const state=!r.member?'未入池':r.paused?'已暂停':active?'可用':r.status==='query_unavailable'||r.stale&&r.status==='ready'?'待核验':!r.eligible&&r.status==='ready'?'受限':r.label;
    const unit=intl?'Credits':'积分';
    const cell=(label,text,extra=null)=>h('span',null,h('span',{className:'db-mobile'},label),text,extra);
    const expiry=r.date?(r.partialDates?'已核验包 ':'')+r.date+' 到期 '+boardNumber(r.amount)+' '+unit:null;
    const detail=[intl?'官方今日 '+(Number.isFinite(r.officialCalls)?r.officialCalls+' 笔':'待核验'):'本机今日 '+r.calls+' 次调用',
      r.samples?boardNumber(r.tokens)+' tokens'+(r.samples!==r.calls?'（部分回执）':''):null,
      r.failed?r.failed+' 次调用失败':null,expiry,r.checkedAt?'余额核对 '+boardTime(r.checkedAt):null].filter(Boolean).join(' · ');
    return h('div',{className:'db-account'},
      h('button',{type:'button',className:'db-grid db-row','aria-expanded':open,'aria-controls':open?id:undefined,onClick:()=>setOpen(x=>!x)},
        h('span',{className:'db-id'},r.code,h('span',{className:'db-status'+(!r.member?' db-muted':active?'':' db-warn')},state)),
        cell('余额',(r.stale&&Number.isFinite(r.remaining)?'上次 ':'')+boardNumber(r.remaining)),
        cell('今日消耗',boardNumber(r.spent),intl&&r.limit>0&&Number.isFinite(r.spent)?h('span',{className:'db-mini','data-high':r.spent>=r.limit*.9,'aria-hidden':true},h('i',{style:{width:Math.min(100,100*r.spent/r.limit)+'%'}})):null),
        cell('本机调用',boardNumber(r.calls),r.failed?h('small',{className:'db-warn',title:r.failed+' 次调用失败'},' · '+r.failed+' 失败'):null),
        cell('命中率',hitRate(r.hit)),h(Icon,{name:open?'up':'down'})),
      open?h('div',{className:'db-detail',id},
        !active?h('p',{className:'db-warn'},r.status==='ready'?(r.stale?'余额正在核对，请稍后刷新。':'该账号当前不可用于 Flash，请检查余额或模型限制。'):r.detail):null,
        h('p',null,'核验范围 · '+({guard:'消耗保护',query:'查询服务',model:'当前模型',settings:'号池规则',balance:'余额',permission:'访问权限',local:'本机登录',auth:'登录认证',ready:'账号可用性'}[r.scope]||'账号状态'),
          r.reviewAt?' · 建议复查 '+new Date(r.reviewAt).toLocaleString('zh-CN',{timeZone:'Asia/Shanghai',hour12:false})+'（北京时间，实际以复查为准）':!active&&['model','query','guard'].includes(r.scope)?' · 暂无明确恢复时间':''),
        h('p',null,detail),
        ...r.groups.map((g,i)=>h('div',{className:'db-group',key:i},
          h('span',null,h('b',null,g.session?'会话 '+g.session:'未关联会话'),' · ',g.model),
          h('span',null,boardTime(g.time),' · ',g.calls,' 次',g.samples?' · '+boardNumber(g.tokens)+' tokens':''),
          g.failed?h('span',{className:'db-warn'},boardTime(g.lastFailed)+' · '+g.failed+' 次失败 · '+(g.code==='TODO_SYNC_REQUIRED'?'任务清单待同步':g.code)):null)),
        r.groupCount>r.groups.length?h('p',null,'仅展示最近 '+r.groups.length+' 组会话和模型。'):null,
        !r.calls?h('p',null,'今天还没有本机 DSH 调用记录。'):null):null);
  }
  function BoardData({intl,data,busy,error}){
    const [flagged,setFlagged]=useState(false);
    const summary=data?.totals,issues=data?.rows.filter(needsReview)||[];
    const rows=flagged?issues:data?.rows||[],unit=intl?'Credits':'积分';
    const stat=(label,value,suffix)=>h('div',{className:'db-stat'},label,h('strong',null,value,suffix?h('small',null,suffix):null));
    const scope=data?.concurrency;
    const daySpend=intl?'今日官方消耗':'今日本机消耗';
    if(!data)return h('p',{className:'db-empty',role:error?'alert':'status'},error||'正在读取账号和今日用量…');
    return h('div',{'aria-busy':busy},
      h('div',{className:'db-totals'},stat(daySpend,boardNumber(summary.spent),' '+unit),stat('可用 / 入池',summary.ready,' / '+summary.members),
        stat('本机调用',boardNumber(summary.calls),' 次'),stat('缓存命中率',hitRate(summary.hit))),
      error?h('p',{className:'db-note',role:'alert'},error+' · 下方保留上次结果'):null,
      !data.enabled?h('p',{className:'db-note'},'当前账号池已暂停，可在高级管理恢复。'):null,
      data.partial?h('p',{className:'db-note'},'本机回执不完整，仅展示已读取的调用。'):null,
      data.rows.some(r=>r.stale)?h('p',{className:'db-note'},'部分余额尚未核实。展开对应账号查看详情。'):null,
      h('div',{className:'db-section'},h('h3',null,'账号明细 ',h('span',{className:'db-secondary'},'· '+unit)),
        issues.length||flagged?h('button',{type:'button',className:'db-filter','aria-pressed':flagged,onClick:()=>setFlagged(v=>!v)},flagged?'显示全部账号':'需关注 '+issues.length+' 个'):h('span',{className:'db-secondary'},'展开查看会话')),
      h('div',{className:'db-grid db-columns','aria-hidden':true},...['账号 / Flash 状态','余额','今日消耗','本机调用','缓存命中',''].map((v,i)=>h('span',{key:i},v))),
      ...rows.map(r=>h(BoardAccount,{key:r.code,r,intl})),
      !rows.length?h('p',{className:'db-empty'},flagged?'当前没有异常账号。':'暂无账号，请在高级管理中添加。'):null,
      h('p',{className:'db-hint'},intl?'消耗以官方全天账单为准，单号超过 50 Credits 自动暂停至次日。':'消耗来自本机 DSH 回执，余额由官方核对。',' 无数据时显示 —。'),
      h('div',{className:'db-sub'},h('span',null,data.today+' · 看板更新 '+boardTime(data.at)+' (北京时间)'+(busy||data.loading?' · 更新中':'')),
        h('span',null,summary.sessions+' 个本机会话',scope?' · 两版占用账号 '+(scope.activeAccounts??'—')+'/'+scope.limit+' · 活跃请求 '+(scope.activeRequests??'—')+' · 本进程等待 '+scope.waiting+(scope.cleanupPending?' · 待释放 '+scope.cleanupPending:'') : '')));
  }
  function Board(){
    const [intl,setIntl]=useState(false),[version,setVersion]=useState(0),[state,setState]=useState({});
    const edition=intl?'international':'cn',current=state[edition]||{};
    const pendingForce=useRef(false);
    useEffect(()=>{
      let active=true,timer,controller,loading=false;
      const force=pendingForce.current;pendingForce.current=false;
      const update=patch=>{if(active)setState(old=>({...old,[edition]:{...old[edition],...patch}}));};
      async function get(refresh=false){
        if(loading||!active)return;
        clearTimeout(timer);loading=true;controller=new AbortController();
        const deadline=setTimeout(()=>controller.abort(),refresh&&!intl?190000:42000);
        update({busy:true,error:''});let delay=60000;
        try{
          const response=await fetch('/plugins/buddy-panel-harness/dashboard?edition='+edition+(refresh?'&refresh=1':''),{credentials:'same-origin',redirect:'error',cache:'no-store',signal:controller.signal});
          const d=await response.json();
          if(!response.ok||!d.ok||d.edition!==edition)update({error:(d.error||'看板暂不可用')+(d.code?' · '+d.code:'')});
          else{update({data:d,error:''});if(d.loading)delay=4000;}
        }catch{update({error:controller.signal.aborted?'看板查询超时，请重试。':'未检测到兼容面板。可断开连接，继续使用独立统计。'});}
        finally{clearTimeout(deadline);loading=false;update({busy:false});if(active)timer=setTimeout(visible,delay);}
      }
      function visible(){if(!document.hidden)void get();}
      void get(force);document.addEventListener('visibilitychange',visible);
      return()=>{active=false;clearTimeout(timer);controller?.abort();document.removeEventListener('visibilitychange',visible);};
    },[edition,version]);
    return h('div',{'data-region':intl?'intl':'cn',style:{'--bp-accent':intl?'var(--bp-green)':'var(--bp-blue)'}},
      h('header',{className:'db-head'},h('h2',null,'WorkBuddy 用量'),
        h('div',{className:'db-actions'},h('div',{className:'db-modes',role:'group','aria-label':'账号版本'},
          ...['国内版','国际版'].map((label,i)=>h('button',{type:'button',key:label,'aria-pressed':intl===!!i,onClick:()=>setIntl(!!i)},label))),
          h('button',{className:'db-refresh',type:'button',disabled:!!current.busy,'aria-label':'重新核验用量',title:'重新核验用量',onClick:()=>{pendingForce.current=true;setVersion(v=>v+1);}},h(Icon,{name:'refresh'})))),
      h(BoardData,{key:edition,intl,...current}));
  }

  const css=`
    .bi-view{max-width:1000px;margin:auto;container-type:inline-size;padding:16px 2px;min-width:0}
    .bi-view *{box-sizing:border-box}
    .bi-view button,.bi-view select{background:var(--bp-bg);font:inherit;color:inherit;padding:6px 10px;border:1px solid var(--bp-line);border-radius:7px;cursor:pointer;max-width:100%}
    .bi-view button:hover,.bi-view button[aria-pressed=true]{color:var(--bp-blue);background:var(--bp-tint);border-color:var(--bp-blue)}
    .bi-view button:disabled{opacity:.55;cursor:default}
    .bi-view :focus-visible{outline:2px solid var(--bp-blue);outline-offset:2px}
    .bi-view h2,.bi-view h3{margin:0;font-size:16px;font-weight:600}
    .bi-head,.bi-tools{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:14px}
    .bi-head h2{font-size:20px;margin-right:auto}
    .bi-view p{color:var(--bp-muted);margin:8px 0 14px}
    .bi-metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:18px 0}
    .bi-card{padding:14px;border-radius:12px;border:1px solid var(--bp-line);background:var(--bp-bg);margin-bottom:14px}
    .bi-metrics>div{border-left:2px solid var(--bp-line);padding-left:12px;color:var(--bp-muted)}
    .bi-metrics>div:first-child{border-color:var(--bp-blue)}
    .bi-metrics b{display:block;font-size:clamp(17px,3.3cqw,25px);color:var(--bp-text);letter-spacing:-.5px}
    .bi-plot{display:flex;gap:3px;align-items:end;height:128px;background:linear-gradient(to bottom,var(--bp-line) 1px,transparent 1px) 0 0/100% 25%}
    .bi-plot div{flex:1;min-width:0;position:relative;height:100%;display:flex;align-items:end}
    .bi-plot i{width:100%;background:var(--bp-blue);border-radius:3px 3px 0 0}
    .bi-plot div:hover i,.bi-plot div:focus i{background:var(--bp-green)}
    .bi-axis{display:flex;justify-content:space-between;font-size:12px;color:var(--bp-muted);padding-top:6px}
    .bi-row{display:grid;grid-template-columns:minmax(88px,2fr) repeat(3,minmax(0,1fr));gap:6px;padding:10px 0;border-bottom:1px solid var(--bp-line);text-align:right}
    .bi-row span:first-child{text-align:left}
    .bi-row:last-child{border:0}
    @container(max-width:580px){.bi-metrics{grid-template-columns:1fr 1fr}.bi-card{padding:10px}.bi-row{font-size:12px}.bi-tools{gap:6px}}
  `;
  const number=n=>n==null?'—':n.toLocaleString('zh-CN');
  const total=(rs,k)=>rs.reduce((v,r)=>v+(r[k]??0),0);
  const token=rs=>total(rs,'samples')?total(rs,'tokens'):null;
  const hit=rs=>total(rs,'prompt')?(100*total(rs,'reads')/total(rs,'prompt')).toFixed(1)+'%':'—';
  function save(rs){
    const counts=new Map();
    for(const r of rs){
      const key=JSON.stringify([r.day,r.edition,r.model]);
      if(!counts.has(key))counts.set(key,[]);
      counts.get(key).push(r);
    }
    const lines=[['日期','来源','模型','请求','异常','用量上报','Token','缓存命中率']];
    for(const [k,group] of counts)lines.push([...JSON.parse(k),total(group,'calls'),total(group,'failed'),total(group,'samples'),token(group)??'',hit(group)]);
    const csv=lines.map(l=>l.map(c=>'"'+String(c).replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(',')).join('\r\n');
    const url=URL.createObjectURL(new Blob(['\uFEFF'+csv],{type:'text/csv;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download='Buddy-Insights.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);
  }
  function Panel(){
    const [data,setData]=useState(),[error,setError]=useState(''),[busy,setBusy]=useState(false);
    const [days,setDays]=useState(7),[model,setModel]=useState(''),[work,setWork]=useState(''),[ed,setEd]=useState('');
    const [version,reload]=useState(0),[metric,choose]=useState('tokens'),[tip,setTip]=useState(''),[connect,setConnect]=useState(false);
    useEffect(()=>{
      let active=true,controller;
      async function load(){
        if(document.hidden||controller)return;
        controller=new AbortController();setBusy(true);
        const timeout=setTimeout(()=>controller?.abort(),12000);
        try{
          const r=await fetch('/plugins/dsh-buddy-insights/usage',{cache:'no-store',redirect:'error',signal:controller.signal});
          const d=await r.json();
          if(!r.ok||!d.ok||!Array.isArray(d.rows))throw Error();
          if(active){setData(d);setError('')}
        }catch{if(active)setError('未能连接本机统计服务。请检查数据目录权限和插件版本，稍后刷新。')}
        finally{clearTimeout(timeout);controller=null;if(active)setBusy(false)}
      }
      void load();const t=setInterval(load,30000);document.addEventListener('visibilitychange',load);
      return()=>{active=false;controller?.abort();clearInterval(t);document.removeEventListener('visibilitychange',load)};
    },[version]);
    const daily=Array.from({length:days},(_,i)=>new Date(Date.parse((data?.today||new Date().toISOString().slice(0,10))+'T00:00:00Z')-86400000*(days-1-i)).toISOString().slice(0,10));
    const all=data?.rows||[],rows=all.filter(r=>daily.includes(r.day)&&(!model||r.model===model)&&(!ed||r.edition===ed)&&(!work||(r.workspace||'?')===work));
    const groups=new Map();
    for(const r of rows){if(!groups.has(r.model))groups.set(r.model,[]);groups.get(r.model).push(r)}
    const values=daily.map(day=>{
      const rs=rows.filter(r=>r.day===day);
      if(metric==='tokens')return token(rs);
      if(metric==='calls')return total(rs,'calls');
      return total(rs,'prompt')?Number.parseFloat(hit(rs)):null;
    });
    const max=Math.max(1,...values.map(n=>n||0));
    const button=(label,onClick,props={})=>h('button',{type:'button',onClick,...props},label);
    const select=(title,value,change,opts)=>h('select',{'aria-label':title,value,onChange:e=>{change(e.target.value);setTip('')}},...opts.map(([v,k])=>h('option',{key:v,value:v},k)));
    const stat=(key,v)=>h('div',{key},key,h('b',null,v));
    const line=(key,...values)=>h('div',{className:'bi-row',key},...values.map((t,i)=>h('span',{key:i},t)));
    return h('section',{className:'bi-view buddy-compact buddy-board'},
      h('style',null,boardStyle+css),
      h('div',{className:'bi-head'},h('h2',null,'用量与账号'),button(busy?'更新中…':'刷新',()=>reload(n=>n+1),{disabled:busy}),button('导出匿名汇总',()=>save(rows),{disabled:!rows.length})),
      h('p',null,'本机 · 北京时间 · 从启用插件时开始统计 · 仅保留最近 90 天'),
      h('div',{className:'bi-tools'},...[1,7,30,90].map(n=>button(n===1?'今天':n+' 天',()=>{setDays(n);setTip('')},{key:n,'aria-pressed':days===n})),
        select('来源',ed,setEd,[['','全部来源'],['cn','WorkBuddy 国内'],['international','WorkBuddy 国际'],['other','其他来源']]),
        select('模型',model,setModel,[['','全部模型'],...[...new Set(all.map(r=>r.model))].map(m=>[m,m])]),
        select('工作区',work,setWork,[['','全部工作区'],...[...new Set(all.map(r=>r.workspace||'?'))].map(k=>[k,k==='?'?'未关联':'工作区 '+k])])),
      error?h('p',{role:'alert'},error):null,
      h('div',{className:'bi-metrics'},stat('上报 Token',number(token(rows))),stat('模型请求',number(total(rows,'calls'))),stat('缓存命中',hit(rows)),stat('异常 / 中断',number(total(rows,'failed')))),
      h('div',{className:'bi-card'},h('div',{className:'bi-head'},h('h3',null,'每日趋势'),select('指标',metric,choose,[['tokens','Token'],['calls','请求'],['hit','缓存命中率']])),
        rows.length?h('div',{className:'bi-plot'},...daily.map((d,i)=>{
          const v=values[i],label=d+' · '+(v==null?'未上报':number(v)+(metric==='hit'?'%':''));
          return h('div',{key:d,tabIndex:0,role:'img','aria-label':label,onFocus:()=>setTip(label),onMouseEnter:()=>setTip(label)},h('i',{style:{height:100*(v||0)/max+'%'}}));
        })):h('p',{role:'status'},!data?'等待本机回执…':all.length?'当前筛选没有记录。':'暂无回执。下次使用 Harness 后，统计会自动出现在这里。'),
        h('div',{className:'bi-axis'},daily[0],h('span',{'aria-live':'polite'},tip),daily.at(-1))),
      h('div',{className:'bi-card'},h('h3',null,'模型明细'),line('header','模型','请求','Token','命中率'),
        ...[...groups].sort((a,b)=>token(b[1])-token(a[1])).map(([m,rs])=>line(m,m,number(total(rs,'calls')),number(token(rs)),hit(rs))),
        h('p',null,'用量上报 '+total(rows,'samples')+' / '+total(rows,'calls')+' 次 · 缺报显示 —'+(data?.missed?' · 本进程未保存 '+data.missed+' 条':''))),
      h('div',{className:'bi-card'},h('div',{className:'bi-head'},h('h3',null,'WorkBuddy 账号池'),button(connect?'断开面板':'连接本机面板',()=>setConnect(!connect),{'aria-pressed':connect})),
        h('p',null,'可选。需已安装兼容的本机账号面板。连接后会向它查询余额、健康状态和并发情况，可能触发服务商账单核验。'),
        connect?h(Board):null));
  }
  return {name:'dsh-buddy-insights-client',inject:['slots'],apply(ctx){
    ctx.slots.inject('settings.section',()=>ctx.slots.register({name:'settings.section',id:'dsh-buddy-insights',order:36,label:()=> '用量与账号'},Panel));
  }};
}});
