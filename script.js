
const menu = document.getElementById("menu");
const nav = document.getElementById("nav");

menu.addEventListener("click", function () {

    nav.classList.toggle("active");

    const isOpen = nav.classList.contains("active");

    menu.setAttribute("aria-expanded", isOpen);

    menu.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

});


// Close the dropdown when a navigation link is clicked

const navLinks = nav.querySelectorAll("a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        nav.classList.remove("active");

        menu.setAttribute("aria-expanded", "false");

        menu.innerHTML = '<i class="fa-solid fa-bars"></i>';

    });

});


// Close the dropdown when the screen becomes desktop-sized

window.addEventListener("resize", function () {

    if (window.innerWidth > 768) {

        nav.classList.remove("active");

        menu.setAttribute("aria-expanded", "false");

        menu.innerHTML = '<i class="fa-solid fa-bars"></i>';

    }

});
