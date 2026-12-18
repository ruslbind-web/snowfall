const seconds = 2;

setInterval(spawnSnowFlake, seconds * 150);

function spawnSnowFlake() {

    let snowflake = document.createElement('span');
    snowflake.innerText = "εつ";

    snowflake.style.left = Math.random() * window.innerWidth + 'px';

    snowflakesContainer.appendChild(snowflake);

    setTimeout(() => snowflake.remove(), 3000 )

}
