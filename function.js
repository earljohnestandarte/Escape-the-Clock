$(document).ready(function(){
    const obstacle1 = $('#obstacle1');
    const obstacle2 = $('#obstacle2');
    const obstacle3 = $('#obstacle3');

    let myMaroonBox = $('#maroonBox').last();
    let w = 0;
    let h = 0;
    function randomizeBox() {
        let boxHeight = 200; 
        let maxY = window.innerHeight - boxHeight; 
        let y = Math.floor(Math.random() * maxY); 
        $('#maroonBox').css({
            left: 1+"px",
            top: y+"px" 
        });
    }
    $(window).resize(function(){
        h = window.innerHeight;
        w = window.innerWidth;
        randomizeBox();
    }); 
    $(document).on('keydown', function(e) {
        let h = window.innerHeight;
        let w = window.innerWidth;
        let moveAmount = 50;  
        let box = $("#maroonBox"); 
        let left = 37, 
            up = 38, 
            right = 39, 
            down = 40; 

        function checkGoal() {
            let offset = box.offset();  
            let boxWidth = 200;
            let boxHeight = 200;
        
            if (Math.floor(offset.left) > w - boxWidth - 50 && Math.floor(offset.left) < w - 50){
                if (Math.floor(offset.top) > (h/2) - (boxHeight/2) - 50 && Math.floor(offset.top) < (h/2) + (boxHeight/2) + 50){
                    randomizeBox();
                }
            }
        }
        function accelerate() {
            if (e.shiftKey) { 
                moveAmount += 100;
            }
        }
    
        if (e.keyCode==left) {
            accelerate();  
            box.stop().animate({left:"-="+moveAmount},"fast");  
            checkGoal();
        }
        if (e.keyCode==up) {
            accelerate();
            box.stop().animate({top:"-="+moveAmount},"fast");  
            checkGoal();
        }
        if (e.keyCode==right) {
            accelerate();
            box.stop().animate({left:"+="+moveAmount},"fast"); 
            checkGoal();
        }
        if (e.keyCode==down) {
            accelerate();
            box.stop().animate({top:"+="+moveAmount },"fast");  
            checkGoal();
        }
    });
        // diri gasugod game loop code nga akoa kinawat (para sa obstacles ni)
    class Game {
        constructor() {
            this.element = $('<div class="game"></div>');
            $('body').append(this.element);
        }
        
        add_obstacle(obstacle) {
            this.element.append(obstacle.element);
        }
    }
    
    class Obstacle {
        constructor(game, element) {
            this.element = element; 
            this.game = game; 
            
            this.y = this.randomizeY(); 
            this.speed = this.randomizeSpeed(); 
            game.add_obstacle(this); 
            this.set_interval(); 
        }
        randomizeY() {
            const randomInt = Math.floor(Math.random()*(85-15))+15; 
            return (randomInt*window.innerHeight/100); 
        }
        randomizeSpeed() {
            let speed;
            const randomValue = Math.random();
            if (randomValue<0.5) {
                speed = 25;
            } else {
                speed = -25;
            }
            return speed; 
        }
        set_interval() {
            setInterval(() => {
                this.draw();
            }, 20); 
        }
        draw() {
            this.element.css({
                top: this.y + "px"
            });
            let currentY = parseFloat(this.y);
            currentY += this.speed;
            if (currentY > window.innerHeight*0.85||currentY<window.innerHeight*0.15) {
                this.speed *= -1; 
            }
            this.y = currentY;
        }
    }
    const game = new Game();
    
    const myObstacle1 = new Obstacle(game, obstacle1);
    const myObstacle2 = new Obstacle(game, obstacle2);
    const myObstacle3 = new Obstacle(game, obstacle3);
    

})
