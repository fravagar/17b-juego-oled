// Comprobar captura
function comprobarEstrella () {
    if (Math.abs(jugadorX - estrellaX) < 8) {
        puntos += 1
        // Sonido corto de captura
        music.playTone(880, 40)
        // Mostrar puntuacion en micro:bit
        basic.showNumber(puntos)
        // Nueva estrella
        estrellaX = Math.randomRange(10, 118)
        // Aumentar velocidad cada 3 puntos
        if (puntos % 3 == 0) {
            velocidad += 1
        }
    }
}
// Dibujar juego
function dibujarJuego () {
    OLED.clear()
    // Puntuacion en primera linea
    OLED.writeString("PUNTOS: " + puntos)
    OLED.newLine()
    OLED.newLine()
    // Segundos en segunda linea
    OLED.writeString("SEGUNDOS: " + tiempo)
    // Astronauta
    OLED.drawFilledCircle(jugadorX, 48, 5)
    // Estrella
    OLED.drawFilledCircle(estrellaX, estrellaY, 3)
}
// Reiniciar con el logotipo tactil
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    if (!(reiniciando)) {
        reiniciando = true
        // Melodia de reinicio
        music.playTone(523, 120)
        music.playTone(659, 120)
        music.playTone(784, 180)
        jugadorX = 64
        estrellaX = Math.randomRange(10, 118)
        puntos = 0
        tiempo = 0
        velocidad = 5
        posicionAnterior = 64
        basic.showNumber(0)
        dibujarJuego()
        reiniciando = false
    }
})
let inclinacion = 0
let reiniciando = false
let tiempo = 0
let puntos = 0
let posicionAnterior = 0
let velocidad = 0
let estrellaY = 0
let estrellaX = 0
let jugadorX = 0
jugadorX = 64
estrellaX = 30
estrellaY = 48
velocidad = 5
posicionAnterior = 64
OLED.init(128, 64)
// Inicio
basic.showNumber(0)
dibujarJuego()
// Movimiento con acelerometro
basic.forever(function () {
    if (!(reiniciando)) {
        inclinacion = input.acceleration(Dimension.X)
        if (inclinacion < -150) {
            jugadorX += 0 - velocidad
        } else if (inclinacion > 150) {
            jugadorX += velocidad
        }
        if (jugadorX < 5) {
            jugadorX = 5
        }
        if (jugadorX > 123) {
            jugadorX = 123
        }
        comprobarEstrella()
        if (jugadorX != posicionAnterior) {
            dibujarJuego()
            posicionAnterior = jugadorX
        }
    }
    basic.pause(80)
})
// Cronometro
control.inBackground(function () {
    while (true) {
        basic.pause(1000)
        if (!(reiniciando)) {
            tiempo += 1
            dibujarJuego()
            posicionAnterior = jugadorX
        }
    }
})
