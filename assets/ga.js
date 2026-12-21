/* GA4 + event helpers. Loaded as a file so the site can run a strict script policy. */
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
gtag("js",new Date());gtag("config","G-Z8PM7K8FXH");
(function(){
"use strict";
function s(n,p){try{gtag("event",n,p)}catch(e){}}
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href^="tel:"]');if(a)s("phone_click",{phone_number:a.getAttribute("href").slice(4),link_text:(a.textContent||"").trim().slice(0,60)})},true);
/* fires only after our lead server confirms the lead, so the count is real */
document.addEventListener("maa:lead",function(e){s("generate_lead",{form_id:e.detail&&e.detail.form||"form",interest:e.detail&&e.detail.interest||""})});
document.addEventListener("maa:tool",function(e){s("estimator_use",{form_id:e.detail||"tool"})});
})();
