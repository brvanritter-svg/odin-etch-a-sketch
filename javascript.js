const body = document.querySelector('body');
const container = document.querySelector('.container');
const btn = document.querySelector('button');

function boardsize (size) {
    container.replaceChildren();
for (i=0; i<size**2 ; i++) {
    const gridBox = document.createElement('div');
    gridBox.classList.add('gridbox')
    container.appendChild(gridBox);
    let flexGrow = (100/size).toString() + '%';
    gridBox.style.flexBasis = flexGrow;
}}



boardsize(16);

btn.addEventListener('click', () => boardsize(prompt('Enter grid size')))


container.addEventListener('mouseover', (e) => {
if  (e.target.classList.contains('gridbox')){  
    const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16);
    e.target.style.backgroundColor = randomColor;
}})

