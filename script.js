var image=document.getElementsByTagName("img")

/***************** */
var btnLeft=document.getElementById("btn1")
var btnPlay=document.getElementById("btn2")
var btnStop=document.getElementById("btn3")
var btnRight=document.getElementById("btn4")

var interval=null;
var i=0;
function changeImg(){
    image[i++].classList.add("not");
    if(i>=image.length){
        i=0;
   
    }
    image[i].classList.remove("not")    
}

function play(){
   
    interval=setInterval(changeImg,1000);

}

function stop(){
    clearInterval(interval);
    interval=null
}

function moveRight(){
    image[i++].classList.add("not");
    if(i>=image.length){
        i=0;
    }
    image[i].classList.remove("not")    

}


function moveLeft(){
    image[i--].classList.add("not");
    if(i<0) {
        i=3;
    }
        
    image[i].classList.remove("not")   

}



btnPlay.addEventListener("click",play)

btnStop.addEventListener("click",stop)

btnRight.addEventListener("click",moveRight)
btnLeft.addEventListener("click",moveLeft)













