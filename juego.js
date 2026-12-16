var hombre = new Array("___\n", "   |\n", "   O\n", "  /", "|", "\\\n", "  /", " \\\n", "___");
var palabra;
var libreriaPalabras = new Array("multimedia", "internauta", "servidor", "protocolo", "cortafuegos",
    "navegador", "nodo", "marco", "pagina", "telaraña",
    "descargar", "virtual", "memoria", "disco", "local",
    "conectar", "desconectar", "encaminador", "internet",
    "dominio", "dinamico", "hipervinculo", "enlace", "marcador",
    "ordenador", "lapiz", "ofimatica", "informe");
var partes = 0;
var colNueva = 0;
var jugando = false;

function ObtienePalabra() {
    var indice = Math.floor(Math.random() * libreriaPalabras.length);
    var cadena = new String(libreriaPalabras[indice]);
    palabra = cadena.split("");
}

function DibujaHombre(visor, partes) {
    var dibujo = "";
    if (partes < 10) {
        for (var x = 0; x < partes; x++) {
            dibujo += hombre[x];
        }
        visor.displayHombre.value = dibujo;
    }
}

function DibujaLetra(visor, letra) {
    var flag = false;
    var cadena = new String(visor.displayPalabra.value);
    var letrasCadena = cadena.split(" ");
    cadena = "";
    for (var x = 0; x < palabra.length; x++) {
        if (palabra[x] == letra) {
            cadena += letra + " ";
            flag = true;
        } else {
            cadena += letrasCadena[x] + " ";
        }
    }
    visor.displayPalabra.value = cadena;
    return flag;
}

function NuevaLetra(visor, letra) {
    visor.displayLetras.value += letra + " ";
    if (colNueva == 3) {
        visor.displayLetras.value += "\n";
        colNueva = 0;
    } else {
        colNueva++;
    }
}

function Juega(visor, letra) {
    if (jugando) {
        NuevaLetra(visor, letra);
        var acierto = DibujaLetra(visor, letra);
        if (!acierto) {
            DibujaHombre(visor, ++partes);
        }
        if (partes == 9) {
            FinJuego(false);
        } else if (CompruebaPalabra(visor)) {
            FinJuego(true);
        }
    } else {
        alert('Pulsa Juego nuevo para comenzar una partida nueva.');
    }
}

function IniciaJuego(visor) {
    jugando = true;
    partes = 0;
    colNueva = 0;
    ObtienePalabra();
    DibujaHombre(visor, partes);
    visor.displayPalabra.value = "";
    for (var x = 0; x < palabra.length; x++) {
        visor.displayPalabra.value += "_ ";
    }
    visor.displayLetras.value = "";
}

function CompruebaPalabra(visor) {
    var fin = true;
    var cadena = new String(visor.displayPalabra.value);
    var letrasCadena = cadena.split(" ");
    for (var x = 0; x < letrasCadena.length - 1; x++) {
        if (letrasCadena[x] == "_") {
            fin = false;
        }
    }
    return fin;
}

function FinJuego(resultado) {
    var solucion = "";
    jugando = false;
    if (resultado) {
        document.visor.ganadas.value++;
        alert("Acertaste !");
    } else {
        document.visor.perdidas.value++;
        for (var x = 0; x < palabra.length; x++) {
            solucion += palabra[x];
        }
        alert("Has muerto !\n La palabra era: " + solucion);
    }
}
