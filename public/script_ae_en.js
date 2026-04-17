console.log("inside ae_en file..............");

var link = document.createElement('link');
link.rel = 'canonical';
link.href = window.location.href;
document.head.appendChild(link);

 // new 

 const gtmscript = document.createElement('script');
 gtmscript.innerHTML = `
   (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
   new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
   j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
   'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
   })(window,document,'script','dataLayer','GTM-W3K62H7');
 `;
 
 // Append the script to the head
 document.head.appendChild(gtmscript);

 // end new

 //Google analytics start 

 // Load Google Tag Manager script
 //var gtmScript = document.createElement('script');
 //gtmScript.async = true;
 //gtmScript.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-W3K62H7';
 //document.head.appendChild(gtmScript);

 // Load Google Analytics script
 var gaScript = document.createElement('script');
 gaScript.async = true;
 gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-KH24WYWHMN';
 document.head.appendChild(gaScript);

 // Load your custom script
 var customScript = document.createElement('script');
 customScript.innerHTML = `
   function gtag(){dataLayer.push(arguments);}
   gtag('js', new Date());
   gtag('config', 'G-KH24WYWHMN');
 `;
 document.head.appendChild(customScript);

 //Google analytics end

//  //add new facebook script
// const scriptfb = document.createElement('script');
// scriptfb.innerHTML = `
//  !function(f,b,e,v,n,t,s)
// {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
// n.callMethod.apply(n,arguments):n.queue.push(arguments)};
// if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
// n.queue=[];t=b.createElement(e);t.async=!0;
// t.src=v;s=b.getElementsByTagName(e)[0];
// s.parentNode.insertBefore(t,s)}(window,document,'script',
// 'https://connect.facebook.net/en_US/fbevents.js');
//  fbq('init', '586991457618802'); 
// fbq('track', 'PageView');
// `;
// // Append the script to the head
// document.head.appendChild(scriptfb);

// const noscriptfb = document.createElement('noscript');
// noscriptfb.innerHTML = `
//       <img height="1" width="1" 
//       src="https://www.facebook.com/tr?id=586991457618802&ev=PageView&noscript=1"
//       />
//     `;
// document.body.appendChild(noscriptfb);
// //end new facebook script

 // ADMITAD start

 // Load the dynamic script
 var dynamicScript = document.createElement('script');
 dynamicScript.src = 'https://www.artfut.com/static/tagtag.min.js?campaign_code=657a414340';
 dynamicScript.onerror = function () {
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

 document.head.appendChild(dynamicScript);

 // ADMITAD end

 //Other scripts start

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

 //Other scripts end

 //Other scripts start

 // Add the Clarity script
//  var clarityScript = document.createElement('script');
//  clarityScript.type = 'text/javascript';
//  clarityScript.innerHTML = `
//    (function(c,l,a,r,i,t,y){
//      c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
//      t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
//      y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
//    })(window, document, "clarity", "script", "f2pwytvxgy");
//  `;
//  document.head.appendChild(clarityScript);

 //Other scripts end

 //GA Tags start

 // Add the Google Tag Manager (noscript) code
 // var gtmNoscript = document.createElement('noscript');
 // gtmNoscript.innerHTML = '<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-W3K62H7" height="0" width="0" style="display:none;visibility:hidden"></iframe>';
 // document.head.appendChild(gtmNoscript);

 const noscriptElement = document.createElement('noscript');
 noscriptElement.innerHTML = '<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-W3K62H7" height="0" width="0" style="display:none;visibility:hidden"></iframe>';

 // Insert the noscript tag immediately after the opening body tag
 document.body.insertBefore(noscriptElement, document.body.firstChild);


 const noscript = document.createElement('noscript');
// Create an iframe element
const iframe = document.createElement('iframe');
iframe.src = 'https://www.googletagmanager.com/ns.html?id=GTM-W3K62H7';
iframe.height = '0';
iframe.width = '0';
iframe.style.display = 'none';
iframe.style.visibility = 'hidden';

// Append the iframe to the noscript element 
noscript.appendChild(iframe);

// Append the noscript element to the body
document.body.insertBefore(noscript, document.body.firstChild);