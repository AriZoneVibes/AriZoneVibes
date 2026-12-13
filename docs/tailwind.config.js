/** Build: npx tailwindcss -i ./src/input.css -o ./assets/css/style.css --minify */
module.exports = {
  content: ['./*.html', './assets/js/*.js'],
  theme: { extend: {
    colors: { ink:'#1e1e2e', cream:'#faf4ed', card:'#fffaf3', sand:'#f2e9e1', link:'#b4637a', rose:'#e8689a', lav:'#cba6f7', mint:'#94e2d5', sky:'#89b4fa', blush:'#f5c2e7', coral:'#f38ba8', peach:'#fab387', sub:'#575279' },
    fontFamily: { heading:['Lexend','sans-serif'], body:['Quicksand','sans-serif'], mono:['"Space Mono"','monospace'] },
  } },
};
