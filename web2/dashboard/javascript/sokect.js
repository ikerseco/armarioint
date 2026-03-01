
function table(callback) {
      const table = $(`
        <table class="table table-dark table-borderless text-center align-middle">
            <thead>
                <tr>
                    <th>Herramienta</th>
                    <th>Estado</th>
                    <th>Usuario</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>herramienta1</td>
                    <td id="estado1" class="fw-bold text-danger">false</td>
                    <td id="usuario3" class="user">none</td>
                </tr>
                <tr>
                    <td>herramienta2</td>
                    <td id="estado2" class="fw-bold text-danger">false</td>
                    <td id="usuario2" class="user">none</td>
                </tr>
                <tr>
                    <td>herramienta3</td>
                    <td id="estado3" class="fw-bold text-danger">false</td>
                    <td id="usuario1" class="user">none</td>
                </tr>
            </tbody>
        </table>
      `)
      $(".dtos").append(table);
      callback()
}


$(document).ready(function() {
    const socket = io("http://localhost:3001");
    $(".armario").click(function(){
        $(".dtos").html("")
         table(function() {
            socket.on("mqtt_data", (msg)=>{
                console.log(msg)
                const objjson = JSON.parse(msg)
                console.log(objjson.name)
                $(".user").text(objjson.name)
                $("#estado1").text(objjson.s1)
                $("#estado2").text(objjson.s2)
                $("#estado3").text(objjson.s3)
            })
        });
    })
})

