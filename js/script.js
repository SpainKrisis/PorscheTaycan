let cocheActivo = "Berlina";


function cambiarCoche(modelo){
    const info = Taycan[modelo];

    cocheActivo = modelo;

    document.getElementById("cocheLateral").src = info.imgLateral;
    document.getElementById("cocheFrontal").src = info.imgFrontal;
    document.getElementById("precio").textContent = info.precio;
    document.getElementById("datosElectricos").textContent = info.datosElectricos;
    document.getElementById("aceleracion").textContent = info.aceleracion;
    document.getElementById("potencia").textContent = info.potencia;
    document.getElementById("velocidad").textContent = info.velocidad;
}


const Taycan = {
    Berlina: {
        imgLateral: "./cars/models/taycan-berlina.avif",
        imgFrontal: "./cars/front/frente-taycan-berlina.avif",
        precio: "Desde EUR 106.252,00 PVP Recomendado",
        datosElectricos:"Consumo eléctrico combinado - WLTP* (intervalo modelo): 19,4 – 16,7 kWh/100 km, Consumo eléctrico bajo - WLTP* (intervalo modelo): 16,6 – 14,4 kWh/100 km, Consumo eléctrico medio - WLTP* (intervalo modelo): 16,6 – 13,8 kWh/100 km, Consumo eléctrico alto - WLTP* (intervalo modelo): 17,6 – 14,2 kWh/100 km, Consumo eléctrico muy alto - WLTP* (intervalo modelo): 22,8 – 18,2 kWh/100 km, Autonomía eléctrica en ciudad - WLTP* (intervalo modelo): 593 – 824 km, Autonomía eléctrica combinado - WLTP* (intervalo modelo): 521 – 680 km, Emisiones CO2 combinado (Gasolina y BEV)/ combinado ponderado (PHEV) - WLTP* (intervalo modelo): 0 – 0 g/km",
        aceleracion:"4,8s",
        potencia:"300 kW / 408 CV",
        velocidad:"230 Km/H"
    },

    Sport: {
        imgLateral: "./cars/models/taycan-sport.avif",
        imgFrontal: "./cars/front/frente-taycan-sport.avif",
        precio: "Desde EUR 107.539,00 PVP Recomendado",
        datosElectricos: "Consumo eléctrico combinado - WLTP* (intervalo modelo): 20,2 – 17,5 kWh/100 km, Consumo eléctrico bajo - WLTP* (intervalo modelo): 16,9 – 14,6 kWh/100 km, Consumo eléctrico medio - WLTP* (intervalo modelo): 17,0 – 14,1 kWh/100 km, Consumo eléctrico alto - WLTP* (intervalo modelo): 18,3 – 14,8 kWh/100 km, Consumo eléctrico muy alto - WLTP* (intervalo modelo): 24,2 – 19,5 kWh/100 km, Autonomía eléctrica en ciudad - WLTP* (intervalo modelo): 579 – 811 km, Autonomía eléctrica combinado - WLTP* (intervalo modelo): 496 – 652 km, Emisiones CO2 combinado (Gasolina y BEV)/ combinado ponderado (PHEV) - WLTP* (intervalo modelo): 0 – 0 g/km",
        aceleracion:"4,8s",
        potencia:"300 kW / 408 CV",
        velocidad:"230 Km/H"
    },

    Cross: {
        imgLateral: "./cars/models/taycan-cross.avif",
        imgFrontal: "./cars/front/frente-taycan-cross.avif",
        precio: "Desde EUR 119.013,00 PVP Recomendado",
        datosElectricos:"Consumo eléctrico combinado - WLTP* (intervalo modelo): 21,4 – 18,7 kWh/100 km, Consumo eléctrico bajo - WLTP* (intervalo modelo): 18,8 – 16,7 kWh/100 km, Consumo eléctrico medio - WLTP* (intervalo modelo): 18,4 – 16,1 kWh/100 km, Consumo eléctrico alto - WLTP* (intervalo modelo): 19,6 – 17,1 kWh/100 km, Consumo eléctrico muy alto - WLTP* (intervalo modelo): 25,8 – 22,5 kWh/100 km, Autonomía eléctrica en ciudad - WLTP* (intervalo modelo): 611 – 696 km, Autonomía eléctrica combinado - WLTP* (intervalo modelo): 532 – 614 km, Emisiones CO2 combinado (Gasolina y BEV)/ combinado ponderado (PHEV) - WLTP* (intervalo modelo): 0 – 0 g/km",
        aceleracion:"4,7s",
        potencia:"320 kW / 435 CV",
        velocidad:"220 Km/H",
    }
}

    document.querySelectorAll(".model__selector").forEach(boton => {
        boton.classList.toggle(
            "active",
            boton.dataset.model === modelo
        );
    });