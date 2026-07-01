var ciudad = document.getElementById("ciudad");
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
        .then (function(data){
            if(!data.results || data.results.length === 0){
                mensaje.textContent = "No se encontró la ciudad";
                return;
            }
            var latitud = data.results[0].latitude;
            var longitud = data.results[0].longitude;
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
    var tarjeta = document.createElement("div");
    tarjeta.className = "clima";
    var temp = document.createElement("h3");
    temp.textContent = "Temperatura:  " + clima.current_weather.temperature + "°C";
    var viento = document.createElement("p");
    viento.textContent = "Viento: " + clima.current_weather.windspeed + " km/h";
    var codigo = document.createElement("p");
    codigo.textContent = "Código clima: " + clima.current_weather.weathercode;
    tarjeta.appendChild(temp);
    tarjeta.appendChild(viento);
    tarjeta.appendChild(codigo);
    resultados.appendChild(tarjeta);
}
