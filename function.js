$(document).ready(function(){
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

    
    console.log(Math.round(offset.top));
    console.log(h); 
    });   
})
