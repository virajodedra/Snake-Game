// board size
var blockSize = 25;
var rows = 20;
var cols = 20;
var board;
var context;    //drawing object.

//SnaKe head
//basically here the our  snake gone start from [4, 4] you cna choose any  cordinates as per your choice.
var snakeX = blockSize * 4;     
var snakeY = blockSize * 4;

// speed
var velocityX = 0;
var velocityY = 0;

var snakeBody = [];


//food
var foodX;
var foodY;

// score and game over.
var gameOver = false;
var score = 0;


window.onload = function() {
    board = document.getElementById("board");
    board.height = rows * blockSize;
    board.width  = cols * blockSize;

    context = board.getContext("2d");   //useD for the drawing on the board.

    document.getElementById("resetBtn").addEventListener("click", resetBtn);


    placeFood();
    document.addEventListener("keyup", changeDirection);
    setInterval(update, 100);

}

function changeDirection(event) {
    if( event.code == "ArrowUp" && velocityY != 1) {
        velocityX = 0;
        velocityY = -1;
    }
    else if( event.code == "ArrowDown" && velocityY != -1 ) {
        velocityX = 0;
        velocityY = 1;
    }
    else if( event.code == "ArrowRight" && velocityX != -1 ) {
        velocityX = 1;
        velocityY = 0;
    }
    else if( event.code == "ArrowLeft" && velocityX != 1 ){
        velocityX = -1;
        velocityY = 0;
    }
}


function update() {

    if( gameOver ) {
        return;
    }

    context.fillStyle = "black"   //board color (ghostwhite)
    context.fillRect(0, 0, board.width, board.height);
    
    context.fillStyle = "orange"
    context.fillRect(foodX, foodY, blockSize, blockSize);

    if( snakeX == foodX && snakeY == foodY ) {
        snakeBody.push([foodX,foodY]);
        placeFood();
        score += 1;
        updateScore();
    }

    for( let i = snakeBody.length - 1; i > 0; i-- ) {
        snakeBody[i] = snakeBody[i - 1];
    }  
    if( snakeBody.length ) {
        snakeBody[0] = [snakeX, snakeY];
    }

    context.fillStyle = "lime"; //snake color
    snakeX += velocityX * blockSize;
    snakeY += velocityY * blockSize;
    context.fillRect(snakeX, snakeY, blockSize, blockSize);

    for( let i = 0; i < snakeBody.length; i++ ) {
        context.fillRect(snakeBody[i][0], snakeBody[i][1], blockSize, blockSize);
    }

    //game over settings
    if( snakeX < 0 || snakeX >= cols * blockSize || snakeY < 0 || snakeY >= rows * blockSize ) {
        // return alert( " Game Over ! ! " );
        gameOver = true;
        alert( "Game Over ! ! " )
    }
    // bump into own snake's body 
    for( let i = 0; i < snakeBody.length; i++ ) {
        if( snakeX == snakeBody[i][0] && snakeY == snakeBody[i][1] ) {
            gameOver = true;
            alert(" Game Over ! ! ")
        }
    }
}

function updateScore() {
    document.getElementById('score').innerText = "Score : " +score;
}

function resetBtn() {
    snakeX = 4 * blockSize;
    snakeY = 4 * blockSize;

    velocityX = 0;
    velocityY = 0;

    snakeBody = [];
    score = 0;
    gameOver = false;

    placeFood();
    updateScore();
}

function placeFood() {
    foodX = Math.floor( Math.random() * cols ) * blockSize;
    foodY = Math.floor( Math.random() * rows ) * blockSize;
}