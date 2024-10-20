$(document).ready(function(){
    const bgsound = new Audio('cool-hip-hop-loop-251857.mp3');
    bgsound.loop = true;
    const gameoversound = new Audio('negative_beeps-6008.mp3')
    const warning = new Audio('time-passing-sound-effect-fast-clock-108403.mp3');
    const goalsound = new Audio('goal.mp3');
    const hitsound = new Audio('metal-hit-25-193291.mp3')
    const lvlupsound = new Audio('game-start-6104.mp3');
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');
    let timer;
    let sec;
    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;
    let animationFrameId;
    let gameOver = false;
    let pause = false;
    let currentTopscore = localStorage.getItem('highestScore');
    let displayHighest = document.getElementById('Highest-Score');
    const player = {
        x: 50,
        y: h / 2 - 50,
        width: 100,
        height: 100,
        color: 'yellow',
        speed: 5,
        acceleration: 10,
        dx: 0,
        dy: 0
    };

    const goal = {
        x: w - 200,
        y: h / 2 - 100,
        width: 200,
        height: 200,
        color: 'green'
    };

    const obstacles = [
        { x: w * 0.25, y: h / 2, width: 50, height: 200, color: 'azure', speed: 5, direction: 1 },
        { x: w * 0.5, y: h / 2, width: 50, height: 200, color: 'azure', speed: 6, direction: -1 },
        { x: w * 0.75, y: h / 2, width: 50, height: 200, color: 'azure', speed: 7, direction: 1 }
    ];

    let scoreboard = document.getElementById('score');
    let timeDisplay = document.getElementById('time');
    let score = 0;
    let isAccelerating = false;

    function showStart(){
        $('#introductionLabel').css({display: "flex"});
        $('#scoreboard').hide();
        $('#gameCanvas').hide();
        $('#closeModal').on('click', function(){
            $('#introductionLabel').hide("slow")
            $('#gameCanvas').show();
            $('#scoreboard').show();
            lvlupsound.play();
            startTime();
            playloopsound();
        })

    }
    function showGameOver(){
        stoploopsound();
        pause=true;
        gameoversound.play();
        $('#introductionLabel').css({display: "flex"});
        $('#scoreboard').hide();
        $('#gameCanvas').hide();
        
        if(score != 0){
            $('#label').text("GAME OVER!\nYour score is "+score+"!")
            
        }
            
        

        $('#closeModal').on('click', function(){
            $('#introductionLabel').hide("slow")
            $('#gameCanvas').show();
            $('#scoreboard').show();
            lvlupsound.play();
            pause=false;
            
            
        })

    }

    function drawRect(obj) {
        ctx.fillStyle = obj.color;
        ctx.fillRect(obj.x, obj.y, obj.width, obj.height);
    }

    function checkCollision(player, obstacle) {
        return (
            player.x < obstacle.x + obstacle.width &&
            player.x + player.width > obstacle.x &&
            player.y < obstacle.y + obstacle.height &&
            player.y + player.height > obstacle.y
        );
    }

    function checkGoal() {
        if (
            player.x + player.width > goal.x &&
            player.x < goal.x + goal.width &&
            player.y + player.height > goal.y &&
            player.y < goal.y + goal.height
        ) {
            score++;
            scoreboard.style.color = "blue";
            goalsound.play();
            sec=sec+2;
            timeDisplay.textContent ="+2";
            timeDisplay.style.color = "green";
            console.log('time: '+sec)
            player.speed+=0.5;
            player.acceleration+=0.5;
            console.log("playerspeed: "+player.speed)
            console.log("playeracceleration: "+player.acceleration)

            if(score>currentTopscore){
                highestScore(score);
                lvlupsound.play();
                currentTopscore = localStorage.getItem('highestScore');
                displayHighest.style.color= "red";
                displayHighest.textContent ="Highest-Score: " +currentTopscore;
            }
            scoreboard.textContent = "Score: " + score;
            

            obstacles.forEach(obstacle => {
                obstacle.speed += 2;
            });

            resetPlayer();
        }
    }

    function resetPlayer() {
        player.x = 50;
        player.y = h / 2 - player.height / 2;
    }

    function moveObstacles() {
        obstacles.forEach(obstacle => {
            obstacle.y += obstacle.speed * obstacle.direction;
            if (obstacle.y <= 0 || obstacle.y + obstacle.height >= h) {
                obstacle.direction *= -1;
            }
        });
    }

    function handleInput(e) {
        let movementSpeed = player.speed;
        if (isAccelerating) {
            movementSpeed = player.acceleration;
        }

        if (e.key === 'ArrowUp') player.dy = -movementSpeed;
        if (e.key === 'ArrowDown') player.dy = movementSpeed;
        if (e.key === 'ArrowLeft') player.dx = -movementSpeed;
        if (e.key === 'ArrowRight') player.dx = movementSpeed;
    }

    function stopMovement(e) {
        if (e.key === 'ArrowUp' || e.key === 'ArrowDown') player.dy = 0;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') player.dx = 0;
    }

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Shift') isAccelerating = true;
        handleInput(e);
    });

    document.addEventListener('keyup', function (e) {
        if (e.key === 'Shift') isAccelerating = false;
        stopMovement(e);
    });

    function updatePlayerPosition() {
        player.x += player.dx;
        player.y += player.dy;

        if (player.x < 0) player.x = 0;
        if (player.x + player.width > w) player.x = w - player.width;
        if (player.y < 0) player.y = 0;
        if (player.y + player.height > h) player.y = h - player.height;
    }

    function gameLoop() {
        if (!gameOver) {
            ctx.clearRect(0, 0, w, h);
            drawRect(player);
            drawRect(goal);
            obstacles.forEach(drawRect);

            moveObstacles();
            updatePlayerPosition();
            checkGoal();
            
            
        
            if (player.x < 0) player.x = 0;
            if (player.x + player.width > w) player.x = w - player.width;
            if (player.y < 0) player.y = 0;
            if (player.y + player.height > h) player.y = h - player.height;

            obstacles.forEach(obstacle => {
                if (checkCollision(player, obstacle)) {
                    hitsound.play();
                    hitsound.currentTime =0;
                    resetPlayer();
                }
            });

            animationFrameId = requestAnimationFrame(gameLoop);
        }
    }

    function startTime() {
        sec = 30;
        timeDisplay.textContent = sec + "s";
        clearInterval(timer);
    
        
        timer = setInterval(() => {
            sec--;
            
            timeDisplay.textContent = sec + "s";
            timeDisplay.style.color ="black";
            scoreboard.style.color = 'black';
            console.log(sec);
            if(sec<=5 && sec >0){
                timeDisplay.style.color ="red";
                warning.play();
            }else{
                warning.pause();
                warning.currentTime =0;
            }
            
            if (sec < 0) {
                gameoversound.pause(); 
                gameOver = true; 
                console.log(sec);
                cancelAnimationFrame(animationFrameId); 
                resetGame();
                showGameOver();
                
            }
            if(pause){
                clearInterval(timer);
            }
            
        }, 1000);
        
        
    }
    
    function resetGame() {   
        player.speed = 5;
        player.acceleration = 10;
        clearInterval(timer); 
        cancelAnimationFrame(animationFrameId); 
    
        setTimeout(() => {
            
            score = 0;
            scoreboard.textContent = "Score: " + score;
            sec = 20; 
            timeDisplay.textContent = sec + "s"; 

            
            
            
            
            obstacles[0].speed = 5;
            obstacles[1].speed = 6;
            obstacles[2].speed = 7;
            resetPlayer();

            
            gameOver = false; 
            startTime();
            gameLoop(); 
        }, 500); 
    }
    

    function highestScore(s){
        let setscore = s;
        localStorage.setItem('highestScore', setscore);
    }

    
    function playloopsound(){
        bgsound.play();
    }
    
    function stoploopsound(){
        bgsound.pause();
        bgsound.currentTime =0;
    }

    if(currentTopscore==null){
        displayHighest.textContent= "Highest-Score: "+ score;
    }else{
        displayHighest.textContent ="Highest-Score: "+ currentTopscore;
    }
    
    
    gameLoop();
    showStart();

});