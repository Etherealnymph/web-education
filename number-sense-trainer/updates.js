/* 仅在用户点击时查询项目的 Web 发布清单。更新入口只指向本地配置的项目地址。 */
(() => {
  'use strict';
  const local=window.NSRelease, $=window.NSApp.$;
  const button=$('#checkUpdate'), status=$('#updateStatus'), link=$('#updateLink');
  const dateOK=date=>typeof date==='string' && /^\d{4}-\d{2}-\d{2}$/.test(date) &&
    Number.isFinite(Date.parse(date)) && new Date(date).toISOString().slice(0,10)===date;
  function parts(v) {
    if (typeof v!=='string'||!/^\d+(\.\d+){1,2}$/.test(v)) throw Error('invalid version');
    const result=v.split('.').map(Number);
    if (!result.every(Number.isSafeInteger)) throw Error('invalid version');
    return result;
  }
  function newer(remote,installed) {
    const a=parts(remote), b=parts(installed);
    for (let i=0;i<3;i++) {
      const diff=(a[i]||0)-(b[i]||0);
      if (diff) return diff>0;
    }
    return false;
  }
  $('#appVersion').textContent=window.NS.VERSION||'待确认';
  $('#appDate').textContent=dateOK(local.date)?local.date:'待确认';
  button.onclick=async()=>{
    if (button.disabled) return;
    link.hidden=true;
    if (!local.page) {status.textContent='尚未配置更新源。';return}
    button.disabled=true;
    button.textContent='检查中…';
    status.textContent='正在查询 Web 正式版…';
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),7000);
    try {
      const response=await fetch(new URL('version.json',local.page),{signal:controller.signal,cache:'no-store',credentials:'omit'});
      if (!response.ok) throw Error('release unavailable');
      const remote=await response.json();
      if (remote?.app!==local.app || remote.platform!==local.platform || remote.channel!==local.channel ||
          (remote.date!==null && !dateOK(remote.date)) ||
          (remote.notes!=null && typeof remote.notes!=='string')) throw Error('invalid release');
      if (newer(remote.version,window.NS.VERSION)) {
        status.textContent='发现新版本 '+remote.version+' · 发布日期 '+(remote.date||'待确认')+(remote.notes?'。'+remote.notes:'');
        link.href=local.page;
        link.hidden=false;
      } else {
        status.textContent='已是最新版本';
        if (remote.version===window.NS.VERSION && dateOK(remote.date)) $('#appDate').textContent=remote.date;
      }
      button.textContent='检查更新';
    } catch {
      status.textContent='检查失败，请检查网络或稍后重试。';
      button.textContent='重试';
    } finally {
      clearTimeout(timer);
      button.disabled=false;
    }
  };
})();
