// and there was much frustration and brute-force trying to 
// understand how to parametrize and get time signatures and 
// note lengths to make sense this stuff

setcpm(60/3)


_$: note("<[c,eb,g]!2 [c,f,ab] [d,f,ab]>")
.arp("0 [0,2] 1 [0,2]")

_$: arrange(
  [4, "<c a f e>(3,8)"],
  [2, "<g a>(5,8)"]
).note()

_$: note("c3 e3 f3 g3")
.attack(slider(0.02, 0, 1, 0.01))
.decay(slider(0.74, 0, 1, 0.01))
.sustain(slider(1, 0, 1, 0.01))
.release(slider(0, 0, 1, 0.01))

_$: note("a2 c3 e3 a3 c4 e4 a4")

_$: note("<[c,eb,g]!2 [c,f,ab] [d,f,ab]>")
.arp("0 [0,2] 1 [0,2]")


_$: note(`<[0,7](6,6)!2 [0,8](3,3)!4>`.add(`a2`))
//   [4, "[0,8](3,3)"],
//   [2, "[3,7](3,3)"],
//   [2, "[2,7](3,3)"],
//   [2, "[0,8](3,3)"],
//   [1, "[5,10](3,3)"],
//   [1, "[5,8](3,3)"]
// .add(`a2`)
  // .note()
.sound("gm_cello")
  .attack(slider(0, 0, 1, 0.01))
.decay(slider(0.3, 0, 1, 0.01))
.sustain(slider(0, 0, 1, 0.01))
.release(slider(0, 0, 1, 0.01))
  
_$: arrange(
  [2, "[0,7](6,6)"],
  [2, "[0,8](6,6)"],
  [2, "[3,7](3,3)"],
  [2, "[2,7](3,3)"],
  [2, "[0,8](3,3)"],
  [1, "[5,10](3,3)"],
  [1, "[5,8](3,3)"]
).add(`<a2>`).note()
.sound("gm_cello")
  .attack(slider(0, 0, 1, 0.01))
.decay(slider(0.3, 0, 1, 0.01))
.sustain(slider(0, 0, 1, 0.01))
.release(slider(0, 0, 1, 0.01))

// $: note(`<[0,3,7] [0,3,8] [0,3,7]>(6,6)`
  // .add(`<a>`))

_$: arrange(
  [4, "[a2,c3,e3,a3,c4,e4,a4]"],
  [4, "a2,c3,f3,a3,c4,f4,a4"],
  [2, "g2,c3,e3,g3,c4,e4,g4"],
  [2, "g2,b2,e3,g3,b3,e4,g4"],
  [2, "a2,c3,f3,a3,c4,f4,a4"],
  [2, "a2,d3,f3,a3,d4,f4,a4"]
  ).note()
  .sound("gm_violin")
  .attack(slider(0.37, 0, 1, 0.01))
.decay(slider(0.11, 0, 1, 0.01))
.sustain(slider(0.95, 0, 1, 0.01))
.release(slider(0.23, 0, 1, 0.01))
.arp("[0 1 2 3 4 5 6 5 4 3 2 1]/2")

_$: note(
  "<[a2,c3,e3,a3,c4,e4,a4]!2 [a2,c3,f3,a3,c4,f4,a4]!2 [g2,c3,e3,g3,c4,e4,g4] [g2,b2,e3,g3,b3,e4,g4] [a2,c3,f3,a3,c4,f4,a4] [a2,d3,f3,a3,d4,f4,a4]>"
  )
// .arp("0@2 1@2 2@2 3@2 4@2 5@2 6@2 5@2 4@2 3@2 2@2 1@2")
.arp("0 1 2 3 4 5 6 5 4 3 2 1")
//   .sound("gm_violin")
//   .attack(slider(0.37, 0, 1, 0.01))
// .decay(slider(0.11, 0, 1, 0.01))
// .sustain(slider(0.95, 0, 1, 0.01))
// .release(slider(0.23, 0, 1, 0.01))
// .arp("[0 1 2 3 4 5 6 5 4 3 2 1]/2")

// $: note("<>")

_$: note("<[c,eb,g]!2 [c,f,ab] [d,f,ab]>")
.arp("0 [0,2] 1 [0,2]")

$: cat(
  // "[a2@5 b2]",
  // "[c3@2 d3 e3@2 g3]",
  // "[a3]",
  // "[a3@3 a3@0.5 g3@2 g3@0.5]",
  // "[g3]",
  // "[e3*2 g3@4.5 e3@0.5]",
  // "[c3@5.5 e3@0.5]",
  // "[d3 e3 f3 g3 a3 b3]",
  // "[c4]",
  // "[~@2.5 e3@0.5 d3 d3@0.5 e3@1.5]",
  // "[f3 f3@0.5 f3 ~@3.5]",
  // "[~@3 f3@1.5 e3@0.5 f3]",
  "[g3 g3@0.5 g3@1 e3@1.5 ~@2]",
  "[g3 a3@0.5 b3@1.5 d4 c4@0.5 b3@1.5]",
  "[c4@1 b3@0.5 a3@1.5 ~@2.5 c4@0.5]",
  "[c4 d4@0.5 d4@3.5 ~@0.5]"
).note()
