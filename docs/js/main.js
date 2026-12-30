(function () {
  var I = function (n) {
    return (
      '<svg class="ic" aria-hidden="true"><use href="#i-' + n + '"/></svg>'
    );
  };

  /* Services */
  var SERVICES = [
    [
      "layers",
      "SharePoint Consulting",
      "Custom SharePoint solutions for document management, intranets, and enterprise collaboration.",
    ],
    [
      "win",
      "Microsoft 365",
      "M365 deployment, migration, and optimization for modern workplace productivity.",
    ],
    [
      "spark",
      "Microsoft 365 Copilot",
      "Readiness, licensing, data governance, rollout, and adoption for Microsoft 365 Copilot.",
    ],
    [
      "azure",
      "Azure Cloud",
      "Azure infrastructure, migration, and managed cloud services for enterprise workloads.",
    ],
    [
      "chip",
      "Microsoft Foundry",
      "Model selection, deployment, evaluation, and governance for enterprise generative AI solutions.",
    ],
    [
      "flow",
      "Power Platform",
      "Power Apps, Power Automate, and Power BI solutions for business process automation.",
    ],
    [
      "bot",
      "AI Agents & Copilot Studio",
      "Design and implement workflow agents with connected knowledge, approved actions, governance, and human oversight.",
    ],
    [
      "brief",
      "Dynamics 365",
      "CRM and ERP implementation across Sales, Customer Service, Business Central, and Finance with Copilot.",
    ],
    [
      "bars",
      "Microsoft Fabric & BI",
      "Unified analytics for data engineering and real-time insight, plus BI strategy, dashboards, and Power BI visualization.",
    ],
    [
      "shield",
      "Data Security & Governance",
      "Information protection, compliance, and data governance across Microsoft 365.",
    ],
    [
      "net",
      "B2B Integration",
      "EDI, API, and B2B integration solutions for supply chain and partner connectivity.",
    ],
    [
      "cube",
      "SaaS Product Consulting",
      "End-to-end SaaS product development from architecture to launch and scale.",
    ],
  ];
  document.getElementById("svc").innerHTML = SERVICES.map(function (s) {
    return (
      '<article class="card">' +
      I(s[0]) +
      "<h3>" +
      s[1].replace(/&/g, "&amp;") +
      "</h3><p>" +
      s[2] +
      "</p></article>"
    );
  }).join("");

  var QUICK = [
    ["win", "Microsoft 365"],
    ["cloud", "Azure Cloud"],
    ["chip", "AI &amp; Copilot"],
    ["bars", "Data &amp; BI"],
    ["shield", "Security"],
  ];
  document.getElementById("quick").innerHTML = QUICK.map(function (q) {
    return (
      '<li><a href="#services">' +
      I(q[0]) +
      "<span>" +
      q[1] +
      "</span></a></li>"
    );
  }).join("");

  /* Backdrop: soft aurora glow, fine dot grid and flowing lines */
  var AURORA =
    '<circle cx="1120" cy="170" r="380" fill="url(#gA)"/>' +
    '<circle cx="760" cy="520" r="300" fill="url(#gC)" opacity=".7"/>' +
    '<circle cx="1300" cy="520" r="260" fill="url(#gB)" opacity=".8"/>' +
    '<rect width="1440" height="640" fill="url(#pDots)" opacity=".16" mask="url(#mFade)"/>';
  for (var i = 0; i < 7; i++) {
    AURORA +=
      '<path d="M0 ' + (330 + i * 14) +
      ' C360 ' + (180 + i * 10) + ' 720 ' + (520 - i * 12) +
      ' 1440 ' + (260 + i * 16) +
      '" fill="none" stroke="#8cc8ff" stroke-opacity="' +
      (0.1 + i * 0.03).toFixed(2) + '" stroke-width="1.2"/>';
  }
  document.querySelectorAll("[data-bld]").forEach(function (e) {
    e.innerHTML = AURORA;
  });
  var racksEl = document.querySelector("[data-racks]");
  if (racksEl) {
    racksEl.innerHTML =
      '<svg viewBox="0 0 1440 640" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">' +
      AURORA + "</svg>";
  }

  /* Home visual: service status panel */
  function row(icon, label, status) {
    return '<div class="dash-row">' + I(icon) + "<span>" + label +
      "</span><b>" + status + "</b></div>";
  }
  var globeEl = document.querySelector("[data-globe]");
  if (globeEl) {
    globeEl.innerHTML =
      '<div class="vis"><div class="dash" role="img" aria-label="Illustration of a managed Microsoft environment dashboard">' +
      '<div class="dash-bar"><i></i><i></i><i></i><span>Your Microsoft environment</span></div>' +
      '<div class="dash-rows">' +
      row("win", "Microsoft 365", "Healthy") +
      row("cloud", "Azure Cloud", "Optimised") +
      row("shield", "Data security", "Protected") +
      "</div><div class=\"dash-chart\">" +
      [38, 52, 44, 66, 58, 80, 72, 94].map(function (n) {
        return '<span style="height:' + n + '%"></span>';
      }).join("") +
      "</div></div></div>";
  }

  /* About visual: how we work */
  var boardEl = document.querySelector("[data-boardroom]");
  if (boardEl) {
    var STEPS = [
      ["layers", "Assess", "Audit &amp; plan"],
      ["cube", "Design", "Architect"],
      ["upcloud", "Deploy", "Migrate &amp; build"],
      ["headset", "Support", "Manage &amp; optimise"],
    ];
    boardEl.innerHTML =
      '<div class="vis"><div class="proc" role="img" aria-label="Our process: assess, design, deploy, support">' +
      STEPS.map(function (s) {
        return '<div class="step"><i>' + I(s[0]) + "</i>" + s[1] +
          "<small>" + s[2] + "</small></div>";
      }).join("") +
      "</div></div>";
  }

  /* Contact visual */
  var contactPhotoEl = document.querySelector("[data-contact-photo]");
  if (contactPhotoEl) {
    contactPhotoEl.innerHTML =
      '<div class="vis"><div class="chips" aria-hidden="true">' +
      ["cloud", "shield", "chip", "bars"].map(function (n) {
        return '<span class="chip">' + I(n) + "</span>";
      }).join("") +
      "</div></div>";
  }

  /* Contact form: Web3Forms with placeholder access key */
  var WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
  var PLACEHOLDER_KEY = "YOUR_WEB3FORMS_ACCESS_KEY_HERE";
  var form = document.getElementById("contactForm"),
    note = document.getElementById("formNote"),
    submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var keyInput = form.querySelector('input[name="access_key"]'),
      accessKey = (keyInput ? keyInput.value : PLACEHOLDER_KEY).trim(),
      n = document.getElementById("f-name").value.trim(),
      m = document.getElementById("f-email").value.trim(),
      g = document.getElementById("f-msg").value.trim();

    if (!n || !/^\S+@\S+\.\S+$/.test(m) || !g) {
      note.style.color = "#c2410c";
      note.textContent =
        "Enter your name, a valid email address and a message.";
      return;
    }

    if (!accessKey || accessKey === PLACEHOLDER_KEY) {
      /* No form service configured yet: fall back to the visitor's email app */
      note.style.color = "";
      note.textContent = "Opening your email app to send this message...";
      window.location.href =
        "mailto:info@globalitsolutions.tech?subject=" +
        encodeURIComponent("New Enquiry — Global IT Solutions") +
        "&body=" +
        encodeURIComponent(g + "\n\n" + n + "\n" + m);
      return;
    }

    submitBtn.disabled = true;
    note.style.color = "";
    note.textContent = "Sending your message...";

    var formData = new FormData(form);
    formData.set("name", n);
    formData.set("email", m);
    formData.set("message", g);

    fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      body: formData,
    })
      .then(function (res) {
        return res.json();
      })
      .then(function (data) {
        if (data && data.success) {
          note.style.color = "";
          note.textContent = "Thank you — your message has been sent.";
          form.reset();
        } else {
          note.style.color = "#c2410c";
          note.textContent =
            (data && data.message) ||
            "Could not send message. Please try again or email info@globalitsolutions.tech.";
        }
      })
      .catch(function () {
        note.style.color = "#c2410c";
        note.textContent =
          "Network error while sending message. Please try again or email info@globalitsolutions.tech.";
      })
      .finally(function () {
        submitBtn.disabled = false;
      });
  });

  /* Nav: sliding underline follows hover/focus and the active tab */
  var nav = document.querySelector(".nav"),
    navLine = nav.querySelector(".nav-line"),
    navReady = false;
  function activeLink() {
    return nav.querySelector("a.on");
  }
  function moveLine(a) {
    if (!a) {
      navLine.style.opacity = 0;
      return;
    }
    if (!navReady) navLine.style.transition = "none";
    navLine.style.opacity = 1;
    navLine.style.width = a.offsetWidth + "px";
    navLine.style.transform = "translateX(" + a.offsetLeft + "px)";
    if (!navReady) {
      navLine.offsetWidth;
      navLine.style.transition = "";
      navReady = true;
    }
  }
  nav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("mouseenter", function () { moveLine(a); });
    a.addEventListener("focus", function () { moveLine(a); });
  });
  nav.addEventListener("mouseleave", function () { moveLine(activeLink()); });
  nav.addEventListener("focusout", function () { moveLine(activeLink()); });
  window.addEventListener("resize", function () { moveLine(activeLink()); });
  window.addEventListener("load", function () { moveLine(activeLink()); });
  if (document.fonts && document.fonts.ready)
    document.fonts.ready.then(function () { moveLine(activeLink()); });

  /* Hash router: home / services / about / contact / privacy / terms */
  var VIEWS = {
    home: "v-home",
    services: "v-services",
    about: "v-about",
    contact: "v-contact",
    privacy: "v-privacy",
    terms: "v-terms",
  };
  function route() {
    var h = (location.hash || "#home").slice(1);
    if (!VIEWS[h]) h = "home";
    document.querySelectorAll(".view").forEach(function (v) {
      v.classList.toggle("on", v.id === VIEWS[h]);
    });
    document.querySelectorAll(".nav a").forEach(function (a) {
      a.classList.toggle("on", a.dataset.r === h);
    });
    moveLine(activeLink());
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  route();
})();
