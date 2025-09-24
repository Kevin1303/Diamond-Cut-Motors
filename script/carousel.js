let slideIndex = 0;
let slideIndex2 = 0;
let slideIndex3 = 0;
showSlides();
showSlides2();
showSlides3();

function showSlides() {
  let i;
  let slides = document.getElementsByClassName('mySlides');
  //   let dots = document.getElementsByClassName('dot');
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = 'none';
  }
  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }
  //   for (i = 0; i < dots.length; i++) {
  //     dots[i].className = dots[i].className.replace(' active', '');
  //   }
  slides[slideIndex - 1].style.display = 'block';
  //   dots[slideIndex - 1].className += ' active';
  setTimeout(showSlides, 2000); // Change image every 2 seconds
}

function showSlides2() {
  let i;
  let slides = document.getElementsByClassName('mySlides3');
  //   let dots = document.getElementsByClassName('dot');
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = 'none';
  }
  slideIndex2++;
  if (slideIndex2 > slides.length) {
    slideIndex2 = 1;
  }
  //   for (i = 0; i < dots.length; i++) {
  //     dots[i].className = dots[i].className.replace(' active', '');
  //   }
  slides[slideIndex2 - 1].style.display = 'block';
  //   dots[slideIndex - 1].className += ' active';
  setTimeout(showSlides2, 2000); // Change image every 2 seconds
}

function showSlides3() {
  let i;
  let slides = document.getElementsByClassName('mySlides4');
  //   let dots = document.getElementsByClassName('dot');
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = 'none';
  }
  slideIndex3++;
  if (slideIndex3 > slides.length) {
    slideIndex3 = 1;
  }
  //   for (i = 0; i < dots.length; i++) {
  //     dots[i].className = dots[i].className.replace(' active', '');
  //   }
  slides[slideIndex3 - 1].style.display = 'block';
  //   dots[slideIndex - 1].className += ' active';
  setTimeout(showSlides3, 2000); // Change image every 2 seconds
}
