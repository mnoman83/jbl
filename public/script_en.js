console.log("inside en file..............");

var link = document.createElement('link');
link.rel = 'canonical';
link.href = window.location.href;
document.head.appendChild(link);

// 1 start

// Add the Google site verification meta tag
var metaTag = document.createElement('meta');
metaTag.name = 'google-site-verification';
metaTag.content = 'V74bg5dTfaOSyLLWj3ygLL-mllG-sxO9wI5tx-tiaDM';
document.head.appendChild(metaTag);

// Add Google Tag Manager (gtag.js) script
var gtagScript = document.createElement('script');
gtagScript.async = true;
gtagScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-0YEBKSFV79';
document.head.appendChild(gtagScript);

// Add Google Tag Manager script
var gtmScript = document.createElement('script');
gtmScript.innerHTML = `
  (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
  new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
  j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
  'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
  })(window,document,'script','dataLayer','GTM-KCJTGPL');
`;
document.head.appendChild(gtmScript);

// Add gtag configuration script
var gtagConfigScript = document.createElement('script');
gtagConfigScript.innerHTML = `
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-0YEBKSFV79');
`;
document.head.appendChild(gtagConfigScript);

// Add custom styles
var styles = document.createElement('style');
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

// 1 end

// 2 start

document.write('<scr' + 'ipt src="https://www.artfut.com/static/tagtag.min.js?campaign_code=657a414340" onerror="var self = this; window.ADMITAD=window.ADMITAD||{},ADMITAD.Helpers=ADMITAD.Helpers||{},ADMITAD.Helpers.generateDomains=function(){for(var e=new Date,n=Math.floor(new Date(2020,e.getMonth(),e.getDate()).setUTCHours(0,0,0,0)/1e3),t=parseInt(1e12*(Math.sin(n)+ 1)).toString(30),i=["de"],o=[],a=0;a<i.length;++a)o.push({domain:t+"."+i[a],name:t});return o},ADMITAD.Helpers.findTodaysDomain=function(e){function n(){var o=new XMLHttpRequest,a=i[t].domain,D="https://"+a+"/";o.open("HEAD",D,!0),o.onload=function(){setTimeout(e,0,i[t])},o.onerror=function(){++t<i.length?setTimeout(n,0):setTimeout(e,0,void 0)},o.send()}var t=0,i=ADMITAD.Helpers.generateDomains();n()},window.ADMITAD=window.ADMITAD||{},ADMITAD.Helpers.findTodaysDomain(function(e){if(window.ADMITAD.dynamic=e,window.ADMITAD.dynamic){var n=function(){return function(){return self.src?self:""}}(),t=n(),i=(/campaign_code=([^&]+)/.exec(t.src)||[])[1]||"";t.parentNode.removeChild(t);var o=document.getElementsByTagName("head")[0],a=document.createElement("script");a.src="https://www."+window.ADMITAD.dynamic.domain+"/static/"+window.ADMITAD.dynamic.name.slice(1)+window.ADMITAD.dynamic.name.slice(0,1)+".min.js?campaign_code="+i,o.appendChild(a)} });"></scr' + 'ipt>');
document.write('<scr' + 'ipt type="text/javascript"> var cookie_name = "deduplication_cookie"; var days_to_store = 90; // The rest of your script for handling cookies and setting source ... </scr' + 'ipt>');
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