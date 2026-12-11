(function () {
    function loadScript(src) {
        const script = document.createElement('script');
        script.async = true;
        script.src = src;
        document.head.appendChild(script);
    }

    window.dataLayer = window.dataLayer || [];
    function gtag() {
        window.dataLayer.push(arguments);
    }
    gtag('consent', 'default', {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
    });
    const measurementId = 'G-J7VRJ4H2H5';
    gtag('js', new Date());
    gtag('config', measurementId);
    loadScript('https://www.googletagmanager.com/gtag/js?id=' + measurementId);

    window.clarity = window.clarity || function () {
        (window.clarity.q = window.clarity.q || []).push(arguments);
    };
    loadScript('https://www.clarity.ms/tag/uetk0l9p9w');
})();
