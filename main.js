let isHeight100 = false;

$("#btn1").click(function() {
    if (!isHeight100) {
        
        $(".toplist").css("height", "5px");
        $(".toplist li").css(
            "display","none"
        )
    
    } else {
        
    $(".toplist").css("height", "260px"); 
$(".toplist li").css(
            "display","block")

    }
    isHeight100 = !isHeight100;
  

});


function shownave() {
  document.getElementById("nava_getior").classList.add("show");
  
};


$(document).ready(
    shownave()
)


$("#x").click( function (param) {
    $("#nava_getior").hide()
}
    
)


