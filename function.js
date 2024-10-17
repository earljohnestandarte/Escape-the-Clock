$(document).ready(function(){
    const obstacle1 = $('#obstacle1');
    const obstacle2 = $('#obstacle2');
    const obstacle3 = $('#obstacle3');

    let myMaroonBox = $('#maroonBox').last();
    let w = 0;
    let h = 0;
    $(window).resize(function(){
        h = window.innerHeight;
        w = window.innerWidth;
        let x = Math.floor(Math.random() * 90) + 1 +"%";
        let y = Math.floor(Math.random() * 90) + 1 +"%";
        $('#maroonBox').css({
        top: y,
        left: x
        })
    }); 
    $(document).on('keydown', function(e) {
        h = window.innerHeight;
        w = window.innerWidth;
        let offset = myMaroonBox.offset();
        let box = $("#maroonBox"),
            left = 37,
            up = 38,
            right = 39,
            down = 40

        function checkGoal(){
            if(Math.floor(offset.left)>w-110&&Math.floor(offset.left)<w+110){
                if(Math.floor(offset.top)>(h/2)-55 && Math.floor(offset.top)<(h/2)-20){
                    alert("GOALLLL!!!");
                    location.reload();
                }
            }
        }

        if (e.keyCode == left) {
            $('#maroonBox').stop();
            box.animate({left: "-=30"}, "fast");
            checkGoal();
        }
        if (e.keyCode == up) {
            $('#maroonBox').stop();
            box.animate({top: "-=30"}, "fast");
            checkGoal();
        }
        if (e.keyCode == right) {
            $('#maroonBox').stop();
            box.animate({left:"+=30"}, "fast");
            checkGoal();
        }
        if (e.keyCode == down) {
            $('#maroonBox').stop();
            box.animate({top: "+=30"}, "fast");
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
        function randomizer(min, max){
            return Math.floor(Math.random() * (max - min) + min)
        }
        function randomizeSpeed(){
            let speed;
            const randomValue = Math.random(); 
            if (randomValue < 0.5) {
                speed = 1; 
            } else {
                speed = -1;
            }
            return speed; 
        }
        let randomInt = randomizer(40, 85)
        this.element = element;
        this.game = game;
        this.y = Math.floor((Math.random() * randomInt)) + "%";
        this.speed = randomizeSpeed();
        game.add_obstacle(this);
        this.set_interval();
        }

        set_interval() {
        setInterval(function() {
            this.draw();
        }.bind(this), 30); 
        }

        draw() {
        this.element.css({
            top: this.y
        });
        let currentY = parseFloat(this.y); 
        currentY += this.speed; 
        if (currentY > 85 || currentY < 15) {
            this.speed *= -1;  
        }
        this.y = currentY + "%";  
        }
    }

    const game = new Game();
    const myObstacle1 = new Obstacle(game, obstacle1);
    const myObstacle2 = new Obstacle(game, obstacle2);
    const myObstacle3 = new Obstacle(game, obstacle3);

})
