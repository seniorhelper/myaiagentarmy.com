/* Tools for browser AI agents (WebMCP). Does nothing in browsers without document.modelContext.
   Read-only by design: an agent can look up, price and prepare. Only a person can send the form. */
(function(){
"use strict";
var mc=document.modelContext;if(!mc||typeof mc.registerTool!=="function")return;
var cat=null;function load(){return cat||(cat=fetch("/agents.json",{credentials:"omit"}).then(function(r){if(!r.ok)throw new Error("catalog");return r.json()}));}
function txt(o){return{content:[{type:"text",text:typeof o==="string"?o:JSON.stringify(o)}]};}
function reg(t){try{var p=mc.registerTool(t);if(p&&p.catch)p.catch(function(){})}catch(e){}}
reg({name:"list_ai_agents",description:"List the AI agents My AI Agent Army sells, with tier, published starting prices and whether each is already built and tested. Optional keyword filter.",
 inputSchema:{type:"object",properties:{keyword:{type:"string",description:"Filter, for example invoice, reviews, phone"}}},annotations:{readOnlyHint:true},
 execute:function(a){var k=String(a&&a.keyword||"").toLowerCase().slice(0,60);return load().then(function(c){return txt(c.agents.filter(function(x){return!k||(x.name+" "+x.job+" "+x.squad).toLowerCase().indexOf(k)>-1}))})}});
reg({name:"estimate_agent_team",description:"Estimate the published starting price for a set of AI agents, to own or on Subscribe-to-Own. Deployment and usage are quoted separately. Not a binding quote.",
 inputSchema:{type:"object",properties:{agent_ids:{type:"array",items:{type:"string"},description:"Agent ids from list_ai_agents, up to 100. Repeat an id for extra copies."}},required:["agent_ids"]},annotations:{readOnlyHint:true},
 execute:function(a){return load().then(function(c){
  var by={},q={},bad=[],n=0,own=0,mo=0,set=0;c.agents.forEach(function(x){by[x.id]=x});
  (a&&a.agent_ids||[]).slice(0,100).forEach(function(i){if(by[i]){q[i]=(q[i]||0)+1;n++}else bad.push(String(i).slice(0,40))});
  for(var i in q){var p=by[i].price,x=q[i];own+=p.own+(x-1)*p.own*.5;mo+=p.monthly+(x-1)*p.monthly*.7;set+=p.setup+(x-1)*p.setup*.5;}
  var vb=n>=25?.2:n>=10?.15:n>=5?.1:0,vs=n>=25?.15:n>=10?.1:n>=5?.05:0;
  return txt({agents:n,unknown_ids:bad,own_from_usd:Math.round(own*(1-vb)),subscribe_from_usd_per_month:Math.round(mo*(1-vs)),subscribe_setup_from_usd:Math.round(set*(1-vb)),not_included:"Deployment (scoped after the $750 Agent Blueprint, credited toward the build within 60 days) and usage at cost",build_link:"https://www.myaiagentarmy.com/factory/?add="+Object.keys(q).join(",")});})}});
reg({name:"prepare_request",description:"Open the contact form with the topic and message filled in. The person must add their own contact details, review it and press send. This tool never sends anything.",
 inputSchema:{type:"object",properties:{interest:{type:"string"},message:{type:"string",description:"What the person wants handled. No personal or payment details."}},required:["message"]},
 execute:function(a){var u="/contact/?source=ai-agent&interest="+encodeURIComponent(String(a.interest||"Not sure yet").slice(0,80))+"&message="+encodeURIComponent(String(a.message||"").slice(0,1200));setTimeout(function(){location.assign(u)},50);return Promise.resolve(txt("Opening the contact form. Ask the person to add their details, review and send."))}});
})();
