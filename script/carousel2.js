let left = document.querySelector('.arrow-left');
let right = document.querySelector('.arrow-right');
let testimoni1 = document.querySelector('.testimoni--1');
let testimoni2 = document.querySelector('.testimoni--2');
let testimoni3 = document.querySelector('.testimoni--3');

let active = 1;
testimoni1.dataset.number--;
testimoni2.dataset.number--;
testimoni3.dataset.number--;

if (testimoni1.dataset.number == 0 || testimoni1.dataset.number == -1) {
  testimoni1.style.transition = '1s';
}
if (testimoni2.dataset.number == 0 || testimoni2.dataset.number == -1) {
  testimoni2.style.transition = '1s';
}
if (testimoni3.dataset.number == 0 || testimoni3.dataset.number == -1) {
  testimoni3.style.transition = '1s';
}

testimoni1.style.left = `${testimoni1.dataset.number * 100}%`;
testimoni2.style.left = `${testimoni2.dataset.number * 100}%`;
testimoni3.style.left = `${testimoni3.dataset.number * 100}%`;

left.addEventListener('click', e => {
  console.log('kiri');
  if (testimoni1.dataset.number == -1) {
    testimoni1.dataset.number = 1;
  } else {
    testimoni1.dataset.number--;
  }
  if (testimoni2.dataset.number == -1) {
    testimoni2.dataset.number = 1;
  } else {
    testimoni2.dataset.number--;
  }
  if (testimoni3.dataset.number == -1) {
    testimoni3.dataset.number = 1;
  } else {
    testimoni3.dataset.number--;
  }

  if (testimoni1.dataset.number == 0 || testimoni1.dataset.number == -1) {
    testimoni1.style.transition = '1s';
  } else {
    testimoni1.style.transition = '0s';
  }
  if (testimoni2.dataset.number == 0 || testimoni2.dataset.number == -1) {
    testimoni2.style.transition = '1s';
  } else {
    testimoni2.style.transition = '0s';
  }
  if (testimoni3.dataset.number == 0 || testimoni3.dataset.number == -1) {
    testimoni3.style.transition = '1s';
  } else {
    testimoni3.style.transition = '0s';
  }
  testimoni1.style.left = `${testimoni1.dataset.number * 100}%`;
  testimoni2.style.left = `${testimoni2.dataset.number * 100}%`;
  testimoni3.style.left = `${testimoni3.dataset.number * 100}%`;
});

right.addEventListener('click', e => {
  if (testimoni1.dataset.number == 1) {
    testimoni1.dataset.number = -1;
  } else {
    testimoni1.dataset.number++;
  }
  if (testimoni2.dataset.number == 1) {
    testimoni2.dataset.number = -1;
  } else {
    testimoni2.dataset.number++;
  }
  if (testimoni3.dataset.number == 1) {
    testimoni3.dataset.number = -1;
  } else {
    testimoni3.dataset.number++;
  }

  if (testimoni1.dataset.number == 0 || testimoni1.dataset.number == 1) {
    testimoni1.style.transition = '1s';
  } else {
    testimoni1.style.transition = '0s';
  }
  if (testimoni2.dataset.number == 0 || testimoni2.dataset.number == 1) {
    testimoni2.style.transition = '1s';
  } else {
    testimoni2.style.transition = '0s';
  }
  if (testimoni3.dataset.number == 0 || testimoni3.dataset.number == 1) {
    testimoni3.style.transition = '1s';
  } else {
    testimoni3.style.transition = '0s';
  }
  testimoni1.style.left = `${testimoni1.dataset.number * 100}%`;
  testimoni2.style.left = `${testimoni2.dataset.number * 100}%`;
  testimoni3.style.left = `${testimoni3.dataset.number * 100}%`;
});

setInterval(() => {
  right.click();
}, 3000);
