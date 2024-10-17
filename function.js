$(document).ready(function(){

    var pos = $( '.userBox' ).first();
    $('#content').width()

    //key down para arrows 
    //off + event name
    $('html').keypress(function(e){
        //https://api.jquery.com/position/#:~:text=The%20.,position%20relative%20to%20the%20document.
        
        var position = pos.position();

        var widthNi = $('#content').width() - 100;
        var heightNi = $('#content').height() - 50;

        console.log("Width n " + widthNi)
        if(e.keyCode == 119){
            if(position.top > 50){
                console.log("Top")
                $('.userBox').animate({ "top": "-=50px" }, "fast");
            }
            
        }
        else if(e.keyCode == 97){
            if(position.left > 50){
                console.log("Left")
                $('.userBox').animate({ "left": "-=50px" }, "fast");
            }
        }
        else if(e.keyCode == 100){
            if(position.left < widthNi){
                console.log("right")
                $('.userBox').animate({ "left": "+=50px" }, "fast");
            }
        }
        else if(e.keyCode == 115){
            if(position.top < heightNi){
                console.log("down")
                $('.userBox').animate({ "top": "+=50px" }, "fast");
            }
            
        }
        console.log("Horizontal " + position.left + "| Vertical " + position.top)
        
    })

    //https://stackoverflow.com/questions/15585698/jquery-get-width-dynamically-as-browser-width-resizes
    $(window).resize(function() {
        $("#content").each(function(i,item){
            item = $(item);

            screenWidth = item.width();
            screenHeight = item.height();

            console.log(screenWidth + " - " + screenHeight)

            //Sir Val Screen Share
            let x = Math.floor(Math.random() * screenWidth)
            let y = Math.floor(Math.random() * screenHeight)
            $(".userBox").offset({top: y, left: x})

            let positionX = screenWidth - 150;
            let positionY = (screenHeight / 2) - 75  ;
            $(".goalBox").offset({ top: positionY, left: positionX });
        });
    });


})