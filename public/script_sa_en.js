console.log("inside sa_en file..............");

var link = document.createElement('link');
link.rel = 'canonical';
link.href = window.location.href;
document.head.appendChild(link);

//Google analytics start

// Add Google Analytics script
var gaScript = document.createElement('script');
gaScript.async = true;
gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-YELVWYD6PM';
document.head.appendChild(gaScript);

// Add Google Tag Manager script
var gtmScript = document.createElement('script');
gtmScript.innerHTML = `
  (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
  new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
  j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
  'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
  })(window,document,'script','dataLayer','GTM-MW4DPV8');
`;
document.head.appendChild(gtmScript);

//Google analytics end

//ADMITAD start

// Add the Google Analytics script
var gtagScript = document.createElement('script');
gtagScript.innerHTML = `
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-YELVWYD6PM');
`;
document.head.appendChild(gtagScript);

// Add the style block
var styleBlock = document.createElement('style');
styleBlock.innerHTML = `
  @media (max-width: 767px) {
    body.font-lato.tawk-mobile {
      display: none !important;
    }
  }
`;
document.head.appendChild(styleBlock);

//ADMITAD end

// 3 start

// Add the first script
var tagtagScript = document.createElement('script');
tagtagScript.src = 'https://www.artfut.com/static/tagtag.min.js?campaign_code=657a414340';
tagtagScript.onerror = function () {
  var self = this;
  window.ADMITAD = window.ADMITAD || {};
  ADMITAD.Helpers = ADMITAD.Helpers || {};

  ADMITAD.Helpers.generateDomains = function () {
    // Your generateDomains logic here
  };

  ADMITAD.Helpers.findTodaysDomain = function (e) {
    // Your findTodaysDomain logic here
  };

  window.ADMITAD = window.ADMITAD || {};
  ADMITAD.Helpers.findTodaysDomain(function (e) {
    if (window.ADMITAD.dynamic = e, window.ADMITAD.dynamic) {
      var n = function () {
        return function () {
          return self.src ? self : "";
        }
      }();
      var t = n();
      var i = (/campaign_code=([^&]+)/.exec(t.src) || [])[1] || "";
      t.parentNode.removeChild(t);
      var o = document.getElementsByTagName("head")[0];
      var a = document.createElement("script");
      a.src = "https://www." + window.ADMITAD.dynamic.domain + "/static/" + window.ADMITAD.dynamic.name.slice(1) + window.ADMITAD.dynamic.name.slice(0, 1) + ".min.js?campaign_code=" + i;
      o.appendChild(a);
    }
  });
};

document.head.appendChild(tagtagScript);

// Add the second script
var deduplicationScript = document.createElement('script');
deduplicationScript.type = 'text/javascript';
deduplicationScript.innerHTML = `
  // name of the cookie that stores the source
  // change if you have another name
  var cookie_name = 'deduplication_cookie';
  // cookie lifetime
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
    return matches ? decodeURIComponent(matches[1]) : undefined;
  };
  // a function to set the source in the cookie named cookie_name
  setSourceCookie = function () {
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
document.head.appendChild(deduplicationScript);

//3 end


// 5 start

const noscriptElement = document.createElement('noscript');
noscriptElement.innerHTML = '<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-MW4DPV8" height="0" width="0" style="display:none;visibility:hidden"></iframe>';

document.body.insertBefore(noscriptElement, document.body.firstChild);


const noscript = document.createElement('noscript');
// Create an iframe element
const iframe = document.createElement('iframe');
iframe.src = 'https://www.googletagmanager.com/ns.html?id=GTM-MW4DPV8';
iframe.height = '0';
iframe.width = '0';
iframe.style.display = 'none';
iframe.style.visibility = 'hidden';

// Append the iframe to the noscript element 
noscript.appendChild(iframe);

// Append the noscript element to the body
document.body.insertBefore(noscript, document.body.firstChild);