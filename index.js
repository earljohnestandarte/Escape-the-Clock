$(document).ready(function(){
  let myMaroonBox = $('#maroonBox').last();
  let myplayer2Box = $('#player2').last();
  let w = 0;
  let h = 0;

  $('#introductionLabel').fadeIn();
  
  $(window).resize(function(){
    h = window.innerHeight;
    w = window.innerWidth;
    let x = Math.floor(Math.random() * 90) + 1 +"%";
    let y = Math.floor(Math.random() * 90) + 1 +"%";
    $('#maroonBox').css({
      top: y,
      left: x
    });

    $('#player2').css({
        top: y,
        left: x

    });

  }); 

   
  function gameFunction(){
    $(document).on('keydown', function(e) {
    
        var divWidth = $('#body-div').width();  
        var divHeight = $('#body-div').height(); 
        h = window.innerHeight;
        w = window.innerWidth;
        
        let offset = myMaroonBox.offset();
        let box = $("#maroonBox"),
            left = 37,
            up = 38,
            right = 39,
            down = 40;

        let player2offset = myplayer2Box.offset();  // player 2 ni suhidon lng nko imo function kung knsa n gahimo ani -ryle
        let boxP2 = $('#player2'),
            left2 = 65,
            up2 = 87,
            right2 = 68,
            down2 = 83;  
    
            var pos = $('#maroonBox').first();
            var position = pos.position();
    
        if (e.keyCode == left) {
            
            if(position.left > 45){
                $('#maroonBox').stop();
                box.animate({left: "-=50"}, "fast");
            }
        }
        else if (e.keyCode == up) {
            if(position.top < 147){
                
            }
            else{
                $('#maroonBox').stop();
                box.animate({top: "-=50"}, "fast");
            }
            
        }
        else if (e.keyCode == right) {
            if(position.left < divWidth - 150){
                $('#maroonBox').stop();
                box.animate({left:"+=50"}, "fast");
                
            }
            
        }
        else if (e.keyCode == down) {
            if(position.top < divHeight -50){
                $('#maroonBox').stop();
                box.animate({top: "+=50"}, "fast");
            }
            
        }



        let posP2 = $('#player2').first();
        let positionP2 = posP2.position();

        if(e.keyCode == left2){
            if(positionP2.left>45){
                $('#player2').stop();
                boxP2.animate({left: "-=50"}, "fast");
            }
        } else if(e.keyCode == up2){
            if(positionP2.top > 0){
                $('#player2').stop();
                boxP2.animate({top: "-=50"}, "fast");
            }
        } else if(e.keyCode == right2){
            if(positionP2.left <divWidth -159){
                $('#player2').stop();
                boxP2.animate({left: "+=50"}, "fast");
            }
        } else if (e.keyCode == down2){
            if(positionP2.top < divHeight - 50){
                $('#player2').stop();
                boxP2.animate({top: "+=50"}, "fast");
            }
        }



    
        function checkGoal(){
            let offsetP1 = myMaroonBox.offset();
            let offsetP2 = myplayer2Box.offset();

            let greenBox = $("#greenBox");
            let goalOffset = greenBox.offset();
            let goalWidth = greenBox.width();
            let goalHeight = greenBox.height();

            let goalLeft = goalOffset.left;
            let goalRight = goalOffset.left + goalWidth;
            let goalTop = goalOffset.top;
            let goalBottom = goalOffset.top + goalHeight;


            if (
                offsetP1.left > goalLeft &&
                offsetP1.left + myMaroonBox.width() < goalRight &&
                offsetP1.top > goalTop &&
                offsetP1.top + myMaroonBox.height() < goalBottom
            ) {
                alert("Player 1 GOAL!!!");
                location.reload();  
            }
        
            
            if (
                offsetP2.left > goalLeft &&
                offsetP2.left + myplayer2Box.width() < goalRight &&
                offsetP2.top > goalTop &&
                offsetP2.top + myplayer2Box.height() < goalBottom
            ) {
                alert("Player 2 GOAL!!!");
                location.reload();  
            }

        }
        checkGoal();
        
        console.log(Math.round(offset.top));
        console.log(h); 
        });   
  }

  

    $('#closeModal').click(function() {
        $('#introductionLabel').fadeOut();
        setInitialPositions();
        gameFunction();
    });

    function setInitialPositions() {
        // Set Player 1 (maroonBox) starting at the left
        $('#maroonBox').css({
          top: '50%',   // Vertical center
          left: '5%'    // Left side, adjust as needed
        });
    
        // Set Player 2 (player2) starting at the left, slightly below Player 1
        $('#player2').css({
          top: '60%',   // Slightly below Player 1
          left: '5%'    // Left side, same as Player 1
        });
      }

})
