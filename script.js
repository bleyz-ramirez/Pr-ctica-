
$(document).ready(function(){
// Eventos básicos
$("#titulo").hover(function(){
    $(this).css("color","red");
}, function(){
    $(this).css("color","lightgreen");
});

$("#titulo").dblclick(function(){
    $(this).fadeOut().fadeIn();
});


// 1. Evento CLICK visible
$("#cajaClick").click(function(){
    $(this).css({
        "background":"lightgreen",
        "width":"200px",
        "height":"200px"
    }).text("¡Click detectado!");
});

// 2. Evento KEYUP visible
$("#entrada").keyup(function(){
    $("#salida").text($(this).val());
});

// 3. Evento MOUSEMOVE visible
$(document).mousemove(function(e){
    $("#coords").text("X: " + e.pageX + " - Y: " + e.pageY);
});

// Banner animado
let imgs = ["img1.jpg","img2.jpg","img3.jpg"];
let index = 0;

function cambiar(){
    index = (index+1) % imgs.length;
    $("#imgBanner").fadeOut(function(){
        $(this).attr("src",imgs[index]).fadeIn();
    });
}

setInterval(cambiar, 3000);

$("#next").click(cambiar);

$("#prev").click(function(){
    index = (index - 1 + imgs.length) % imgs.length;
    $("#imgBanner").fadeOut(function(){
        $(this).attr("src",imgs[index]).fadeIn();
    });
});

});
