
function cardall(callback) {
       $.ajax({
        url: "http://localhost:3001/cardall",
        type: "GET",
        contentType: "application/json", // importante para JSON
        data: JSON.stringify({}),
        success: function(respuesta) {
            console.log(respuesta)
             $.each(respuesta, function(index, data) {
                const card = $(`
                      <div class="card mb-3" style="max-width: 540px;">
                        <div class="row g-0">
                        <div class="col-md-4">
                            <img src="img/tarjetas-RFID-5.jpg" class="img-fluid rounded-start" alt="...">
                        </div>
                        <div class="col-md-8">
                            <div class="card-body">
                            <h5 class="card-title">Card identificacion</h5>
                            <h3 class="card-text">${data.card}</h3>
                            <button type="button" class="btn btn-primary idcard">activar</button>
                            </div>
                        </div>
                       </div>
                        `);
                $(".dtos").append(card);
            });
            callback();
        },
        error: function(err) {
            console.log(err)
        }
        });
}




function Userall(callback) {
       $.ajax({
        url: "http://localhost:3001/userall",
        type: "GET",
        contentType: "application/json", // importante para JSON
        data: JSON.stringify({}),
        success: function(respuesta) {
            console.log(respuesta)
             $.each(respuesta, function(index, data) {
                const card = $(`  
                    <div class="card" style="width: 18rem; margin-bottom: 5%;">
                        <img src="img/user.jpg" class="card-img-top" alt="...">
                            <div class="card-body">
                            <h2 class="card-title">${data.name}</h2>
                            </div>
                        <ul class="list-group list-group-flush">
                            <li class="list-group-item"><h2>idcard</h2><h5>${data.card}</h5></li>
                            <li class="list-group-item"><h2>autorized</h2><h5>${data.autorized}</h5></li>
                        </ul>
                        <div class="card-body">
                            <button type="button" class="btn btn-primary update">update</button>
                            <select class="form-select userSel">
                                <option selected>baimena</option>
                                    <option value="1" data-auto = "true" >true</option>
                                    <option value="2" data-auto = "false">false</option>
                            </select>
                        </div>
                    </div>
                `);
                $(".dtos").append(card);
            });
            callback();
        },
        error: function(err) {
            console.log(err)
        }
        });
}



$(document).ready(function() {
    cardall(function() {
        $(".idcard").click(function() {
            let card = $(this).closest(".card").find("h3").text();
             console.log(card);
             localStorage.setItem("idcard",card)
             window.location.href = "user.html";
        });
    });

    $(".tarjetas").click(function(){
       $(".dtos").html("")
       cardall(function() {
         $(".idcard").click(function() {
            let card = $(this).closest(".card").find("h3").text();
             console.log(card);
             localStorage.setItem("idcard",card)
             window.location.href = "user.html";
         });
       }); 
    })

    $(".usuarios").click(function(){
       $(".dtos").html("")
       Userall(function() {
         console.log("users")
       }); 
    })

});