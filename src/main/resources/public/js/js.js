const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");
const topBtn = document.getElementById("topBtn");
const faders = document.querySelectorAll(".fade");



/* NAV HIGHLIGHT */

const sectionObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            navLinks.forEach(link => link.classList.remove("active"));

            const id = entry.target.getAttribute("id");

            const activeLink = document.querySelector(`nav a[href="#${id}"]`);

            if(activeLink){
                activeLink.classList.add("active");
            }

        }

    });

},{threshold:0.6});

sections.forEach(section => sectionObserver.observe(section));



/* SCROLL FADE ANIMATION */

const fadeObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }

    });

},{threshold:0.3});

faders.forEach(el => fadeObserver.observe(el));



/* BACK TO TOP */

window.addEventListener("scroll", () => {

    if(window.scrollY > 500){
        topBtn.style.display = "block";
    }else{
        topBtn.style.display = "none";
    }

});

topBtn.onclick = () => {
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
};