// Navbar scroll behavior
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    navbar?.classList.toggle('scrolled', window.scrollY > 50);
});

// Mobile nav toggle
//const navToggle = document.querySelector('.nav-toggle');
//const mobileNav = document.querySelector('.mobile-nav');

//navToggle?.addEventListener('click', () => {
//    mobileNav?.classList.toggle('open');
//    const spans = navToggle.querySelectorAll('span');
//    const isOpen = mobileNav?.classList.contains('open');
//    if (spans[0]) spans[0].style.transform = isOpen ? 'rotate(45deg) translate(5px, 5px)' : '';
//    if (spans[1]) spans[1].style.opacity = isOpen ? '0' : '1';
//    if (spans[2]) spans[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px, -5px)' : '';
//});
const navToggle = document.getElementById('navToggle');
const mobileNav = document.getElementById('mobileNav');

if (navToggle && mobileNav) {

    navToggle.addEventListener('click', () => {

        mobileNav.classList.toggle('open');

        navToggle.classList.toggle('active');

    });

}

// Scroll-triggered fade-up
const fadeEls = document.querySelectorAll('.fade-up');
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), i * 80);
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
fadeEls.forEach(el => observer.observe(el));

// Active nav link
const currentPath = window.location.pathname;
document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === currentPath || 
        (currentPath === '/' && a.getAttribute('href') === '/')) {
        a.classList.add('active');
    }
});

// Animated counters
const counters = document.querySelectorAll('[data-counter]');
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.dataset.counter);
            const suffix = el.dataset.suffix || '';
            let start = 0;
            const duration = 1500;
            const step = target / (duration / 16);
            const timer = setInterval(() => {
                start += step;
                if (start >= target) { start = target; clearInterval(timer); }
                el.textContent = Math.floor(start) + suffix;
            }, 16);
            counterObserver.unobserve(el);
        }
    });
}, { threshold: 0.5 });
counters.forEach(el => counterObserver.observe(el));


function changeService(button, title, image, description, points) {

    // TITLE
    document.getElementById("serviceTitle").innerText = title;

    // IMAGE
    document.getElementById("serviceImage").src = image;

    // DESCRIPTION
    document.getElementById("serviceDescription").innerText = description;

    // LIST
    let list = document.getElementById("serviceList");

    list.innerHTML = "";

    points.forEach(function (point) {

        let li = document.createElement("li");

        li.innerText = point;

        list.appendChild(li);

    });

    // ACTIVE BUTTON
    document.querySelectorAll(".service-btn")
        .forEach(function (btn) {

            btn.classList.remove("active");

        });

    button.classList.add("active");
}
/*=================== auto services card ==================*/
const services = [
    {
        label: "Private Security",
        image: "/images/private-security.png",
        title: "Private Security",
        desc: "Private security services are designed to protect commercial, industrial and private properties. Our trained security guards ensure complete monitoring, access control and on-site safety.",
       
    },
    {
        label: "Industrial Security",
        image: "/images/Industrial-Security.png",
        title: "Industrial Security",
        desc: "24/7 armed and unarmed security for factories, warehouses, and industrial complexes. Strict access control, perimeter patrol, and asset protection protocols.",
        bg: "#c4d9df"
    },
    {
        label: "Home Security",
        image: "/images/home-security.jpg",
        title: "Home Security",
        desc: "Home / Residential Society Security services are focused on protecting residential properties and families. Our security staff ensures a safe and secure living environment at all times.",
        bg: "#c4d9df"
    },
    {
        label: "Transport Security",
        image: "/images/Transport-Security.png",
        title: "Transport Security",
        desc: "Secure transportation of valuables, currency, and sensitive documents with armed escort teams and armored vehicle coordination.",
        bg: "#c4d9df"
    },
    {
        label: "Manpower Services",
        image: "/images/manPower-services.webp",
        title: "Manpower Services",
        desc: "Complete crowd management and VIP protection for concerts, corporate events, product launches, and large public gatherings.",
        bg: "#c4d9df"
    },

];

const btnList = document.getElementById('srvBtnList');
const card = document.getElementById('srvCard');

function renderCard(i) {
    const s = services[i];

    const img = document.getElementById('srvCardImg');
    //img.textContent = s.image;
    //img.style.background = s.bg;

    img.innerHTML = `<img src="${s.image}" alt="${s.title}" style="width:100%; height:auto; display:block;">`;

    document.getElementById('srvCardTitle').textContent = s.title;
    document.getElementById('srvCardDesc').textContent = s.desc;

    card.classList.remove('srv-fade');
    void card.offsetWidth;
    card.classList.add('srv-fade');
}

//services.forEach((s, i) => {
//    const btn = document.createElement('button');
//    btn.className = 'srv-btn' + (i === 0 ? ' srv-active' : '');
//    btn.textContent = s.label;

//    btn.addEventListener('click', () => {
//        document.querySelectorAll('.srv-btn').forEach(b => b.classList.remove('srv-active'));
//        btn.classList.add('srv-active');
//        renderCard(i);
//    });

//    btnList.appendChild(btn);


renderCard(0);


/*=================== auto services card End ==================*/