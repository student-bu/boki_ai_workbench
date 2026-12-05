(() => {
const scenes = [["经营周转", "让资金缺口，看得更清楚。", "采购、工资先发生，回款还在路上。", "流贷参考", "理清资金缺口、用款节点与还款来源。", "银行流水,财务报表,应收账款明细"], ["订单增长", "接住新订单，也理清新投入。", "订单来了，原料、生产与履约需要先行。", "供应链 / 订单融资参考", "串联订单、合同与回款依据，形成资金需求说明。", "销售订单,上下游合同,历史回款记录"], ["扩产建设", "长周期投入，需要完整的计划。", "购置设备、建设场地，或启动新项目。", "项目贷参考", "整合投资计划、项目进展与偿债安排。", "投资计划,项目材料,设备采购合同"], ["贷款到期", "重要的时间点，一个不漏。", "存量贷款临近到期，需要提前做好安排。", "续贷 / 调整参考", "梳理现有负债、到期节点与可用还款资金。", "征信报告,借款合同,还款计划"], ["融资优化", "成本与期限，放在一起看。", "希望改善利率、期限或担保条件。", "存量优化参考", "对比融资安排，梳理经营、财务与担保支撑。", "融资明细,财务报表,担保材料"], ["增信梳理", "找到支撑需求的真实依据。", "有融资需求，但抵押或担保条件有限。", "增信梳理参考", "理清资产权属与经营证明，减少不适合路径的试错。", "资产权属,经营证明,关联企业资料"]];
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
if (!reduce.matches && 'IntersectionObserver' in window) {
 document.documentElement.classList.add('js-reveal');
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:.1});
 document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
}
const tabs=[...document.querySelectorAll('[data-tab]')];
function selectTab(tab,focus=false){tabs.forEach(t=>{const selected=t===tab;t.setAttribute('aria-selected',String(selected));t.tabIndex=selected?0:-1;document.querySelector('#panel-'+t.dataset.tab).hidden=!selected;});if(focus)tab.focus();}
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>selectTab(tab));tab.addEventListener('keydown',e=>{let next;if(e.key==='ArrowRight')next=(i+1)%tabs.length;if(e.key==='ArrowLeft')next=(i+tabs.length-1)%tabs.length;if(e.key==='Home')next=0;if(e.key==='End')next=tabs.length-1;if(next!==undefined){e.preventDefault();selectTab(tabs[next],true);}});});
const dialog=document.querySelector('#detail-dialog');
function show(eyebrow,title,content){document.querySelector('#detail-eyebrow').textContent=eyebrow;document.querySelector('#detail-title').textContent=title;document.querySelector('#detail-content').innerHTML=content;dialog.showModal();}
document.querySelectorAll('[data-scene]').forEach(b=>b.addEventListener('click',()=>{const [name,title,desc,tag,focus,docs]=scenes[Number(b.dataset.scene)];show(tag,name+'，从这些资料开始。','<p>'+focus+'</p><ul>'+docs.split(',').map(s=>'<li>'+s+'</li>').join('')+'</ul><p class="dialog-note">清单仅作尽调准备参考，不代表银行准入或审批要求。</p><a class="button" href="login.html" style="margin-top:24px">开始整理资料</a>');}));
document.querySelectorAll('[data-evidence]').forEach(b=>b.addEventListener('click',()=>show('原文依据 · 演示数据','差异可见，依据可查。','<p>两份材料属于同一年度，但统计口径仍需向企业核实。</p><div class="evidence-paper"><span>2025 年财务报表.pdf · 第 3 页</span><div class="evidence-line"><span>营业收入</span><mark>24,800,000.00 元</mark></div><span>年度纳税申报表 · 销售额栏目</span><div class="evidence-line"><span>申报销售额</span><mark>23,200,000.00 元</mark></div></div><p>差额：2,480 − 2,320 = 160 万元。建议核实含税口径、收入确认期间及统计范围。</p><p class="dialog-note">虚构数据，仅用于说明溯源交互。未核实线索不构成审批结论。</p>')));
document.querySelector('[data-policy]').addEventListener('click',()=>show('使用说明','你的资料，由你决定。','<p>当前是产品交互预览。首页展示虚构示例，不接收企业资料。登录和工作台的真实认证、文件上传与 AI 分析服务尚未接入。</p><p style="margin-top:16px">正式服务的数据留存、处理、删除与授权规则，将在开放使用前公布。</p>'));
dialog.querySelectorAll('.close-dialog,.dialog-done').forEach(b=>b.addEventListener('click',()=>dialog.close()));
dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();});
})();