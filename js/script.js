let ciudad = document.getElementById("ciudad");
var btnClima = document.getElementById("btnClima");
var mensaje = document.getElementById("mensaje");
var resultados = document.getElementById("resultados");

var URL = "https://geocoding-api.open-meteo.com/v1/";

var URL_2 = "https://api.open-meteo.com/v1/"

function obtenerClima(url2){

    fetch(url2)
    .then(function(respuesta){
        if(respuesta.ok === false){
                mensaje.textContent = "No se encontró la ciudad";
        }
        return respuesta.json();
    })
    .then(function(resultados){
        mensaje.textContent = "";
        mostrarClima(resultados);
    })
    .catch(function(error){
            mensaje.textContent = "Error: " + error.message;
    });
}

function obtenerLat(url1){
    mensaje.textContent = "Cargando...";
    resultados.innerHTML ="";

    fetch(url1)
        .then (function(respuesta){
            if(respuesta.ok === false){
                mensaje.textContent = "No se encontró la ciudad";
            }
            console.log(respuesta)
            return respuesta.json();
        })
        .then (function(resultados){
            var latitud = resultados.latitude;
            var longitud = resultados.longitude;
            var url2 = URL_2 + "forecast?latitude=" + latitud + "&longitude=" + longitud + "&current_weather=true";
            obtenerClima(url2);
        })
        .catch(function(error){
            mensaje.textContent = "Error: " + error.message;
        }); 
    
}


btnClima.addEventListener("click", function(){    
    var url1 = URL + "search?name="+ ciudad.value.trim() +"&count=1";  
    obtenerLat(url1);
});

function mostrarClima(clima){
    var tajeta = className("resultados");

    var info = createElementById("h3");
    info.textContent = clima.current_weather.temperature + " - " + clima.current_weather.windspeed + " - " + clima.current_weather.weathercode;

    tarjeta = appendChild(info);
    resultados = appendChild(tarjeta);
}
