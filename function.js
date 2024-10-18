window.onload = function() {
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');
    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;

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

    let score = 0;
    let isAccelerating = false;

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
            console.log("Goal! Score: " + score);
    
            // Increase obstacle speed after each goal
            obstacles.forEach(obstacle => {
                obstacle.speed += 2; // Increment speed by 2
            });
    
            if (score === 3) {
                alert("You win the game!");
                score = 0;
    
                // Stop player movement
                player.dx = 0;
                player.dy = 0;
                resetPlayer();
                return; // Exit the function after winning
            }
    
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

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Shift') isAccelerating = true;
        handleInput(e);
    });

    document.addEventListener('keyup', function(e) {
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
        ctx.clearRect(0, 0, w, h);

        drawRect(player);
        drawRect(goal);
        obstacles.forEach(drawRect);

        moveObstacles();
        updatePlayerPosition();
        checkGoal();

        obstacles.forEach(obstacle => {
            if (checkCollision(player, obstacle)) {
                console.log("Collision detected!");
                resetPlayer();
            }
        });

        requestAnimationFrame(gameLoop);
    }

    gameLoop();
};
