const filosofos = [
    {
        nombre: "Platón",
        imagen: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Plato_Pio-Clemetino_Inv305.jpg/1200px-Plato_Pio-Clemetino_Inv305.jpg",
        pais: { nombre: "Grecia", bandera: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Flag_of_Greece.svg/640px-Flag_of_Greece.svg.png" },
        corriente: "Idealismo",
        arma: "Dialéctica",
        habilidades: [
            { habilidad: "Sabiduría", nivel: 4 },
            { habilidad: "Oratoria", nivel: 4 },
            { habilidad: "Lógica", nivel: 3 },
            { habilidad: "Innovación", nivel: 4 }
        ]
    },
    {
        nombre: "Aristóteles",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdXUwy_fFGOJ2vwOMpwtJPyXc9HVb06HSRsbembn7IPKq6D1YitIra2WFM4Gu2rm6yHRs&usqp=CAU",
        pais: { nombre: "Grecia", bandera: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Flag_of_Greece.svg/640px-Flag_of_Greece.svg.png" },
        corriente: "Naturalismo",
        arma: "Lógica",
        habilidades: [
            { habilidad: "Sabiduría", nivel: 4 },
            { habilidad: "Oratoria", nivel: 3 },
            { habilidad: "Lógica", nivel: 4 },
            { habilidad: "Innovación", nivel: 3 }
        ]
    },
    {
        nombre: "Descartes",
        imagen: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Frans_Hals_-_Portret_van_Ren%C3%A9_Descartes.jpg/800px-Frans_Hals_-_Portret_van_Ren%C3%A9_Descartes.jpg",
        pais: { nombre: "Francia", bandera: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Flag_of_France.svg/1280px-Flag_of_France.svg.png" },
        corriente: "Racionalismo",
        arma: "Meditación",
        habilidades: [
            { habilidad: "Sabiduría", nivel: 3 },
            { habilidad: "Oratoria", nivel: 3 },
            { habilidad: "Lógica", nivel: 2 },
            { habilidad: "Innovación", nivel: 3 }
        ]
    },
    {
        nombre: "Kant",
        imagen: "https://i.pinimg.com/736x/20/89/7f/20897f915acb5124893a278c395382ed.jpg",
        pais: { nombre: "Alemania", bandera: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Flag_of_Germany.svg/255px-Flag_of_Germany.svg.png" },
        corriente: "Trascendentalismo",
        arma: "Crítica",
        habilidades: [
            { habilidad: "Sabiduría", nivel: 3 },
            { habilidad: "Oratoria", nivel: 2 },
            { habilidad: "Lógica", nivel: 3 },
            { habilidad: "Innovación", nivel: 3 }
        ]
    },
    {
        nombre: "Hume",
        imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiFZYg2MiOQSXbkBvFP-T3vW9pnhLW5qDioA&s",
        pais: { nombre: "Escocia", bandera: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Flag_of_Scotland.svg/640px-Flag_of_Scotland.svg.png" },
        corriente: "Empirismo",
        arma: "Escepticismo",
        habilidades: [
            { habilidad: "Sabiduría", nivel: 3 },
            { habilidad: "Oratoria", nivel: 3 },
            { habilidad: "Lógica", nivel: 3 },
            { habilidad: "Innovación", nivel: 3 }
        ]
    },
    {
        nombre: "Arendt",
        imagen: "https://efeminista.com/wp-content/uploads/2021/09/Arendt-Hannah-1-e1576158475623.jpg",
        pais: { nombre: "Alemania", bandera: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Flag_of_Germany.svg/255px-Flag_of_Germany.svg.png" },
        corriente: "Fenomenología",
        arma: "Parresía",
        habilidades: [
            { habilidad: "Sabiduría", nivel: 3 },
            { habilidad: "Oratoria", nivel: 2 },
            { habilidad: "Lógica", nivel: 2 },
            { habilidad: "Innovación", nivel: 3 }
        ]
    }
];

window.onload = () => {
    // Cargar tarjetas al iniciar la página
    cargarTarjetas();

    // Crear handlers para los botones de control
    document.querySelector('.create-btn').addEventListener('click', crearNuevaTarjeta);

    document.querySelector('.sort-btn:nth-of-type(1)').addEventListener('click', ordenarNombreAZ);
    document.querySelector('.sort-btn:nth-of-type(2)').addEventListener('click', ordenarNombreZA);

    document.querySelector('.save-btn').addEventListener('click', guardarTarjetas);
    document.querySelector('.load-btn').addEventListener('click', cargarTarjetas);
};

function crearTarjetas(filosofosArray) {
    const contenedor = document.querySelector('.cards-container');
    filosofosArray.forEach(filosofo => {
        let tarjeta = document.createElement('div');
        tarjeta.classList.add('card');

        // Imagen principal
        let imagen = document.createElement('img');
        imagen.src = filosofo.imagen;
        imagen.alt = `Foto de ${filosofo.nombre}`;
        imagen.classList.add('photo');
        tarjeta.appendChild(imagen);

        // Caja de información
        let info = document.createElement('div');
        info.classList.add('card-info');
        tarjeta.appendChild(info);

        // Nombre
        let nombre = document.createElement('h3');
        nombre.textContent = filosofo.nombre;
        nombre.classList.add('nombre');
        info.appendChild(nombre);

        // Fila de información
        let infoRow = document.createElement('div');
        infoRow.classList.add('info-row');

        // País
        let infoPais = document.createElement('div');
        infoPais.classList.add('info-pais');
        let bandera = document.createElement('img');
        bandera.src = filosofo.pais.bandera;
        bandera.alt = `Bandera de ${filosofo.pais.nombre}`;
        bandera.style.width = "30px"; // tamaño fijo
        bandera.style.height = "20px"; // tamaño fijo
        bandera.style.objectFit = "cover";
        let paisNombre = document.createElement('span');
        paisNombre.classList.add('pais');
        paisNombre.textContent = ` ${filosofo.pais.nombre}`;
        infoPais.appendChild(bandera);
        infoPais.appendChild(paisNombre);

        // Corriente filosófica
        let infoCorriente = document.createElement('div');
        infoCorriente.classList.add('info-corriente');
        infoCorriente.innerHTML = `<span>Corriente: </span><span class="corriente">${filosofo.corriente}</span>`;

        // Arma principal
        let infoArma = document.createElement('div');
        infoArma.classList.add('info-arma');
        infoArma.innerHTML = `<span>Arma: </span><span class="arma">${filosofo.arma}</span>`;

        // Añadir a filaInfo
        infoRow.appendChild(infoPais);
        infoRow.appendChild(infoCorriente);
        infoRow.appendChild(infoArma);
        info.appendChild(infoRow);

        // Habilidades
        let habilidadesDiv = document.createElement('div');
        habilidadesDiv.classList.add('skills');
        filosofo.habilidades.forEach(h => {
            let skillDiv = document.createElement('div');
            skillDiv.classList.add('skill');
            skillDiv.innerHTML = `
                <img src="https://via.placeholder.com/16" alt="Icono de ${h.habilidad}">
                <span class="skill-name">${h.habilidad}</span>
                <div class="skill-bar">
                    <div class="level" style="width:${h.nivel*25}%"></div>
                </div>
            `;
            habilidadesDiv.appendChild(skillDiv);
        });
        info.appendChild(habilidadesDiv);

        // Botón eliminar
        let botonEliminar = document.createElement('div');
        botonEliminar.innerHTML = '&#x2716;';
        botonEliminar.classList.add('botonEliminar');
        botonEliminar.addEventListener('click', eliminarTarjeta);
        tarjeta.appendChild(botonEliminar);

        contenedor.appendChild(tarjeta);
    });
}

function eliminarTarjeta() {
    this.parentElement.remove();
}

function crearNuevaTarjeta(e) {
    e.preventDefault();
    const nuevoFilosofo = {
        nombre: document.querySelector('.create-card-form .nombre').value,
        imagen: document.querySelector('.create-card-form .foto').value,
        pais: {
            nombre: document.querySelector('.create-card-form .pais').value,
            bandera: document.querySelector('.create-card-form .bandera').value
        },
        corriente: document.querySelector('.create-card-form .corriente').value,
        arma: document.querySelector('.create-card-form .arma').value,
        habilidades: Array.from(document.querySelectorAll('.create-card-form .skills')).map((input,i) => {
            const nombresHabilidades = ["Sabiduría","Oratoria","Lógica","Innovación"];
            return { habilidad: nombresHabilidades[i], nivel: parseInt(input.value) };
        })
    };
    crearTarjetas([nuevoFilosofo]);
    document.querySelector('.create-card-form form').reset();
}

function ordenarNombreAZ() {
    let contenedor = document.querySelector('.cards-container');
    let tarjetas = Array.from(contenedor.querySelectorAll('.card'));
    tarjetas.sort((a,b) => a.querySelector('.nombre').textContent.localeCompare(b.querySelector('.nombre').textContent))
            .forEach(t => contenedor.appendChild(t));
}

function ordenarNombreZA() {
    let contenedor = document.querySelector('.cards-container');
    let tarjetas = Array.from(contenedor.querySelectorAll('.card'));
    tarjetas.sort((a,b) => b.querySelector('.nombre').textContent.localeCompare(a.querySelector('.nombre').textContent))
            .forEach(t => contenedor.appendChild(t));
}

function guardarTarjetas() {
    let tarjetas = Array.from(document.querySelectorAll('.card'));
    let data = parsearTarjetas(tarjetas); // reutilizamos tu función
    localStorage.setItem('tarjetas', JSON.stringify(data));
    alert("Tarjetas guardadas correctamente!");
}


function cargarTarjetas() {
    let data = localStorage.getItem('tarjetas');
    if (data) data = JSON.parse(data);
    else data = filosofos;
    document.querySelector('.cards-container').innerHTML = '';
    crearTarjetas(data);
}

function parsearTarjetas(tarjetas) {
    let filosofosParseados = [];

    for (let tarjeta of tarjetas) {
        let filosofo = {};

        filosofo.nombre = tarjeta.querySelector('.nombre').innerHTML;
        filosofo.imagen = tarjeta.querySelector('.photo').src;

        filosofo.pais = {};
        filosofo.pais.nombre = tarjeta.querySelector('.pais').innerHTML.trim();
        filosofo.pais.bandera = tarjeta.querySelector('.info-pais img').src;

        filosofo.corriente = tarjeta.querySelector('.corriente').innerHTML;
        filosofo.arma = tarjeta.querySelector('.arma').innerHTML;

        // Recollim les habilitats
        filosofo.habilidades = [];
        let habilidades = tarjeta.querySelectorAll('.skill');
        habilidades.forEach(habilidadDiv => {
            let habilidadObj = {};
            habilidadObj.habilidad = habilidadDiv.querySelector('.skill-name').innerHTML;
            
            // El valor de nivell es l'amplada de la barra dividida per 25%
            let width = habilidadDiv.querySelector('.level').style.width;
            habilidadObj.nivel = parseInt(width) / 25;
            filosofo.habilidades.push(habilidadObj);
        });

        filosofosParseados.push(filosofo);
    }

    return filosofosParseados;
}

