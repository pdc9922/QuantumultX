******************************
  
功能：哔哩视频  解锁金币视频/VIP视频等
说明：开启脚本即可在线观看视频-漫画无解，必须开启HTTP抓包,并且关闭其他的脚本
作者：鹏客 peck.cool
时间：2026—6-11
TG频道：https://t.me/peckios
声明：此脚本仅供学习与交流，请勿转载与贩卖！⚠️⚠️⚠️

*******************************


[rewrite_local]

^https?:\/\/[^\/]+\/api\/app\/media\/h5\/m3u8\/.+\.m3u8 url script-request-header https://raw.githubusercontent.com/pdc9922/QuantumultX/bd2270f808cd09e8765e4b3cfa46c3908f26925b/blsp.js
^https?:\/\/[^\/]+\/api\/app\/ url script-response-body https://raw.githubusercontent.com/89996462/Quantumult-X/main/ghs/blspad.js


[filter-local]

^https?:\/\/54\.150\.92\.254\/api\/eventTracking\/ - reject

^https?:\/\/[^\/]+\/uploads\/default\/other\/ - reject

^https?:\/\/[^\/]+\/laosiji\/hc237\/uploads\/default\/other\/ - reject

^https?:\/\/www\.google-analytics\.com\/ - reject

^https?:\/\/www\.googletagmanager\.com\/ - reject

[mitm]

hostname = d2x3hbu36ykmr8.cloudfront.net, *.cloudfront.net, d2deyaeqecmerw.cloudfront.net, blpts.az1vu.cn, *.az1vu.cn, huygd.jiekrrj.cn, *.jiekrrj.cn, mmpp4.hcjvdum.com, *.hcjvdum.com, aiimg.syyaann.com, *.syyaann.com, api.usoim.com, *.usoim.com, 54.150.92.254



let { headers, url } = $request,
  isQX = typeof $task !== "undefined",
  isSurge = typeof $httpClient !== "undefined" && !isQX,
  isLoon = typeof $loon !== "undefined";

function isPreview(link) {
  return /_0001\.m3u8/i.test(link) || /_preview/i.test(link);
}

function isDuplicate(link) {
  var key = "jha126_cap_" + link;
  var last = $prefs.valueForKey(key);
  var now = Date.now();
  if (last && now - Number(last) < 120000) return true;
  $prefs.setValueForKey(String(now), key);
  return false;
}

function notifyCapture(link) {
  if (isDuplicate(link)) return;
  if (isQX) {
    $notify("鹏客提示❗️视频链接捕获成功", "点此通知可跳转观看", "", { "open-url": link });
  }
  if (isSurge) {
    $notification.post("鹏客提示❗️视频链接捕获成功", "点此通知可跳转观看", "", { url: link });
  }
  if (isLoon) {
    $notification.post("鹏客提示❗️视频链接捕获成功", "点此通知可跳转观看", "", { openUrl: link });
  }
}

if (!isPreview(url)) {
  notifyCapture(url);
}

$done({ response: { headers } });

*******************************/
