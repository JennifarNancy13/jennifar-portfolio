document.addEventListener("DOMContentLoaded", function () {

  /* ---------- Skills: click a card to highlight it (one at a time) ---------- */
  var boxes = document.querySelectorAll(".skill-box");
  var items = document.querySelectorAll(".skill-item");

  boxes.forEach(function (box) {
    box.addEventListener("click", function () {
      var wasActive = box.classList.contains("active");
      boxes.forEach(function (b) { b.classList.remove("active"); });
      if (!wasActive) { box.classList.add("active"); }
    });
  });

  items.forEach(function (item) {
    item.addEventListener("click", function (e) {
      e.stopPropagation();
      item.classList.toggle("selected");
    });
  });

  /* ---------- Contact: click a card to highlight it ---------- */
  var contactCards = document.querySelectorAll(".contact-info, .contact-form");

  contactCards.forEach(function (card) {
    card.addEventListener("click", function () {
      var wasActive = card.classList.contains("active");
      contactCards.forEach(function (c) { c.classList.remove("active"); });
      if (!wasActive) { card.classList.add("active"); }
    });
  });

  /* ---------- About: photo, paragraphs, roles ---------- */
  var profileImg = document.querySelector("#about .profile-img");
  if (profileImg) {
    profileImg.addEventListener("click", function () {
      profileImg.classList.toggle("active");
    });
  }

  var aboutParas = document.querySelectorAll("#about p");
  aboutParas.forEach(function (p) {
    p.addEventListener("click", function () {
      var was = p.classList.contains("active");
      aboutParas.forEach(function (x) { x.classList.remove("active"); });
      if (!was) { p.classList.add("active"); }
    });
  });

  document.querySelectorAll("#about ul.focus li").forEach(function (li) {
    li.addEventListener("click", function () {
      li.classList.toggle("active");
    });
  });

  /* ---------- Hero: typing animation ---------- */
  var typingEl = document.getElementById("typing");
  var words = ["Java Developer", "Software Developer", "Problem Solver"];
  var wordIndex = 0;
  var charIndex = 0;
  var deleting = false;

  function type() {
    var word = words[wordIndex];
    typingEl.textContent = word.slice(0, charIndex);

    var delay = deleting ? 50 : 100;

    if (!deleting && charIndex === word.length) {
      deleting = true;
      delay = 1400;
    } else if (deleting && charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      delay = 400;
    } else {
      charIndex += deleting ? -1 : 1;
    }

    setTimeout(type, delay);
  }

  if (typingEl) { type(); }

});

  /* ---------- Navbar: shrink on scroll + highlight current section ---------- */
  var nav = document.querySelector(".custom-nav");
  var navLinks = document.querySelectorAll(".custom-nav .nav-link");
  var sections = document.querySelectorAll("section[id]");

  function onScroll() {
    nav.classList.toggle("scrolled", window.scrollY > 40);

    var current = "home";
    sections.forEach(function (sec) {
      if (window.scrollY >= sec.offsetTop - 120) { current = sec.id; }
    });

    navLinks.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });
  }

  window.addEventListener("scroll", onScroll);
  onScroll();

  // close the mobile menu after clicking a link
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      var menu = document.getElementById("navMenu");
      if (menu.classList.contains("show")) {
        menu.classList.remove("show");
      }
    });
  });