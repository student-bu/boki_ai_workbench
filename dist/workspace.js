(() => {
  const $ = s => document.querySelector(s);
  const openDialog = id => $(id).showModal();
  document.querySelectorAll('dialog').forEach(dialog => {
    dialog.querySelectorAll('.close-dialog,.close-dialog-action').forEach(b => b.addEventListener('click', () => dialog.close()));
    dialog.addEventListener('click', e => { if(e.target!==dialog)return; const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close(); });
  });
  if ($('#login-form')) {
    $('#toggle-password').addEventListener('click', () => {const show=$('#password').type==='password';$('#password').type=show?'text':'password';$('#toggle-password').textContent=show?'隐藏':'显示';$('#toggle-password').setAttribute('aria-label',show?'隐藏密码':'显示密码');$('#toggle-password').setAttribute('aria-pressed',String(show));});
    $('#login-form').addEventListener('submit', e => {
      e.preventDefault(); let first=null;
      for(const id of ['email','password']){const input=$('#'+id);const message=!input.value.trim()?(id==='email'?'请输入邮箱':'请输入密码'):(id==='email'&&!input.validity.valid?'请输入有效的邮箱地址':'');$('#'+id+'-error').textContent=message;input.setAttribute('aria-invalid',String(!!message));if(message&&!first)first=input;}
      if(first){$('#login-feedback').textContent='';first.focus();return;}
      $('#login-feedback').textContent='真实账号登录尚未开放。请使用下方“体验演示工作台”入口。';$('#password').value='';
    });
    $('#enter-demo').addEventListener('click',()=>{location.href='workspace.html';});
    const messages={reset:['找回密码','真实账号服务尚未接入，密码重置暂未开放。你可以通过演示入口继续体验工作台。'],signup:['创建账号','注册功能将在账号服务接入后开放。当前无需提交个人信息即可体验演示工作台。'],terms:['服务条款与隐私说明','当前页面为交互预览，不提交账号信息、不保存密码，也不上传企业资料。正式服务的使用条款与数据处理规则将在开放注册前公布。']};
    document.querySelectorAll('[data-info]').forEach(b=>b.addEventListener('click',()=>{const [title,copy]=messages[b.dataset.info];$('#info-title').textContent=title;$('#info-copy').textContent=copy;openDialog('#info-dialog');}));
  }
  if ($('#sidebar')) {
    const mobile=matchMedia('(max-width:700px)');
    function sidebarState(){const expanded=mobile.matches?$('#sidebar').classList.contains('mobile-expanded'):!document.body.classList.contains('sidebar-collapsed');$('#collapse-sidebar').setAttribute('aria-expanded',String(expanded));$('#collapse-sidebar').setAttribute('aria-label',expanded?'收起侧栏':'展开侧栏');}
    $('#collapse-sidebar').addEventListener('click',()=>{if(mobile.matches)$('#sidebar').classList.toggle('mobile-expanded');else document.body.classList.toggle('sidebar-collapsed');sidebarState();});mobile.addEventListener('change',()=>{$('#sidebar').classList.remove('mobile-expanded');sidebarState();});sidebarState();
    function route(){const view=location.hash==='#files'?'files':'home';$('#home-view').hidden=view!=='home';$('#files-view').hidden=view!=='files';document.querySelectorAll('[data-view]').forEach(a=>{a.classList.toggle('active',a.dataset.view===view);if(a.dataset.view===view)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});document.title=(view==='home'?'企业预调':'企业文件')+' · BOKI AI';$('#sidebar').classList.remove('mobile-expanded');sidebarState();}
    addEventListener('hashchange',route);route();$('#logout').addEventListener('click',()=>{location.href='login.html';});
    document.querySelectorAll('[data-start]').forEach(b=>b.addEventListener('click',()=>openDialog('#project-dialog')));$('#show-sample').addEventListener('click',()=>openDialog('#sample-dialog'));
    function validateProject(){const f=$('#report-file').files[0];let error='';if(f&&!/\.pdf$/i.test(f.name))error='请上传 PDF 文件';else if(f&&f.size>20*1024*1024)error='文件不能超过 20MB';else if(f&&f.size===0)error='文件为空，请重新选择';$('#file-error').textContent=error;$('#upload-name').textContent=f?f.name:'选择 PDF 文件';$('#analyze-button').disabled=!($('#authorization').checked&&f&&!error&&$('#report-url').value.trim()&&$('#report-url').validity.valid);$('#project-feedback').textContent='';}
    $('#project-form').addEventListener('input',validateProject);$('#report-file').addEventListener('change',validateProject);
    $('#project-form').addEventListener('submit',e=>{e.preventDefault();$('#project-feedback').textContent='资料格式已就绪。当前为交互预览，文件未上传；分析服务接入后可生成报告。';});
  }
})();
