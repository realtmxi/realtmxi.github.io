(function () {
  function ready(callback) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", callback);
    } else {
      callback();
    }
  }

  ready(function () {
    var smallViewport = window.matchMedia("(max-width: 924px)");
    var nav = document.querySelector("#site-nav");
    var navButton = document.querySelector("#site-nav > button");
    var navLinks = document.querySelector("#site-nav .hidden-links");
    var authorWrap = document.querySelector(".author__urls-wrapper");
    var authorButton = document.querySelector(".author__urls-wrapper button");
    var authorLinks = document.querySelector(".author__urls-wrapper .author__urls");

    function closeAuthorLinks() {
      if (!authorButton || !authorLinks || !smallViewport.matches) {
        return;
      }

      authorButton.classList.remove("open");
      authorButton.setAttribute("aria-expanded", "false");
      authorLinks.style.display = "none";
    }

    function syncAuthorState() {
      if (!authorButton || !authorLinks) {
        return;
      }

      var isOpen = window.getComputedStyle(authorLinks).display !== "none";
      authorButton.setAttribute("aria-expanded", isOpen ? "true" : "false");
    }

    function closeNavLinks() {
      if (!navButton || !navLinks) {
        return;
      }

      navButton.classList.remove("close");
      navButton.setAttribute("aria-expanded", "false");
      navButton.setAttribute("aria-label", "Open navigation menu");
      navLinks.classList.add("hidden");
    }

    function syncNavState() {
      if (!navButton || !navLinks) {
        return;
      }

      var isOpen = !navLinks.classList.contains("hidden");
      navButton.setAttribute("aria-expanded", isOpen ? "true" : "false");
      navButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    }

    if (authorButton) {
      authorButton.addEventListener("click", function () {
        closeNavLinks();
        window.setTimeout(syncAuthorState, 0);
      });
    }

    if (navButton) {
      navButton.addEventListener("click", function () {
        closeAuthorLinks();
        window.setTimeout(syncNavState, 0);
      });
    }

    document.addEventListener("click", function (event) {
      if (authorWrap && !authorWrap.contains(event.target)) {
        closeAuthorLinks();
      }

      if (nav && !nav.contains(event.target)) {
        closeNavLinks();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeAuthorLinks();
        closeNavLinks();
      }
    });

    window.addEventListener("resize", function () {
      if (!smallViewport.matches && authorLinks) {
        authorLinks.style.display = "";
      }

      syncAuthorState();
      syncNavState();
    });

    syncAuthorState();
    syncNavState();

    var tooltips = Array.prototype.slice.call(document.querySelectorAll(".symbol-tooltip"));

    function closeTooltips(except) {
      tooltips.forEach(function (tip) {
        if (tip !== except) {
          tip.classList.remove("is-open");
        }
      });
    }

    function positionTooltip(tip) {
      tip.style.setProperty("--tooltip-shift", "0px");
      var rect = tip.getBoundingClientRect();
      var tipWidth = parseFloat(window.getComputedStyle(tip, "::after").width) || 0;
      if (!tipWidth) {
        return;
      }

      var pad = 12;
      var vw = document.documentElement.clientWidth || window.innerWidth;
      var centerX = rect.left + rect.width / 2;
      var leftEdge = centerX - tipWidth / 2;
      var rightEdge = centerX + tipWidth / 2;
      var shift = 0;

      if (leftEdge < pad) {
        shift = pad - leftEdge;
      } else if (rightEdge > vw - pad) {
        shift = (vw - pad) - rightEdge;
      }

      tip.style.setProperty("--tooltip-shift", Math.round(shift) + "px");
    }

    tooltips.forEach(function (tip) {
      var text = tip.getAttribute("data-tooltip");
      if (text) {
        if (!tip.hasAttribute("tabindex")) {
          tip.setAttribute("tabindex", "0");
        }
        if (!tip.hasAttribute("aria-label")) {
          tip.setAttribute("aria-label", text);
        }
      }

      tip.addEventListener("mouseenter", function () {
        positionTooltip(tip);
      });

      tip.addEventListener("focus", function () {
        positionTooltip(tip);
      });

      tip.addEventListener("click", function (event) {
        event.stopPropagation();
        var willOpen = !tip.classList.contains("is-open");
        closeTooltips(tip);
        if (willOpen) {
          positionTooltip(tip);
          tip.classList.add("is-open");
        } else {
          tip.classList.remove("is-open");
        }
      });
    });

    if (tooltips.length) {
      document.addEventListener("click", function (event) {
        if (!event.target.closest || !event.target.closest(".symbol-tooltip")) {
          closeTooltips(null);
        }
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
          closeTooltips(null);
        }
      });

      window.addEventListener("resize", function () {
        tooltips.forEach(function (tip) {
          if (tip.classList.contains("is-open") || document.activeElement === tip) {
            positionTooltip(tip);
          }
        });
      });
    }
  });
}());
