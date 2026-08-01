const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const scoreText = document.getElementById("score");

const box = 20;

let snake = [
    {x:200,y:200}
];

let direction = "RIGHT";

let food = {
    x: Math.floor(Math.random()*20)*box,
    y: Math.floor(Math.random()*20)*box
};

let score = 0;

document.addEventListener("keydown",changeDirection);

function changeDirection(event){

    if(event.key=="ArrowLeft" && direction!="RIGHT")
        direction="LEFT";

    if(event.key=="ArrowUp" && direction!="DOWN")
        direction="UP";

    if(event.key=="ArrowRight" && direction!="LEFT")
        direction="RIGHT";

    if(event.key=="ArrowDown" && direction!="UP")
        direction="DOWN";

}

function draw(){

    ctx.fillStyle="black";
    ctx.fillRect(0,0,400,400);

    // Dibujar comida

    ctx.fillStyle="red";
    ctx.beginPath();
    ctx.arc(food.x+10,food.y+10,8,0,Math.PI*2);
    ctx.fill();

    // Dibujar serpiente

    for(let i=0;i<snake.length;i++){

        ctx.fillStyle = i==0 ? "lime" : "green";

        ctx.fillRect(snake[i].x,snake[i].y,box,box);

        ctx.strokeStyle="black";
        ctx.strokeRect(snake[i].x,snake[i].y,box,box);

    }

    let headX=snake[0].x;
    let headY=snake[0].y;

    if(direction=="LEFT")
        headX-=box;

    if(direction=="UP")
        headY-=box;

    if(direction=="RIGHT")
        headX+=box;

    if(direction=="DOWN")
        headY+=box;

    // Comer comida

    if(headX==food.x && headY==food.y){

        score++;
        scoreText.innerHTML=score;

        food={
            x:Math.floor(Math.random()*20)*box,
            y:Math.floor(Math.random()*20)*box
        };

    }else{

        snake.pop();

    }

    const newHead={
        x:headX,
        y:headY
    };

    // Colisión paredes

    if(headX<0 || headY<0 || headX>=400 || headY>=400){

        clearInterval(game);

        alert("Game Over\n\nPuntaje: "+score);

        return;

    }

    // Colisión cuerpo

    for(let i=0;i<snake.length;i++){

        if(headX==snake[i].x && headY==snake[i].y){

            clearInterval(game);

            alert("Game Over\n\nPuntaje: "+score);

            return;

        }

    }

    snake.unshift(newHead);

}

let game=setInterval(draw,120);

function restartGame(){

    clearInterval(game);

    snake=[
        {x:200,y:200}
    ];

    direction="RIGHT";

    score=0;

    scoreText.innerHTML=0;

    food={
        x:Math.floor(Math.random()*20)*box,
        y:Math.floor(Math.random()*20)*box
    };

    game=setInterval(draw,120);

}