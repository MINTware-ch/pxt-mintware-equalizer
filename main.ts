/**
 * Equalizer display for WS2812B LED panels (8x8, 16x16, 32x8).
 * The micro:bit V2 microphone gives the sound level. It is shown as colored bars that scroll from right to left.
 */
//% color="#1A8A87" icon="\uf06c" block="MintWare Equalizer"
//% groups='["Setup", "Equalizer"]'
namespace mintwareEqualizer {
    let gridWidth = 8
    let gridHeight = 8
    let heights: number[] = []
    let barColors: number[] = []
    let running = false
    let loopStarted = false
    let speedMs = 60
    let gain = 200
    let noiseFloor = 20

    function rebuild(): void {
        heights = []
        barColors = []
        for (let x = 0; x < gridWidth; x++) {
            heights.push(0)
            barColors.push(mintwareMatrix.hsl(Math.idiv(x * 360, gridWidth), 99, 50))
        }
    }

    function toHeight(level: number): number {
        const h = Math.idiv((level - noiseFloor) * gridHeight * gain, 255 * 100)
        return Math.constrain(h, 0, gridHeight)
    }

    function push(level: number): void {
        if (heights.length != gridWidth) {
            rebuild()
        }
        heights.removeAt(0)
        heights.push(toHeight(Math.constrain(level, 0, 255)))
    }

    function render(): void {
        if (heights.length != gridWidth) {
            rebuild()
        }
        mintwareMatrix.clear()
        for (let x = 0; x < gridWidth; x++) {
            for (let i = 0; i < heights[x]; i++) {
                mintwareMatrix.plot(x, gridHeight - 1 - i, barColors[x])
            }
        }
        mintwareMatrix.show()
    }

    /**
     * Set up the LED panel for the equalizer. Choose the size of your panel.
     * You can also use "set up matrix" of MintWare Matrix, but then call this block too, so the equalizer knows the size.
     * @param pin pin the data input (DIN) of the panel is connected to
     * @param size panel size: 8x8, 16x16 or 32x8
     * @param layout how the LED chain runs over the panel
     */
    //% blockId=mintwareequalizer_setup
    //% block="set up equalizer at pin %pin size %size layout %layout"
    //% pin.defl=MintMatrixPin.P0
    //% size.defl=MintMatrixSize.Size16x16
    //% layout.defl=MintMatrixLayout.RowsZigzag
    //% help=github:mintware-equalizer/docs/setup
    //% group="Setup" weight=100
    export function setup(pin: MintMatrixPin, size: MintMatrixSize, layout: MintMatrixLayout): void {
        mintwareMatrix.setup(pin, size, layout)
        if (size == MintMatrixSize.Size16x16) {
            gridWidth = 16
            gridHeight = 16
        } else if (size == MintMatrixSize.Size32x8) {
            gridWidth = 32
            gridHeight = 8
        } else {
            gridWidth = 8
            gridHeight = 8
        }
        rebuild()
    }

    /**
     * Start the equalizer. The microphone of the micro:bit V2 is read again and again and the bars scroll from right to left.
     * @param speed pause between two steps in milliseconds, eg: 60
     */
    //% blockId=mintwareequalizer_start
    //% block="start equalizer speed %speed ms"
    //% speed.min=20 speed.max=500 speed.defl=60
    //% help=github:mintware-equalizer/docs/start
    //% group="Equalizer" weight=100
    export function start(speed: number): void {
        speedMs = Math.constrain(speed, 20, 500)
        running = true
        if (loopStarted) {
            return
        }
        loopStarted = true
        control.inBackground(function () {
            while (true) {
                if (running) {
                    push(input.soundLevel())
                    render()
                }
                basic.pause(speedMs)
            }
        })
    }

    /**
     * Stop the equalizer. The last picture stays on the panel.
     */
    //% blockId=mintwareequalizer_stop
    //% block="stop equalizer"
    //% help=github:mintware-equalizer/docs/stop
    //% group="Equalizer" weight=90
    export function stop(): void {
        running = false
    }

    /**
     * Add one value to the equalizer yourself, instead of the microphone. The bars scroll one step.
     * @param level value from 0 to 255, eg: 128
     */
    //% blockId=mintwareequalizer_add_level
    //% block="add equalizer level %level"
    //% level.min=0 level.max=255 level.defl=128
    //% help=github:mintware-equalizer/docs/add-level
    //% group="Equalizer" weight=80
    export function addLevel(level: number): void {
        push(level)
        render()
    }

    /**
     * Make the bars more or less sensitive. 100 means a sound level of 255 fills the bars completely.
     * @param percent sensitivity from 10 to 1000 percent, eg: 200
     */
    //% blockId=mintwareequalizer_set_sensitivity
    //% block="set equalizer sensitivity %percent"
    //% percent.min=10 percent.max=1000 percent.defl=200
    //% help=github:mintware-equalizer/docs/set-sensitivity
    //% group="Equalizer" weight=70
    export function setSensitivity(percent: number): void {
        gain = Math.constrain(percent, 10, 1000)
    }

    /**
     * Ignore quiet background noise. Sound levels below this value show no bar.
     * @param level noise limit from 0 to 200, eg: 20
     */
    //% blockId=mintwareequalizer_set_noise_floor
    //% block="set equalizer noise limit %level"
    //% level.min=0 level.max=200 level.defl=20
    //% help=github:mintware-equalizer/docs/set-noise-limit
    //% group="Equalizer" weight=60
    export function setNoiseLimit(level: number): void {
        noiseFloor = Math.constrain(level, 0, 200)
    }

    /**
     * Clear all bars and switch the LEDs off.
     */
    //% blockId=mintwareequalizer_clear
    //% block="clear equalizer"
    //% help=github:mintware-equalizer/docs/clear
    //% group="Equalizer" weight=50
    export function clear(): void {
        rebuild()
        render()
    }
}
