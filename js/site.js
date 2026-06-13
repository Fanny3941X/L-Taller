(function(){
    const STORAGE_KEY = "ltaller-language";
    const DEFAULT_LANG = "es";

    function setCookie(name, value) {
        document.cookie = name + "=" + value + ";path=/";
        const host = location.hostname;
        if (host && host.indexOf(".") > -1) {
            document.cookie = name + "=" + value + ";path=/;domain=." + host;
        }
    }

    function clearTranslateCookie() {
        document.cookie = "googtrans=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
        const host = location.hostname;
        if (host && host.indexOf(".") > -1) {
            document.cookie = "googtrans=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain=." + host;
        }
    }

    function selectGoogleLanguage(lang) {
        const combo = document.querySelector(".goog-te-combo");
        if (!combo) return false;
        combo.value = lang === DEFAULT_LANG ? "" : lang;
        combo.dispatchEvent(new Event("change"));
        return true;
    }

    function bindGoogleCombo() {
        const combo = document.querySelector(".goog-te-combo");
        if (!combo || combo.dataset.ltallerBound) return Boolean(combo);

        combo.dataset.ltallerBound = "true";
        combo.setAttribute("aria-label", "Traducir sitio");
        combo.addEventListener("change", function(){
            const value = combo.value || DEFAULT_LANG;
            localStorage.setItem(STORAGE_KEY, value);
            if (value === DEFAULT_LANG) {
                clearTranslateCookie();
            } else {
                setCookie("googtrans", "/" + DEFAULT_LANG + "/" + value);
            }
        });

        return true;
    }

    window.googleTranslateElementInit = function() {
        new google.translate.TranslateElement({
            pageLanguage: DEFAULT_LANG,
            autoDisplay: false
        }, "google_translate_element");

        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved && saved !== DEFAULT_LANG) {
            setCookie("googtrans", "/" + DEFAULT_LANG + "/" + saved);
        }

        let tries = 0;
        const timer = setInterval(function(){
            tries += 1;
            bindGoogleCombo();
            if (saved && saved !== DEFAULT_LANG) {
                selectGoogleLanguage(saved);
            }
            if (document.querySelector(".goog-te-combo") || tries > 24) {
                clearInterval(timer);
            }
        }, 250);
    };

    function initMenu() {
        const button = document.querySelector(".menu-toggle");
        const menu = document.querySelector(".menu");
        if (!button || !menu) return;

        button.addEventListener("click", function(){
            const isOpen = button.classList.toggle("active");
            menu.classList.toggle("active", isOpen);
            button.setAttribute("aria-expanded", String(isOpen));
        });

        menu.querySelectorAll("a").forEach(function(link){
            link.addEventListener("click", function(){
                button.classList.remove("active");
                menu.classList.remove("active");
                button.setAttribute("aria-expanded", "false");
            });
        });
    }

    function initFade() {
        const items = document.querySelectorAll(".fade");
        if (!items.length) return;

        const observer = new IntersectionObserver(function(entries){
            entries.forEach(function(entry){
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                }
            });
        }, { threshold: .12, rootMargin: "0px 0px -40px 0px" });

        items.forEach(function(item){ observer.observe(item); });
    }

    document.addEventListener("DOMContentLoaded", function(){
        initMenu();
        initFade();
    });
})();
