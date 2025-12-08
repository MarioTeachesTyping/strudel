// -----------------------------------------
// Notes:
// -----------------------------------------
// $: lets the sound be played
// s() or sound() at the start work the same
// setCps(cycles-per-second/more-beats-per-cycle) 
// -----------------------------------------

setCps(170/60/4)
await samples('github:switchangel/breaks')

$drums: s("breaks:0/2").fit()
$: s("gm_orchestra_hit: 0/2")
$: s("gm_harpsichord: 1/3")
$: fast(8, s("ajkpercusyn_bd"))

// this is awful dear god