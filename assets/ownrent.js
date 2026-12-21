/* Own vs rent calculator. Runs in the browser; nothing is sent anywhere. */
(function(){
"use strict";
var root=document.querySelector("[data-ownrent]");if(!root)return;
var F=[["rm","Rented agent, monthly fee",299,0,5000],["rs","Rented agent, setup fee",0,0,50000],["ob","Owned agent, one-time build",3500,0,100000],["od","Owned agent, deployment (your quote)",0,0,50000],["oc","Owned agent, care per month",99,0,5000],["ou","Owned agent, usage per month",30,0,5000]];
var P=[["A Scout, owned vs a $149/mo rental",{rm:149,rs:0,ob:1500,od:0,oc:99,ou:20}],["A Specialist, owned vs a $299/mo rental",{rm:299,rs:0,ob:3500,od:0,oc:99,ou:30}],["A Specialist vs a $25/mo app",{rm:25,rs:0,ob:3500,od:0,oc:0,ou:20}],["A $4,000 custom build vs $1,000/mo managed",{rm:1000,rs:0,ob:4000,od:0,oc:200,ou:50}]];
var h='<div class="orc"><div class="orc__p" role="group" aria-label="Load an example"></div><div class="orc__g"><div class="orc__f">';
F.forEach(function(f){h+='<label for="or-'+f[0]+'">'+f[1]+'</label><div class="orc__i"><span>$</span><input id="or-'+f[0]+'" type="number" inputmode="decimal" min="0" max="'+f[4]+'" step="1" value="'+f[2]+'"></div>';});
h+='<label for="or-y">How long will you use it?</label><select id="or-y"><option value="1">1 year</option><option value="2">2 years</option><option value="3" selected>3 years</option><option value="4">4 years</option><option value="5">5 years</option></select></div><div class="orc__r" aria-live="polite"></div></div></div>';
root.innerHTML=h;
var out=root.querySelector(".orc__r"),pr=root.querySelector(".orc__p"),used=false;
function v(k){var e=root.querySelector("#or-"+k),n=parseFloat(e.value);return isFinite(n)&&n>0?Math.min(n,+e.max||n):0;}
function m(n){return"$"+Math.round(n).toLocaleString("en-US");}
function run(){
  var y=+root.querySelector("#or-y").value,mo=y*12,rent=v("rs")+v("rm")*mo,own=v("ob")+v("od")+(v("oc")+v("ou"))*mo;
  var up=v("ob")+v("od")-v("rs"),save=v("rm")-v("oc")-v("ou"),be=save>0?Math.max(0,Math.ceil(up/save)):null,top=Math.max(rent,own,1),d=Math.abs(rent-own);
  var win=d<1?"It's a tie over "+y+(y>1?" years":" year")+".":(own<rent?"Owning costs "+m(d)+" less over "+y+(y>1?" years.":" year."):"Renting costs "+m(d)+" less over "+y+(y>1?" years.":" year."));
  var flip=up<0&&save<0?Math.ceil(up/save):0;
  var note=up<=0&&save>=0?"Owning is cheaper from the first month with these numbers.":flip?"Owning starts out cheaper, but its monthly costs are higher here, so renting pulls ahead at about month "+flip+".":be===null?"With these numbers owning never catches up on cost. Rent, unless control of the accounts, data or code matters more to you than price.":be<=mo?"Owning passes renting at about month "+be+". After that, the gap keeps growing.":be>120?"With these numbers owning would take more than ten years to catch up. Rent, unless control of the accounts, data or code matters more to you than price.":"Owning would pass renting at about month "+be+", which is past the "+mo+" months you picked.";
  out.innerHTML='<p class="orc__w"></p><div class="orc__b"><span>Rent</span><i><b class="r" style="width:'+Math.max(1,rent/top*100)+'%"></b></i><strong>'+m(rent)+'</strong></div><div class="orc__b"><span>Own</span><i><b class="o" style="width:'+Math.max(1,own/top*100)+'%"></b></i><strong>'+m(own)+'</strong></div><p class="orc__n"></p><a class="btn btn--primary" href="/contact/">Send these numbers and ask for a quote</a><p class="fine">Math only. It ignores price changes, taxes, your own time and the value of what the agent does. Deployment on owned agents is quoted after a Blueprint, so add your quote when you have it.</p>';
  out.querySelector(".orc__w").textContent=win;out.querySelector(".orc__n").textContent=note;
  out.querySelector("a").href="/contact/?interest=Own%20vs%20rent%20comparison&message="+encodeURIComponent("My numbers: rent "+m(v("rm"))+"/mo, own "+m(v("ob"))+" build, "+y+(y>1?" years. ":" year. ")+win);
}
P.forEach(function(p){var b=document.createElement("button");b.type="button";b.className="preset";b.textContent=p[0];b.addEventListener("click",function(){for(var k in p[1])root.querySelector("#or-"+k).value=p[1][k];run();});pr.appendChild(b);});
root.addEventListener("input",function(){run();if(!used){used=true;document.dispatchEvent(new CustomEvent("maa:tool",{detail:"own-vs-rent"}));}});
run();
})();
