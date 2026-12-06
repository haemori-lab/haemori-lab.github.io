// ============================================================
//  はえもり研究室 エビデンス・チェッカー  来訪者カウンター（Googleアナリティクス4）
//  ▼ ここにGA4の「測定ID」（G-で始まる番号）を入れるだけで全ページで計測が始まります。
//    空のままなら何もしません（サイトの表示には影響なし）。
// ============================================================
var GA_ID = 'G-T2CQP5N1K7';

(function () {
  if (!GA_ID) return;
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', GA_ID);
})();
