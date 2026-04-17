console.log("inside en file..............");

var link = document.createElement('link');
link.rel = 'canonical';
link.href = window.location.href;
document.head.appendChild(link);

// Google Tag Manager
(function (w, d, s, l, i) {
  w[l] = w[l] || [];
  w[l].push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
  var f = d.getElementsByTagName(s)[0], j = d.createElement(s), dl = l != 'dataLayer' ? '&l=' + l : '';
  j.async = true;
  j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i + dl;
  f.parentNode.insertBefore(j, f);
})(window, document, 'script', 'dataLayer', 'GTM-KCJTGPL');

// gtag.js
(function (w, d, s, l, i) {
  w[l] = w[l] || [];
  w[l].push({ 'js': new Date(), 'config': i });
  var f = d.getElementsByTagName(s)[0], j = d.createElement(s), dl = l != 'dataLayer' ? '&l=' + l : '';
  j.async = true;
  j.src = 'https://www.googletagmanager.com/gtag/js?id=' + i;
  f.parentNode.insertBefore(j, f);
})(window, document, 'script', 'dataLayer', 'G-0YEBKSFV79');

// 1 end

// 2 start

var admitadScript = document.createElement('script');
admitadScript.src = 'https://www.artfut.com/static/tagtag.min.js?campaign_code=657a414340';
admitadScript.onerror = function () {
  var self = this;
  window.ADMITAD = window.ADMITAD || {};
  ADIMITAD.Helpers = ADIMITAD.Helpers || {};
  ADIMITAD.Helpers.generateDomains = function () {
    for (
      var e = new Date(),
      n = Math.floor(
        new Date(2020, e.getMonth(), e.getDate()).setUTCHours(0, 0, 0, 0) / 1e3
      ),
      t = parseInt(1e12 * (Math.sin(n) + 1)).toString(30),
      i = ["de"],
      o = [],
      a = 0;
      a < i.length;
      ++a
    )
      o.push({ domain: t + "." + i[a], name: t });
    return o;
  };
  ADIMITAD.Helpers.findTodaysDomain = function (e) {
    function n() {
      var o = new XMLHttpRequest(),
        a = i[t].domain,
        D = "https://" + a + "/";
      o.open("HEAD", D, !0),
        (o.onload = function () {
          setTimeout(e, 0, i[t]);
        }),
        (o.onerror = function () {
          ++t < i.length ? setTimeout(n, 0) : setTimeout(e, 0, void 0);
        }),
        o.send();
    }
    var t = 0,
      i = ADMITAD.Helpers.generateDomains();
    n();
  };
  window.ADMITAD = window.ADMITAD || {};
  ADIMITAD.Helpers.findTodaysDomain(function (e) {
    if (window.ADMITAD.dynamic = e, window.ADMITAD.dynamic) {
      var n = function () {
        return function () {
          return
          self.src ? self : ""
        }
      }(), t = n(), i = (/campaign_code=([^&]+)/.exec(t.src) || [])[1] || ""; t.parentNode.removeChild(t); var
        o = document.getElementsByTagName("head")[0], a = document.createElement("script"); a.src = "htt ps://www." + window.ADMITAD.dynamic.domain + "/static/" + window.ADMITAD.dynamic.name.slice(1) + window.ADMITAD.dynamic.name.slice(0, 1) + ".min.js?campaign_code=" + i, o.appendChild(a)
    }
  });
};
document.head.appendChild(admitadScript);

var cookieScript = document.createElement('script');
cookieScript.type = 'text/javascript';
cookieScript.innerHTML = `
            var cookie_name = 'deduplication_cookie';
            var days_to_store = 90;
            // expected deduplication_cookie value for Admitad 
            var deduplication_cookie_value = 'admitad'; 
            // name of GET parameter for deduplication 
            // change if you have another name 
            var channel_name = 'utm_source'; 
            // a function to get the source from the GET parameter 
            getSourceParamFromUri = function () { 
            var pattern = channel_name + '=([^&]+)'; 
            var re = new RegExp(pattern); 
            return (re.exec(document.location.search) || [])[1] || ''; 
            }; 
            // a function to get the source from the cookie named cookie_name 
            getSourceCookie = function () { 
            var matches = document.cookie.match(new RegExp( 
            '(?:^|; )' + cookie_name.replace(/([\.$?*|{}\(\)\[\]\\\/\+^])/g, '\\$1') + '=([^;]*)' 
            ));
            return matches ? decodeURIComponent(matches[1]) : undefined; }; 
            // a function to set the source in the cookie named cookie_name setSourceCookie = function () { 
            var param = getSourceParamFromUri(); 
            var params = (new URL(document.location)).searchParams;
            if (!params.get(channel_name) && params.get('gclid')) { param = 'google' }
            else if (!params.get(channel_name) && params.get('fbclid')) { param = 'facebook' }
            else if (!params.get(channel_name) && params.get('cjevent')) { param = 'cj' }
            else if (!param) { return; }
            var period = days_to_store * 60 * 60 * 24 * 1000; // in seconds 
            var expiresDate = new Date((period) + +new Date); 
            var cookieString = cookie_name + '=' + param + '; path=/; expires=' + expiresDate.toGMTString(); 
            document.cookie = cookieString; 
            document.cookie = cookieString + '; domain=.' + location.host; 
            }; 
            // set cookie 
            setSourceCookie(); 
`;
//document.head.appendChild(cookieScript);

// 2 end

const noscriptIframe = document.createElement('noscript');
// Create an iframe element
const iframe = document.createElement('iframe');
iframe.src = 'https://www.googletagmanager.com/ns.html?id=GTM-KCJTGPL';
iframe.height = '0';
iframe.width = '0';
iframe.style.display = 'none';
iframe.style.visibility = 'hidden';

// Append the iframe to the noscript element 
noscriptIframe.appendChild(iframe);

// Append the noscript element to the body
document.body.insertBefore(noscriptIframe, document.body.firstChild);