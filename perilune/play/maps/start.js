// Start the three map requests while the flight modules load. Share the
// response promises directly, even on browsers that discard preload hints.
;(() => {
  const script = document.currentScript
  const maps = new Map()
  script.layers = maps
  for (const name of ['coast.bin', 'lola.bin', 'etopo.gz']) {
    const url = new URL(name, script.src)
    maps.set(name, fetch(url, {priority:'low'}).catch(() => undefined))
  }
})()
