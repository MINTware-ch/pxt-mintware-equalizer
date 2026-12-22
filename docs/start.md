# start

Starts the equalizer. The microphone of the micro:bit V2 is read again and again. Every step adds one column on the right and the older ones move to the left. Every column has its own rainbow color.

## Example

```blocks
mintwareEqualizer.setup(MintMatrixPin.P0, MintMatrixSize.Size16x16, MintMatrixLayout.RowsZigzag)
mintwareEqualizer.start(60)
```

```package
mintware-equalizer=github:MINTware-ch/pxt-mintware-equalizer
mintware-matrix=github:MINTware-ch/pxt-mintware-matrix
```
