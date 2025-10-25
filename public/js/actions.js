window.addEventListener('load', function() {
    const loadingScreen = document.getElementById('loading-screen');
    loadingScreen.style.display = 'none';
});

function toggleLinks(id) {
  const current = document.getElementById(`links-${id}`);
  const currentArrow = document.getElementById(`arrow-${id}`);
  const all = document.querySelectorAll(".sub-links");
  const arrows = document.querySelectorAll(".arrow");

  // غلق باقي القوائم والأسهم
  all.forEach((link) => {
    if (link !== current) {
      link.classList.remove("open");
    }
  });
  arrows.forEach((arrow) => {
    if (arrow !== currentArrow) {
      arrow.classList.remove("open");
    }
  });

  // تبديل القائمة الحالية والسهم
  current.classList.toggle("open");
  currentArrow.classList.toggle("open");
}

// Image Slider Functionality
const images = [
  'img/5-7-2021_10_20_11_GomhuriaOnline_331625473211-1024x682.jpg',
  'img/152957-مسئولوا-وزارة-التعاون-الدولي-مع-الأمين-العام-لمجلس-الوحدة-الاقتصادية.jpeg',
  'img/image_870x_6764164b43ebf.jpg',
  'img/IMG-20221014-WA0133.jpg',
  'img/resize.webp',
];

let currentIndex = 0;
const sliderImage = document.getElementById('slider-image');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

function updateImage() {
  sliderImage.src = images[currentIndex];
}

prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateImage();
});

nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % images.length;
  updateImage();
});

// Initialize the slider
updateImage();

 // تشغيل تلقائي كل 4 ثواني
    setInterval(() => {
      currentIndex = (currentIndex + 1) % images.length;
      updateImage();
    }, 4000);


    //open & close menu

var menu = document.querySelector('#menu');

function open_menu(){
    menu.classList.add("open")
}
function close_menu(){
    menu.classList.remove("open")
}

// Menu button functionality for mobile
const btnOpenMenu = document.querySelector('.btn-open-menu');
const btnCloseMenu = document.querySelector('.btn-close-menu');
const sideBar = document.querySelector('.side-bar');

btnOpenMenu.addEventListener('click', () => {
    sideBar.classList.add('open');
    btnOpenMenu.style.display = 'none';
});
btnCloseMenu.addEventListener('click', () => {
    sideBar.classList.remove('open');
    btnOpenMenu.style.display = 'block';
});



