const nav = document.getElementById("navbar");
const menubtn = document.getElementById("menu");
const nev_right = document.querySelector(".nav-right")
const sections = document.querySelectorAll("section")
const navlink = document.querySelectorAll(".nav-link")
const anime_oneses = document.querySelectorAll(".anime-1")
const rangecontainer = document.querySelectorAll(".ranger-container");
const portfoliobtns = document.querySelectorAll(".portfoliobtncontainer");


window.addEventListener("scroll", e => {
    const currentscrolled = window.pageYOffset;
    if (currentscrolled > 100) {
        nav.classList.add("show");
    } else {
        nav.classList.remove("show")
    }

    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - sectionHeight / 3) {
            current = section.getAttribute("id") == "home" ? "" : section.getAttribute("id");
        }
    });

    navlink.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });


})


rangecontainer.forEach((item) => {
    const widthval = item.getAttribute("aria-valuenow");
    item.style.width = widthval + "%";
    let i = 0;
    let counting = setInterval(() => {
        if (widthval > i) {
            i++;
            item.setAttribute("data-label", i + "%")
        } else {
            clearInterval(counting);
        }
    }, 10);
})

menubtn.addEventListener("click", () => {
    nav.classList.toggle("show-menu")
    nev_right.classList.toggle("show");
})


const skilbarobserver = new IntersectionObserver((rangers) => {
    rangers.forEach((ranger) => {
        if (ranger.isIntersecting) {
            ranger.target.classList.add("animated")
        } else {
            ranger.target.classList.remove("animated")
        }
    })
}, {
    threshold: 0.3,
})

const section_observer = new IntersectionObserver((observer) => {
    observer.forEach((observed) => {
        if (observed.isIntersecting) {
            observed.target.classList.add("animated")
        } else {
            observed.target.classList.remove("animated")
        }
    })
}, { threshold: 0.020 })

rangecontainer.forEach((rangecontain) => skilbarobserver.observe(rangecontain));
sections.forEach((section)=>section_observer.observe(section));
anime_oneses.forEach((section)=>section_observer.observe(section));


let current_clicked = "ALL";
function clikedPortFolioBtn(e){
    current_clicked = e.innerText;
    portfoliobtns.forEach((portfoliobtn)=>{
        if(portfoliobtn.innerText == current_clicked){
            portfoliobtn.classList.add("clicked")
        }else{
            portfoliobtn.classList.remove("clicked")
        }
    })
    
}

portfoliobtns[0].classList.add("clicked")