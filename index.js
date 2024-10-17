$(document).ready(function(){
  let myMaroonBox = $('#maroonBox').last();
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
    })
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
            down = 40
    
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
    
        function checkGoal(){
            if(Math.floor(offset.left)>w-200&&Math.floor(offset.left)<w+200){
                if(Math.floor(offset.top)>(h/2)-55 && Math.floor(offset.top)<(h/2)-20){
                    alert("GOALLLL!!!");
                    location.reload();
                }
            }
        }
        checkGoal();
        
        console.log(Math.round(offset.top));
        console.log(h); 
        });   
  }

  

    $('#closeModal').click(function() {
        $('#introductionLabel').fadeOut();
        gameFunction();
    });

})
