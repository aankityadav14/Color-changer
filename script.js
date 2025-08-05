// console.log('hello');
// let a = document.querySelector('h1');
// console.log(a);
// a.style.backgroundColor = 'rgb(0,255,0)';
// a.style.color = 'red';
// a.addEventListener('mouseover', () => {
//   a.style.backgroundColor = 'red';
//   a.style.color = 'black';
// });
// let b =document.querySelector('.b1')
// let c = document.querySelector('.on')
// let d = document.querySelector('.off')
// b.addEventListener('mouseover',()=>{
//   b.style.scale = '1';
// })
// d.addEventListener('click',()=>{
//   b.style.scale = '0.4';
// })
let a = document.querySelector('.rbtn');
let b = document.querySelector('.ap');
let c = document.querySelector('#ip');
let body = document.querySelector('.container');
let s = document.querySelector('.sp');
console.log(a, b, c, s, body);
const cssColors = [
  'Red',
  'Green',
  'Blue',
  'Yellow',
  'Orange',
  'Purple',
  'Pink',
  'Cyan',
  'Magenta',
  'Lime',
  'Teal',
  'Navy',
  'Maroon',
  'Olive',
  'Aqua',
  'Coral',
  'Gold',
  'Brown',
  'Violet',
  'Turquoise',
];
const genrateRandom = () => {
  const num = Math.floor(Math.random() * cssColors.length);
  return cssColors[num];
};
const rdnBtn = () => {
  const rdmColor = genrateRandom();
  console.log(rdmColor);
  changeColor(rdmColor);
  s.innerText = rdmColor;
};
const appBtn = () => {
  const color = c.value;
  changeColor(color);
};
const changeColor = (color) => {
  body.style.backgroundColor = color;
};
a.addEventListener('click', rdnBtn);
b.addEventListener('click', appBtn);
