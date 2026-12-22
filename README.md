# MintWare Equalizer for micro:bit

Equalizer display for WS2812B LED panels (**8x8, 16x16 and 32x8**). The microphone of the **micro:bit V2** measures the sound level. All bars move at the same time, rise fast and fall slowly, with a white peak dot on top. Every column has its own rainbow color. It is a lively look made from the overall loudness, not a real frequency spectrum. Built on **MintWare Matrix**, which is loaded automatically.

> The micro:bit measures only the overall loudness, not single frequencies. So the display shows the **sound level over time**, not a real frequency spectrum. It needs a micro:bit **V2** (microphone).

## Wiring

Same as MintWare Matrix: DIN to P0 (or P1, P2, P8, P12–P16), GND to GND, 5 V from an **external power supply**. Connect all grounds together and keep the brightness low (`set matrix brightness`).

## Example

```blocks
mintwareEqualizer.setup(MintMatrixPin.P0, MintMatrixSize.Size16x16, MintMatrixLayout.RowsZigzag)
mintwareMatrix.setBrightness(20)
mintwareEqualizer.start(60)
```

## Blocks

* **set up equalizer**: pin, panel size and wiring. For a 32x8 panel with the chain running along the short side first, choose *columns zigzag*.
* **start equalizer / stop equalizer**: reads the microphone in the background.
* **add equalizer level**: add your own value from 0 to 255 (for example from a sensor) instead of the microphone.
* **set equalizer sensitivity** (10–1000 percent, default 200) and **set equalizer noise limit** (default 20): tune the bars to your room.
* **clear equalizer**: bars off.

## Use as Extension

Open [https://makecode.microbit.org/](https://makecode.microbit.org/), create a project, choose **Extensions** and paste `https://github.com/MINTware-ch/pxt-mintware-equalizer`.

## License

MIT

#### Metadata (used for search, rendering)

* for PXT/microbit

```package
mintware-equalizer=github:MINTware-ch/pxt-mintware-equalizer
```
