$(document).ready(function(){


        //console.log( "window W", $( window ).width() );
        //console.log( "window H", $( window ).height() );

        var p = $('#userBox').first();


        $('html').keydown(function(e){
            var position = p.position();


            let windowHeight = $(window).height()
            let onceDetected = false;
            let moveUp = 50;
            let moveLeft = 50;
            let moveRight = 50;
            let moveDown = 50;

            



                if(e.keyCode == 38){
                    console.log("Position Top" + position.top + " | " +windowHeight)
                    if(position.top > 0){
                        if(position.top > 0 && position.top < 49  && onceDetected == false){
                            moveUp = moveUp - position.top
                            console.log( position.top + " - " + $(window).height)
                            onceDetected = true;
                        }
                        console.log("Up")
                        $('#userBox').animate({ top: position.top - moveUp  }, "fast");
                    }
                }
                else if(e.keyCode == 37 ){
                    if(position.left > 0){
                        console.log("Left")
                        $('#userBox').animate({ left: position.left - 50 }, "fast");
                    }
                    }
                else if(e.keyCode == 39){
                    console.log("Right")
                    $('#userBox').animate({ "left": "+=50px" }, "fast");
                }
                else if(e.keyCode == 40 ){
                    console.log("Down")
                    $('#userBox').animate({ top: position.top + 50  }, "fast");
                }
        })

        $(window).resize(function(){
            console.log("Resize Detected")

            let screenWidth = $(window).width();
            let screenHeight = $(window).height();

            let x = 0;
            let y = Math.floor(Math.random() * screenHeight - 100)
            if(y <100){
                y += 100;
            }
            if(y > screenHeight - 100){
                y -= 100;
            }
            $("#userBox").offset({top: y, left: x})

            let positionX = screenWidth - 200;
            let positionY = (screenHeight / 2) - 100  ;
            $("#goalBox").offset({ top: positionY, left: positionX });
        })


})