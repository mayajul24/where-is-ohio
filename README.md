# Where's Ohio?

A map game for learning the 50 US states: where each one is, and what it's called.

Modes: Explore, Name it, All 50, Where is it?, Neighbour puzzle, Beat the clock.

The whole game is one file, `index.html`, with no build step. Open it in a browser.

`tools/` holds the template (`tpl.html`, with a `__DATA__` placeholder) and the map data (`states.json`, from us-atlas). Build with:

```
python3 -c "t=open('tools/tpl.html').read();s=open('tools/states.json').read();open('index.html','w').write(t.replace('__DATA__',s))"
```
