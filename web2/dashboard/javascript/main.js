$(document).ready(function() {
     $(".login").click(function() {
        const name = $(".name").val();
        const pass = $(".pass").val()
        $.ajax({
        url: "http://localhost:3001/balidation",
        type: "POST",
        contentType: "application/json", // importante para JSON
        data: JSON.stringify({ user : name , pasword: pass}),
        success: function(respuesta) {
            console.log(respuesta)
            if(respuesta == true){
                localStorage.setItem("validation",true)
                window.location.href = "index.html";
            }
        },
        error: function(err) {
            console.log(err)
        }
        });
    });
});