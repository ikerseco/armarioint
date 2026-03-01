$(document).ready(function() {
   let card = localStorage.getItem("idcard");
   $("#staticTextInput").val(card);
   let autorize = null
   $(".selecti").change(function() {
        let auto = $(this).find("option:selected").data("auto");
        autorize = auto
    });

    $(".userlog").click(function(){
        let name = $(".name").val()
        console.log("bai")
        console.log(autorize)
        console.log(card)
        console.log(name)
       $.ajax({
            url: "http://localhost:3001/user",
            type: "POST",
            contentType: "application/json",
            data: JSON.stringify({  
                card: card,
                name: name,
                autorized: autorize
            }),
            success: function(respuesta) {
                if(respuesta == "esist"){
                    alert("exixte usuario")
                }else{
                    window.location.href = "index.html";
                }
            },
            error: function(err) {
                console.log(err.responseText);
            }
        }); 
    })

    $(".exit").click(function(){
         window.location.href = "index.html";
    })
});