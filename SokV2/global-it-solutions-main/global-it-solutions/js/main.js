(function () {
  var I = function (n) {
    return (
      '<svg class="ic" aria-hidden="true"><use href="#i-' + n + '"/></svg>'
    );
  };

  /* Services, as listed on alrafayglobal.com */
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

  /* Hero building backdrop */
  var BLD =
    '<rect width="440" height="560" fill="url(#gSky)"/>' +
    '<circle cx="330" cy="120" r="150" fill="url(#gHalo)"/>' +
    '<polygon points="150,560 150,70 300,0 300,560" fill="url(#gGlassL)"/>' +
    '<polygon points="150,560 150,70 300,0 300,560" fill="url(#pGridL)"/>' +
    '<polygon points="300,560 300,0 440,36 440,560" fill="url(#gGlassR)"/>' +
    '<polygon points="300,560 300,0 440,36 440,560" fill="url(#pGridR)"/>' +
    '<polygon points="150,70 300,0 300,60 150,128" fill="#fff" opacity=".12"/>' +
    '<polygon points="0,560 0,250 90,215 90,560" fill="#0a1f55" opacity=".9"/>' +
    '<polygon points="0,560 0,250 90,215 90,560" fill="url(#pGridL)" opacity=".7"/>' +
    '<line x1="300" y1="0" x2="300" y2="560" stroke="#cfe4ff" stroke-opacity=".55"/>';
  document.querySelectorAll("[data-bld]").forEach(function (e) {
    e.innerHTML = BLD;
  });

  /* Picture 1 & Picture 2 */
  var globeEl = document.querySelector("[data-globe]");
  if (globeEl) {
    globeEl.innerHTML =
      '<img src="images/picture1.png" alt="Modern connected office workspace" loading="lazy">';
  }

  var boardEl = document.querySelector("[data-boardroom]");
  if (boardEl) {
    boardEl.innerHTML =
      '<img src="images/picture2.png" alt="Contemporary architectural workspace for team collaboration" loading="lazy">';
  }

  /* Original server racks illustration */
  var racks =
    '<svg viewBox="0 0 520 240" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><rect width="520" height="240" fill="#071a45"/>';
  for (var r = 0; r < 7; r++) {
    var x = 70 + r * 62;
    racks +=
      '<rect x="' +
      x +
      '" y="8" width="52" height="226" rx="3" fill="#0a2a6b" stroke="#3d8bff" stroke-opacity=".7"/>';
    for (var k = 0; k < 14; k++) {
      racks +=
        '<rect x="' +
        (x + 5) +
        '" y="' +
        (16 + k * 15.5) +
        '" width="42" height="9" rx="1.5" fill="#0d3a8f"/><circle cx="' +
        (x + 10) +
        '" cy="' +
        (20.5 + k * 15.5) +
        '" r="1.5" fill="' +
        ((k + r) % 3 === 0 ? "#7cf0ff" : "#3d8bff") +
        '"/><rect x="' +
        (x + 16) +
        '" y="' +
        (19.5 + k * 15.5) +
        '" width="' +
        (14 + ((k * 7 + r * 5) % 18)) +
        '" height="2" fill="#6fb2ff" opacity=".7"/>';
    }
  }
  var racksEl = document.querySelector("[data-racks]");
  if (racksEl) {
    racksEl.innerHTML = racks + "</svg>";
  }

  /* Original contact photo */
  var contactPhotoEl = document.querySelector("[data-contact-photo]");
  if (contactPhotoEl) {
    contactPhotoEl.innerHTML =
      '<img src="https://images.unsplash.com/photo-1600431521340-491eca880813?q=80&w=2938&auto=format&fit=crop&ixlib=rb-4.0.3" alt="Collaborative technology office" loading="lazy">';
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
      note.style.color = "#c2410c";
      note.textContent =
        "Replace YOUR_WEB3FORMS_ACCESS_KEY_HERE with your Web3Forms access key before sending live submissions.";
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
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  route();
})();
