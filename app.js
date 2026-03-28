 const btn = document.getElementById("scrollTopBtn");
        const nav = document.getElementById("navbar");

        window.onscroll = function() {
            if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
                btn.style.display = "block";
                nav.style.top = "10px";
                nav.style.background = "rgba(10, 10, 10, 0.95)";
            } else {
                btn.style.display = "none";
                nav.style.top = "20px";
                nav.style.background = "rgba(10, 10, 10, 0.8)";
            }
        };

        function scrollToTop() {
            window.scrollTo({top: 0, behavior: 'smooth'});
        }