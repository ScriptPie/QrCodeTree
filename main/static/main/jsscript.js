let x = 0, y = 0;

const cubesCoordinates = [{x:0, y:0, z:0}, {x:2, y:0, z:0}, {x:0, y:0, z:-1}];
const cubesColors = ['rgb(255, 0, 0)', 'rgb(0, 255, 0)', 'rgb(0, 0, 255)'];
const cubeExample = document.querySelector('.cube');

const cubePlanes = ['front', 'back', 'left', 'right', 'top', 'bottom'];

function addCube(x, y, z, cubeColor)
{
    const newCube = cubeExample.cloneNode(true);
    document.querySelector(".world").appendChild(newCube);

    let cubeWidth = newCube.offsetWidth;

    newCube.style.transform = `translate3d(${x * cubeWidth}px, ${y * cubeWidth}px, ${z * cubeWidth}px)`;
    for(let i = 0; i < newCube.children.length; i++)
    {
        newCube.children[i].style.backgroundColor = cubeColor;
    }
};

function generateCubes()
{
    for(let i = 0; i < cubesCoordinates.length; i++)
    {
        addCube(cubesCoordinates[i].x, cubesCoordinates[i].y, cubesCoordinates[i].z, cubesColors[i]);
    }
}

generateCubes();

function getCookie(name) {
    let cookieValue = null;

    if (document.cookie) {
        const cookies = document.cookie.split(';');

        for (let cookie of cookies) {
            cookie = cookie.trim();

            if (cookie.startsWith(name + '=')) {
                cookieValue = decodeURIComponent(
                    cookie.substring(name.length + 1)
                );
                break;
            }
        }
    }

    return cookieValue;
}

function load_data()
{
    fetch('/upload_data/', {
        method: 'POST',
        headers: {'Content-Type': 'application/json','X-CSRFToken': getCookie('csrftoken')},
        body: JSON.stringify({name: "Krutoy"})
    });
}

load_data();