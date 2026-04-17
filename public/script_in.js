console.log("inside in file..............");

var link = document.createElement('link');
link.rel = 'canonical';
link.href = window.location.href;
document.head.appendChild(link);

// Add the Google site verification meta tag
//var metaTag = document.createElement('meta');
//metaTag.name = 'google-site-verification';
//metaTag.content = 'V74bg5dTfaOSyLLWj3ygLL-mllG-sxO9wI5tx-tiaDM';
//document.head.appendChild(metaTag);

// new
const scriptgtm = document.createElement('script');
scriptgtm.innerHTML = `
  (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
  new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
  j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
  'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
  })(window,document,'script','dataLayer','GTM-56W6TP5R');
`;
// Append the script to the head
document.head.appendChild(scriptgtm);
// end new

//add new facebook script
const scriptfb = document.createElement('script');
scriptfb.innerHTML = `
 !function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window,document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
 fbq('init', '582676200844635'); 
fbq('track', 'PageView');
`;
// Append the script to the head
document.head.appendChild(scriptfb);

const noscriptfb = document.createElement('noscript');
noscriptfb.innerHTML = `
      <img height="1" width="1" 
      src="https://www.facebook.com/tr?id=582676200844635&ev=PageView&noscript=1"
      />
    `;
document.body.appendChild(noscriptfb);
//end new facebook script

// Add Google Tag Manager (gtag.js) script
var gtagScript = document.createElement('script');
gtagScript.async = true;
gtagScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-WVKYD2C423';
document.head.appendChild(gtagScript);

// Add the Google Analytics script
var gtagScript = document.createElement('script');
gtagScript.innerHTML = `
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-WVKYD2C423');
`;
document.head.appendChild(gtagScript);

 // Load Google Analytics script
 var gaScript = document.createElement('script');
 gaScript.async = true;
 gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-WVKYD2C423';
 document.head.appendChild(gaScript);

 // Load your custom script
 var customScript = document.createElement('script');
 customScript.innerHTML = `
   function gtag(){dataLayer.push(arguments);}
   gtag('js', new Date());
   gtag('config', 'G-WVKYD2C423');
 `;
 document.head.appendChild(customScript);

 //Google analytics end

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
/*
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
*/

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

//4 end
// 5 start

// Add custom styles
/*var styles = document.createElement('style');
styles.innerHTML = `
  .cms-home main#maincontent {
    background: #f1f3f6 !important;
  }
  .cms-home .column.main {
    padding-bottom: 0px;
  }
  .inc-vat { 
    display: none;
  }
`;
document.head.appendChild(styles);
*/
// 1 end

// 2 start

//document.write('<scr' + 'ipt src="https://www.artfut.com/static/tagtag.min.js?campaign_code=657a414340" onerror="var self = this; window.ADMITAD=window.ADMITAD||{},ADMITAD.Helpers=ADMITAD.Helpers||{},ADMITAD.Helpers.generateDomains=function(){for(var e=new Date,n=Math.floor(new Date(2020,e.getMonth(),e.getDate()).setUTCHours(0,0,0,0)/1e3),t=parseInt(1e12*(Math.sin(n)+ 1)).toString(30),i=["de"],o=[],a=0;a<i.length;++a)o.push({domain:t+"."+i[a],name:t});return o},ADMITAD.Helpers.findTodaysDomain=function(e){function n(){var o=new XMLHttpRequest,a=i[t].domain,D="https://"+a+"/";o.open("HEAD",D,!0),o.onload=function(){setTimeout(e,0,i[t])},o.onerror=function(){++t<i.length?setTimeout(n,0):setTimeout(e,0,void 0)},o.send()}var t=0,i=ADMITAD.Helpers.generateDomains();n()},window.ADMITAD=window.ADMITAD||{},ADMITAD.Helpers.findTodaysDomain(function(e){if(window.ADMITAD.dynamic=e,window.ADMITAD.dynamic){var n=function(){return function(){return self.src?self:""}}(),t=n(),i=(/campaign_code=([^&]+)/.exec(t.src)||[])[1]||"";t.parentNode.removeChild(t);var o=document.getElementsByTagName("head")[0],a=document.createElement("script");a.src="https://www."+window.ADMITAD.dynamic.domain+"/static/"+window.ADMITAD.dynamic.name.slice(1)+window.ADMITAD.dynamic.name.slice(0,1)+".min.js?campaign_code="+i,o.appendChild(a)} });"></scr' + 'ipt>');
//document.write('<scr' + 'ipt type="text/javascript"> var cookie_name = "deduplication_cookie"; var days_to_store = 90; // The rest of your script for handling cookies and setting source ... </scr' + 'ipt>');
// 2 end

// 3 start

const noscriptElement = document.createElement('noscript');
noscriptElement.innerHTML = '<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-56W6TP5R" height="0" width="0" style="display:none;visibility:hidden"></iframe>';
document.body.insertBefore(noscriptElement, document.body.firstChild);

// 3 end

const noscript = document.createElement('noscript');
// Create an iframe element
const iframe = document.createElement('iframe');
iframe.src = 'https://www.googletagmanager.com/ns.html?id=GTM-56W6TP5R';
iframe.height = '0';
iframe.width = '0';
iframe.style.display = 'none';
iframe.style.visibility = 'hidden';

// Append the iframe to the noscript element
noscript.appendChild(iframe);

// Append the noscript element to the body
document.body.insertBefore(noscript, document.body.firstChild);