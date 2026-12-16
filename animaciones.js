const wrapper = document.querySelector('.cuadricula');

for (let i = 0; i < 81; i++) {
    const span = document.createElement('span');
    wrapper.appendChild(span);
}

const items = wrapper.querySelectorAll('span');

const onPointerMove = (pointer) => {
    items.forEach(item => {
        const react = item.getBoundingClientRect();
        const x = react.x + (react.width / 2);
        const y = react.y + (react.height / 2);
        const b = pointer.x - x;
        const a = pointer.y - y;
        const c = Math.sqrt(Math.pow(a, 2) + Math.pow(b, 2));
        const r = (Math.acos(b / c) * 180 / Math.PI) * (pointer.y > y ? 1 : -1);
        item.style.setProperty('--rotate', `${r}deg`);
    });
};

window.addEventListener('pointermove', onPointerMove);
onPointerMove(wrapper.getBoundingClientRect());
