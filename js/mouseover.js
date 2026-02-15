// if  I mouseover h1 the text color will be changed

document.getElementById("color_red").addEventListener('mouseover',
    function () {
        const heading1 = document.getElementById('color_red')
        heading1.style.color = 'red';
        // heading1.style.backgroundColor = 'lightGreen'
    }
)

// if  I mouseout h1 the text color will be changed
document.getElementById("color_red").addEventListener('mouseout',
    function () {
        const heading1 = document.getElementById('color_red')
        heading1.style.color = 'black';
        // heading1.style.backgroundColor = 'lightGreen'
    }
)