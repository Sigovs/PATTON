function saveUTM() {
    var utmParams = ["gclid", "utm_source", "utm_medium", "utm_term", "utm_content", "utm_campaign", "fbclid", "ad_id", "adset_id", "campaign_id", "ad_name", "adset_name", "campaign_name", "placement", "site_source_name"];
    var queryParams = new URLSearchParams(window.location.search);
// document.cookie = "aan_utm_1=; expires=Thu, 01 Jan 1970 00:00:01 GMT; path=/";
    var urlUTM = '';

// dl Kyes with empty values should not be counted in.
    utmParams.forEach(function(param) {
        if (queryParams.has(param) && queryParams.get(param).length > 0) {
            urlUTM +=  '&'+ param +'='+ queryParams.get(param);
        }
    });

    var re = /^&/;
    urlUTM = urlUTM.replace(re, '');

    // Save timestamp and URL in cookie if UTM parameters exist
    if (urlUTM.length > 0) {
        let cookieValues = getCookies("aan_utm"),
        timestamp = new Date().toISOString(),
        no = 1,
        addCookie = true;
// dl If several utf strings in the same cookie - whey will expie all togethr

        if (cookieValues.length > 0) {
            cookieValues.map((cookieValue) => {
                no ++;
                if (cookieValue.indexOf(urlUTM) > -1)
                    addCookie = false;
            });
// dl Limit 5 cookies
            no = no > 5 ? 1 : no;
        }

        if (addCookie)
            setCookie("aan_utm_"+ no, timestamp + "," + urlUTM, 14);
    }

    // console.log(getCookies("aan_utm"));
}
// Helper function to get cookie value
function getCookies(name) {
    var cookieValues = [];
    var cookies = document.cookie.split(';');
    cookies.forEach(function(cookie) {
        cookie = cookie.trim();
        if (cookie.startsWith(name))
            cookieValues.push(cookie);
    });
    return cookieValues;
}
// Helper function to set cookie value
function setCookie(name, value, days) {
    var expires = "";
    if (days) {
        var date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        expires = "; expires=" + date.toUTCString();
    }
    document.cookie = name + "=" + value + expires + "; path=/";
}
// Call saveUTM function on every page load
saveUTM();
