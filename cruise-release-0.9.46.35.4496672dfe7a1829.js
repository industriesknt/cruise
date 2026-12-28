(() => {
const sheet = document.createElement('style');
sheet.textContent = ".maplibregl-map{font:12px/20px Helvetica Neue,Arial,Helvetica,sans-serif;overflow:hidden;position:relative;-webkit-tap-highlight-color:rgb(0 0 0/0)}.maplibregl-canvas{left:0;position:absolute;top:0}.maplibregl-map:fullscreen{height:100%;width:100%}.maplibregl-ctrl-group button.maplibregl-ctrl-compass{touch-action:none}.maplibregl-canvas-container.maplibregl-interactive,.maplibregl-ctrl-group button.maplibregl-ctrl-compass{cursor:grab;-webkit-user-select:none;-moz-user-select:none;user-select:none}.maplibregl-canvas-container.maplibregl-interactive.maplibregl-track-pointer{cursor:pointer}.maplibregl-canvas-container.maplibregl-interactive:active,.maplibregl-ctrl-group button.maplibregl-ctrl-compass:active{cursor:grabbing}.maplibregl-canvas-container.maplibregl-touch-zoom-rotate,.maplibregl-canvas-container.maplibregl-touch-zoom-rotate .maplibregl-canvas{touch-action:pan-x pan-y}.maplibregl-canvas-container.maplibregl-touch-drag-pan,.maplibregl-canvas-container.maplibregl-touch-drag-pan .maplibregl-canvas{touch-action:pinch-zoom}.maplibregl-canvas-container.maplibregl-touch-zoom-rotate.maplibregl-touch-drag-pan,.maplibregl-canvas-container.maplibregl-touch-zoom-rotate.maplibregl-touch-drag-pan .maplibregl-canvas{touch-action:none}.maplibregl-canvas-container.maplibregl-touch-drag-pan.maplibregl-cooperative-gestures,.maplibregl-canvas-container.maplibregl-touch-drag-pan.maplibregl-cooperative-gestures .maplibregl-canvas{touch-action:pan-x pan-y}.maplibregl-ctrl-bottom-left,.maplibregl-ctrl-bottom-right,.maplibregl-ctrl-top-left,.maplibregl-ctrl-top-right{pointer-events:none;position:absolute;z-index:2}.maplibregl-ctrl-top-left{left:0;top:0}.maplibregl-ctrl-top-right{right:0;top:0}.maplibregl-ctrl-bottom-left{bottom:0;left:0}.maplibregl-ctrl-bottom-right{bottom:0;right:0}.maplibregl-ctrl{clear:both;pointer-events:auto;transform:translate(0)}.maplibregl-ctrl-top-left .maplibregl-ctrl{float:left;margin:10px 0 0 10px}.maplibregl-ctrl-top-right .maplibregl-ctrl{float:right;margin:10px 10px 0 0}.maplibregl-ctrl-bottom-left .maplibregl-ctrl{float:left;margin:0 0 10px 10px}.maplibregl-ctrl-bottom-right .maplibregl-ctrl{float:right;margin:0 10px 10px 0}.maplibregl-ctrl-group{background:#fff;border-radius:4px}.maplibregl-ctrl-group:not(:empty){box-shadow:0 0 0 2px rgba(0,0,0,.1)}@media (forced-colors:active){.maplibregl-ctrl-group:not(:empty){box-shadow:0 0 0 2px ButtonText}}.maplibregl-ctrl-group button{background-color:transparent;border:0;box-sizing:border-box;cursor:pointer;display:block;height:29px;outline:none;padding:0;width:29px}.maplibregl-ctrl-group button+button{border-top:1px solid #ddd}.maplibregl-ctrl button .maplibregl-ctrl-icon{background-position:50%;background-repeat:no-repeat;display:block;height:100%;width:100%}@media (forced-colors:active){.maplibregl-ctrl-icon{background-color:transparent}.maplibregl-ctrl-group button+button{border-top:1px solid ButtonText}}.maplibregl-ctrl button::-moz-focus-inner{border:0;padding:0}.maplibregl-ctrl-attrib-button:focus,.maplibregl-ctrl-group button:focus{box-shadow:0 0 2px 2px #0096ff}.maplibregl-ctrl button:disabled{cursor:not-allowed}.maplibregl-ctrl button:disabled .maplibregl-ctrl-icon{opacity:.25}.maplibregl-ctrl button:not(:disabled):hover{background-color:rgb(0 0 0/5%)}.maplibregl-ctrl-group button:focus:focus-visible{box-shadow:0 0 2px 2px #0096ff}.maplibregl-ctrl-group button:focus:not(:focus-visible){box-shadow:none}.maplibregl-ctrl-group button:focus:first-child{border-radius:4px 4px 0 0}.maplibregl-ctrl-group button:focus:last-child{border-radius:0 0 4px 4px}.maplibregl-ctrl-group button:focus:only-child{border-radius:inherit}.maplibregl-ctrl button.maplibregl-ctrl-zoom-out .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23333' viewBox='0 0 29 29'%3E%3Cpath d='M10 13c-.75 0-1.5.75-1.5 1.5S9.25 16 10 16h9c.75 0 1.5-.75 1.5-1.5S19.75 13 19 13z'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-zoom-in .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23333' viewBox='0 0 29 29'%3E%3Cpath d='M14.5 8.5c-.75 0-1.5.75-1.5 1.5v3h-3c-.75 0-1.5.75-1.5 1.5S9.25 16 10 16h3v3c0 .75.75 1.5 1.5 1.5S16 19.75 16 19v-3h3c.75 0 1.5-.75 1.5-1.5S19.75 13 19 13h-3v-3c0-.75-.75-1.5-1.5-1.5'/%3E%3C/svg%3E\")}@media (forced-colors:active){.maplibregl-ctrl button.maplibregl-ctrl-zoom-out .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23fff' viewBox='0 0 29 29'%3E%3Cpath d='M10 13c-.75 0-1.5.75-1.5 1.5S9.25 16 10 16h9c.75 0 1.5-.75 1.5-1.5S19.75 13 19 13z'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-zoom-in .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23fff' viewBox='0 0 29 29'%3E%3Cpath d='M14.5 8.5c-.75 0-1.5.75-1.5 1.5v3h-3c-.75 0-1.5.75-1.5 1.5S9.25 16 10 16h3v3c0 .75.75 1.5 1.5 1.5S16 19.75 16 19v-3h3c.75 0 1.5-.75 1.5-1.5S19.75 13 19 13h-3v-3c0-.75-.75-1.5-1.5-1.5'/%3E%3C/svg%3E\")}}@media (forced-colors:active) and (prefers-color-scheme:light){.maplibregl-ctrl button.maplibregl-ctrl-zoom-out .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' viewBox='0 0 29 29'%3E%3Cpath d='M10 13c-.75 0-1.5.75-1.5 1.5S9.25 16 10 16h9c.75 0 1.5-.75 1.5-1.5S19.75 13 19 13z'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-zoom-in .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' viewBox='0 0 29 29'%3E%3Cpath d='M14.5 8.5c-.75 0-1.5.75-1.5 1.5v3h-3c-.75 0-1.5.75-1.5 1.5S9.25 16 10 16h3v3c0 .75.75 1.5 1.5 1.5S16 19.75 16 19v-3h3c.75 0 1.5-.75 1.5-1.5S19.75 13 19 13h-3v-3c0-.75-.75-1.5-1.5-1.5'/%3E%3C/svg%3E\")}}.maplibregl-ctrl button.maplibregl-ctrl-fullscreen .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23333' viewBox='0 0 29 29'%3E%3Cpath d='M24 16v5.5c0 1.75-.75 2.5-2.5 2.5H16v-1l3-1.5-4-5.5 1-1 5.5 4 1.5-3zM6 16l1.5 3 5.5-4 1 1-4 5.5 3 1.5v1H7.5C5.75 24 5 23.25 5 21.5V16zm7-11v1l-3 1.5 4 5.5-1 1-5.5-4L6 13H5V7.5C5 5.75 5.75 5 7.5 5zm11 2.5c0-1.75-.75-2.5-2.5-2.5H16v1l3 1.5-4 5.5 1 1 5.5-4 1.5 3h1z'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-shrink .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' viewBox='0 0 29 29'%3E%3Cpath d='M18.5 16c-1.75 0-2.5.75-2.5 2.5V24h1l1.5-3 5.5 4 1-1-4-5.5 3-1.5v-1zM13 18.5c0-1.75-.75-2.5-2.5-2.5H5v1l3 1.5L4 24l1 1 5.5-4 1.5 3h1zm3-8c0 1.75.75 2.5 2.5 2.5H24v-1l-3-1.5L25 5l-1-1-5.5 4L17 5h-1zM10.5 13c1.75 0 2.5-.75 2.5-2.5V5h-1l-1.5 3L5 4 4 5l4 5.5L5 12v1z'/%3E%3C/svg%3E\")}@media (forced-colors:active){.maplibregl-ctrl button.maplibregl-ctrl-fullscreen .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23fff' viewBox='0 0 29 29'%3E%3Cpath d='M24 16v5.5c0 1.75-.75 2.5-2.5 2.5H16v-1l3-1.5-4-5.5 1-1 5.5 4 1.5-3zM6 16l1.5 3 5.5-4 1 1-4 5.5 3 1.5v1H7.5C5.75 24 5 23.25 5 21.5V16zm7-11v1l-3 1.5 4 5.5-1 1-5.5-4L6 13H5V7.5C5 5.75 5.75 5 7.5 5zm11 2.5c0-1.75-.75-2.5-2.5-2.5H16v1l3 1.5-4 5.5 1 1 5.5-4 1.5 3h1z'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-shrink .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23fff' viewBox='0 0 29 29'%3E%3Cpath d='M18.5 16c-1.75 0-2.5.75-2.5 2.5V24h1l1.5-3 5.5 4 1-1-4-5.5 3-1.5v-1zM13 18.5c0-1.75-.75-2.5-2.5-2.5H5v1l3 1.5L4 24l1 1 5.5-4 1.5 3h1zm3-8c0 1.75.75 2.5 2.5 2.5H24v-1l-3-1.5L25 5l-1-1-5.5 4L17 5h-1zM10.5 13c1.75 0 2.5-.75 2.5-2.5V5h-1l-1.5 3L5 4 4 5l4 5.5L5 12v1z'/%3E%3C/svg%3E\")}}@media (forced-colors:active) and (prefers-color-scheme:light){.maplibregl-ctrl button.maplibregl-ctrl-fullscreen .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' viewBox='0 0 29 29'%3E%3Cpath d='M24 16v5.5c0 1.75-.75 2.5-2.5 2.5H16v-1l3-1.5-4-5.5 1-1 5.5 4 1.5-3zM6 16l1.5 3 5.5-4 1 1-4 5.5 3 1.5v1H7.5C5.75 24 5 23.25 5 21.5V16zm7-11v1l-3 1.5 4 5.5-1 1-5.5-4L6 13H5V7.5C5 5.75 5.75 5 7.5 5zm11 2.5c0-1.75-.75-2.5-2.5-2.5H16v1l3 1.5-4 5.5 1 1 5.5-4 1.5 3h1z'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-shrink .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' viewBox='0 0 29 29'%3E%3Cpath d='M18.5 16c-1.75 0-2.5.75-2.5 2.5V24h1l1.5-3 5.5 4 1-1-4-5.5 3-1.5v-1zM13 18.5c0-1.75-.75-2.5-2.5-2.5H5v1l3 1.5L4 24l1 1 5.5-4 1.5 3h1zm3-8c0 1.75.75 2.5 2.5 2.5H24v-1l-3-1.5L25 5l-1-1-5.5 4L17 5h-1zM10.5 13c1.75 0 2.5-.75 2.5-2.5V5h-1l-1.5 3L5 4 4 5l4 5.5L5 12v1z'/%3E%3C/svg%3E\")}}.maplibregl-ctrl button.maplibregl-ctrl-compass .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23333' viewBox='0 0 29 29'%3E%3Cpath d='m10.5 14 4-8 4 8z'/%3E%3Cpath fill='%23ccc' d='m10.5 16 4 8 4-8z'/%3E%3C/svg%3E\")}@media (forced-colors:active){.maplibregl-ctrl button.maplibregl-ctrl-compass .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23fff' viewBox='0 0 29 29'%3E%3Cpath d='m10.5 14 4-8 4 8z'/%3E%3Cpath fill='%23ccc' d='m10.5 16 4 8 4-8z'/%3E%3C/svg%3E\")}}@media (forced-colors:active) and (prefers-color-scheme:light){.maplibregl-ctrl button.maplibregl-ctrl-compass .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' viewBox='0 0 29 29'%3E%3Cpath d='m10.5 14 4-8 4 8z'/%3E%3Cpath fill='%23ccc' d='m10.5 16 4 8 4-8z'/%3E%3C/svg%3E\")}}.maplibregl-ctrl button.maplibregl-ctrl-terrain .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22' fill='%23333' viewBox='0 0 22 22'%3E%3Cpath d='m1.754 13.406 4.453-4.851 3.09 3.09 3.281 3.277.969-.969-3.309-3.312 3.844-4.121 6.148 6.886h1.082v-.855l-7.207-8.07-4.84 5.187L6.169 6.57l-5.48 5.965v.871ZM.688 16.844h20.625v1.375H.688Zm0 0'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-terrain-enabled .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22' fill='%2333b5e5' viewBox='0 0 22 22'%3E%3Cpath d='m1.754 13.406 4.453-4.851 3.09 3.09 3.281 3.277.969-.969-3.309-3.312 3.844-4.121 6.148 6.886h1.082v-.855l-7.207-8.07-4.84 5.187L6.169 6.57l-5.48 5.965v.871ZM.688 16.844h20.625v1.375H.688Zm0 0'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-geolocate .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23333' viewBox='0 0 20 20'%3E%3Cpath d='M10 4C9 4 9 5 9 5v.1A5 5 0 0 0 5.1 9H5s-1 0-1 1 1 1 1 1h.1A5 5 0 0 0 9 14.9v.1s0 1 1 1 1-1 1-1v-.1a5 5 0 0 0 3.9-3.9h.1s1 0 1-1-1-1-1-1h-.1A5 5 0 0 0 11 5.1V5s0-1-1-1m0 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7'/%3E%3Ccircle cx='10' cy='10' r='2'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-geolocate:disabled .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23aaa' viewBox='0 0 20 20'%3E%3Cpath d='M10 4C9 4 9 5 9 5v.1A5 5 0 0 0 5.1 9H5s-1 0-1 1 1 1 1 1h.1A5 5 0 0 0 9 14.9v.1s0 1 1 1 1-1 1-1v-.1a5 5 0 0 0 3.9-3.9h.1s1 0 1-1-1-1-1-1h-.1A5 5 0 0 0 11 5.1V5s0-1-1-1m0 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7'/%3E%3Ccircle cx='10' cy='10' r='2'/%3E%3Cpath fill='red' d='m14 5 1 1-9 9-1-1z'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-geolocate.maplibregl-ctrl-geolocate-active .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%2333b5e5' viewBox='0 0 20 20'%3E%3Cpath d='M10 4C9 4 9 5 9 5v.1A5 5 0 0 0 5.1 9H5s-1 0-1 1 1 1 1 1h.1A5 5 0 0 0 9 14.9v.1s0 1 1 1 1-1 1-1v-.1a5 5 0 0 0 3.9-3.9h.1s1 0 1-1-1-1-1-1h-.1A5 5 0 0 0 11 5.1V5s0-1-1-1m0 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7'/%3E%3Ccircle cx='10' cy='10' r='2'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-geolocate.maplibregl-ctrl-geolocate-active-error .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23e58978' viewBox='0 0 20 20'%3E%3Cpath d='M10 4C9 4 9 5 9 5v.1A5 5 0 0 0 5.1 9H5s-1 0-1 1 1 1 1 1h.1A5 5 0 0 0 9 14.9v.1s0 1 1 1 1-1 1-1v-.1a5 5 0 0 0 3.9-3.9h.1s1 0 1-1-1-1-1-1h-.1A5 5 0 0 0 11 5.1V5s0-1-1-1m0 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7'/%3E%3Ccircle cx='10' cy='10' r='2'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-geolocate.maplibregl-ctrl-geolocate-background .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%2333b5e5' viewBox='0 0 20 20'%3E%3Cpath d='M10 4C9 4 9 5 9 5v.1A5 5 0 0 0 5.1 9H5s-1 0-1 1 1 1 1 1h.1A5 5 0 0 0 9 14.9v.1s0 1 1 1 1-1 1-1v-.1a5 5 0 0 0 3.9-3.9h.1s1 0 1-1-1-1-1-1h-.1A5 5 0 0 0 11 5.1V5s0-1-1-1m0 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-geolocate.maplibregl-ctrl-geolocate-background-error .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23e54e33' viewBox='0 0 20 20'%3E%3Cpath d='M10 4C9 4 9 5 9 5v.1A5 5 0 0 0 5.1 9H5s-1 0-1 1 1 1 1 1h.1A5 5 0 0 0 9 14.9v.1s0 1 1 1 1-1 1-1v-.1a5 5 0 0 0 3.9-3.9h.1s1 0 1-1-1-1-1-1h-.1A5 5 0 0 0 11 5.1V5s0-1-1-1m0 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-geolocate.maplibregl-ctrl-geolocate-waiting .maplibregl-ctrl-icon{animation:maplibregl-spin 2s linear infinite}@media (forced-colors:active){.maplibregl-ctrl button.maplibregl-ctrl-geolocate .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23fff' viewBox='0 0 20 20'%3E%3Cpath d='M10 4C9 4 9 5 9 5v.1A5 5 0 0 0 5.1 9H5s-1 0-1 1 1 1 1 1h.1A5 5 0 0 0 9 14.9v.1s0 1 1 1 1-1 1-1v-.1a5 5 0 0 0 3.9-3.9h.1s1 0 1-1-1-1-1-1h-.1A5 5 0 0 0 11 5.1V5s0-1-1-1m0 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7'/%3E%3Ccircle cx='10' cy='10' r='2'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-geolocate:disabled .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23999' viewBox='0 0 20 20'%3E%3Cpath d='M10 4C9 4 9 5 9 5v.1A5 5 0 0 0 5.1 9H5s-1 0-1 1 1 1 1 1h.1A5 5 0 0 0 9 14.9v.1s0 1 1 1 1-1 1-1v-.1a5 5 0 0 0 3.9-3.9h.1s1 0 1-1-1-1-1-1h-.1A5 5 0 0 0 11 5.1V5s0-1-1-1m0 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7'/%3E%3Ccircle cx='10' cy='10' r='2'/%3E%3Cpath fill='red' d='m14 5 1 1-9 9-1-1z'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-geolocate.maplibregl-ctrl-geolocate-active .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%2333b5e5' viewBox='0 0 20 20'%3E%3Cpath d='M10 4C9 4 9 5 9 5v.1A5 5 0 0 0 5.1 9H5s-1 0-1 1 1 1 1 1h.1A5 5 0 0 0 9 14.9v.1s0 1 1 1 1-1 1-1v-.1a5 5 0 0 0 3.9-3.9h.1s1 0 1-1-1-1-1-1h-.1A5 5 0 0 0 11 5.1V5s0-1-1-1m0 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7'/%3E%3Ccircle cx='10' cy='10' r='2'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-geolocate.maplibregl-ctrl-geolocate-active-error .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23e58978' viewBox='0 0 20 20'%3E%3Cpath d='M10 4C9 4 9 5 9 5v.1A5 5 0 0 0 5.1 9H5s-1 0-1 1 1 1 1 1h.1A5 5 0 0 0 9 14.9v.1s0 1 1 1 1-1 1-1v-.1a5 5 0 0 0 3.9-3.9h.1s1 0 1-1-1-1-1-1h-.1A5 5 0 0 0 11 5.1V5s0-1-1-1m0 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7'/%3E%3Ccircle cx='10' cy='10' r='2'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-geolocate.maplibregl-ctrl-geolocate-background .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%2333b5e5' viewBox='0 0 20 20'%3E%3Cpath d='M10 4C9 4 9 5 9 5v.1A5 5 0 0 0 5.1 9H5s-1 0-1 1 1 1 1 1h.1A5 5 0 0 0 9 14.9v.1s0 1 1 1 1-1 1-1v-.1a5 5 0 0 0 3.9-3.9h.1s1 0 1-1-1-1-1-1h-.1A5 5 0 0 0 11 5.1V5s0-1-1-1m0 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-geolocate.maplibregl-ctrl-geolocate-background-error .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23e54e33' viewBox='0 0 20 20'%3E%3Cpath d='M10 4C9 4 9 5 9 5v.1A5 5 0 0 0 5.1 9H5s-1 0-1 1 1 1 1 1h.1A5 5 0 0 0 9 14.9v.1s0 1 1 1 1-1 1-1v-.1a5 5 0 0 0 3.9-3.9h.1s1 0 1-1-1-1-1-1h-.1A5 5 0 0 0 11 5.1V5s0-1-1-1m0 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7'/%3E%3C/svg%3E\")}}@media (forced-colors:active) and (prefers-color-scheme:light){.maplibregl-ctrl button.maplibregl-ctrl-geolocate .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' viewBox='0 0 20 20'%3E%3Cpath d='M10 4C9 4 9 5 9 5v.1A5 5 0 0 0 5.1 9H5s-1 0-1 1 1 1 1 1h.1A5 5 0 0 0 9 14.9v.1s0 1 1 1 1-1 1-1v-.1a5 5 0 0 0 3.9-3.9h.1s1 0 1-1-1-1-1-1h-.1A5 5 0 0 0 11 5.1V5s0-1-1-1m0 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7'/%3E%3Ccircle cx='10' cy='10' r='2'/%3E%3C/svg%3E\")}.maplibregl-ctrl button.maplibregl-ctrl-geolocate:disabled .maplibregl-ctrl-icon{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='29' height='29' fill='%23666' viewBox='0 0 20 20'%3E%3Cpath d='M10 4C9 4 9 5 9 5v.1A5 5 0 0 0 5.1 9H5s-1 0-1 1 1 1 1 1h.1A5 5 0 0 0 9 14.9v.1s0 1 1 1 1-1 1-1v-.1a5 5 0 0 0 3.9-3.9h.1s1 0 1-1-1-1-1-1h-.1A5 5 0 0 0 11 5.1V5s0-1-1-1m0 2.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 1 1 0-7'/%3E%3Ccircle cx='10' cy='10' r='2'/%3E%3Cpath fill='red' d='m14 5 1 1-9 9-1-1z'/%3E%3C/svg%3E\")}}@keyframes maplibregl-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}a.maplibregl-ctrl-logo{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='88' height='23' fill='none'%3E%3Cpath fill='%23000' fill-opacity='.4' fill-rule='evenodd' d='M17.408 16.796h-1.827l2.501-12.095h.198l3.324 6.533.988 2.19.988-2.19 3.258-6.533h.181l2.6 12.095h-1.81l-1.218-5.644-.362-1.71-.658 1.71-2.929 5.644h-.098l-2.914-5.644-.757-1.71-.345 1.71zm1.958-3.42-.726 3.663a1.255 1.255 0 0 1-1.232 1.011h-1.827a1.255 1.255 0 0 1-1.229-1.509l2.501-12.095a1.255 1.255 0 0 1 1.23-1.001h.197a1.25 1.25 0 0 1 1.12.685l3.19 6.273 3.125-6.263a1.25 1.25 0 0 1 1.123-.695h.181a1.255 1.255 0 0 1 1.227.991l1.443 6.71a5 5 0 0 1 .314-.787l.009-.016a4.6 4.6 0 0 1 1.777-1.887c.782-.46 1.668-.667 2.611-.667a4.6 4.6 0 0 1 1.7.32l.306.134c.21-.16.474-.256.759-.256h1.694a1.255 1.255 0 0 1 1.212.925 1.255 1.255 0 0 1 1.212-.925h1.711c.284 0 .545.094.755.252.613-.3 1.312-.45 2.075-.45 1.356 0 2.557.445 3.482 1.4q.47.48.763 1.064V4.701a1.255 1.255 0 0 1 1.255-1.255h1.86A1.255 1.255 0 0 1 54.44 4.7v9.194h2.217c.19 0 .37.043.532.118v-4.77c0-.356.147-.678.385-.906a2.42 2.42 0 0 1-.682-1.71c0-.665.267-1.253.735-1.7a2.45 2.45 0 0 1 1.722-.674 2.43 2.43 0 0 1 1.705.675q.318.302.504.683V4.7a1.255 1.255 0 0 1 1.255-1.255h1.744A1.255 1.255 0 0 1 65.812 4.7v3.335a4.8 4.8 0 0 1 1.526-.246c.938 0 1.817.214 2.59.69a4.47 4.47 0 0 1 1.67 1.743v-.98a1.255 1.255 0 0 1 1.256-1.256h1.777c.233 0 .451.064.639.174a3.4 3.4 0 0 1 1.567-.372c.346 0 .861.02 1.285.232a1.25 1.25 0 0 1 .689 1.004 4.7 4.7 0 0 1 .853-.588c.795-.44 1.675-.647 2.61-.647 1.385 0 2.65.39 3.525 1.396.836.938 1.168 2.173 1.168 3.528q-.001.515-.056 1.051a1.255 1.255 0 0 1-.947 1.09l.408.952a1.255 1.255 0 0 1-.477 1.552c-.418.268-.92.463-1.458.612-.613.171-1.304.244-2.049.244-1.06 0-2.043-.207-2.886-.698l-.015-.008c-.798-.48-1.419-1.135-1.818-1.963l-.004-.008a5.8 5.8 0 0 1-.548-2.512q0-.429.053-.843a1.3 1.3 0 0 1-.333-.086l-.166-.004c-.223 0-.426.062-.643.228-.03.024-.142.139-.142.59v3.883a1.255 1.255 0 0 1-1.256 1.256h-1.777a1.255 1.255 0 0 1-1.256-1.256V15.69l-.032.057a4.8 4.8 0 0 1-1.86 1.833 5.04 5.04 0 0 1-2.484.634 4.5 4.5 0 0 1-1.935-.424 1.25 1.25 0 0 1-.764.258h-1.71a1.255 1.255 0 0 1-1.256-1.255V7.687a2.4 2.4 0 0 1-.428.625c.253.23.412.561.412.93v7.553a1.255 1.255 0 0 1-1.256 1.255h-1.843a1.25 1.25 0 0 1-.894-.373c-.228.23-.544.373-.894.373H51.32a1.255 1.255 0 0 1-1.256-1.255v-1.251l-.061.117a4.7 4.7 0 0 1-1.782 1.884 4.77 4.77 0 0 1-2.485.67 5.6 5.6 0 0 1-1.485-.188l.009 2.764a1.255 1.255 0 0 1-1.255 1.259h-1.729a1.255 1.255 0 0 1-1.255-1.255v-3.537a1.255 1.255 0 0 1-1.167.793h-1.679a1.25 1.25 0 0 1-.77-.263 4.5 4.5 0 0 1-1.945.429c-.885 0-1.724-.21-2.495-.632l-.017-.01a5 5 0 0 1-1.081-.836 1.255 1.255 0 0 1-1.254 1.312h-1.81a1.255 1.255 0 0 1-1.228-.99l-.782-3.625-2.044 3.939a1.25 1.25 0 0 1-1.115.676h-.098a1.25 1.25 0 0 1-1.116-.68l-2.061-3.994zM35.92 16.63l.207-.114.223-.15q.493-.356.735-.785l.061-.118.033 1.332h1.678V9.242h-1.694l-.033 1.267q-.133-.329-.526-.658l-.032-.028a3.2 3.2 0 0 0-.668-.428l-.27-.12a3.3 3.3 0 0 0-1.235-.23q-1.136-.001-1.974.493a3.36 3.36 0 0 0-1.3 1.382q-.445.89-.444 2.074 0 1.2.51 2.107a3.8 3.8 0 0 0 1.382 1.381 3.9 3.9 0 0 0 1.893.477q.795 0 1.455-.33zm-2.789-5.38q-.576.675-.575 1.762 0 1.102.559 1.794.576.675 1.645.675a2.25 2.25 0 0 0 .934-.19 2.2 2.2 0 0 0 .468-.29l.178-.161a2.2 2.2 0 0 0 .397-.561q.244-.5.244-1.15v-.115q0-.708-.296-1.267l-.043-.077a2.2 2.2 0 0 0-.633-.709l-.13-.086-.047-.028a2.1 2.1 0 0 0-1.073-.285q-1.052 0-1.629.692zm2.316 2.706c.163-.17.28-.407.28-.83v-.114c0-.292-.06-.508-.15-.68a.96.96 0 0 0-.353-.389.85.85 0 0 0-.464-.127c-.4 0-.56.114-.664.239l-.01.012c-.148.174-.275.45-.275.945 0 .506.122.801.27.99.097.11.266.224.68.224.303 0 .504-.09.687-.269zm7.545 1.705a2.6 2.6 0 0 0 .331.423q.319.33.755.548l.173.074q.65.255 1.49.255 1.02 0 1.844-.493a3.45 3.45 0 0 0 1.316-1.4q.493-.904.493-2.089 0-1.909-.988-2.913-.988-1.02-2.584-1.02-.898 0-1.575.347a3 3 0 0 0-.415.262l-.199.166a3.4 3.4 0 0 0-.64.82V9.242h-1.712v11.553h1.729l-.017-5.134zm.53-1.138q.206.29.48.5l.155.11.053.034q.51.296 1.119.297 1.07 0 1.645-.675.577-.69.576-1.762 0-1.119-.576-1.777-.558-.675-1.645-.675-.435 0-.835.16a2 2 0 0 0-.284.136 2 2 0 0 0-.363.254 2.2 2.2 0 0 0-.46.569l-.082.162a2.6 2.6 0 0 0-.213 1.072v.115q0 .707.296 1.267l.135.211zm.964-.818a1.1 1.1 0 0 0 .367.385.94.94 0 0 0 .476.118c.423 0 .59-.117.687-.23.159-.194.28-.478.28-.95 0-.53-.133-.8-.266-.952l-.021-.025c-.078-.094-.231-.221-.68-.221a1 1 0 0 0-.503.135l-.012.007a.86.86 0 0 0-.335.343c-.073.133-.132.324-.132.614v.115a1.4 1.4 0 0 0 .14.66zm15.7-6.222q.347-.346.346-.856a1.05 1.05 0 0 0-.345-.79 1.18 1.18 0 0 0-.84-.329q-.51 0-.855.33a1.05 1.05 0 0 0-.346.79q0 .51.346.855.345.346.856.346.51 0 .839-.346zm4.337 9.314.033-1.332q.191.403.59.747l.098.081a4 4 0 0 0 .316.224l.223.122a3.2 3.2 0 0 0 1.44.322 3.8 3.8 0 0 0 1.875-.477 3.5 3.5 0 0 0 1.382-1.366q.527-.89.526-2.09 0-1.184-.444-2.073a3.24 3.24 0 0 0-1.283-1.399q-.823-.51-1.942-.51a3.5 3.5 0 0 0-1.527.344l-.086.043-.165.09a3 3 0 0 0-.33.214q-.432.315-.656.707a2 2 0 0 0-.099.198l.082-1.283V4.701h-1.744v12.095zm.473-2.509a2.5 2.5 0 0 0 .566.7q.117.098.245.18l.144.08a2.1 2.1 0 0 0 .975.232q1.07 0 1.645-.675.576-.69.576-1.778 0-1.102-.576-1.777-.56-.691-1.645-.692a2.2 2.2 0 0 0-1.015.235q-.22.113-.415.282l-.15.142a2.1 2.1 0 0 0-.42.594q-.223.479-.223 1.1v.115q0 .705.293 1.26zm2.616-.293c.157-.191.28-.479.28-.967 0-.51-.13-.79-.276-.961l-.021-.026c-.082-.1-.232-.225-.67-.225a.87.87 0 0 0-.681.279l-.012.011c-.154.155-.274.38-.274.807v.115c0 .285.057.499.144.669a1.1 1.1 0 0 0 .367.405c.137.082.28.123.455.123.423 0 .59-.118.686-.23zm8.266-3.013q.345-.13.724-.14l.069-.002q.493 0 .642.099l.247-1.794q-.196-.099-.717-.099a2.3 2.3 0 0 0-.545.063 2 2 0 0 0-.411.148 2.2 2.2 0 0 0-.4.249 2.5 2.5 0 0 0-.485.499 2.7 2.7 0 0 0-.32.581l-.05.137v-1.48h-1.778v7.553h1.777v-3.884q0-.546.159-.943a1.5 1.5 0 0 1 .466-.636 2.5 2.5 0 0 1 .399-.253 2 2 0 0 1 .224-.099zm9.784 2.656.05-.922q0-1.743-.856-2.698-.838-.97-2.584-.97-1.119-.001-2.007.493a3.46 3.46 0 0 0-1.4 1.382q-.493.906-.493 2.106 0 1.07.428 1.975.428.89 1.332 1.432.906.526 2.255.526.973 0 1.668-.185l.044-.012.135-.04q.613-.184.984-.421l-.542-1.267q-.3.162-.642.274l-.297.087q-.51.131-1.3.131-.954 0-1.497-.444a1.6 1.6 0 0 1-.192-.193q-.366-.44-.512-1.234l-.004-.021zm-5.427-1.256-.003.022h3.752v-.138q-.011-.727-.288-1.118a1 1 0 0 0-.156-.176q-.46-.428-1.316-.428-.986 0-1.494.604-.379.45-.494 1.234zm-27.053 2.77V4.7h-1.86v12.095h5.333V15.15zm7.103-5.908v7.553h-1.843V9.242h1.843z'/%3E%3Cpath fill='%23fff' d='m19.63 11.151-.757-1.71-.345 1.71-1.12 5.644h-1.827L18.083 4.7h.197l3.325 6.533.988 2.19.988-2.19L26.839 4.7h.181l2.6 12.095h-1.81l-1.218-5.644-.362-1.71-.658 1.71-2.93 5.644h-.098l-2.913-5.644zm14.836 5.81q-1.02 0-1.893-.478a3.8 3.8 0 0 1-1.381-1.382q-.51-.906-.51-2.106 0-1.185.444-2.074a3.36 3.36 0 0 1 1.3-1.382q.839-.494 1.974-.494a3.3 3.3 0 0 1 1.234.231 3.3 3.3 0 0 1 .97.575q.396.33.527.659l.033-1.267h1.694v7.553H37.18l-.033-1.332q-.279.593-1.02 1.053a3.17 3.17 0 0 1-1.662.444zm.296-1.482q.938 0 1.58-.642.642-.66.642-1.711v-.115q0-.708-.296-1.267a2.2 2.2 0 0 0-.807-.872 2.1 2.1 0 0 0-1.119-.313q-1.053 0-1.629.692-.575.675-.575 1.76 0 1.103.559 1.795.577.675 1.645.675zm6.521-6.237h1.711v1.4q.906-1.597 2.83-1.597 1.596 0 2.584 1.02.988 1.005.988 2.914 0 1.185-.493 2.09a3.46 3.46 0 0 1-1.316 1.399 3.5 3.5 0 0 1-1.844.493q-.954 0-1.662-.329a2.67 2.67 0 0 1-1.086-.97l.017 5.134h-1.728zm4.048 6.22q1.07 0 1.645-.674.577-.69.576-1.762 0-1.119-.576-1.777-.558-.675-1.645-.675-.592 0-1.12.296-.51.28-.822.823-.296.527-.296 1.234v.115q0 .708.296 1.267.313.543.823.855.51.296 1.119.297z'/%3E%3Cpath fill='%23e1e3e9' d='M51.325 4.7h1.86v10.45h3.473v1.646h-5.333zm7.12 4.542h1.843v7.553h-1.843zm.905-1.415a1.16 1.16 0 0 1-.856-.346 1.17 1.17 0 0 1-.346-.856 1.05 1.05 0 0 1 .346-.79q.346-.329.856-.329.494 0 .839.33a1.05 1.05 0 0 1 .345.79 1.16 1.16 0 0 1-.345.855q-.33.346-.84.346zm7.875 9.133a3.17 3.17 0 0 1-1.662-.444q-.723-.46-1.004-1.053l-.033 1.332h-1.71V4.701h1.743v4.657l-.082 1.283q.279-.658 1.086-1.119a3.5 3.5 0 0 1 1.778-.477q1.119 0 1.942.51a3.24 3.24 0 0 1 1.283 1.4q.445.888.444 2.072 0 1.201-.526 2.09a3.5 3.5 0 0 1-1.382 1.366 3.8 3.8 0 0 1-1.876.477zm-.296-1.481q1.069 0 1.645-.675.577-.69.577-1.778 0-1.102-.577-1.776-.56-.691-1.645-.692a2.12 2.12 0 0 0-1.58.659q-.642.641-.642 1.694v.115q0 .71.296 1.267a2.4 2.4 0 0 0 .807.872 2.1 2.1 0 0 0 1.119.313zm5.927-6.237h1.777v1.481q.263-.757.856-1.217a2.14 2.14 0 0 1 1.349-.46q.527 0 .724.098l-.247 1.794q-.149-.099-.642-.099-.774 0-1.416.494-.626.493-.626 1.58v3.883h-1.777V9.242zm9.534 7.718q-1.35 0-2.255-.526-.904-.543-1.332-1.432a4.6 4.6 0 0 1-.428-1.975q0-1.2.493-2.106a3.46 3.46 0 0 1 1.4-1.382q.889-.495 2.007-.494 1.744 0 2.584.97.855.956.856 2.7 0 .444-.05.92h-5.43q.18 1.005.708 1.45.542.443 1.497.443.79 0 1.3-.131a4 4 0 0 0 .938-.362l.542 1.267q-.411.263-1.119.46-.708.198-1.711.197zm1.596-4.558q.016-1.02-.444-1.432-.46-.428-1.316-.428-1.728 0-1.991 1.86z'/%3E%3Cpath d='M5.074 15.948a.484.657 0 0 0-.486.659v1.84a.484.657 0 0 0 .486.659h4.101a.484.657 0 0 0 .486-.659v-1.84a.484.657 0 0 0-.486-.659zm3.56 1.16H5.617v.838h3.017z' style='fill:%23fff;fill-rule:evenodd;stroke-width:1.03600001'/%3E%3Cg style='stroke-width:1.12603545'%3E%3Cpath d='M-9.408-1.416c-3.833-.025-7.056 2.912-7.08 6.615-.02 3.08 1.653 4.832 3.107 6.268.903.892 1.721 1.74 2.32 2.902l-.525-.004c-.543-.003-.992.304-1.24.639a1.87 1.87 0 0 0-.362 1.121l-.011 1.877c-.003.402.104.787.347 1.125.244.338.688.653 1.23.656l4.142.028c.542.003.99-.306 1.238-.641a1.87 1.87 0 0 0 .363-1.121l.012-1.875a1.87 1.87 0 0 0-.348-1.127c-.243-.338-.688-.653-1.23-.656l-.518-.004c.597-1.145 1.425-1.983 2.348-2.87 1.473-1.414 3.18-3.149 3.2-6.226-.016-3.59-2.923-6.684-6.993-6.707m-.006 1.1v.002c3.274.02 5.92 2.532 5.9 5.6-.017 2.706-1.39 4.026-2.863 5.44-1.034.994-2.118 2.033-2.814 3.633-.018.041-.052.055-.075.065q-.013.004-.02.01a.34.34 0 0 1-.226.084.34.34 0 0 1-.224-.086l-.092-.077c-.699-1.615-1.768-2.669-2.781-3.67-1.454-1.435-2.797-2.762-2.78-5.478.02-3.067 2.7-5.545 5.975-5.523m-.02 2.826c-1.62-.01-2.944 1.315-2.955 2.96-.01 1.646 1.295 2.988 2.916 2.999h.002c1.621.01 2.943-1.316 2.953-2.961.011-1.646-1.294-2.988-2.916-2.998m-.005 1.1c1.017.006 1.829.83 1.822 1.89s-.83 1.874-1.848 1.867c-1.018-.006-1.829-.83-1.822-1.89s.83-1.874 1.848-1.868m-2.155 11.857 4.14.025c.271.002.49.305.487.676l-.013 1.875c-.003.37-.224.67-.495.668l-4.14-.025c-.27-.002-.487-.306-.485-.676l.012-1.875c.003-.37.224-.67.494-.668' style='color:%23000;font-style:normal;font-variant:normal;font-weight:400;font-stretch:normal;font-size:medium;line-height:normal;font-family:sans-serif;font-variant-ligatures:normal;font-variant-position:normal;font-variant-caps:normal;font-variant-numeric:normal;font-variant-alternates:normal;font-feature-settings:normal;text-indent:0;text-align:start;text-decoration:none;text-decoration-line:none;text-decoration-style:solid;text-decoration-color:%23000;letter-spacing:normal;word-spacing:normal;text-transform:none;writing-mode:lr-tb;direction:ltr;text-orientation:mixed;dominant-baseline:auto;baseline-shift:baseline;text-anchor:start;white-space:normal;shape-padding:0;clip-rule:evenodd;display:inline;overflow:visible;visibility:visible;opacity:1;isolation:auto;mix-blend-mode:normal;color-interpolation:sRGB;color-interpolation-filters:linearRGB;solid-color:%23000;solid-opacity:1;vector-effect:none;fill:%23000;fill-opacity:.4;fill-rule:evenodd;stroke:none;stroke-width:2.47727823;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:none;stroke-dashoffset:0;stroke-opacity:1;color-rendering:auto;image-rendering:auto;shape-rendering:auto;text-rendering:auto' transform='translate(15.553 2.85)scale(.88807)'/%3E%3Cpath d='M-9.415-.316C-12.69-.338-15.37 2.14-15.39 5.207c-.017 2.716 1.326 4.041 2.78 5.477 1.013 1 2.081 2.055 2.78 3.67l.092.076a.34.34 0 0 0 .225.086.34.34 0 0 0 .227-.083l.019-.01c.022-.009.057-.024.074-.064.697-1.6 1.78-2.64 2.814-3.634 1.473-1.414 2.847-2.733 2.864-5.44.02-3.067-2.627-5.58-5.901-5.601m-.057 8.784c1.621.011 2.944-1.315 2.955-2.96.01-1.646-1.295-2.988-2.916-2.999-1.622-.01-2.945 1.315-2.955 2.96s1.295 2.989 2.916 3' style='clip-rule:evenodd;fill:%23e1e3e9;fill-opacity:1;fill-rule:evenodd;stroke:none;stroke-width:2.47727823;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:.4' transform='translate(15.553 2.85)scale(.88807)'/%3E%3Cpath d='M-11.594 15.465c-.27-.002-.492.297-.494.668l-.012 1.876c-.003.371.214.673.485.675l4.14.027c.271.002.492-.298.495-.668l.012-1.877c.003-.37-.215-.672-.485-.674z' style='clip-rule:evenodd;fill:%23fff;fill-opacity:1;fill-rule:evenodd;stroke:none;stroke-width:2.47727823;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:.4' transform='translate(15.553 2.85)scale(.88807)'/%3E%3C/g%3E%3C/svg%3E\");background-repeat:no-repeat;cursor:pointer;display:block;height:23px;margin:0 0 -4px -4px;overflow:hidden;width:88px}a.maplibregl-ctrl-logo.maplibregl-compact{width:14px}@media (forced-colors:active){a.maplibregl-ctrl-logo{background-color:transparent;background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='88' height='23' fill='none'%3E%3Cpath fill='%23000' fill-opacity='.4' fill-rule='evenodd' d='M17.408 16.796h-1.827l2.501-12.095h.198l3.324 6.533.988 2.19.988-2.19 3.258-6.533h.181l2.6 12.095h-1.81l-1.218-5.644-.362-1.71-.658 1.71-2.929 5.644h-.098l-2.914-5.644-.757-1.71-.345 1.71zm1.958-3.42-.726 3.663a1.255 1.255 0 0 1-1.232 1.011h-1.827a1.255 1.255 0 0 1-1.229-1.509l2.501-12.095a1.255 1.255 0 0 1 1.23-1.001h.197a1.25 1.25 0 0 1 1.12.685l3.19 6.273 3.125-6.263a1.25 1.25 0 0 1 1.123-.695h.181a1.255 1.255 0 0 1 1.227.991l1.443 6.71a5 5 0 0 1 .314-.787l.009-.016a4.6 4.6 0 0 1 1.777-1.887c.782-.46 1.668-.667 2.611-.667a4.6 4.6 0 0 1 1.7.32l.306.134c.21-.16.474-.256.759-.256h1.694a1.255 1.255 0 0 1 1.212.925 1.255 1.255 0 0 1 1.212-.925h1.711c.284 0 .545.094.755.252.613-.3 1.312-.45 2.075-.45 1.356 0 2.557.445 3.482 1.4q.47.48.763 1.064V4.701a1.255 1.255 0 0 1 1.255-1.255h1.86A1.255 1.255 0 0 1 54.44 4.7v9.194h2.217c.19 0 .37.043.532.118v-4.77c0-.356.147-.678.385-.906a2.42 2.42 0 0 1-.682-1.71c0-.665.267-1.253.735-1.7a2.45 2.45 0 0 1 1.722-.674 2.43 2.43 0 0 1 1.705.675q.318.302.504.683V4.7a1.255 1.255 0 0 1 1.255-1.255h1.744A1.255 1.255 0 0 1 65.812 4.7v3.335a4.8 4.8 0 0 1 1.526-.246c.938 0 1.817.214 2.59.69a4.47 4.47 0 0 1 1.67 1.743v-.98a1.255 1.255 0 0 1 1.256-1.256h1.777c.233 0 .451.064.639.174a3.4 3.4 0 0 1 1.567-.372c.346 0 .861.02 1.285.232a1.25 1.25 0 0 1 .689 1.004 4.7 4.7 0 0 1 .853-.588c.795-.44 1.675-.647 2.61-.647 1.385 0 2.65.39 3.525 1.396.836.938 1.168 2.173 1.168 3.528q-.001.515-.056 1.051a1.255 1.255 0 0 1-.947 1.09l.408.952a1.255 1.255 0 0 1-.477 1.552c-.418.268-.92.463-1.458.612-.613.171-1.304.244-2.049.244-1.06 0-2.043-.207-2.886-.698l-.015-.008c-.798-.48-1.419-1.135-1.818-1.963l-.004-.008a5.8 5.8 0 0 1-.548-2.512q0-.429.053-.843a1.3 1.3 0 0 1-.333-.086l-.166-.004c-.223 0-.426.062-.643.228-.03.024-.142.139-.142.59v3.883a1.255 1.255 0 0 1-1.256 1.256h-1.777a1.255 1.255 0 0 1-1.256-1.256V15.69l-.032.057a4.8 4.8 0 0 1-1.86 1.833 5.04 5.04 0 0 1-2.484.634 4.5 4.5 0 0 1-1.935-.424 1.25 1.25 0 0 1-.764.258h-1.71a1.255 1.255 0 0 1-1.256-1.255V7.687a2.4 2.4 0 0 1-.428.625c.253.23.412.561.412.93v7.553a1.255 1.255 0 0 1-1.256 1.255h-1.843a1.25 1.25 0 0 1-.894-.373c-.228.23-.544.373-.894.373H51.32a1.255 1.255 0 0 1-1.256-1.255v-1.251l-.061.117a4.7 4.7 0 0 1-1.782 1.884 4.77 4.77 0 0 1-2.485.67 5.6 5.6 0 0 1-1.485-.188l.009 2.764a1.255 1.255 0 0 1-1.255 1.259h-1.729a1.255 1.255 0 0 1-1.255-1.255v-3.537a1.255 1.255 0 0 1-1.167.793h-1.679a1.25 1.25 0 0 1-.77-.263 4.5 4.5 0 0 1-1.945.429c-.885 0-1.724-.21-2.495-.632l-.017-.01a5 5 0 0 1-1.081-.836 1.255 1.255 0 0 1-1.254 1.312h-1.81a1.255 1.255 0 0 1-1.228-.99l-.782-3.625-2.044 3.939a1.25 1.25 0 0 1-1.115.676h-.098a1.25 1.25 0 0 1-1.116-.68l-2.061-3.994zM35.92 16.63l.207-.114.223-.15q.493-.356.735-.785l.061-.118.033 1.332h1.678V9.242h-1.694l-.033 1.267q-.133-.329-.526-.658l-.032-.028a3.2 3.2 0 0 0-.668-.428l-.27-.12a3.3 3.3 0 0 0-1.235-.23q-1.136-.001-1.974.493a3.36 3.36 0 0 0-1.3 1.382q-.445.89-.444 2.074 0 1.2.51 2.107a3.8 3.8 0 0 0 1.382 1.381 3.9 3.9 0 0 0 1.893.477q.795 0 1.455-.33zm-2.789-5.38q-.576.675-.575 1.762 0 1.102.559 1.794.576.675 1.645.675a2.25 2.25 0 0 0 .934-.19 2.2 2.2 0 0 0 .468-.29l.178-.161a2.2 2.2 0 0 0 .397-.561q.244-.5.244-1.15v-.115q0-.708-.296-1.267l-.043-.077a2.2 2.2 0 0 0-.633-.709l-.13-.086-.047-.028a2.1 2.1 0 0 0-1.073-.285q-1.052 0-1.629.692zm2.316 2.706c.163-.17.28-.407.28-.83v-.114c0-.292-.06-.508-.15-.68a.96.96 0 0 0-.353-.389.85.85 0 0 0-.464-.127c-.4 0-.56.114-.664.239l-.01.012c-.148.174-.275.45-.275.945 0 .506.122.801.27.99.097.11.266.224.68.224.303 0 .504-.09.687-.269zm7.545 1.705a2.6 2.6 0 0 0 .331.423q.319.33.755.548l.173.074q.65.255 1.49.255 1.02 0 1.844-.493a3.45 3.45 0 0 0 1.316-1.4q.493-.904.493-2.089 0-1.909-.988-2.913-.988-1.02-2.584-1.02-.898 0-1.575.347a3 3 0 0 0-.415.262l-.199.166a3.4 3.4 0 0 0-.64.82V9.242h-1.712v11.553h1.729l-.017-5.134zm.53-1.138q.206.29.48.5l.155.11.053.034q.51.296 1.119.297 1.07 0 1.645-.675.577-.69.576-1.762 0-1.119-.576-1.777-.558-.675-1.645-.675-.435 0-.835.16a2 2 0 0 0-.284.136 2 2 0 0 0-.363.254 2.2 2.2 0 0 0-.46.569l-.082.162a2.6 2.6 0 0 0-.213 1.072v.115q0 .707.296 1.267l.135.211zm.964-.818a1.1 1.1 0 0 0 .367.385.94.94 0 0 0 .476.118c.423 0 .59-.117.687-.23.159-.194.28-.478.28-.95 0-.53-.133-.8-.266-.952l-.021-.025c-.078-.094-.231-.221-.68-.221a1 1 0 0 0-.503.135l-.012.007a.86.86 0 0 0-.335.343c-.073.133-.132.324-.132.614v.115a1.4 1.4 0 0 0 .14.66zm15.7-6.222q.347-.346.346-.856a1.05 1.05 0 0 0-.345-.79 1.18 1.18 0 0 0-.84-.329q-.51 0-.855.33a1.05 1.05 0 0 0-.346.79q0 .51.346.855.345.346.856.346.51 0 .839-.346zm4.337 9.314.033-1.332q.191.403.59.747l.098.081a4 4 0 0 0 .316.224l.223.122a3.2 3.2 0 0 0 1.44.322 3.8 3.8 0 0 0 1.875-.477 3.5 3.5 0 0 0 1.382-1.366q.527-.89.526-2.09 0-1.184-.444-2.073a3.24 3.24 0 0 0-1.283-1.399q-.823-.51-1.942-.51a3.5 3.5 0 0 0-1.527.344l-.086.043-.165.09a3 3 0 0 0-.33.214q-.432.315-.656.707a2 2 0 0 0-.099.198l.082-1.283V4.701h-1.744v12.095zm.473-2.509a2.5 2.5 0 0 0 .566.7q.117.098.245.18l.144.08a2.1 2.1 0 0 0 .975.232q1.07 0 1.645-.675.576-.69.576-1.778 0-1.102-.576-1.777-.56-.691-1.645-.692a2.2 2.2 0 0 0-1.015.235q-.22.113-.415.282l-.15.142a2.1 2.1 0 0 0-.42.594q-.223.479-.223 1.1v.115q0 .705.293 1.26zm2.616-.293c.157-.191.28-.479.28-.967 0-.51-.13-.79-.276-.961l-.021-.026c-.082-.1-.232-.225-.67-.225a.87.87 0 0 0-.681.279l-.012.011c-.154.155-.274.38-.274.807v.115c0 .285.057.499.144.669a1.1 1.1 0 0 0 .367.405c.137.082.28.123.455.123.423 0 .59-.118.686-.23zm8.266-3.013q.345-.13.724-.14l.069-.002q.493 0 .642.099l.247-1.794q-.196-.099-.717-.099a2.3 2.3 0 0 0-.545.063 2 2 0 0 0-.411.148 2.2 2.2 0 0 0-.4.249 2.5 2.5 0 0 0-.485.499 2.7 2.7 0 0 0-.32.581l-.05.137v-1.48h-1.778v7.553h1.777v-3.884q0-.546.159-.943a1.5 1.5 0 0 1 .466-.636 2.5 2.5 0 0 1 .399-.253 2 2 0 0 1 .224-.099zm9.784 2.656.05-.922q0-1.743-.856-2.698-.838-.97-2.584-.97-1.119-.001-2.007.493a3.46 3.46 0 0 0-1.4 1.382q-.493.906-.493 2.106 0 1.07.428 1.975.428.89 1.332 1.432.906.526 2.255.526.973 0 1.668-.185l.044-.012.135-.04q.613-.184.984-.421l-.542-1.267q-.3.162-.642.274l-.297.087q-.51.131-1.3.131-.954 0-1.497-.444a1.6 1.6 0 0 1-.192-.193q-.366-.44-.512-1.234l-.004-.021zm-5.427-1.256-.003.022h3.752v-.138q-.011-.727-.288-1.118a1 1 0 0 0-.156-.176q-.46-.428-1.316-.428-.986 0-1.494.604-.379.45-.494 1.234zm-27.053 2.77V4.7h-1.86v12.095h5.333V15.15zm7.103-5.908v7.553h-1.843V9.242h1.843z'/%3E%3Cpath fill='%23fff' d='m19.63 11.151-.757-1.71-.345 1.71-1.12 5.644h-1.827L18.083 4.7h.197l3.325 6.533.988 2.19.988-2.19L26.839 4.7h.181l2.6 12.095h-1.81l-1.218-5.644-.362-1.71-.658 1.71-2.93 5.644h-.098l-2.913-5.644zm14.836 5.81q-1.02 0-1.893-.478a3.8 3.8 0 0 1-1.381-1.382q-.51-.906-.51-2.106 0-1.185.444-2.074a3.36 3.36 0 0 1 1.3-1.382q.839-.494 1.974-.494a3.3 3.3 0 0 1 1.234.231 3.3 3.3 0 0 1 .97.575q.396.33.527.659l.033-1.267h1.694v7.553H37.18l-.033-1.332q-.279.593-1.02 1.053a3.17 3.17 0 0 1-1.662.444zm.296-1.482q.938 0 1.58-.642.642-.66.642-1.711v-.115q0-.708-.296-1.267a2.2 2.2 0 0 0-.807-.872 2.1 2.1 0 0 0-1.119-.313q-1.053 0-1.629.692-.575.675-.575 1.76 0 1.103.559 1.795.577.675 1.645.675zm6.521-6.237h1.711v1.4q.906-1.597 2.83-1.597 1.596 0 2.584 1.02.988 1.005.988 2.914 0 1.185-.493 2.09a3.46 3.46 0 0 1-1.316 1.399 3.5 3.5 0 0 1-1.844.493q-.954 0-1.662-.329a2.67 2.67 0 0 1-1.086-.97l.017 5.134h-1.728zm4.048 6.22q1.07 0 1.645-.674.577-.69.576-1.762 0-1.119-.576-1.777-.558-.675-1.645-.675-.592 0-1.12.296-.51.28-.822.823-.296.527-.296 1.234v.115q0 .708.296 1.267.313.543.823.855.51.296 1.119.297z'/%3E%3Cpath fill='%23e1e3e9' d='M51.325 4.7h1.86v10.45h3.473v1.646h-5.333zm7.12 4.542h1.843v7.553h-1.843zm.905-1.415a1.16 1.16 0 0 1-.856-.346 1.17 1.17 0 0 1-.346-.856 1.05 1.05 0 0 1 .346-.79q.346-.329.856-.329.494 0 .839.33a1.05 1.05 0 0 1 .345.79 1.16 1.16 0 0 1-.345.855q-.33.346-.84.346zm7.875 9.133a3.17 3.17 0 0 1-1.662-.444q-.723-.46-1.004-1.053l-.033 1.332h-1.71V4.701h1.743v4.657l-.082 1.283q.279-.658 1.086-1.119a3.5 3.5 0 0 1 1.778-.477q1.119 0 1.942.51a3.24 3.24 0 0 1 1.283 1.4q.445.888.444 2.072 0 1.201-.526 2.09a3.5 3.5 0 0 1-1.382 1.366 3.8 3.8 0 0 1-1.876.477zm-.296-1.481q1.069 0 1.645-.675.577-.69.577-1.778 0-1.102-.577-1.776-.56-.691-1.645-.692a2.12 2.12 0 0 0-1.58.659q-.642.641-.642 1.694v.115q0 .71.296 1.267a2.4 2.4 0 0 0 .807.872 2.1 2.1 0 0 0 1.119.313zm5.927-6.237h1.777v1.481q.263-.757.856-1.217a2.14 2.14 0 0 1 1.349-.46q.527 0 .724.098l-.247 1.794q-.149-.099-.642-.099-.774 0-1.416.494-.626.493-.626 1.58v3.883h-1.777V9.242zm9.534 7.718q-1.35 0-2.255-.526-.904-.543-1.332-1.432a4.6 4.6 0 0 1-.428-1.975q0-1.2.493-2.106a3.46 3.46 0 0 1 1.4-1.382q.889-.495 2.007-.494 1.744 0 2.584.97.855.956.856 2.7 0 .444-.05.92h-5.43q.18 1.005.708 1.45.542.443 1.497.443.79 0 1.3-.131a4 4 0 0 0 .938-.362l.542 1.267q-.411.263-1.119.46-.708.198-1.711.197zm1.596-4.558q.016-1.02-.444-1.432-.46-.428-1.316-.428-1.728 0-1.991 1.86z'/%3E%3Cpath d='M5.074 15.948a.484.657 0 0 0-.486.659v1.84a.484.657 0 0 0 .486.659h4.101a.484.657 0 0 0 .486-.659v-1.84a.484.657 0 0 0-.486-.659zm3.56 1.16H5.617v.838h3.017z' style='fill:%23fff;fill-rule:evenodd;stroke-width:1.03600001'/%3E%3Cg style='stroke-width:1.12603545'%3E%3Cpath d='M-9.408-1.416c-3.833-.025-7.056 2.912-7.08 6.615-.02 3.08 1.653 4.832 3.107 6.268.903.892 1.721 1.74 2.32 2.902l-.525-.004c-.543-.003-.992.304-1.24.639a1.87 1.87 0 0 0-.362 1.121l-.011 1.877c-.003.402.104.787.347 1.125.244.338.688.653 1.23.656l4.142.028c.542.003.99-.306 1.238-.641a1.87 1.87 0 0 0 .363-1.121l.012-1.875a1.87 1.87 0 0 0-.348-1.127c-.243-.338-.688-.653-1.23-.656l-.518-.004c.597-1.145 1.425-1.983 2.348-2.87 1.473-1.414 3.18-3.149 3.2-6.226-.016-3.59-2.923-6.684-6.993-6.707m-.006 1.1v.002c3.274.02 5.92 2.532 5.9 5.6-.017 2.706-1.39 4.026-2.863 5.44-1.034.994-2.118 2.033-2.814 3.633-.018.041-.052.055-.075.065q-.013.004-.02.01a.34.34 0 0 1-.226.084.34.34 0 0 1-.224-.086l-.092-.077c-.699-1.615-1.768-2.669-2.781-3.67-1.454-1.435-2.797-2.762-2.78-5.478.02-3.067 2.7-5.545 5.975-5.523m-.02 2.826c-1.62-.01-2.944 1.315-2.955 2.96-.01 1.646 1.295 2.988 2.916 2.999h.002c1.621.01 2.943-1.316 2.953-2.961.011-1.646-1.294-2.988-2.916-2.998m-.005 1.1c1.017.006 1.829.83 1.822 1.89s-.83 1.874-1.848 1.867c-1.018-.006-1.829-.83-1.822-1.89s.83-1.874 1.848-1.868m-2.155 11.857 4.14.025c.271.002.49.305.487.676l-.013 1.875c-.003.37-.224.67-.495.668l-4.14-.025c-.27-.002-.487-.306-.485-.676l.012-1.875c.003-.37.224-.67.494-.668' style='color:%23000;font-style:normal;font-variant:normal;font-weight:400;font-stretch:normal;font-size:medium;line-height:normal;font-family:sans-serif;font-variant-ligatures:normal;font-variant-position:normal;font-variant-caps:normal;font-variant-numeric:normal;font-variant-alternates:normal;font-feature-settings:normal;text-indent:0;text-align:start;text-decoration:none;text-decoration-line:none;text-decoration-style:solid;text-decoration-color:%23000;letter-spacing:normal;word-spacing:normal;text-transform:none;writing-mode:lr-tb;direction:ltr;text-orientation:mixed;dominant-baseline:auto;baseline-shift:baseline;text-anchor:start;white-space:normal;shape-padding:0;clip-rule:evenodd;display:inline;overflow:visible;visibility:visible;opacity:1;isolation:auto;mix-blend-mode:normal;color-interpolation:sRGB;color-interpolation-filters:linearRGB;solid-color:%23000;solid-opacity:1;vector-effect:none;fill:%23000;fill-opacity:.4;fill-rule:evenodd;stroke:none;stroke-width:2.47727823;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:none;stroke-dashoffset:0;stroke-opacity:1;color-rendering:auto;image-rendering:auto;shape-rendering:auto;text-rendering:auto' transform='translate(15.553 2.85)scale(.88807)'/%3E%3Cpath d='M-9.415-.316C-12.69-.338-15.37 2.14-15.39 5.207c-.017 2.716 1.326 4.041 2.78 5.477 1.013 1 2.081 2.055 2.78 3.67l.092.076a.34.34 0 0 0 .225.086.34.34 0 0 0 .227-.083l.019-.01c.022-.009.057-.024.074-.064.697-1.6 1.78-2.64 2.814-3.634 1.473-1.414 2.847-2.733 2.864-5.44.02-3.067-2.627-5.58-5.901-5.601m-.057 8.784c1.621.011 2.944-1.315 2.955-2.96.01-1.646-1.295-2.988-2.916-2.999-1.622-.01-2.945 1.315-2.955 2.96s1.295 2.989 2.916 3' style='clip-rule:evenodd;fill:%23e1e3e9;fill-opacity:1;fill-rule:evenodd;stroke:none;stroke-width:2.47727823;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:.4' transform='translate(15.553 2.85)scale(.88807)'/%3E%3Cpath d='M-11.594 15.465c-.27-.002-.492.297-.494.668l-.012 1.876c-.003.371.214.673.485.675l4.14.027c.271.002.492-.298.495-.668l.012-1.877c.003-.37-.215-.672-.485-.674z' style='clip-rule:evenodd;fill:%23fff;fill-opacity:1;fill-rule:evenodd;stroke:none;stroke-width:2.47727823;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:.4' transform='translate(15.553 2.85)scale(.88807)'/%3E%3C/g%3E%3C/svg%3E\")}}@media (forced-colors:active) and (prefers-color-scheme:light){a.maplibregl-ctrl-logo{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='88' height='23' fill='none'%3E%3Cpath fill='%23000' fill-opacity='.4' fill-rule='evenodd' d='M17.408 16.796h-1.827l2.501-12.095h.198l3.324 6.533.988 2.19.988-2.19 3.258-6.533h.181l2.6 12.095h-1.81l-1.218-5.644-.362-1.71-.658 1.71-2.929 5.644h-.098l-2.914-5.644-.757-1.71-.345 1.71zm1.958-3.42-.726 3.663a1.255 1.255 0 0 1-1.232 1.011h-1.827a1.255 1.255 0 0 1-1.229-1.509l2.501-12.095a1.255 1.255 0 0 1 1.23-1.001h.197a1.25 1.25 0 0 1 1.12.685l3.19 6.273 3.125-6.263a1.25 1.25 0 0 1 1.123-.695h.181a1.255 1.255 0 0 1 1.227.991l1.443 6.71a5 5 0 0 1 .314-.787l.009-.016a4.6 4.6 0 0 1 1.777-1.887c.782-.46 1.668-.667 2.611-.667a4.6 4.6 0 0 1 1.7.32l.306.134c.21-.16.474-.256.759-.256h1.694a1.255 1.255 0 0 1 1.212.925 1.255 1.255 0 0 1 1.212-.925h1.711c.284 0 .545.094.755.252.613-.3 1.312-.45 2.075-.45 1.356 0 2.557.445 3.482 1.4q.47.48.763 1.064V4.701a1.255 1.255 0 0 1 1.255-1.255h1.86A1.255 1.255 0 0 1 54.44 4.7v9.194h2.217c.19 0 .37.043.532.118v-4.77c0-.356.147-.678.385-.906a2.42 2.42 0 0 1-.682-1.71c0-.665.267-1.253.735-1.7a2.45 2.45 0 0 1 1.722-.674 2.43 2.43 0 0 1 1.705.675q.318.302.504.683V4.7a1.255 1.255 0 0 1 1.255-1.255h1.744A1.255 1.255 0 0 1 65.812 4.7v3.335a4.8 4.8 0 0 1 1.526-.246c.938 0 1.817.214 2.59.69a4.47 4.47 0 0 1 1.67 1.743v-.98a1.255 1.255 0 0 1 1.256-1.256h1.777c.233 0 .451.064.639.174a3.4 3.4 0 0 1 1.567-.372c.346 0 .861.02 1.285.232a1.25 1.25 0 0 1 .689 1.004 4.7 4.7 0 0 1 .853-.588c.795-.44 1.675-.647 2.61-.647 1.385 0 2.65.39 3.525 1.396.836.938 1.168 2.173 1.168 3.528q-.001.515-.056 1.051a1.255 1.255 0 0 1-.947 1.09l.408.952a1.255 1.255 0 0 1-.477 1.552c-.418.268-.92.463-1.458.612-.613.171-1.304.244-2.049.244-1.06 0-2.043-.207-2.886-.698l-.015-.008c-.798-.48-1.419-1.135-1.818-1.963l-.004-.008a5.8 5.8 0 0 1-.548-2.512q0-.429.053-.843a1.3 1.3 0 0 1-.333-.086l-.166-.004c-.223 0-.426.062-.643.228-.03.024-.142.139-.142.59v3.883a1.255 1.255 0 0 1-1.256 1.256h-1.777a1.255 1.255 0 0 1-1.256-1.256V15.69l-.032.057a4.8 4.8 0 0 1-1.86 1.833 5.04 5.04 0 0 1-2.484.634 4.5 4.5 0 0 1-1.935-.424 1.25 1.25 0 0 1-.764.258h-1.71a1.255 1.255 0 0 1-1.256-1.255V7.687a2.4 2.4 0 0 1-.428.625c.253.23.412.561.412.93v7.553a1.255 1.255 0 0 1-1.256 1.255h-1.843a1.25 1.25 0 0 1-.894-.373c-.228.23-.544.373-.894.373H51.32a1.255 1.255 0 0 1-1.256-1.255v-1.251l-.061.117a4.7 4.7 0 0 1-1.782 1.884 4.77 4.77 0 0 1-2.485.67 5.6 5.6 0 0 1-1.485-.188l.009 2.764a1.255 1.255 0 0 1-1.255 1.259h-1.729a1.255 1.255 0 0 1-1.255-1.255v-3.537a1.255 1.255 0 0 1-1.167.793h-1.679a1.25 1.25 0 0 1-.77-.263 4.5 4.5 0 0 1-1.945.429c-.885 0-1.724-.21-2.495-.632l-.017-.01a5 5 0 0 1-1.081-.836 1.255 1.255 0 0 1-1.254 1.312h-1.81a1.255 1.255 0 0 1-1.228-.99l-.782-3.625-2.044 3.939a1.25 1.25 0 0 1-1.115.676h-.098a1.25 1.25 0 0 1-1.116-.68l-2.061-3.994zM35.92 16.63l.207-.114.223-.15q.493-.356.735-.785l.061-.118.033 1.332h1.678V9.242h-1.694l-.033 1.267q-.133-.329-.526-.658l-.032-.028a3.2 3.2 0 0 0-.668-.428l-.27-.12a3.3 3.3 0 0 0-1.235-.23q-1.136-.001-1.974.493a3.36 3.36 0 0 0-1.3 1.382q-.445.89-.444 2.074 0 1.2.51 2.107a3.8 3.8 0 0 0 1.382 1.381 3.9 3.9 0 0 0 1.893.477q.795 0 1.455-.33zm-2.789-5.38q-.576.675-.575 1.762 0 1.102.559 1.794.576.675 1.645.675a2.25 2.25 0 0 0 .934-.19 2.2 2.2 0 0 0 .468-.29l.178-.161a2.2 2.2 0 0 0 .397-.561q.244-.5.244-1.15v-.115q0-.708-.296-1.267l-.043-.077a2.2 2.2 0 0 0-.633-.709l-.13-.086-.047-.028a2.1 2.1 0 0 0-1.073-.285q-1.052 0-1.629.692zm2.316 2.706c.163-.17.28-.407.28-.83v-.114c0-.292-.06-.508-.15-.68a.96.96 0 0 0-.353-.389.85.85 0 0 0-.464-.127c-.4 0-.56.114-.664.239l-.01.012c-.148.174-.275.45-.275.945 0 .506.122.801.27.99.097.11.266.224.68.224.303 0 .504-.09.687-.269zm7.545 1.705a2.6 2.6 0 0 0 .331.423q.319.33.755.548l.173.074q.65.255 1.49.255 1.02 0 1.844-.493a3.45 3.45 0 0 0 1.316-1.4q.493-.904.493-2.089 0-1.909-.988-2.913-.988-1.02-2.584-1.02-.898 0-1.575.347a3 3 0 0 0-.415.262l-.199.166a3.4 3.4 0 0 0-.64.82V9.242h-1.712v11.553h1.729l-.017-5.134zm.53-1.138q.206.29.48.5l.155.11.053.034q.51.296 1.119.297 1.07 0 1.645-.675.577-.69.576-1.762 0-1.119-.576-1.777-.558-.675-1.645-.675-.435 0-.835.16a2 2 0 0 0-.284.136 2 2 0 0 0-.363.254 2.2 2.2 0 0 0-.46.569l-.082.162a2.6 2.6 0 0 0-.213 1.072v.115q0 .707.296 1.267l.135.211zm.964-.818a1.1 1.1 0 0 0 .367.385.94.94 0 0 0 .476.118c.423 0 .59-.117.687-.23.159-.194.28-.478.28-.95 0-.53-.133-.8-.266-.952l-.021-.025c-.078-.094-.231-.221-.68-.221a1 1 0 0 0-.503.135l-.012.007a.86.86 0 0 0-.335.343c-.073.133-.132.324-.132.614v.115a1.4 1.4 0 0 0 .14.66zm15.7-6.222q.347-.346.346-.856a1.05 1.05 0 0 0-.345-.79 1.18 1.18 0 0 0-.84-.329q-.51 0-.855.33a1.05 1.05 0 0 0-.346.79q0 .51.346.855.345.346.856.346.51 0 .839-.346zm4.337 9.314.033-1.332q.191.403.59.747l.098.081a4 4 0 0 0 .316.224l.223.122a3.2 3.2 0 0 0 1.44.322 3.8 3.8 0 0 0 1.875-.477 3.5 3.5 0 0 0 1.382-1.366q.527-.89.526-2.09 0-1.184-.444-2.073a3.24 3.24 0 0 0-1.283-1.399q-.823-.51-1.942-.51a3.5 3.5 0 0 0-1.527.344l-.086.043-.165.09a3 3 0 0 0-.33.214q-.432.315-.656.707a2 2 0 0 0-.099.198l.082-1.283V4.701h-1.744v12.095zm.473-2.509a2.5 2.5 0 0 0 .566.7q.117.098.245.18l.144.08a2.1 2.1 0 0 0 .975.232q1.07 0 1.645-.675.576-.69.576-1.778 0-1.102-.576-1.777-.56-.691-1.645-.692a2.2 2.2 0 0 0-1.015.235q-.22.113-.415.282l-.15.142a2.1 2.1 0 0 0-.42.594q-.223.479-.223 1.1v.115q0 .705.293 1.26zm2.616-.293c.157-.191.28-.479.28-.967 0-.51-.13-.79-.276-.961l-.021-.026c-.082-.1-.232-.225-.67-.225a.87.87 0 0 0-.681.279l-.012.011c-.154.155-.274.38-.274.807v.115c0 .285.057.499.144.669a1.1 1.1 0 0 0 .367.405c.137.082.28.123.455.123.423 0 .59-.118.686-.23zm8.266-3.013q.345-.13.724-.14l.069-.002q.493 0 .642.099l.247-1.794q-.196-.099-.717-.099a2.3 2.3 0 0 0-.545.063 2 2 0 0 0-.411.148 2.2 2.2 0 0 0-.4.249 2.5 2.5 0 0 0-.485.499 2.7 2.7 0 0 0-.32.581l-.05.137v-1.48h-1.778v7.553h1.777v-3.884q0-.546.159-.943a1.5 1.5 0 0 1 .466-.636 2.5 2.5 0 0 1 .399-.253 2 2 0 0 1 .224-.099zm9.784 2.656.05-.922q0-1.743-.856-2.698-.838-.97-2.584-.97-1.119-.001-2.007.493a3.46 3.46 0 0 0-1.4 1.382q-.493.906-.493 2.106 0 1.07.428 1.975.428.89 1.332 1.432.906.526 2.255.526.973 0 1.668-.185l.044-.012.135-.04q.613-.184.984-.421l-.542-1.267q-.3.162-.642.274l-.297.087q-.51.131-1.3.131-.954 0-1.497-.444a1.6 1.6 0 0 1-.192-.193q-.366-.44-.512-1.234l-.004-.021zm-5.427-1.256-.003.022h3.752v-.138q-.011-.727-.288-1.118a1 1 0 0 0-.156-.176q-.46-.428-1.316-.428-.986 0-1.494.604-.379.45-.494 1.234zm-27.053 2.77V4.7h-1.86v12.095h5.333V15.15zm7.103-5.908v7.553h-1.843V9.242h1.843z'/%3E%3Cpath fill='%23fff' d='m19.63 11.151-.757-1.71-.345 1.71-1.12 5.644h-1.827L18.083 4.7h.197l3.325 6.533.988 2.19.988-2.19L26.839 4.7h.181l2.6 12.095h-1.81l-1.218-5.644-.362-1.71-.658 1.71-2.93 5.644h-.098l-2.913-5.644zm14.836 5.81q-1.02 0-1.893-.478a3.8 3.8 0 0 1-1.381-1.382q-.51-.906-.51-2.106 0-1.185.444-2.074a3.36 3.36 0 0 1 1.3-1.382q.839-.494 1.974-.494a3.3 3.3 0 0 1 1.234.231 3.3 3.3 0 0 1 .97.575q.396.33.527.659l.033-1.267h1.694v7.553H37.18l-.033-1.332q-.279.593-1.02 1.053a3.17 3.17 0 0 1-1.662.444zm.296-1.482q.938 0 1.58-.642.642-.66.642-1.711v-.115q0-.708-.296-1.267a2.2 2.2 0 0 0-.807-.872 2.1 2.1 0 0 0-1.119-.313q-1.053 0-1.629.692-.575.675-.575 1.76 0 1.103.559 1.795.577.675 1.645.675zm6.521-6.237h1.711v1.4q.906-1.597 2.83-1.597 1.596 0 2.584 1.02.988 1.005.988 2.914 0 1.185-.493 2.09a3.46 3.46 0 0 1-1.316 1.399 3.5 3.5 0 0 1-1.844.493q-.954 0-1.662-.329a2.67 2.67 0 0 1-1.086-.97l.017 5.134h-1.728zm4.048 6.22q1.07 0 1.645-.674.577-.69.576-1.762 0-1.119-.576-1.777-.558-.675-1.645-.675-.592 0-1.12.296-.51.28-.822.823-.296.527-.296 1.234v.115q0 .708.296 1.267.313.543.823.855.51.296 1.119.297z'/%3E%3Cpath fill='%23e1e3e9' d='M51.325 4.7h1.86v10.45h3.473v1.646h-5.333zm7.12 4.542h1.843v7.553h-1.843zm.905-1.415a1.16 1.16 0 0 1-.856-.346 1.17 1.17 0 0 1-.346-.856 1.05 1.05 0 0 1 .346-.79q.346-.329.856-.329.494 0 .839.33a1.05 1.05 0 0 1 .345.79 1.16 1.16 0 0 1-.345.855q-.33.346-.84.346zm7.875 9.133a3.17 3.17 0 0 1-1.662-.444q-.723-.46-1.004-1.053l-.033 1.332h-1.71V4.701h1.743v4.657l-.082 1.283q.279-.658 1.086-1.119a3.5 3.5 0 0 1 1.778-.477q1.119 0 1.942.51a3.24 3.24 0 0 1 1.283 1.4q.445.888.444 2.072 0 1.201-.526 2.09a3.5 3.5 0 0 1-1.382 1.366 3.8 3.8 0 0 1-1.876.477zm-.296-1.481q1.069 0 1.645-.675.577-.69.577-1.778 0-1.102-.577-1.776-.56-.691-1.645-.692a2.12 2.12 0 0 0-1.58.659q-.642.641-.642 1.694v.115q0 .71.296 1.267a2.4 2.4 0 0 0 .807.872 2.1 2.1 0 0 0 1.119.313zm5.927-6.237h1.777v1.481q.263-.757.856-1.217a2.14 2.14 0 0 1 1.349-.46q.527 0 .724.098l-.247 1.794q-.149-.099-.642-.099-.774 0-1.416.494-.626.493-.626 1.58v3.883h-1.777V9.242zm9.534 7.718q-1.35 0-2.255-.526-.904-.543-1.332-1.432a4.6 4.6 0 0 1-.428-1.975q0-1.2.493-2.106a3.46 3.46 0 0 1 1.4-1.382q.889-.495 2.007-.494 1.744 0 2.584.97.855.956.856 2.7 0 .444-.05.92h-5.43q.18 1.005.708 1.45.542.443 1.497.443.79 0 1.3-.131a4 4 0 0 0 .938-.362l.542 1.267q-.411.263-1.119.46-.708.198-1.711.197zm1.596-4.558q.016-1.02-.444-1.432-.46-.428-1.316-.428-1.728 0-1.991 1.86z'/%3E%3Cpath d='M5.074 15.948a.484.657 0 0 0-.486.659v1.84a.484.657 0 0 0 .486.659h4.101a.484.657 0 0 0 .486-.659v-1.84a.484.657 0 0 0-.486-.659zm3.56 1.16H5.617v.838h3.017z' style='fill:%23fff;fill-rule:evenodd;stroke-width:1.03600001'/%3E%3Cg style='stroke-width:1.12603545'%3E%3Cpath d='M-9.408-1.416c-3.833-.025-7.056 2.912-7.08 6.615-.02 3.08 1.653 4.832 3.107 6.268.903.892 1.721 1.74 2.32 2.902l-.525-.004c-.543-.003-.992.304-1.24.639a1.87 1.87 0 0 0-.362 1.121l-.011 1.877c-.003.402.104.787.347 1.125.244.338.688.653 1.23.656l4.142.028c.542.003.99-.306 1.238-.641a1.87 1.87 0 0 0 .363-1.121l.012-1.875a1.87 1.87 0 0 0-.348-1.127c-.243-.338-.688-.653-1.23-.656l-.518-.004c.597-1.145 1.425-1.983 2.348-2.87 1.473-1.414 3.18-3.149 3.2-6.226-.016-3.59-2.923-6.684-6.993-6.707m-.006 1.1v.002c3.274.02 5.92 2.532 5.9 5.6-.017 2.706-1.39 4.026-2.863 5.44-1.034.994-2.118 2.033-2.814 3.633-.018.041-.052.055-.075.065q-.013.004-.02.01a.34.34 0 0 1-.226.084.34.34 0 0 1-.224-.086l-.092-.077c-.699-1.615-1.768-2.669-2.781-3.67-1.454-1.435-2.797-2.762-2.78-5.478.02-3.067 2.7-5.545 5.975-5.523m-.02 2.826c-1.62-.01-2.944 1.315-2.955 2.96-.01 1.646 1.295 2.988 2.916 2.999h.002c1.621.01 2.943-1.316 2.953-2.961.011-1.646-1.294-2.988-2.916-2.998m-.005 1.1c1.017.006 1.829.83 1.822 1.89s-.83 1.874-1.848 1.867c-1.018-.006-1.829-.83-1.822-1.89s.83-1.874 1.848-1.868m-2.155 11.857 4.14.025c.271.002.49.305.487.676l-.013 1.875c-.003.37-.224.67-.495.668l-4.14-.025c-.27-.002-.487-.306-.485-.676l.012-1.875c.003-.37.224-.67.494-.668' style='color:%23000;font-style:normal;font-variant:normal;font-weight:400;font-stretch:normal;font-size:medium;line-height:normal;font-family:sans-serif;font-variant-ligatures:normal;font-variant-position:normal;font-variant-caps:normal;font-variant-numeric:normal;font-variant-alternates:normal;font-feature-settings:normal;text-indent:0;text-align:start;text-decoration:none;text-decoration-line:none;text-decoration-style:solid;text-decoration-color:%23000;letter-spacing:normal;word-spacing:normal;text-transform:none;writing-mode:lr-tb;direction:ltr;text-orientation:mixed;dominant-baseline:auto;baseline-shift:baseline;text-anchor:start;white-space:normal;shape-padding:0;clip-rule:evenodd;display:inline;overflow:visible;visibility:visible;opacity:1;isolation:auto;mix-blend-mode:normal;color-interpolation:sRGB;color-interpolation-filters:linearRGB;solid-color:%23000;solid-opacity:1;vector-effect:none;fill:%23000;fill-opacity:.4;fill-rule:evenodd;stroke:none;stroke-width:2.47727823;stroke-linecap:butt;stroke-linejoin:miter;stroke-miterlimit:4;stroke-dasharray:none;stroke-dashoffset:0;stroke-opacity:1;color-rendering:auto;image-rendering:auto;shape-rendering:auto;text-rendering:auto' transform='translate(15.553 2.85)scale(.88807)'/%3E%3Cpath d='M-9.415-.316C-12.69-.338-15.37 2.14-15.39 5.207c-.017 2.716 1.326 4.041 2.78 5.477 1.013 1 2.081 2.055 2.78 3.67l.092.076a.34.34 0 0 0 .225.086.34.34 0 0 0 .227-.083l.019-.01c.022-.009.057-.024.074-.064.697-1.6 1.78-2.64 2.814-3.634 1.473-1.414 2.847-2.733 2.864-5.44.02-3.067-2.627-5.58-5.901-5.601m-.057 8.784c1.621.011 2.944-1.315 2.955-2.96.01-1.646-1.295-2.988-2.916-2.999-1.622-.01-2.945 1.315-2.955 2.96s1.295 2.989 2.916 3' style='clip-rule:evenodd;fill:%23e1e3e9;fill-opacity:1;fill-rule:evenodd;stroke:none;stroke-width:2.47727823;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:.4' transform='translate(15.553 2.85)scale(.88807)'/%3E%3Cpath d='M-11.594 15.465c-.27-.002-.492.297-.494.668l-.012 1.876c-.003.371.214.673.485.675l4.14.027c.271.002.492-.298.495-.668l.012-1.877c.003-.37-.215-.672-.485-.674z' style='clip-rule:evenodd;fill:%23fff;fill-opacity:1;fill-rule:evenodd;stroke:none;stroke-width:2.47727823;stroke-miterlimit:4;stroke-dasharray:none;stroke-opacity:.4' transform='translate(15.553 2.85)scale(.88807)'/%3E%3C/g%3E%3C/svg%3E\")}}.maplibregl-ctrl.maplibregl-ctrl-attrib{background-color:hsla(0,0%,100%,.5);margin:0;padding:0 5px}@media screen{.maplibregl-ctrl-attrib.maplibregl-compact{background-color:#fff;border-radius:12px;box-sizing:content-box;color:#000;margin:10px;min-height:20px;padding:2px 24px 2px 0;position:relative}.maplibregl-ctrl-attrib.maplibregl-compact-show{padding:2px 28px 2px 8px;visibility:visible}.maplibregl-ctrl-bottom-left>.maplibregl-ctrl-attrib.maplibregl-compact-show,.maplibregl-ctrl-top-left>.maplibregl-ctrl-attrib.maplibregl-compact-show{border-radius:12px;padding:2px 8px 2px 28px}.maplibregl-ctrl-attrib.maplibregl-compact .maplibregl-ctrl-attrib-inner{display:none}.maplibregl-ctrl-attrib-button{background-color:hsla(0,0%,100%,.5);background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' fill-rule='evenodd' viewBox='0 0 20 20'%3E%3Cpath d='M4 10a6 6 0 1 0 12 0 6 6 0 1 0-12 0m5-3a1 1 0 1 0 2 0 1 1 0 1 0-2 0m0 3a1 1 0 1 1 2 0v3a1 1 0 1 1-2 0'/%3E%3C/svg%3E\");border:0;border-radius:12px;box-sizing:border-box;cursor:pointer;display:none;height:24px;outline:none;position:absolute;right:0;top:0;width:24px}.maplibregl-ctrl-attrib summary.maplibregl-ctrl-attrib-button{-webkit-appearance:none;-moz-appearance:none;appearance:none;list-style:none}.maplibregl-ctrl-attrib summary.maplibregl-ctrl-attrib-button::-webkit-details-marker{display:none}.maplibregl-ctrl-bottom-left .maplibregl-ctrl-attrib-button,.maplibregl-ctrl-top-left .maplibregl-ctrl-attrib-button{left:0}.maplibregl-ctrl-attrib.maplibregl-compact .maplibregl-ctrl-attrib-button,.maplibregl-ctrl-attrib.maplibregl-compact-show .maplibregl-ctrl-attrib-inner{display:block}.maplibregl-ctrl-attrib.maplibregl-compact-show .maplibregl-ctrl-attrib-button{background-color:rgb(0 0 0/5%)}.maplibregl-ctrl-bottom-right>.maplibregl-ctrl-attrib.maplibregl-compact:after{bottom:0;right:0}.maplibregl-ctrl-top-right>.maplibregl-ctrl-attrib.maplibregl-compact:after{right:0;top:0}.maplibregl-ctrl-top-left>.maplibregl-ctrl-attrib.maplibregl-compact:after{left:0;top:0}.maplibregl-ctrl-bottom-left>.maplibregl-ctrl-attrib.maplibregl-compact:after{bottom:0;left:0}}@media screen and (forced-colors:active){.maplibregl-ctrl-attrib.maplibregl-compact:after{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' fill='%23fff' fill-rule='evenodd' viewBox='0 0 20 20'%3E%3Cpath d='M4 10a6 6 0 1 0 12 0 6 6 0 1 0-12 0m5-3a1 1 0 1 0 2 0 1 1 0 1 0-2 0m0 3a1 1 0 1 1 2 0v3a1 1 0 1 1-2 0'/%3E%3C/svg%3E\")}}@media screen and (forced-colors:active) and (prefers-color-scheme:light){.maplibregl-ctrl-attrib.maplibregl-compact:after{background-image:url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' fill-rule='evenodd' viewBox='0 0 20 20'%3E%3Cpath d='M4 10a6 6 0 1 0 12 0 6 6 0 1 0-12 0m5-3a1 1 0 1 0 2 0 1 1 0 1 0-2 0m0 3a1 1 0 1 1 2 0v3a1 1 0 1 1-2 0'/%3E%3C/svg%3E\")}}.maplibregl-ctrl-attrib a{color:rgba(0,0,0,.75);text-decoration:none}.maplibregl-ctrl-attrib a:hover{color:inherit;text-decoration:underline}.maplibregl-attrib-empty{display:none}.maplibregl-ctrl-scale{background-color:hsla(0,0%,100%,.75);border:2px solid #333;border-top:#333;box-sizing:border-box;color:#333;font-size:10px;padding:0 5px}.maplibregl-popup{display:flex;left:0;pointer-events:none;position:absolute;top:0;will-change:transform}.maplibregl-popup-anchor-top,.maplibregl-popup-anchor-top-left,.maplibregl-popup-anchor-top-right{flex-direction:column}.maplibregl-popup-anchor-bottom,.maplibregl-popup-anchor-bottom-left,.maplibregl-popup-anchor-bottom-right{flex-direction:column-reverse}.maplibregl-popup-anchor-left{flex-direction:row}.maplibregl-popup-anchor-right{flex-direction:row-reverse}.maplibregl-popup-tip{border:10px solid transparent;height:0;width:0;z-index:1}.maplibregl-popup-anchor-top .maplibregl-popup-tip{align-self:center;border-bottom-color:#fff;border-top:none}.maplibregl-popup-anchor-top-left .maplibregl-popup-tip{align-self:flex-start;border-bottom-color:#fff;border-left:none;border-top:none}.maplibregl-popup-anchor-top-right .maplibregl-popup-tip{align-self:flex-end;border-bottom-color:#fff;border-right:none;border-top:none}.maplibregl-popup-anchor-bottom .maplibregl-popup-tip{align-self:center;border-bottom:none;border-top-color:#fff}.maplibregl-popup-anchor-bottom-left .maplibregl-popup-tip{align-self:flex-start;border-bottom:none;border-left:none;border-top-color:#fff}.maplibregl-popup-anchor-bottom-right .maplibregl-popup-tip{align-self:flex-end;border-bottom:none;border-right:none;border-top-color:#fff}.maplibregl-popup-anchor-left .maplibregl-popup-tip{align-self:center;border-left:none;border-right-color:#fff}.maplibregl-popup-anchor-right .maplibregl-popup-tip{align-self:center;border-left-color:#fff;border-right:none}.maplibregl-popup-close-button{background-color:transparent;border:0;border-radius:0 3px 0 0;cursor:pointer;position:absolute;right:0;top:0}.maplibregl-popup-close-button:hover{background-color:rgb(0 0 0/5%)}.maplibregl-popup-content{background:#fff;border-radius:3px;box-shadow:0 1px 2px rgba(0,0,0,.1);padding:15px 10px;pointer-events:auto;position:relative}.maplibregl-popup-anchor-top-left .maplibregl-popup-content{border-top-left-radius:0}.maplibregl-popup-anchor-top-right .maplibregl-popup-content{border-top-right-radius:0}.maplibregl-popup-anchor-bottom-left .maplibregl-popup-content{border-bottom-left-radius:0}.maplibregl-popup-anchor-bottom-right .maplibregl-popup-content{border-bottom-right-radius:0}.maplibregl-popup-track-pointer{display:none}.maplibregl-popup-track-pointer *{pointer-events:none;-webkit-user-select:none;-moz-user-select:none;user-select:none}.maplibregl-map:hover .maplibregl-popup-track-pointer{display:flex}.maplibregl-map:active .maplibregl-popup-track-pointer{display:none}.maplibregl-marker{left:0;position:absolute;top:0;transition:opacity .2s;will-change:transform}.maplibregl-user-location-dot,.maplibregl-user-location-dot:before{background-color:#1da1f2;border-radius:50%;height:15px;width:15px}.maplibregl-user-location-dot:before{animation:maplibregl-user-location-dot-pulse 2s infinite;content:\"\";position:absolute}.maplibregl-user-location-dot:after{border:2px solid #fff;border-radius:50%;box-shadow:0 0 3px rgba(0,0,0,.35);box-sizing:border-box;content:\"\";height:19px;left:-2px;position:absolute;top:-2px;width:19px}@keyframes maplibregl-user-location-dot-pulse{0%{opacity:1;transform:scale(1)}70%{opacity:0;transform:scale(3)}to{opacity:0;transform:scale(1)}}.maplibregl-user-location-dot-stale{background-color:#aaa}.maplibregl-user-location-dot-stale:after{display:none}.maplibregl-user-location-accuracy-circle{background-color:#1da1f233;border-radius:100%;height:1px;width:1px}.maplibregl-crosshair,.maplibregl-crosshair .maplibregl-interactive,.maplibregl-crosshair .maplibregl-interactive:active{cursor:crosshair}.maplibregl-boxzoom{background:#fff;border:2px dotted #202020;height:0;left:0;opacity:.5;position:absolute;top:0;width:0}.maplibregl-cooperative-gesture-screen{align-items:center;background:rgba(0,0,0,.4);color:#fff;display:flex;font-size:1.4em;inset:0;justify-content:center;line-height:1.2;opacity:0;padding:1rem;pointer-events:none;position:absolute;transition:opacity 1s ease 1s;z-index:99999}.maplibregl-cooperative-gesture-screen.maplibregl-show{opacity:1;transition:opacity .05s}.maplibregl-cooperative-gesture-screen .maplibregl-mobile-message{display:none}@media (hover:none),(width <= 480px){.maplibregl-cooperative-gesture-screen .maplibregl-desktop-message{display:none}.maplibregl-cooperative-gesture-screen .maplibregl-mobile-message{display:block}}.maplibregl-pseudo-fullscreen{height:100%!important;left:0!important;position:fixed!important;top:0!important;width:100%!important;z-index:99999}\n\n\n@font-face { font-family: 'Orbitron'; src: url(data:font/woff2;base64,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) format('woff2'); font-weight: 400 900; font-display: swap; }\n@font-face { font-family: 'Inter'; src: url(data:font/woff2;base64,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) format('woff2'); font-weight: 100 900; font-display: swap; }\n\nhtml, body { margin: 0; min-height: 100%; height: 100%; }   /* Olly 1:56: % heights so iOS fills the real screen, dvh resolved to the safe-area height and left a band under the nav */\nbody { background: var(--pagebg, #07090b); -webkit-font-smoothing: antialiased; }\n/* First paint only; no remote assets, layout work or minimum display time. */\n#boot-splash { position:fixed; inset:0; z-index:1300; display:grid; place-items:center; overflow:auto; padding:24px;\n  box-sizing:border-box; color:#fff; font-family:Inter,Arial,sans-serif;\n  background:radial-gradient(ellipse 86% 34% at 50% 46%,#0b1c29 0%,#080d13 55%,#07090b 100%); }\n#boot-splash .cr-boot-core { min-width:0; display:grid; justify-items:center; text-align:center; margin-top:-12px; }\n#boot-splash .cr-logo { font-size:clamp(36px,14vw,62px); line-height:1; color:#fff; }\n.cr-boot-track { width:112px; height:2px; border-radius:2px; background:#213c4b; overflow:hidden; margin-top:30px; }\n.cr-boot-track::after { content:\"\"; display:block; width:44px; height:100%; border-radius:2px; background:#45c8ff;\n  transform:translateX(34px); animation:cr-boot-travel 1.15s ease-in-out infinite alternate; }\n.cr-boot-label { margin:13px 0 0; color:#9aafbd; font-size:11px; font-weight:650; text-transform:uppercase; letter-spacing:.19em; }\n#boot-long-note { color:#bccbd5; font-size:13px; line-height:1.5; margin:19px 0 0; max-width:255px; }\n#boot-retry { min-height:44px; margin-top:9px; padding:4px 14px; font:600 13px Inter,Arial,sans-serif;\n  color:#caedff; background:transparent; border:1px solid #34789b; border-radius:9px; }\n#boot-splash[data-leaving] { opacity:0; pointer-events:none; transition:opacity 160ms ease-out; }\n#boot-splash[data-leaving] .cr-boot-track::after { animation:none; }\n@keyframes cr-boot-travel { from { transform:translateX(0); } to { transform:translateX(68px); } }\n@media(prefers-reduced-motion:reduce) {\n  .cr-boot-track::after { animation:none; }\n  #boot-splash[data-leaving] { transition:none; }\n}\n\n[hidden] { display: none !important; }\n.cr-app {\n  --lime: #45c8ff; --lime-rgb: 69,200,255; --lime-deep: #1b7fc0;\n  --line: rgba(var(--lime-rgb),.38); --glow: #0c1626; --topglow: rgba(18,80,140,.4);\n  --ink: #eaf2f8; --card: #0b1016; --bgbase: #07090b;\n  --inkhi: #fff; --muted: #8d998c; --hair: #1a222a; --inbg: #05080b; --card2: #0f1519; --onlime: #07090b;\n  background: radial-gradient(120% 40% at 50% 0, var(--glow) 0, var(--bgbase) 60%);\n  color: var(--ink); position: fixed; inset: 0;   /* shell pinned to the visual viewport itself: no 100%/dvh chain for iOS to resolve short (dead band, floating nav, dead taps) */\n  display: flex; flex-direction: column;\n  font-family: 'Inter', 'Helvetica Neue', Arial, sans-serif; font-size: 14px; line-height: 1.45;\n}\n/* v0.9.46.30: no JS pixel height on the shell - position:fixed; inset:0 is the honest size; a measured height came back short of the fixed containing block on iOS and left a dead band under the nav (Olly, 28 Dec, light theme, Mini Map). */\n.cr-app * { box-sizing: border-box; }\nh1, h2, .cr-card-title, .cr-tab-label, .cr-btn, .cr-kicker, .cr-chip { font-family: 'Inter', 'Helvetica Neue', Arial, sans-serif; font-style: normal; }\n.cr-logo, .cr-title { font-family: 'Orbitron', 'Arial Black', sans-serif; font-style: italic; }\n\n/* top bar */\n.cr-topbar { display: flex; align-items: center; gap: 8px; padding: calc(14px + env(safe-area-inset-top, 0px)) 16px 10px; background: var(--bgbase); position: relative; z-index: 20; }\n.cr-logo { font-weight: 900; font-size: 24px; letter-spacing: .02em; color: var(--inkhi); flex: 1; margin: 0; }\n.cr-logo i { color: var(--xp,#a855f7); font-style: italic; }   /* note 15: logo dot takes the XP purple */\n.cr-demo-pill { font-size: 9px; letter-spacing: .2em; text-transform: uppercase; color: var(--lime); border: 1px solid var(--line); border-radius: 999px; padding: 4px 10px; }\n\n/* screens */\n.cr-main { flex: 1; display: flex; flex-direction: column; overflow-y: auto; }\n.cr-screen { padding: 4px 14px 16px; display: none; flex-direction: column; gap: 12px; }\n.cr-screen.active { display: flex; }\n.cr-screen-mini { padding: 0; flex: 1; }\n/* v0.9.26.13: keep the Mini Map alive while another tab is showing (it was display:none, so its drawing surface was torn down and came back blank on iPhone) */\n#view-minimap.cr-screen:not(.active) { display:flex; position:fixed; left:0; top:0; width:100%; height:100%; visibility:hidden; pointer-events:none; z-index:-1; }\n#view-minimap.cr-screen:not(.active) * { visibility:hidden !important; pointer-events:none !important; }\n\n.cr-title { margin: 6px 0 0; font-size: 26px; font-weight: 800; color: var(--inkhi); display: flex; align-items: center; gap: 10px; text-transform: uppercase; }\n.cr-bars { display: inline-flex; gap: 3px; transform: skewX(-20deg); }\n.cr-bars i { width: 5px; height: 20px; background: var(--lime); display: block; }\n.cr-kicker { margin: 0; font-size: 11px; color: var(--lime); text-transform: uppercase; letter-spacing: .12em; font-weight: 700; }\n.cr-small { margin: 0; font-size: 12px; color: var(--muted); }\n.cr-small b { color: var(--inkhi); }\n\n/* cards */\n.cr-card { background: linear-gradient(180deg, var(--card2), var(--card)); border: 1px solid var(--line); border-radius: 16px; padding: 14px; box-shadow: 0 0 18px rgba(var(--lime-rgb),.08), inset 0 0 20px rgba(var(--lime-rgb),.03); display: flex; flex-direction: column; gap: 6px; }\n.cr-card-title { margin: 0; font-size: 15px; font-weight: 800; color: var(--inkhi); text-transform: uppercase; }\n.cr-card.row { flex-direction: row; align-items: center; gap: 12px; }\n.cr-card[data-done=\"1\"] { border-color:rgba(69,200,255,.55); background:linear-gradient(180deg, var(--card2), var(--card)); box-shadow:none; }   /* completed: flat, no glow (Olly) */\n.cr-card[data-active=\"1\"] { border-color:rgba(69,200,255,.7); box-shadow:0 0 22px rgba(69,200,255,.34), inset 0 0 22px rgba(69,200,255,.08); }   /* in progress: glows */\n.cr-card[data-done=\"1\"] .cr-xp > div { background:var(--lime); }\n.cr-card[data-done=\"1\"] .cr-xptext { color:var(--lime); }\n.cr-chtick { display:inline-flex; align-items:center; justify-content:center; width:20px; height:20px; margin-right:8px; border-radius:50%; background:var(--lime); color:#04121a; vertical-align:-3px; }\n.cr-chdone-chip { display:inline-flex; align-items:center; gap:5px; font-size:11px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; color:#04121a; background:var(--lime); border-radius:999px; padding:3px 10px 3px 8px; white-space:nowrap; }\n.cr-chip { font-size: 11px; color: var(--lime); border: 1px solid var(--line); border-radius: 999px; padding: 3px 10px; white-space: nowrap; }\n.cr-note { margin: 0; font-size: 11.5px; color: var(--muted); }\n\n/* buttons */\n/* v0.9.46.23 PILL (Olly picked #4): full-round pills app-wide, primary with a dark drop shadow, dark grey secondary. */\n.cr-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; text-align: center; border: 0; border-radius: 999px; background: var(--lime); color: var(--onlime); font-size: 11.5px; font-weight: 900; text-transform: uppercase; letter-spacing: .1em; line-height: 1.1; white-space: nowrap; padding: 15px 14px; cursor: pointer; box-shadow: 0 4px 14px rgba(0,0,0,.5); }\n.cr-btn-sm { padding: 8px 14px; font-size: 10px; border-radius: 999px; box-shadow: 0 3px 10px rgba(0,0,0,.45); }\n.cr-licpill { border-radius: 999px; flex: none; }   /* same pill shape family as the XP chip above it */\n.cr-btn:active { transform: scale(.985); }\n\n/* mini map */\n#map-wrap { background:#0d1421; }   /* v0.9.26.12: while the map redraws it shows the map's own dark navy, never black */\n#map-wrap { position: relative; flex: 1; min-height: 320px; overflow: hidden; }\n#map { position: absolute; inset: 0; }\n.me-dot { width: 14px; height: 14px; border-radius: 50%; background: var(--lime); border: 3px solid #fff;\n          box-shadow: 0 0 0 5px rgba(var(--lime-rgb),.25), 0 0 12px rgba(var(--lime-rgb),.7); }\n.cr-mapbtn { position: absolute; z-index: 6; width: 46px; height: 46px; border-radius: 50%;\n             border: 1px solid var(--line); background: rgba(8,11,14,.88); color: var(--muted);\n             display: flex; align-items: center; justify-content: center; cursor: pointer; padding: 0; }\n.cr-mapbtn svg { width: 22px; height: 22px; }\n/* v0.9.15.3: one right-hand column, one size (46), one centre line (right:10), 8px apart: car 10, north 64, bump 118 */\n.cr-mapbtn.active { color: var(--lime); box-shadow: 0 0 12px rgba(var(--lime-rgb),.4); }\n#northbtn { right: 10px; top: calc(64px + var(--sat)); }\n#bumpbtn { right: 10px; top: calc(118px + var(--sat)); flex-direction: column; gap: 1px; color: var(--lime); border-color: rgba(var(--lime-rgb),.6); box-shadow: 0 0 12px rgba(var(--lime-rgb),.3); }\n#bumpbtn[hidden] { display: none; }\n#bumpbtn span { font: 800 7.5px 'Inter',Arial; letter-spacing: .08em; }\n#bumpbtn svg { width: 22px; height: 15px; }\n#bumpbtn:active { transform: scale(.94); }\n#spotcard { position: absolute; left: 10px; right: 10px; bottom: 12px; max-height: calc(100% - 20px); overflow-y: auto; z-index: 12; background: rgba(11,16,22,.96); border: 1px solid var(--line); border-radius: 14px; padding: 10px 12px; display: flex; flex-direction: column; gap: 8px; }\n#spotcard[hidden] { display: none; }\n.cr-spotpick { width: 30px; height: 40px; filter: drop-shadow(0 0 5px rgba(255,213,74,.5)) drop-shadow(0 2px 4px rgba(0,0,0,.5)); animation: cr-spotpick-pulse 1.6s ease-in-out infinite; }\n.cr-spotpick svg { width: 100%; height: 100%; display: block; }\n@keyframes cr-spotpick-pulse { 0%, 100% { filter: drop-shadow(0 0 4px rgba(255,213,74,.45)) drop-shadow(0 2px 4px rgba(0,0,0,.5)); } 50% { filter: drop-shadow(0 0 11px rgba(255,213,74,.8)) drop-shadow(0 2px 4px rgba(0,0,0,.5)); } }\n#bumptoast { position: absolute; z-index: 9; top: calc(120px + var(--sat)); left: 12px; right: 66px; max-width: 300px; background: rgba(7,9,11,.95); border: 1px solid var(--line); border-radius: 12px; padding: 8px 10px; display: flex; align-items: center; gap: 8px; font: 700 12px 'Inter',Arial; color: var(--inkhi); }\n#bumptoast[hidden] { display: none; }\n#bumptoast span { flex: 1; min-width: 0; }\n#bumptoast button { flex: none; border: 1px solid var(--line); background: none; color: var(--lime); font: 800 10px 'Inter',Arial; letter-spacing: .08em; border-radius: 8px; padding: 6px 10px; cursor: pointer; }\n#stylebtn { right: 10px; top: calc(64px + var(--sat)); }\n#recenter { right: 10px; top: calc(64px + var(--sat)); color: var(--lime); }\n.maplibregl-ctrl-attrib { font-size: 9px !important; }\n\n/* car pick overlay */\n.cr-carpick { position: absolute; left: 12px; right: 12px; bottom: 14px; z-index: 7; background: rgba(7,9,11,.94);\n              border: 1px solid var(--line); border-radius: 16px; padding: 14px 12px; display: flex; flex-direction: column;\n              gap: 10px; box-shadow: 0 8px 30px rgba(0,0,0,.5); }\n.cr-car { cursor: pointer; width: 100%; font-family: inherit; color: inherit; text-align: left; }\n.cr-car:active { transform: scale(.985); }\n.cr-car.picked { border-color: var(--lime); box-shadow: 0 0 14px rgba(var(--lime-rgb),.3); }\n.cr-carstate { position: absolute; left: 12px; top: calc(12px + var(--sat)); z-index: 7; display: flex; align-items: center; gap: 8px;\n               background: rgba(7,9,11,.9); border: 1px solid var(--line); border-radius: 999px; padding: 6px 8px 6px 12px;\n               font-size: 12px; color: var(--inkhi); }\n.cr-carstate .cr-change { background: none; border: 0; color: var(--lime); font: 700 10px 'Inter', Arial;\n                          letter-spacing: .1em; text-transform: uppercase; cursor: pointer; padding: 4px 6px; }\n\n/* home extras (demo styles) */\n.cr-row-between { display: flex; align-items: center; justify-content: space-between; gap: 8px; }\n.cr-h2 { margin: 6px 0 0; font-size: 15px; font-weight: 800; text-transform: uppercase; color: var(--inkhi); letter-spacing: .04em; }\n.cr-xp { height: 8px; border-radius: 99px; background: #1a221d; overflow: hidden; margin: 6px 0 2px; width: 100%; }\n.cr-xp div { height: 100%; background: linear-gradient(90deg, #b8860b, #e8b53a); box-shadow: 0 0 10px rgba(232,181,58,.55); border-radius: 99px; }\n.cr-quick { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }\n.cr-quick-btn { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 12px 4px; border: 1px solid var(--line); border-radius: 14px; background: var(--card); font-family: inherit; font-size: 11px; font-weight: 700; text-transform: uppercase; color: var(--inkhi); cursor: pointer; }\n.cr-quick-btn svg { width: 24px; height: 24px; color: var(--lime); }\n.cr-quick-btn:active { transform: scale(.985); }\n.cr-feature { position: relative; display: block; border: 1px solid var(--line); border-radius: 18px; overflow: hidden; background: var(--card); box-shadow: 0 0 22px rgba(var(--lime-rgb),.12); }\n.cr-feature-body { position: relative; z-index: 1; padding: 14px; display: flex; flex-direction: column; gap: 4px; min-height: 130px; justify-content: flex-start; }\n.cr-feature-body .cr-featbtns { margin-top:auto !important; padding-top:8px; }   /* v0.9.26.10: pill + text at the TOP of event cards, buttons stay at the bottom */\n/* v0.9.26.11: featured-card text at full brightness like the travelling light's peak */\n/* v0.9.26.12: the dark fade was painted ON TOP of the carousel text and buttons (the track's transform makes its own layer, and the card's ::after came later so it won). Put the fade under the text instead. */\n.cr-feature:has(.cr-car-cont)::after { display:none; }\n.cr-feature-gold .cr-car-cont::after { content:\"\"; position:absolute; inset:0; z-index:0; pointer-events:none; background:linear-gradient(180deg, rgba(7,9,11,.30), rgba(7,9,11,.30) 45%, rgba(7,9,11,.66)); }\n.cr-feature-gold .cr-tag.cr-tag-hot { background:linear-gradient(180deg,#ffe58a,#ffbf2e) !important; color:#1a1203 !important; box-shadow:0 0 14px rgba(255,200,60,.7); filter:saturate(1.15); }\n.cr-feature-gold .cr-feature-body .cr-feature-title, #view-home .cr-feature-gold .cr-feature-body .cr-feature-title { color:#ffd54a !important; opacity:1; text-shadow:0 0 14px rgba(255,200,60,.85), 0 1px 6px rgba(0,0,0,.85); }\n.cr-feature-gold .cr-feature-body .cr-small, .cr-feature-gold .cr-feature-body p:not(.cr-feature-title) { color:#fff !important; opacity:1; font-weight:600; text-shadow:0 0 8px rgba(255,255,255,.35), 0 1px 5px rgba(0,0,0,.9); }\n.cr-feature-gold .cr-feature-body .cr-small svg { color:#ffd54a; stroke:#ffd54a; opacity:1; }\n.cr-feature-title { margin: 2px 0; font-size: 20px; font-weight: 800; text-transform: uppercase; color: var(--inkhi); }\n.cr-tag { align-self: flex-start; background: var(--lime); color: var(--onlime); font-size: 10px; font-weight: 800; text-transform: uppercase; padding: 3px 12px 3px 10px; clip-path: polygon(0 0, 100% 0, calc(100% - 8px) 100%, 0 100%); }\n.cr-challenge { flex-direction: row; gap: 12px; align-items: center; }\n.cr-trophy { width: 46px; height: 46px; border: 1px solid rgba(232,181,58,.45); border-radius: 12px; display: grid; place-items: center; color: #e8b53a; flex: none; }\n.cr-trophy svg { width: 26px; height: 26px; }\n.cr-reward { white-space: nowrap; color: #e8b53a; font-size: 12px; font-weight: 800; }\n.cr-hscroll { display: flex; gap: 10px; overflow-x: auto; padding-bottom: 4px; }\n.cr-mini { flex: none; min-width: 128px; display: flex; flex-direction: column; gap: 2px; padding: 10px 12px; border: 1px solid var(--line); border-radius: 14px; background: var(--card); color: var(--inkhi); position: relative; }\n.cr-mini b { font-size: 12px; color: var(--lime); }\n.cr-mini span { font-size: 12px; }\n.cr-mini em { font-style: normal; font-size: 11px; color: var(--muted); }\n.cr-mini-dot { position: absolute; top: calc(12px + var(--sat)); right: 12px; width: 8px; height: 8px; border-radius: 50%; background: var(--lime); box-shadow: 0 0 0 4px rgba(var(--lime-rgb),.18); animation: cr-pulse 1.8s ease-out infinite; }\n@keyframes cr-pulse { 0% { box-shadow: 0 0 0 0 rgba(var(--lime-rgb),.5); } 100% { box-shadow: 0 0 0 10px rgba(var(--lime-rgb),0); } }\n.cr-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }\n.cr-stat { border: 1px solid var(--line); border-radius: 14px; padding: 10px 6px; text-align: center; background: var(--card); }\n.cr-stat b { display: block; font-size: 20px; color: var(--inkhi); font-weight: 800; }\n.cr-stat span { font-size: 10px; letter-spacing: .1em; text-transform: uppercase; color: var(--muted); }\n\n/* tab bar */\n.cr-tabbar { flex: none; box-sizing: border-box; --lime:#45c8ff; --lime-rgb:69,200,255; --line:rgba(69,200,255,.38); --bgbase:#07090b; display: grid; grid-template-columns: repeat(5, 1fr); gap: 2px; padding: 8px 8px calc(12px + env(safe-area-inset-bottom, 0px)); background: linear-gradient(180deg, color-mix(in srgb, var(--bgbase) 82%, transparent), var(--bgbase)); border-top: 1px solid var(--hair); }\nbody.onmap .cr-tabbar { padding-bottom: calc(6px + env(safe-area-inset-bottom, 0px)); }\nbody.onmap .cr-main { overflow: hidden; }\nbody.onmap #map-wrap { min-height: 0; }\n/* Fit the existing route HUD below the active-cruise anchor; all existing data and controls stay. */\n#map-wrap.navmode #routecard.hud { padding: 6px 9px 5px; }\n#map-wrap.navmode #routecard.hud .cr-hud-arrow { flex-basis:44px; height:44px; font-size:29px; line-height:42px; }\n#map-wrap.navmode #routecard.hud .cr-hud-dist b { font-size:30px; }\n#map-wrap.navmode #routecard.hud .cr-hud-ins { margin-top:2px; font-size:16px; line-height:1.1; }\n#map-wrap.navmode #routecard.hud .cr-hud-eta { padding-top:3px; line-height:1.15; }\nhtml[data-theme=\"dark\"] .maplibregl-ctrl-attrib,html:not([data-theme]) .maplibregl-ctrl-attrib{background-color:rgba(9,15,23,.82);color:#c6d5e4}html[data-theme=\"dark\"] .maplibregl-ctrl-attrib a,html:not([data-theme]) .maplibregl-ctrl-attrib a{color:#8fc4e6}html[data-theme=\"dark\"] .maplibregl-ctrl-attrib-button,html:not([data-theme]) .maplibregl-ctrl-attrib-button{background-color:rgba(9,15,23,.82);filter:invert(1) brightness(1.5) contrast(.9)}.cr-tab { display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 7px 0 6px; border-radius: 16px; color: var(--muted); background: none; border: 1px solid transparent; font-family: inherit; cursor: pointer; min-width: 0; }\n.cr-tab svg { width: 22px; height: 22px; }\n.cr-tab[hidden] { display: none; }\n.cr-tabbar.six { grid-template-columns: repeat(6, 1fr); gap: 1px; padding-left: 4px; padding-right: 4px; }\n.cr-tabbar.six .cr-tab-label { font-size: 8px; letter-spacing: 0; }\n.cr-tab-label { font-size: 8.5px; font-weight: 700; text-transform: uppercase; letter-spacing: .02em; }\n.cr-tab.active { color: var(--lime); background: rgba(var(--lime-rgb),.1); border-color: var(--line); box-shadow: 0 0 14px rgba(var(--lime-rgb),.25); }\n\n@media (min-width: 600px) { .cr-app { max-width: 460px; margin: 0 auto; border-left: 1px solid var(--hair); border-right: 1px solid var(--hair); } }\n\n/* ---- demo port ---- */\n.cr-app { --gold:#e8b53a; --gold-rgb:232,181,58; --on:#3ddc84; --off:#ff5c5c; --xp:#a855f7; --xp-rgb:168,85,247; }\n.cr-topbar { position: relative; }\n/* v0.9.21.0 full-screen cruising: the top bar steps aside, the map takes the space, and --sat pushes every top-anchored map control below the notch */\n:root { --sat: 0px; }\nbody.cruisefull { --sat: env(safe-area-inset-top, 0px); }\nbody.cruisefull .cr-topbar { display: none; }\n.cr-garage-pill { display:flex; align-items:center; gap:6px; line-height:1.1; border:1px solid var(--line); border-radius:12px; padding:7px 10px; background:none; color:var(--lime); font-family:inherit; cursor:pointer; }\n.cr-garage-pill svg { width:20px; height:20px; flex:none; }\n.cr-garage-pill b { font-size:10px; letter-spacing:.12em; }\n.cr-ic-btn { position:relative; width:36px; height:36px; border-radius:50%; border:1px solid var(--line); background:none; color:var(--muted); display:grid; place-items:center; cursor:pointer; padding:0; }\n.cr-ic-btn svg { width:19px; height:19px; }\n.cr-ping { position:absolute; top:6px; right:7px; width:8px; height:8px; border-radius:50%; background:var(--off); }\n.cr-foot { padding:6px 16px 10px; font-size:10.5px; color:var(--muted); text-align:center; }\n.cr-toast { position:fixed; left:50%; bottom:92px; transform:translateX(-50%); z-index:400; background:var(--card); color:#fff; border:1px solid var(--line); border-radius:999px; padding:9px 16px; font-size:12px; box-shadow:0 6px 24px rgba(0,0,0,.6); max-width:90%; text-align:center; }\n.cr-app svg { stroke-linecap:round; stroke-linejoin:round; }\n.cr-back { background:none; border:0; color:var(--lime); font:700 12px 'Inter',Arial; text-align:left; padding:6px 0 0; cursor:pointer; align-self:flex-start; }\n.cr-subtabs { display:flex; gap:6px; overflow-x:auto; }\n.cr-subtab { flex:none; border:1px solid var(--line); background:none; color:var(--muted); border-radius:999px; padding:7px 14px; font:700 11px 'Inter',Arial; text-transform:uppercase; letter-spacing:.06em; cursor:pointer; }\n.cr-subtab[aria-selected=\"true\"] { background:rgba(var(--lime-rgb),.14); color:var(--lime); box-shadow:0 0 12px rgba(var(--lime-rgb),.25); }\n.cr-pills { display:flex; gap:6px; flex-wrap:wrap; }\n.cr-pill { border:1px solid var(--line); background:none; color:var(--muted); border-radius:999px; padding:7px 12px; font:700 11px 'Inter',Arial; cursor:pointer; }\n.cr-pill[aria-pressed=\"true\"] { background:var(--lime); color:var(--onlime); }\n.cr-btn[data-variant=\"ghost\"] { background:#1b232b; color:var(--ink); border:0; box-shadow:none; }\nhtml[data-theme=light] .cr-btn[data-variant=\"ghost\"] { background:#e3eaf1; color:#1b2733; }\n.cr-btn[data-variant=\"done\"] { background:#14391f; color:#6bf5a6; border:1px solid rgba(61,220,132,.85); box-shadow:none; cursor:pointer; }\n.cr-btn:disabled { opacity:.55; }\n.cr-btnrow { display:flex; gap:8px; flex-wrap:wrap; margin-top:6px; }\n.cr-chip-hot { color:var(--gold); border-color:rgba(var(--gold-rgb),.5); }\n.cr-link { color:var(--lime); font-size:12px; font-weight:700; background:none; border:0; padding:0; cursor:pointer; font-family:inherit; text-align:left; }\n.cr-feature-img { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; opacity:.9; }\nsvg.cr-feature-img { filter:brightness(1.9) saturate(1.35); }   /* v0.9.26.7: the drawn scene (meets with no photo yet) was nearly black */\n.cr-feature::after { content:\"\"; position:absolute; inset:0; pointer-events:none; background:linear-gradient(180deg, rgba(7,9,11,.04), rgba(7,9,11,.34) 45%, rgba(7,9,11,.66)); }\n.cr-feature-big .cr-feature-body { min-height:190px; }\n.cr-feature-big.cr-feature-state .cr-feature-body { min-height:0; padding:12px; gap:6px; }\n.cr-feature-state .cr-featbtns { flex-wrap:wrap; }\n.cr-xp-notice { width:min(388px, calc(100% - 36px)); max-height:calc(100% - 32px); margin:auto; padding:20px 22px 16px; border:2px solid var(--lime); border-radius:16px; color:var(--inkhi); background:var(--card); box-shadow:0 0 26px rgba(var(--lime-rgb),.25); overflow:auto; text-align:center; }\n.cr-xp-notice::backdrop { background:rgba(3,7,11,.70); }\n.cr-xp-notice h2 { margin:0; font:900 clamp(15px, 5vw, 21px)/1.25 'Inter',Arial,sans-serif; letter-spacing:.055em; text-transform:uppercase; color:var(--lime); overflow-wrap:anywhere; }\n#xp-notice-award { margin:5px 0 11px; font:900 clamp(28px, 9vw, 44px)/1.15 'Inter',Arial,sans-serif; overflow-wrap:anywhere; }\n#xp-notice-bar { appearance:none; -webkit-appearance:none; display:block; width:100%; height:10px; border:0; border-radius:99px; overflow:hidden; background:var(--hair); accent-color:var(--lime); }\n#xp-notice-bar::-webkit-progress-bar { background:var(--hair); border-radius:99px; }\n#xp-notice-bar::-webkit-progress-value { background:var(--lime); border-radius:99px; }\n#xp-notice-bar::-moz-progress-bar { background:var(--lime); border-radius:99px; }\n#xp-notice-level, #xp-notice-label { margin:5px 0 0; font-size:12px; color:var(--muted); overflow-wrap:anywhere; }\n#xp-notice-done { margin-top:10px; min-height:44px; padding-inline:17px; }\n#xp-notice-done:focus-visible { outline:2px solid var(--lime); outline-offset:2px; }\nhtml[data-theme=\"light\"] .cr-xp-notice h2, html[data-theme=\"light\"] #xp-notice-done { color:var(--lime-deep); }\n.cr-tag-hot { background:var(--gold); }\n.cr-car { overflow:hidden; }\n.cr-spin { overflow:hidden; touch-action:pan-y; }\n.cr-track { display:flex; transform:translateX(-100%); }\n.cr-slide { flex:0 0 100%; min-width:0; display:flex; }\n.cr-slide > .cr-car-cont, .cr-slide > .cr-chcont { flex:1; min-width:0; }   /* any carousel source fills the slide */\n/* v0.9.26.1 (Olly 12:36): the card frame (border, stationary border, light streaks) stays permanently in place; only the content\n   inside it transitions. Slides carry content roots only, so a slide change never moves, fades or restarts the frame or its lights. */\n.cr-car-frame { padding:0 !important; display:block; overflow:hidden; }\n.cr-car-cont { position:relative; display:flex; }\n.cr-chcont { position:relative; display:flex; padding:14px; }\n.cr-car-card { width:100%; }\n.cr-spin-card { }   /* no preserve-3d/will-change: 3D compositing layers on Home can swallow iOS touches */\n.cr-evrow { display:flex; gap:10px; border:1px solid var(--line); border-radius:16px; background:var(--card); overflow:hidden; width:100%; text-align:left; color:inherit; font-family:inherit; padding:0; cursor:pointer; }\n.cr-evpop-img { display:block; width:100%; height:84px; object-fit:cover; border-radius:8px; margin-bottom:8px; }\n.cr-feature-img.cr-evphoto { opacity:.82; }\n.cr-evrow-img.cr-evphoto { object-position:center 30%; }\n.cr-evrow-img { width:96px; flex:none; align-self:stretch; object-fit:cover; background:var(--card); }\n.cr-evrow-body { padding:10px 10px 10px 0; display:flex; flex-direction:column; gap:3px; flex:1; min-width:0; }\n.cr-evlabel { font-size:10px; text-transform:uppercase; letter-spacing:.1em; color:var(--lime); font-weight:700; }\n.cr-evname { margin:0; font-size:14px; font-weight:800; color:var(--inkhi); }\n.cr-hero { position:relative; border:1px solid var(--line); border-radius:18px; overflow:hidden; min-height:170px; display:flex; align-items:flex-end; background:var(--card); }\n.cr-hero svg.cr-hero-img, .cr-hero img.cr-hero-img, .cr-hero span.cr-hero-img { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; }\n.cr-hero::after { content:\"\"; position:absolute; inset:0; pointer-events:none; background:linear-gradient(180deg, rgba(7,9,11,.03), rgba(7,9,11,.28) 55%, rgba(7,9,11,.62)); }\n.cr-hero-text { text-shadow:0 1px 6px rgba(0,0,0,.65); }\n.cr-hero-text { position:relative; z-index:1; padding:14px; display:flex; flex-direction:column; gap:3px; }\n.cr-hero-plate { margin:0; font:italic 900 22px 'Orbitron',Arial Black,sans-serif; color:#fff; }\n.cr-hero-model { margin:0; font-size:14px; color:var(--lime); font-weight:700; }\n.cr-avatars { display:flex; align-items:center; margin:6px 0; }\n.cr-avatars span { width:26px; height:26px; border-radius:50%; background:#12202c; border:1px solid var(--line); color:var(--lime); font-size:9px; font-weight:800; display:grid; place-items:center; margin-right:-6px; }\n.cr-avatars em { font-style:normal; font-size:12px; color:var(--muted); margin-left:14px; }\n.cr-specs { width:100%; border-collapse:collapse; font-size:13px; }\n.cr-specs td { padding:6px 0; border-bottom:1px solid var(--hair); vertical-align:top; }\n.cr-specs td:first-child { color:var(--muted); width:76px; }\n.cr-hostlink { flex-direction:row; align-items:center; justify-content:space-between; cursor:pointer; color:inherit; font-family:inherit; text-align:left; width:100%; }\n.cr-chev { font-size:24px; color:var(--lime); }\n.cr-toggle { display:flex; align-items:center; justify-content:space-between; gap:12px; }\n.cr-toggle-label { font-size:13px; font-weight:700; color:var(--inkhi); }\n.cr-toggle-hint { font-size:11.5px; color:var(--muted); }\n.cr-switch { flex:none; width:46px; height:26px; border-radius:99px; border:0; background:#3a1d1f; position:relative; cursor:pointer; box-shadow:inset 0 0 0 1px rgba(255,92,92,.6); }\n.cr-switch::after { content:\"\"; position:absolute; top:3px; left:3px; width:20px; height:20px; border-radius:50%; background:var(--off); transition:.15s; }\n.cr-switch[aria-checked=\"true\"] { background:#12301f; box-shadow:inset 0 0 0 1px rgba(61,220,132,.7); }\n.cr-switch[aria-checked=\"true\"]::after { left:23px; background:var(--on); }\n.cr-switch:disabled { opacity:.4; }\n.cr-badges { display:grid; grid-template-columns:1fr 1fr; gap:10px; }\n.cr-badge { display:flex; flex-direction:column; align-items:flex-start; gap:3px; border:1px solid rgba(var(--gold-rgb),.4); border-radius:14px; background:var(--card); padding:12px; color:#fff; font-family:inherit; text-align:left; cursor:pointer; }\n.cr-badge svg { width:24px; height:24px; color:var(--gold); fill:none; stroke:currentColor; stroke-width:1.8; }\n.cr-badge b { font-size:13px; } .cr-badge span { font-size:11px; color:var(--muted); }\n.cr-ladder { display:flex; flex-direction:column; gap:8px; }\n.cr-rung { display:flex; align-items:center; gap:12px; border:1px solid var(--line); border-radius:14px; padding:10px 12px; background:var(--card); }\n.cr-rung[data-state=\"now\"] { border-color:var(--gold); box-shadow:0 0 14px rgba(var(--gold-rgb),.25); }\n.cr-rung[data-state=\"locked\"] { opacity:.55; }\n.cr-rung-n { width:28px; height:28px; border-radius:50%; background:#12202c; color:var(--lime); display:grid; place-items:center; font-weight:800; font-size:12px; flex:none; }\n.cr-rung[data-state=\"now\"] .cr-rung-n { background:var(--gold); color:#07090b; }\n.cr-rung-name { margin:0; font-weight:800; color:var(--inkhi); font-size:13px; } .cr-rung-name em { font-style:normal; color:var(--gold); font-size:11px; margin-left:6px; }\n.cr-rung-flag { font-size:11px; font-weight:800; color:var(--gold); }\n.cr-reward-card[data-locked=\"true\"] { opacity:.55; }\n.cr-result { border:1px solid var(--line); border-radius:14px; padding:12px; background:rgba(var(--lime-rgb),.06); font-size:13px; color:var(--inkhi); display:block; }\n.cr-viewfinder { position:relative; height:220px; border:1px solid var(--line); border-radius:18px; background:var(--inbg); display:flex; flex-direction:column; align-items:center; justify-content:center; gap:12px; overflow:hidden; }\n.cr-vf-corner { position:absolute; width:26px; height:26px; border:3px solid var(--lime); }\n.cr-vf-corner.tl { top:12px; left:12px; border-right:0; border-bottom:0; } .cr-vf-corner.tr { top:12px; right:12px; border-left:0; border-bottom:0; }\n.cr-vf-corner.bl { bottom:12px; left:12px; border-right:0; border-top:0; } .cr-vf-corner.br { bottom:12px; right:12px; border-left:0; border-top:0; }\n.cr-scanline { position:absolute; left:14px; right:14px; height:2px; background:var(--lime); box-shadow:0 0 12px var(--lime); animation:cr-scan 1.2s ease-in-out infinite alternate; }\n@keyframes cr-scan { from { top:20px; } to { top:195px; } }\n.cr-vf-hint { font-size:12px; color:var(--muted); text-transform:uppercase; letter-spacing:.1em; }\n.cr-field { display:flex; flex-direction:column; gap:4px; }\n.cr-field label { font-size:11px; color:var(--lime); text-transform:uppercase; letter-spacing:.1em; font-weight:700; }\n.cr-field input { background:var(--inbg); border:1px solid var(--line); border-radius:10px; color:var(--inkhi); padding:11px 12px; font:14px 'Inter',Arial; width:100%; }\n.cr-form { gap:12px; }\n.cr-sms { border-radius:16px; background:#142029; color:var(--inkhi); padding:12px 14px; font-size:13px; }\n.cr-sms-from { font-size:10px; text-transform:uppercase; letter-spacing:.1em; color:var(--lime); margin-bottom:4px; }\n.cr-plan { position:relative; }\n.cr-plan-feats { margin:2px 0 6px; padding-left:18px; font-size:12.5px; color:var(--muted); }\n.cr-plan-tag { align-self:flex-start; background:var(--gold); color:#07090b; font-size:10px; font-weight:800; padding:2px 10px; border-radius:99px; text-transform:uppercase; }\n.cr-plan-num { position:absolute; right:14px; bottom:8px; font:italic 900 34px 'Orbitron',Arial; color:rgba(var(--lime-rgb),.1); }\n.cr-plan-top { border-color:var(--gold); box-shadow:0 0 18px rgba(var(--gold-rgb),.2); }\n.cr-build-title { margin:0; font:800 12px 'Inter'; letter-spacing:.14em; color:var(--lime); }\n.cr-build-cat { margin:8px 0 2px; font-size:10px; text-transform:uppercase; letter-spacing:.12em; color:var(--muted); font-weight:700; }\n.cr-build-line { display:flex; justify-content:space-between; gap:10px; margin:0; padding:5px 0; border-bottom:1px solid var(--hair); font-size:13px; }\n.cr-build-line span { color:var(--muted); } .cr-build-line b { color:var(--inkhi); text-align:right; }\n/* mini map top controls */\n.cr-mini-topbar { position:absolute; left:0; right:0; top:0; z-index:8; display:flex; gap:6px; padding:calc(10px + var(--sat)) 66px 0 10px; }\n.cr-mini-textbtn { flex:1; background:rgba(7,9,11,.92); border:1px solid var(--line); color:var(--muted); border-radius:999px; padding:9px 6px; font:700 10.5px 'Inter',Arial; letter-spacing:.08em; cursor:pointer; text-align:center; white-space:nowrap; }\n.cr-mini-textbtn b { color:var(--lime); }\n.cr-mini-textbtn svg { width:12px; height:12px; vertical-align:-2px; fill:none; stroke:currentColor; stroke-width:2; }\n.cr-mini-lockcard { position:absolute; left:12px; right:12px; top:calc(58px + var(--sat)); z-index:9; background:rgba(7,9,11,.96); border:1px solid var(--line); border-radius:16px; padding:14px; display:flex; flex-direction:column; gap:8px; }\n.cr-mini-locktitle { font-weight:800; font-size:12px; color:var(--inkhi); letter-spacing:.06em; }\n.cr-mini-lockbadge { align-self:flex-start; border:1px solid rgba(var(--gold-rgb),.5); color:var(--gold); font-size:10px; font-weight:800; padding:3px 10px; border-radius:99px; }\n.cr-followlist { position:absolute; left:12px; right:12px; top:calc(58px + var(--sat)); z-index:9; background:rgba(7,9,11,.96); border:1px solid var(--line); border-radius:16px; padding:8px; display:flex; flex-direction:column; }\n.cr-followlist button { background:none; border:0; border-bottom:1px solid var(--hair); color:var(--inkhi); text-align:left; padding:10px 6px; font:700 13px 'Inter'; cursor:pointer; }\n.cr-followlist small { display:block; color:var(--muted); font-weight:400; font-size:11px; }\n#carstate { top:calc(58px + var(--sat)) !important; }\n.cr-feedline { margin:0 0 8px; color:var(--muted); }   /* v0.9.46.35: feed size line, only at 10+ meets */\n#presencelost { position:absolute; left:12px; right:12px; bottom:calc(14px + var(--rch, 0px)); z-index:8; display:flex; align-items:center; justify-content:space-between; gap:10px; background:rgba(7,9,11,.94); border:1px solid var(--line); border-radius:14px; padding:10px 12px; color:var(--inkhi); font-size:12.5px; box-shadow:0 8px 30px rgba(0,0,0,.5); }\n#presencelost[hidden] { display:none; }\n#presencelost .cr-btn { flex:none; }   /* v0.9.46.34: the way back from another device cruise */\n#northbtn { top:calc(64px + var(--sat)) !important; }\n.cr-pin { border-left:3px solid var(--lime); }\n\n.cr-quick { grid-template-columns: repeat(4, 1fr) !important; gap: 8px !important; }\n.cr-quick-btn { padding: 12px 2px !important; font-size: 10px !important; }\n.onmap .cr-foot-note { display:none; }\n\n/* ---- XP purple (Olly, Dec 2): tier XP bars + XP text; trophies and other bars stay gold ---- */\n.cr-xp div { background:linear-gradient(90deg,#5b21b6,#c084fc); box-shadow:0 0 12px rgba(192,132,252,.6); }\n.cr-xptext { color:var(--xp) !important; }\n/* ---- beta auth overlay + cruiser dots + inputs ---- */\n#auth { position:fixed; inset:0; z-index:100; background:#07090d; overflow-y:auto; display:flex; align-items:flex-start; justify-content:center; padding:48px 18px; color:#eaf2f8; --lime:#45c8ff; --lime-rgb:69,200,255; --lime-deep:#1b7fc0; --line:rgba(69,200,255,.38); --ink:#eaf2f8; --card:#0b1016; --gold:#e8b53a; --gold-rgb:232,181,58; --on:#3ddc84; --off:#ff5c5c; --xp:#a855f7; --xp-rgb:168,85,247; }\n#auth[hidden] { display:none; }\n.cr-auth-box { width:100%; max-width:340px; display:flex; flex-direction:column; gap:10px; }\n.cr-in { background:var(--card); border:1px solid var(--line); border-radius:10px; color:var(--inkhi); padding:9px 10px; font:400 13px 'Inter',Arial; min-width:0; }\n.cr-dot { position:relative; width:14px; height:14px; }\n.cr-dot-pt { position:absolute; inset:0; border-radius:50%; background:var(--lime); border:2px solid #07090d; box-shadow:0 0 8px rgba(var(--lime-rgb),.8); }\n.cr-dot-lbl { position:absolute; top:15px; left:50%; transform:translateX(-50%); font:700 9px 'Inter',Arial; color:#fff; background:rgba(7,9,13,.78); padding:1px 5px; border-radius:6px; white-space:nowrap; }\n\n/* ---- route card on the mini map ---- */\n#routecard { position:absolute; left:10px; right:10px; bottom:12px; z-index:9; display:flex; align-items:center; justify-content:space-between; gap:10px; background:rgba(11,16,22,.94); border:1px solid var(--line); border-radius:14px; padding:10px 12px; }\n\n/* ---- screen lock + iOS zoom fixes (Olly, Dec 2) ---- */\nhtml, body { overscroll-behavior:none; height:100%; }\nbody { overflow:hidden; }\n.cr-app { overflow:hidden; }   /* shell size comes from position:fixed inset:0 on .cr-app itself */\n.cr-main { min-height:0; }\n#auth, #auth * { box-sizing:border-box; }\n.cr-field input, .cr-in { font-size:16px; }\n\n/* ---- home lock, contained carousels, no page pinch ---- */\n.home-lock .cr-main { overflow:hidden; }\n.cr-hscroll { overscroll-behavior:contain; }\n.cr-app, #auth, #cam { touch-action:manipulation; }\n/* ---- scan camera overlay ---- */\n#cam { position:fixed; inset:0; z-index:120; background:#000; display:flex; flex-direction:column; color:#eaf2f8; --lime:#45c8ff; --lime-rgb:69,200,255; --lime-deep:#1b7fc0; --line:rgba(69,200,255,.38); --ink:#eaf2f8; --card:#0b1016; --gold:#e8b53a; --gold-rgb:232,181,58; --on:#3ddc84; --off:#ff5c5c; --xp:#a855f7; --xp-rgb:168,85,247; }\n#cam[hidden] { display:none; }\n#cam, #cam * { box-sizing:border-box; }\n#cam video { flex:1; width:100%; object-fit:cover; background:#000; }\n.cr-cam-bar { display:flex; gap:10px; justify-content:space-between; align-items:center; padding:14px 16px calc(16px + env(safe-area-inset-bottom,0px)); background:#07090d; }\n.cr-cam-msg { margin:0; padding:12px 18px; color:#ffb3b3; font-size:13px; text-align:center; background:#07090d; }\n.cr-cam-msg:empty { display:none; padding:0; }\n\n/* ---- Home fit: compress Home so the whole screen fits the viewport with no scroll/wobble (Olly 12:14) ---- */\n#view-home { gap:7px; padding:4px 14px 8px; }\n#view-home .cr-car-compact .cr-feature-body { min-height:0; padding:8px 12px; gap:2px; }\n#view-home > .cr-card { padding:10px 12px; gap:4px; }\n#view-home .cr-quick-btn { padding:8px 2px !important; gap:4px; }\n#view-home .cr-quick-btn svg { width:20px; height:20px; }\n#view-home .cr-feature-big .cr-feature-body { min-height:120px; padding:10px 12px; }\n#view-home .cr-feature-title { font-size:18px; }\n#view-home .cr-challenge { padding:10px 12px; gap:10px; }\n#view-home .cr-challenge .cr-trophy { width:38px; height:38px; }\n#view-home .cr-h2 { margin:0; font-size:13px; }\n#view-home .cr-mini { padding:8px 10px; min-width:120px; }\n#view-home .cr-stats { gap:8px; }\n/* v0.9.26.15 (Olly, circled on his Home shot): challenge description line, the progress count and the stat-tile labels read pure white; every Home challenge card (daily and monthly) shares the one rule */\n#view-home .cr-challenge .cr-small { color:var(--inkhi); }\n/* v0.9.26.17 (Olly): challenge descriptions take the featured-meet detail font - Inter, weight 600, same size; white on Home as before, unchanged colour on the Events challenges tab */\n.cr-chaldesc { font-weight:600; }\n@media (max-height:700px) { #view-home .cr-chaldesc { font-size:10.5px; line-height:1.3; } }\n#view-home .cr-stat > span { color:var(--inkhi); }\n#view-home .cr-stat { padding:8px 4px; }\n/* ---- short screens (iPhone SE 375x667, Safari with toolbars up): compress Home until it fits with no scroll (Olly 12:14). Placed last so it beats the gold-card title rules. ---- */\n@media (min-height:701px) and (max-height:820px) {\n  #view-home { gap:5px; }\n    #view-home > .cr-card { padding:8px 12px; }\n  #view-home .cr-feature-big .cr-feature-body { min-height:96px; }\n  #view-home .cr-car-compact .cr-feature-body { padding:6px 12px; }\n  #view-home .cr-feature-gold .cr-feature-title { font-size:16px; }\n}\n@media (max-height:700px) {\n  #view-home { gap:3px; padding:0 12px 4px; }\n    #view-home > .cr-card { padding:4px 10px; gap:2px; }\n  #view-home .cr-quick-btn { padding:4px 2px !important; gap:2px; }\n  #view-home .cr-quick-btn svg { width:15px; height:15px; }\n  #view-home .cr-feature-big .cr-feature-body { min-height:0; }\n  #view-home .cr-car-compact .cr-feature-body { padding:4px 10px; gap:1px; }\n  #view-home .cr-feature-title, #view-home .cr-feature-gold .cr-feature-title { font-size:14px; }\n  #view-home .cr-feature-body .cr-small { font-size:10.5px; line-height:1.3; }\n  #view-home .cr-car-compact .cr-tag { font-size:9px; padding:2px 8px; }\n  #view-home .cr-car-compact .cr-btn { padding:6px 12px; font-size:11px; }\n  #view-home .cr-challenge { padding:4px 10px; gap:6px; }\n  #view-home .cr-challenge .cr-trophy { width:26px; height:26px; }\n  #view-home .cr-h2 { font-size:11px; }\n  #view-home .cr-mini { padding:4px 8px; min-width:100px; }\n  #view-home .cr-stats { gap:4px; }\n  #view-home .cr-stat { padding:4px 2px; }\n  .cr-foot { padding:2px 12px 4px; font-size:9px; }\n}\n\n/* ---- events map (Events > Map) ---- */\n.cr-evmap { height:min(62vh, 620px); min-height:340px; border:1px solid var(--line); border-radius:18px; overflow:hidden; background:var(--card); }\n.cr-evmap .maplibregl-popup-content { border-radius:12px; padding:10px 12px; box-shadow:0 4px 18px rgba(0,0,0,.25); }\n.cr-evpop p { margin:0 0 2px; }\n.cr-evpop .cr-card-title { font-size:13px; }\n.cr-evpop .cr-small { font-size:11px; }\n.cr-evpop .cr-card-title { color:var(--inkhi); }\n.cr-evpop .cr-small { color:var(--muted); }\n\n/* ---- typed event pins + filter legend (Olly 1:02) ---- */\n.cr-pinw { width:30px; height:36px; }   /* the MapLibre marker element: size only, no position/margin (item 8) */\n.cr-pin { position:relative; width:30px; height:30px; margin:0; border-radius:50%; display:grid; place-items:center; border:2px solid #fff; box-shadow:0 2px 8px rgba(0,0,0,.35); }\n.cr-pin::after { content:\"\"; position:absolute; left:50%; bottom:-8px; transform:translateX(-50%); border:5px solid transparent; border-top-width:8px; }\n.cr-pin svg { width:15px; height:15px; color:#fff; }\n.cr-pin-meets { background:#45c8ff; } .cr-pin-meets::after { border-top-color:#45c8ff; }\n.cr-pin-drives { background:#a855f7; } .cr-pin-drives::after { border-top-color:#a855f7; }\n.cr-pin-sm { width:20px; height:20px; margin:0; border-width:1.5px; flex:none; }\n.cr-pin-sm::after { display:none; }\n.cr-pin-sm svg { width:11px; height:11px; }\n.cr-evmap-wrap { position:relative; }\n.cr-evfilter { position:absolute; top:10px; right:10px; z-index:5; display:flex; align-items:center; gap:5px; background:var(--card); color:var(--inkhi); border:1px solid var(--line); border-radius:999px; padding:7px 13px; font-family:inherit; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:.05em; cursor:pointer; }\n.cr-evfilter svg { width:12px; height:12px; color:var(--lime); }\n.cr-evfilter.on { border-color:var(--lime); box-shadow:0 0 10px rgba(var(--lime-rgb),.35); }\n.cr-evlegend { position:absolute; top:48px; right:10px; z-index:5; background:var(--card); border:1px solid var(--line); border-radius:14px; padding:6px; display:flex; flex-direction:column; gap:4px; min-width:150px; box-shadow:0 6px 20px rgba(0,0,0,.5); }\n.cr-evlegend-row { display:flex; align-items:center; gap:8px; background:none; border:none; color:var(--inkhi); font-family:inherit; font-size:12px; font-weight:700; padding:6px 8px; border-radius:9px; cursor:pointer; text-align:left; }\n.cr-evlegend-row.off { opacity:.4; }\n.cr-evlegend-state { margin-left:auto; font-size:10px; font-weight:400; color:var(--muted); text-transform:uppercase; }\n\n/* Featured cards: gold badge/border/accents + Orbitron titles (Olly: \"gold badge accents border\", not whole-card fill) */\n.cr-feature-gold { border-color: rgba(var(--gold-rgb), .55); box-shadow: 0 0 24px rgba(var(--gold-rgb), .22); }\n.cr-feature-gold .cr-feature-title, #view-home .cr-feature-gold .cr-feature-title { font-family: 'Orbitron', 'Arial Black', sans-serif; font-style: italic; font-weight: 700; font-size: 17px; letter-spacing: .05em; color: #fff3cc; text-shadow: 0 1px 6px rgba(0,0,0,.75); }\n\n/* Featured cards: gold Join button (Olly 4:46), dark text like the base button; ghost/Joined state untouched */\n.cr-feature-gold .cr-btn:not([data-variant=ghost]) { background: var(--gold); box-shadow: 0 0 16px rgba(var(--gold-rgb), .35); }\n.cr-feature-gold .cr-btn-sm:not([data-variant=ghost]) { box-shadow: none; }\n\n/* ---- build 6 additions ---- */\n/* item 3: Nearby card titles never run under the live dot */\n.cr-mini b { display:block; padding-right:22px; overflow-wrap:anywhere; }\n/* item 2: Home scrolls only if the viewport is genuinely too short for it (never clips) */\n.home-lock .cr-main { overflow-y:auto; overscroll-behavior:contain; }\n#dbg { position:fixed; left:8px; top:calc(8px + env(safe-area-inset-top,0px)); z-index:300; margin:0; padding:10px 12px; background:rgba(0,0,0,.92); color:#9ff; border:1px solid #45c8ff; border-radius:10px; font:11px/1.45 ui-monospace,Menlo,monospace; white-space:pre-wrap; }\n/* item 6: mini map bar JOIN / SEARCH / PARK + car circle */\n.cr-mini-topbar { align-items:stretch; }\n.cr-mini-textbtn { min-height:38px; display:flex; align-items:center; justify-content:center; gap:5px; }\n.cr-mini-textbtn[disabled] { opacity:.38; cursor:default; }\n.cr-carcircle { position:absolute; right:10px; top:calc(10px + var(--sat)); z-index:9; }\n.cr-carcircle svg { width:24px; height:24px; }\n.cr-mini-card { flex-direction:column; position:absolute; left:12px; right:12px; top:calc(58px + var(--sat)); z-index:9; background:rgba(7,9,11,.96); border:1px solid var(--line); border-radius:16px; padding:12px; display:flex; flex-direction:column; gap:8px; }\n.cr-srow { display:flex; gap:8px; }\n.cr-srow input { flex:1; min-width:0; background:var(--card); color:var(--inkhi); border:1px solid var(--line); border-radius:10px; padding:10px 12px; font:16px 'Inter',Arial; }\n.cr-sres { background:none; border:0; border-bottom:1px solid var(--hair); color:var(--inkhi); text-align:left; padding:9px 4px; font:600 13px 'Inter',Arial; cursor:pointer; }\n.cr-sres small { display:block; color:var(--muted); font-weight:400; font-size:11px; }\n#destpick { position:absolute; left:10px; right:10px; bottom:12px; z-index:10; background:rgba(11,16,22,.96); border:1px solid var(--line); border-radius:14px; padding:10px 12px; display:flex; flex-direction:column; gap:8px; }\n#destpick .cr-row2 { display:flex; gap:8px; }\n#destpick .cr-row2 .cr-btn { flex:1; padding:10px 6px; font-size:11px; letter-spacing:.05em; }\n.cr-lead { background:linear-gradient(90deg,#5b21b6,#c084fc) !important; color:var(--inkhi) !important; box-shadow:0 0 12px rgba(168,85,247,.45) !important; }\n.cr-lead.locked { filter:grayscale(1); opacity:.4; box-shadow:none !important; }\n.cr-lockhint { margin:0; font-size:10.5px; color:var(--muted); }\n#map { -webkit-touch-callout:none; -webkit-user-select:none; user-select:none; }\n/* item 10: garage photos */\n.cr-hero.cr-hero-tap { cursor:pointer; }\n.cr-pgrid { display:grid; grid-template-columns:repeat(3,1fr); gap:6px; }\n.cr-pthumb { position:relative; aspect-ratio:1; border-radius:10px; overflow:hidden; background:var(--card); border:1px solid var(--line); padding:0; cursor:pointer; }\n.cr-pthumb img { width:100%; height:100%; object-fit:cover; display:block; opacity:0; transition:opacity .25s ease; }   /* v0.9.9.1: tiles fade in over the dark skeleton, never a blank hole */\n.cr-pthumb img.ld { opacity:1; }\n.cr-pthumb .cr-cover-tag { position:absolute; left:4px; top:4px; font:800 8px 'Inter',Arial; letter-spacing:.08em; background:var(--lime); color:#001; border-radius:99px; padding:2px 6px; }\n.cr-upload { border:1.5px dashed var(--line); border-radius:14px; padding:16px; text-align:center; color:#cfe; font:700 12px 'Inter',Arial; cursor:pointer; background:rgba(69,200,255,.05); display:block; }\n.cr-upload input { display:none; }\n.cr-spotph { display:flex; flex-wrap:wrap; gap:6px; margin:8px 0; }\n.cr-spotph img { width:64px; height:64px; border-radius:10px; object-fit:cover; display:block; border:1px solid var(--hair); }\n.cr-spotph a { position:relative; display:block; }\n.cr-spotph .cr-rev { position:absolute; left:2px; bottom:2px; background:rgba(7,9,11,.85); color:var(--lime); font:700 8px 'Inter',Arial; padding:1px 5px; border-radius:6px; text-transform:uppercase; letter-spacing:.4px; }\n.cr-spotph-i { display:flex; flex-direction:column; gap:4px; }\n.cr-spotph-b { display:flex; gap:4px; }\n.cr-spotph-b .cr-btn { padding:3px 8px; font-size:10px; }\n.cr-spotadd { display:flex; align-items:center; gap:10px; width:100%; margin-top:6px; padding:10px 12px; border:1px solid var(--line); border-radius:14px; background:rgba(69,200,255,.06); color:var(--inkhi); font:700 13px 'Inter',Arial; cursor:pointer; text-align:left; }\n.cr-spotadd svg { width:26px; height:26px; fill:var(--lime); flex:none; }\n.cr-spotadd span { display:flex; flex-direction:column; gap:1px; }\n.cr-spotadd small { color:var(--lime); font:600 10px 'Inter',Arial; letter-spacing:.3px; }\n.cr-spot-h { font-family:'Orbitron',sans-serif; letter-spacing:.5px; }\n.cr-xpchip { color:var(--lime); border-color:var(--lime); }\n.cr-spot-addr { color:var(--inkhi); }\n#pview { position:fixed; inset:0; z-index:140; background:#000; display:flex; flex-direction:column; color:#eaf2f8; font-family:Inter,Arial,sans-serif; --lime:#45c8ff; --lime-rgb:69,200,255; --lime-deep:#1b7fc0; --line:rgba(69,200,255,.38); --ink:#eaf2f8; --card:#0b1016; --off:#ff5c5c; }\n#pview, #pview * { box-sizing:border-box; }\n#pview[hidden] { display:none; }\n#pview .cr-pv-track { flex:1; display:flex; overflow-x:auto; scroll-snap-type:x mandatory; overscroll-behavior:contain; -webkit-overflow-scrolling:touch; }\n/* form sheet: stable body-level overlay for every data-entry form; view re-renders cannot reach it */\n#csheet { position:fixed; inset:0; z-index:150; display:flex; align-items:flex-end; justify-content:center; font-family:Inter,Arial,sans-serif; color:#eaf2f8; --lime:#45c8ff; --lime-rgb:69,200,255; --lime-deep:#1b7fc0; --line:rgba(69,200,255,.38); --ink:#eaf2f8; --card:#0b1016; --off:#ff5c5c; }\n#csheet, #csheet * { box-sizing:border-box; }\n#csheet[hidden] { display:none; }\n#csheet .cr-fs-back { position:absolute; inset:0; background:rgba(0,0,0,.72); }\n#csheet .cr-fs-card { position:relative; width:100%; max-width:430px; max-height:86vh; overflow-y:auto; -webkit-overflow-scrolling:touch; background:var(--card); border:1px solid var(--line); border-bottom:none; border-radius:16px 16px 0 0; padding:16px 16px calc(16px + env(safe-area-inset-bottom)); }\n#csheet .cr-field { margin-bottom:10px; }\n#pview .cr-pv-slide { flex:0 0 100%; scroll-snap-align:center; display:flex; align-items:center; justify-content:center; position:relative; }\n#pview img { max-width:100%; max-height:100%; object-fit:contain; }\n#pview .cr-pv-crop { position:absolute; inset:0; }   /* v0.9.8.4: a cropped photo shows its saved framing in the viewer too */\n#pview .cr-pv-crop img { max-width:none; max-height:none; object-fit:fill; }\n#pview .cr-pv-crop .cr-cropcov-bg { width:100%; height:100%; object-fit:cover; }\n#pview .cr-pv-bar { display:flex; gap:8px; justify-content:space-between; align-items:center; padding:12px 14px calc(14px + env(safe-area-inset-bottom,0px)); background:#07090d; }\n.cr-ver { text-align:center; font:700 10.5px 'Inter',Arial; letter-spacing:.08em; color:var(--muted); margin:6px 0 0; }\n#map-wrap.pinning #carpick { display:none; }\n/* build 8: the car pick sits ABOVE the route card instead of under it (--rch = route card height + gap, set by a ResizeObserver) */\n#map-wrap .cr-carpick { bottom: calc(14px + var(--rch, 0px)); }\n\n/* build 9: attendee tiers. >100 purple, >500 gold (strictly). Featured events are excluded in evTier(). */\n.t-purple { --tier:#a855f7; } .t-gold { --tier:var(--gold); }\n.cr-pin.t-purple, .cr-pin.t-gold { background:var(--tier); } .cr-pin.t-purple::after, .cr-pin.t-gold::after { border-top-color:var(--tier); }\n.cr-evrow.t-purple, .cr-evrow.t-gold, .cr-card.t-purple, .cr-card.t-gold { border-color:var(--tier); box-shadow:0 0 14px color-mix(in srgb, var(--tier) 30%, transparent); }\n.cr-evrow.t-purple .cr-evlabel, .cr-evrow.t-gold .cr-evlabel { color:var(--tier); }\n.cr-tag.t-purple, .cr-tag.t-gold { background:var(--tier); color:#07090b; }\n.cr-going.t-purple, .cr-going.t-gold { color:var(--tier); }\n.cr-btn.t-purple:not([data-variant=done]), .cr-btn.t-gold:not([data-variant=done]) { background:var(--tier); color:#07090b; border-color:var(--tier); box-shadow:none; }\n.cr-btn.t-purple[data-variant=ghost], .cr-btn.t-gold[data-variant=ghost] { background:transparent; color:var(--tier); border-color:var(--tier); }\n.cr-evpop.t-purple, .cr-evpop.t-gold { border-left:4px solid var(--tier); padding-left:8px; }\n\n/* build 9: route card = text row + button row (Start Cruise / Waze / Clear), so the turn instruction has the full width */\n#routecard { flex-wrap:wrap; }\n#routecard .cr-rc-text { flex:1 1 100%; min-width:0; }\n#routecard .cr-rc-text .cr-card-title { font-size:15px; }\n#routecard .cr-rc-btns { display:flex; gap:8px; flex:1 1 100%; }\n#routecard .cr-rc-btns .cr-btn { flex:1; }\n#routecard .cr-rc-btns [hidden] { display:none; }\n\n/* v0.9.1 navigation mode: card = directions only (no button row); a small round X in its bottom-right corner ends the route */\n#routecard .cr-rc-x { position:absolute; bottom:8px; right:8px; width:28px; height:28px; border-radius:50%; background:rgba(255,255,255,.06); border:1px solid var(--line); color:#aeb8c4; font:400 18px/26px 'Inter',Arial; padding:0; cursor:pointer; }\n#map-wrap.navmode #routecard .cr-rc-text { padding-right:36px; }\n/* v0.9.1 cruising list: sits under the Cruising pill; 35% opacity once more than 2 people are on it */\n/* v0.9.43.0 privacy zones: owner's hidden badge + the blank setup map */\n.cr-zonebadge { position:absolute; top:calc(env(safe-area-inset-top, 0px) + 8px); left:50%; transform:translateX(-50%); z-index:6; padding:5px 12px; border:1px solid var(--lime); border-radius:999px; background:rgba(8,12,18,.82); color:var(--lime); font:600 11px 'Inter',Arial; letter-spacing:.4px; pointer-events:none; }\n#zone-setup { position:fixed; inset:0; z-index:1100; background:#07090d; display:flex; flex-direction:column; font-family:Inter,Arial,sans-serif; color:#eaf2f8;\n  --lime:#45c8ff; --lime-rgb:69,200,255; --lime-deep:#1b7fc0; --line:rgba(69,200,255,.38); --ink:#eaf2f8; --inkhi:#fff; --card:#0b1016; --muted:#8d998c; --hair:#1a222a; --inbg:#05080b; --card2:#0f1519; --onlime:#07090b; }   /* overlays sit outside .cr-app, so they carry the same theme vars (same pattern as #pview) */\nhtml[data-theme=\"light\"] #zone-setup { --lime:#0a86c8; --lime-rgb:10,134,200; --lime-deep:#07679c; --line:rgba(10,134,200,.34); --ink:#1b2733; --inkhi:#0b1420; --card:#ffffff; --card2:#f6f9fc; --muted:#47545f; --hair:#c9d5e0; --inbg:#eef3f7; --onlime:#fff; background:#f2f6fa; }\n#zone-setup, #zone-setup * { box-sizing:border-box; }\n#zone-setup[hidden] { display:none; }\n#zs-map { flex:1; min-height:0; }\n#zs-card { flex:none; padding:12px 14px calc(env(safe-area-inset-bottom, 0px) + 12px); background:var(--card); border-top:1px solid var(--line); display:flex; flex-direction:column; gap:8px; max-height:55%; overflow-y:auto; }\n#zs-card .cr-card-title { margin:0; }\n#zs-card input[type=\"range\"] { width:100%; accent-color:var(--lime); }\n/* v0.9.9 Forza convoy HUD: narrow panel, thin cyan header, tight name rows, no big rounded cards */\n#crewlist { position:absolute; left:12px; top:calc(104px + var(--sat)); z-index:7; display:flex; flex-direction:column; gap:4px; align-items:flex-start; transition:opacity .2s; }\n#crewlist.faded { opacity:.35; }\n.cr-crew-pill { display:inline-flex; align-items:center; gap:4px; max-width:150px; background:rgba(7,9,11,.92); border:1px solid var(--line); color:var(--inkhi); border-radius:12px; padding:6px 12px; font:700 11px 'Inter',Arial; text-align:left; }\nbutton.cr-crew-pill { cursor:pointer; }\n.cr-crew-pill.lead { color:#45c8ff; border-color:rgba(69,200,255,.45); }\n.cr-crew-crown { font-size:10px; }\n.cr-crew-pill b { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }\n.cr-sigbtn { display:flex; align-items:center; gap:8px; color:#45c8ff !important; border:1px solid rgba(69,200,255,.5); }\n.cr-sigbtn svg { width:16px; height:16px; flex:none; fill:none; stroke:currentColor; stroke-width:1.8; stroke-linecap:round; }\n.cr-sigbtn span { display:flex; flex-direction:column; align-items:flex-start; }\n#signalcard { position:absolute; left:50%; bottom:128px; transform:translateX(-50%); z-index:9; width:min(320px,86vw); background:rgba(7,9,11,.94); border:1px solid rgba(69,200,255,.5); border-radius:12px; padding:12px 14px; overflow:hidden; }\n.cr-sig-film { position:absolute; top:0; left:0; bottom:0; width:100%; background:rgba(69,200,255,.16); border-right:2px solid #45c8ff; pointer-events:none; }\n.cr-sig-body { position:relative; }\n\n/* v0.9.38.0 map look (per Olly's reference) */\n#carstate { display:none !important; }   /* the \"Cruising: car\" pill is gone; the start card (before cruising) is the only car bar */\n.cr-topbar .cr-ic-btn[hidden], .cr-topbar .cr-garage-pill[hidden] { display:none; }\n.cr-mini-textbtn svg.mi { width:15px; height:15px; fill:none; stroke:currentColor; stroke-width:1.9; vertical-align:-3px; }\n.cr-mini-textbtn { color:var(--inkhi); border-color:rgba(69,200,255,.45); }\n#msearchbtn, .cr-mini-textbtn[data-act=\"msearch\"] { border-color:var(--lime); box-shadow:0 0 0 1px rgba(69,200,255,.25) inset; }\n.me-car { width:64px; height:64px; position:relative; pointer-events:none; }\n.me-car svg { position:absolute; inset:0; width:64px; height:64px; overflow:visible; }\n#wxchip { position:absolute; right:10px; bottom:40px; z-index:6; display:flex; align-items:center; gap:8px; background:rgba(8,11,14,.88); border:1px solid var(--line); border-radius:14px; padding:7px 11px; color:var(--inkhi); font:700 15px 'Inter',Arial; }\n#wxchip svg { width:20px; height:20px; fill:none; stroke:var(--lime); stroke-width:1.8; stroke-linecap:round; stroke-linejoin:round; }\n#wxchip small { display:block; font:500 10px 'Inter',Arial; color:var(--muted); letter-spacing:.04em; }\n#map-wrap.picking #wxchip { bottom:150px; }\n#map-wrap .maplibregl-ctrl-bottom-left { bottom:6px; left:4px; }\n#map-wrap.picking .maplibregl-ctrl-bottom-left { bottom:132px; }\n.maplibregl-ctrl-scale { background:transparent !important; color:#cfe6f7 !important; border-color:#cfe6f7 !important; font:600 10px 'Inter',Arial !important; text-shadow:0 0 3px #000; }\n/* v0.9.3 shared car card (Profile garage + Mini Map) */\n.cr-cc { cursor:default; align-items:stretch; }\n.cr-cc-main { display:flex; gap:10px; flex:1; min-width:0; border:0; background:none; color:inherit; font-family:inherit; text-align:left; padding:0; cursor:pointer; }\n.cr-cc-main:active { background:rgba(var(--lime-rgb),.08); }\n.cr-cc .cr-evrow-body { padding:8px 8px 8px 0; justify-content:center; }\n.cr-cc .cr-evname, .cr-cc .cr-evlabel, .cr-cc .cr-small { display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.cr-cc-mini { height:63px; box-sizing:border-box; }\n.cr-cc-mini .cr-evrow-img { width:84px; height:100%; }\n.cr-cc-mini .cr-evrow-body { padding:6px 6px 6px 0; gap:1px; }\n.cr-cc-mini .cr-small { font-size:11px; line-height:1.2; margin:0; }\n.cr-cc-side { display:flex; flex-direction:column; align-items:flex-end; justify-content:center; gap:4px; padding:8px 12px 8px 4px; flex:none; }\n.cr-star { border:0; background:none; font-size:22px; line-height:1; color:var(--muted); cursor:pointer; padding:0 2px; }\n.cr-star[aria-pressed=\"true\"] { color:#f5c542; }\n.cr-link-off { color:var(--muted); }\n/* the mode wheel: dead space right of the yellow line, vertical scroll-snap, swipes never reach the page or the map */\n.cr-wheel-zone { flex:none; width:max-content; min-width:84px; max-width:44%; padding:0 6px; position:relative; touch-action:pan-y; display:grid; grid-template-rows:minmax(0,1fr); }\n.cr-wheel-zone > * { grid-area:1 / 1; }\n.cr-wheel { min-width:0; height:100%; overflow-y:auto; overflow-x:hidden; scroll-snap-type:y mandatory; overscroll-behavior:contain; touch-action:pan-y; scrollbar-width:none; padding:19px 0; box-sizing:border-box;\n  -webkit-mask-image:linear-gradient(180deg, rgba(0,0,0,.5) 0, rgba(0,0,0,.85) 22%, #000 38%, #000 62%, rgba(0,0,0,.85) 78%, rgba(0,0,0,.5) 100%); mask-image:linear-gradient(180deg, rgba(0,0,0,.5) 0, rgba(0,0,0,.85) 22%, #000 38%, #000 62%, rgba(0,0,0,.85) 78%, rgba(0,0,0,.5) 100%); }\n.cr-wheel::-webkit-scrollbar { display:none; }\n.cr-wheel-item { height:24px; line-height:24px; text-align:center; scroll-snap-align:center; scroll-snap-stop:always; font:700 9px 'Inter',Arial; letter-spacing:.04em; text-transform:uppercase; white-space:nowrap; padding:0 6px; opacity:.38; }\n.cr-wheel-item[aria-selected=\"true\"] { opacity:1; font-size:11px; font-weight:800; }   /* the centred option keeps the original v0.9.3 size and weight; the other two are smaller and faded */\n.cr-wheel-size { display:block; height:0; overflow:hidden; visibility:hidden; font:800 11px 'Inter',Arial; letter-spacing:.04em; text-transform:uppercase; white-space:nowrap; padding:0 6px; }   /* reserves the width of the longest label at full size so the zone never resizes when the wheel turns */\n/* admin accordion */\n/* v0.9.29.0 admin home: tile menu (layout per Olly's reference, ice blue accent) */\n.ad-h1 { font-size:30px; font-weight:900; }\n.ad-sub { margin:2px 0 0; font-size:11px; letter-spacing:.28em; text-transform:uppercase; color:var(--muted); }\n.ad-over { margin-top:12px; border:1px solid var(--lime); border-radius:20px; padding:14px; background:rgba(69,200,255,.04); }\n.ad-h3 { margin:0; font-family:'Orbitron','Arial Black',sans-serif; font-style:italic; font-weight:800; font-size:20px; color:var(--inkhi); text-transform:uppercase; }\n.ad-sub2 { margin:2px 0 0; font-size:11px; letter-spacing:.12em; text-transform:uppercase; color:var(--muted); }\n.ad-live { display:inline-flex; align-items:center; gap:7px; border:1px solid var(--lime); border-radius:10px; padding:5px 10px; font:800 12px 'Inter',Arial; color:var(--inkhi); letter-spacing:.06em; }\n.ad-live i { width:8px; height:8px; border-radius:50%; background:var(--lime); box-shadow:0 0 8px var(--lime); }\n.ad-stats3 { display:grid; grid-template-columns:repeat(3,1fr); gap:8px; margin-top:12px; }\n.ad-stats6 { display:grid; grid-template-columns:repeat(3,1fr); gap:0; margin-top:8px; border:1px solid var(--line); border-radius:14px; }\n.ad-stat { display:flex; flex-direction:column; align-items:center; gap:2px; padding:10px 4px; min-width:0; text-align:center; }\n.ad-stats3 .ad-stat { border:1px solid var(--line); border-radius:14px; padding:12px 4px; }\n.ad-stats6 .ad-stat:nth-child(n+4) { border-top:1px solid var(--line); }\n.ad-stats6 .ad-stat:not(:nth-child(3n+1)) { border-left:1px solid var(--line); }\n.ad-stat b { font:800 20px 'Inter',Arial; color:var(--inkhi); }\n.ad-stat span { font-size:9.5px; letter-spacing:.06em; text-transform:uppercase; color:var(--muted); }\n.ad-stat .ad-ico { color:var(--lime); width:24px; height:24px; }\n.ad-sec { margin:18px 0 8px; display:flex; align-items:center; gap:8px; font-family:'Orbitron','Arial Black',sans-serif; font-style:italic; font-weight:800; font-size:17px; color:var(--inkhi); text-transform:uppercase; }\n.ad-sec .cr-bars i { width:4px; height:15px; }\n.ad-grid { display:grid; grid-template-columns:1fr 1fr; gap:8px; }\n.ad-tile { display:flex; align-items:center; gap:6px; min-width:0; min-height:58px; padding:8px 8px; border:1px solid var(--lime); border-radius:14px; background:transparent; color:var(--inkhi); font:inherit; text-align:left; cursor:pointer; }\n.ad-tile .ad-ico { flex:none; width:22px; height:22px; color:var(--inkhi); }\n.ad-tt { flex:1; min-width:0; display:flex; flex-direction:column; gap:1px; }\n.ad-tt b { font:italic 800 11px 'Inter',Arial; text-transform:uppercase; letter-spacing:0; overflow-wrap:break-word; hyphens:none; }\n.ad-tt small { font:500 10.5px 'Inter',Arial; color:var(--muted); line-height:1.2; }\n.ad-chev { flex:none; font-size:20px; color:var(--inkhi); line-height:1; }\n.ad-soon { opacity:.55; border-color:var(--line); cursor:default; }\n.ad-page { margin-top:10px; }\n.ad-chip-live { color:var(--lime); border-color:var(--lime); }\n.ad-chip-sched { color:#e8b53a; border-color:#e8b53a; }\n.ad-page .cr-card { margin-top:8px; }\n.ad-page .cr-form { display:flex; flex-direction:column; gap:10px; }\n.cr-field input[type=datetime-local] { min-height:44px; }\n.cr-acc { border:1px solid var(--line); border-radius:16px; background:var(--card); overflow:hidden; }\n.cr-acc-head { width:100%; display:flex; justify-content:space-between; align-items:center; background:none; border:0; color:var(--inkhi); font:800 14px 'Inter',Arial; padding:14px; cursor:pointer; text-align:left; }\n.cr-acc[data-open=\"true\"] .cr-chev { transform:rotate(90deg); }\n.cr-acc-body { padding:0 14px 14px; display:flex; flex-direction:column; gap:6px; }\n/* the heading on the Mini Map start card pulses softly (only that text; the card is hidden while cruising so it only runs while parked) */\n@keyframes cr-kick-pulse { 0%, 100% { opacity:.62; text-shadow:0 0 0 rgba(var(--lime-rgb),0); } 50% { opacity:1; text-shadow:0 0 10px rgba(var(--lime-rgb),.85), 0 0 22px rgba(var(--lime-rgb),.45); } }\n.cr-carpick .cr-kicker { animation:cr-kick-pulse 2.2s ease-in-out infinite; }\n@media (prefers-reduced-motion: reduce) { .cr-carpick .cr-kicker { animation:none; opacity:1; } }\n/* v0.9.4 leaderboards + admin forms */\n.cr-board-row { display:flex; align-items:center; gap:12px; padding:10px 14px; }\n.cr-board-row[data-me=\"true\"] { border-color:rgba(var(--lime-rgb),.6); }\n.cr-board-rank { width:26px; text-align:center; font:800 15px 'Inter',Arial; color:var(--muted); }\n.cr-field select { background:var(--inbg); border:1px solid var(--line); border-radius:10px; color:var(--inkhi); padding:11px 12px; font:16px 'Inter',Arial; width:100%; }\n.cr-check { display:flex; align-items:center; gap:8px; font-size:13px; color:#cbd5dd; }\n.cr-check input { width:20px; height:20px; accent-color:var(--lime); }\n.cr-acc-body .cr-card { margin:0; min-width:0; }\n.cr-acc-body .cr-field { flex:1; min-width:0; }\n.cr-acc-body .cr-row-between { min-width:0; }\n.cr-acc-body input, .cr-acc-body select { min-width:0; max-width:100%; box-sizing:border-box; }\n/* v0.9.5 other-user card (white popup like the events popup), bell dot, friends */\n.cr-ping[hidden] { display:none; }\n.cr-upop .maplibregl-popup-content { border-radius:14px; padding:12px; box-shadow:0 4px 18px rgba(0,0,0,.35); width:min(300px, calc(100vw - 16px)); box-sizing:border-box; }\n/* v0.9.8.1: the tip slides along the card edge so its apex stays exactly on the dot while the card is clamped on screen (JS sets --tipx) */\n.cr-upop.maplibregl-popup-anchor-bottom .maplibregl-popup-tip, .cr-upop.maplibregl-popup-anchor-top .maplibregl-popup-tip { align-self:flex-start; margin-left:var(--tipx, 0px); }\n.cr-ucard { position:relative; display:flex; flex-direction:column; gap:8px; color:var(--ink); }\n.cr-ucard .cr-card-title { color:#0b1016; font-size:15px; text-transform:uppercase; margin:0; padding-right:34px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.cr-ucard .cr-small { color:#3c4650; margin:0; }\n.cr-ux { position:absolute; top:-2px; right:-2px; width:32px; height:32px; border-radius:50%; border:0; background:var(--card); color:var(--inkhi); display:flex; align-items:center; justify-content:center; cursor:pointer; }\n.cr-cc-pop { height:63px; box-sizing:border-box; }\n.cr-cc-pop .cr-evrow-img { width:84px; height:100%; }\n.cr-cc-pop .cr-evrow-body { padding:6px 6px 6px 0; gap:1px; }\n.cr-cc-pop .cr-small { font-size:11px; line-height:1.2; color:var(--muted, #9aa7b2); }\n/* v0.9.8: every garage card is the one fixed S14-card size, photo or not - the image fills a set box instead of sizing the card */\n.cr-cc-garage { height:78px; box-sizing:border-box; }\n.cr-cc-garage .cr-cc-main { min-height:0; }\n.cr-cc-garage .cr-evpop-img { display:block; width:100%; height:84px; object-fit:cover; border-radius:8px; margin-bottom:8px; }\n.cr-feature-img.cr-evphoto { opacity:.82; }\n.cr-evrow-img.cr-evphoto { object-position:center 30%; }\n.cr-evrow-img { width:96px; height:100%; min-height:0; object-fit:cover; }\n/* v0.9.8 cover crop editor: one fixed box (the card's 96x78 slot), blurred tinted fill behind the photo */\n#cropview { position:fixed; inset:0; z-index:150; background:#04070a; display:flex; align-items:center; justify-content:center; font-family:Inter,Arial,sans-serif; color:#eaf2f8; --lime:#45c8ff; --lime-rgb:69,200,255; --lime-deep:#1b7fc0; --line:rgba(69,200,255,.38); --ink:#eaf2f8; --card:#0b1016; --off:#ff5c5c; }   /* overlays sit outside .cr-app, so they carry the same theme vars (same pattern as #pview) */\n#cropview, #cropview * { box-sizing:border-box; }\n#cropview .cr-small { color:var(--muted); margin:0; text-align:center; }\n.cr-crop-wrap { display:flex; flex-direction:column; gap:12px; align-items:center; width:min(340px, calc(100vw - 48px)); }\n.cr-crop-stage { position:relative; width:100%; aspect-ratio:96/78; overflow:hidden; border-radius:12px; border:1px solid rgba(69,200,255,.38); background:var(--inbg); touch-action:none; }\n.cr-crop-bg { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; filter:blur(18px) brightness(.5); transform:scale(1.2); }\n.cr-crop-img { position:absolute; max-width:none; max-height:none; user-select:none; -webkit-user-select:none; -webkit-user-drag:none; }\n.cr-crop-bar { display:flex; gap:8px; width:100%; align-items:center; }\n.cr-crop-hint { width:100%; }\n.cr-cropcov { position:relative; overflow:hidden; display:block; }\n.cr-cropcov-bg { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; filter:blur(18px) brightness(.5); transform:scale(1.2); }\n.cr-cropcov-fg { position:absolute; max-width:none; max-height:none; }\n.cr-crop-state { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; margin:0; color:var(--muted); font-size:12px; text-align:center; padding:0 16px; }\n.cr-ububbles { display:flex; gap:8px; }\n.cr-ububbles .cr-btn { flex:1; min-width:0; padding:10px 8px; white-space:nowrap; }\n.cr-nrow { display:flex; align-items:center; gap:10px; padding:10px 14px; }\n.cr-nrow[data-new=\"true\"] { border-color:rgba(var(--lime-rgb),.6); }\n.cr-card.cr-nrow { flex-direction:row; text-align:left; align-items:center; }\n/* v0.9.10.0 route preferences: cog on the destination card + compact toggle menu */\n.cr-dest-actions { display:flex; align-items:center; gap:6px; flex:none; }\n.cr-cogbtn { width:30px; height:30px; border-radius:50%; background:rgba(7,9,11,.92); border:1px solid var(--line); color:var(--muted); display:flex; align-items:center; justify-content:center; cursor:pointer; padding:0; }\n.cr-cogbtn svg { width:15px; height:15px; fill:none; stroke:currentColor; stroke-width:1.7; stroke-linecap:round; stroke-linejoin:round; }\n.cr-cogbtn:active { border-color:#45c8ff; color:#45c8ff; }\n#rprefmenu { position:absolute; left:12px; right:12px; bottom:132px; z-index:8; max-width:360px; margin:0 auto; background:linear-gradient(180deg,rgba(11,16,22,.98),rgba(7,9,11,.98)); border:1.5px solid rgba(69,200,255,.55); border-radius:22px; padding:8px 16px 14px; box-shadow:0 0 24px rgba(69,200,255,.22), 0 12px 40px rgba(0,0,0,.6); max-height:calc(100% - 200px); overflow-y:auto; }\n#rprefmenu .rp-grab { width:44px; height:4px; border-radius:99px; background:rgba(234,242,248,.35); margin:2px auto 12px; }\n#rprefmenu .rp-head { display:flex; align-items:center; gap:12px; margin:0 0 6px; }\n#rprefmenu .rp-head svg { width:34px; height:20px; flex:none; }\n#rprefmenu .rp-title { margin:0; font:italic 800 18px 'Inter',Arial; letter-spacing:-.01em; color:#fff; text-transform:uppercase; }\n.cr-rpref { display:flex; align-items:center; gap:14px; width:100%; background:none; border:0; border-top:1px solid rgba(255,255,255,.1); color:var(--inkhi); padding:12px 0; text-align:left; cursor:pointer; font:inherit; }\n.cr-rpref .rp-ic { flex:none; width:44px; height:34px; display:flex; align-items:center; justify-content:center; color:#d9e4ec; }\n.cr-rpref .rp-ic svg { width:40px; height:30px; fill:none; stroke:currentColor; stroke-width:2.2; stroke-linecap:round; stroke-linejoin:round; }\n.cr-rpref b { display:block; font:700 15px 'Inter',Arial; color:#fff; }\n.cr-rpref small { display:block; font:400 12px/1.25 'Inter',Arial; color:#9aa7b2; margin-top:2px; }\n.cr-rpref > span.rp-tx { flex:1; min-width:0; }\n.cr-rpref .rp-sw { flex:none; position:relative; width:52px; height:30px; border-radius:99px; background:#3a3f45; transition:background .18s; }\n.cr-rpref .rp-sw::after { content:\"\"; position:absolute; top:3px; left:3px; width:24px; height:24px; border-radius:50%; background:#d6dade; transition:transform .18s; box-shadow:0 1px 3px rgba(0,0,0,.5); }\n.cr-rpref[aria-pressed=\"true\"] .rp-sw { background:#45c8ff; }\n.cr-rpref[aria-pressed=\"true\"] .rp-sw::after { transform:translateX(22px); background:#fff; }\n.cr-rpref .cr-chip { flex:none; font:700 8px 'Inter',Arial; letter-spacing:.08em; text-transform:uppercase; color:var(--muted); border:1px solid rgba(255,255,255,.18); border-radius:6px; padding:2px 5px; }\n#rprefmenu .rp-note { display:flex; align-items:center; gap:12px; border-top:1px solid rgba(255,255,255,.1); padding:12px 0 4px; margin:0; font:400 12.5px/1.3 'Inter',Arial; color:#c4ced6; }\n#rprefmenu .rp-note svg { flex:none; width:44px; height:22px; fill:none; stroke:#aeb9c2; stroke-width:2; stroke-linejoin:round; }\n#rprefmenu .rp-btns { display:grid; grid-template-columns:1fr; margin-top:12px; }\n#rprefmenu .rp-btns button { height:46px; border-radius:14px; font:800 14px 'Inter',Arial; letter-spacing:.06em; cursor:pointer; }\n#rprefmenu .rp-cancel { background:rgba(7,9,11,.9); color:#fff; border:1.5px solid rgba(69,200,255,.55); }\n#rprefmenu .rp-ok { background:#45c8ff; color:#04121a; border:0; }\n\n\n/* v0.9.16.0 Achievements layout (Olly's mockup) */\n.ach-prog, .ach-ms, .ach-row, .ach-cat { border:1.5px solid rgba(69,200,255,.45); border-radius:16px; background:linear-gradient(180deg,rgba(14,22,30,.9),rgba(7,10,14,.95)); box-shadow:0 0 14px rgba(69,200,255,.12); }\n.ach-prog { display:flex; align-items:center; gap:14px; padding:14px 16px; margin:4px 0 14px; }\n.ach-prog > svg { flex:none; width:40px; height:40px; fill:none; stroke:#cfe8f5; stroke-width:1.6; stroke-linecap:round; stroke-linejoin:round; }\n.ach-prog-b { flex:1; min-width:0; } .ach-prog-b b { display:block; font:800 14px 'Inter',Arial; letter-spacing:.03em; text-transform:uppercase; color:#fff; }\n.ach-prog-b small { display:block; font:400 12px 'Inter',Arial; color:#9aa7b2; margin:2px 0 8px; }\n.ach-pct { font:800 22px 'Inter',Arial; color:#fff; align-self:flex-start; }\n.ach-bar { height:7px; border-radius:99px; background:rgba(255,255,255,.14); overflow:hidden; } .ach-bar i { display:block; height:100%; border-radius:99px; background:var(--xp,#a855f7); }\n.ach-bar.done i { background:#45c8ff; }\n.ach-ms { position:relative; display:grid; grid-template-columns:auto 1fr; gap:4px 14px; align-items:center; padding:14px 16px; margin:0 0 14px; border-color:rgba(168,85,247,.7); box-shadow:0 0 18px rgba(168,85,247,.28); background:linear-gradient(180deg,rgba(40,20,70,.7),rgba(14,8,26,.95)); }\n.ach-wreath { width:46px; height:46px; fill:none; stroke:#d8b4fe; stroke-width:1.6; stroke-linecap:round; stroke-linejoin:round; }\n.ach-ms-b small { display:block; font:800 9px 'Inter',Arial; letter-spacing:.12em; padding-right:78px; text-transform:uppercase; color:#c084fc; }\n.ach-ms-b b { display:block; font:italic 800 20px 'Inter',Arial; text-transform:uppercase; color:#fff; margin:1px 0 2px; }\n.ach-ms-xp { position:absolute; top:12px; right:12px; border:1px solid rgba(192,132,252,.7); border-radius:99px; padding:3px 10px; font-size:12px; }\n.ach-ms-n { grid-column:2; justify-self:end; max-width:100%; text-align:right; font-size:12px; margin-top:-2px; }\n.ach-end { max-width:104px; } .ach-end .ach-n { font-size:11.5px; text-align:center; white-space:normal; } .ach-ms .ach-bar { margin-top:8px; }\n.ach-d { margin:0 0 7px; font:400 12.5px/1.3 'Inter',Arial; color:#aab6c0; }\n.ach-xp { font:800 12px 'Inter',Arial; color:#c084fc; flex:none; }\n.ach-n { font:500 12px 'Inter',Arial; color:#cdd6dd; white-space:nowrap; }\n.ach-list { display:flex; flex-direction:column; gap:10px; }\n.ach-row { display:flex; align-items:center; gap:12px; padding:12px 14px; }\n/* v0.9.17.1: active rows glow in proportion to progress (--g 0..1, set per row); completed rows are dim, compact, trophy-stamped */\n.ach-row[data-unlocked=\"0\"] { --g:0; border-color:rgba(69,200,255,calc(.28 + .67*var(--g))); box-shadow:0 0 calc(4px + 20px*var(--g)) rgba(69,200,255,calc(.06 + .5*var(--g))); }\n.ach-row[data-unlocked=\"1\"] { opacity:.62; padding:8px 14px; gap:10px; border-color:rgba(255,255,255,.14); box-shadow:none; background:rgba(10,14,18,.8); }\n.ach-row[data-unlocked=\"1\"] .ach-ic { width:30px; height:30px; } .ach-row[data-unlocked=\"1\"] .ach-ic svg { width:24px; height:24px; }\n.ach-row[data-unlocked=\"1\"] .ach-d, .ach-row[data-unlocked=\"1\"] .ach-bar { display:none; } .ach-row[data-unlocked=\"1\"] .ach-top b { color:#cfd6dc; }\n.ach-row[data-unlocked=\"1\"] .ach-end { min-width:0; } .ach-stamp { width:36px; height:36px; border-radius:50%; border:1.5px solid rgba(232,181,58,.7); display:grid; place-items:center; color:#e8b53a; } .ach-stamp svg { width:20px; height:20px; fill:none; stroke:currentColor; stroke-width:1.7; stroke-linecap:round; stroke-linejoin:round; }\n.ach-ic { flex:none; width:44px; height:44px; display:flex; align-items:center; justify-content:center; } .ach-ic svg { width:34px; height:34px; fill:none; stroke:#6fd4ff; stroke-width:1.7; stroke-linecap:round; stroke-linejoin:round; }\n.ach-mid { flex:1; min-width:0; } .ach-top { display:flex; justify-content:space-between; gap:8px; align-items:baseline; } .ach-top b { font:700 15px 'Inter',Arial; color:#fff; min-width:0; overflow-wrap:anywhere; }\n.ach-end { flex:none; display:flex; flex-direction:column; align-items:center; gap:8px; min-width:54px; }\n.ach-chk { width:28px; height:28px; border-radius:50%; border:2px solid #6b747c; display:flex; align-items:center; justify-content:center; } .ach-chk.on { background:#45c8ff; border-color:#45c8ff; } .ach-chk svg { width:16px; height:16px; fill:none; stroke:#04121a; stroke-width:3; stroke-linecap:round; stroke-linejoin:round; }\n.ach-h { margin-top:20px; scroll-margin-top:12px; }\n.ach-cat.on { border-color:#45c8ff; box-shadow:0 0 16px rgba(69,200,255,.45); background:linear-gradient(180deg,rgba(20,44,60,.95),rgba(8,14,20,.97)); }\n.ach-cat.on .ach-bar i { background:#45c8ff; }\n.ach-cats { display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:16px; }\n.ach-cat { display:grid; grid-template-columns:auto 1fr; gap:2px 8px; align-items:center; padding:12px; text-align:left; color:inherit; font:inherit; cursor:pointer; min-width:0; }\n.ach-cat .ach-ic { width:34px; height:34px; grid-row:1 / span 2; } .ach-cat .ach-ic svg { width:30px; height:30px; }\n.ach-cat b { display:block; font:800 13px 'Inter',Arial; text-transform:uppercase; color:#fff; } .ach-cat small { display:block; font:400 11px 'Inter',Arial; color:#9aa7b2; margin-bottom:5px; }\n.ach-cat .ach-n { grid-column:2; justify-self:end; font-size:11px; }\n\n/* v0.9.12.0 club/host state UI */\n.cr-gold-pill { border:1px solid rgba(var(--gold-rgb),.6); background:rgba(var(--gold-rgb),.14); color:var(--gold); border-radius:999px; padding:5px 11px; font:800 10px 'Inter',Arial; letter-spacing:.08em; cursor:pointer; }\n.cr-locked { opacity:.6; border-style:dashed; }\n.cr-subtab-host { color:var(--gold); border-color:rgba(var(--gold-rgb),.5); }\n.cr-field textarea { background:var(--inbg); border:1px solid var(--line); border-radius:10px; color:var(--inkhi); padding:11px 12px; font:16px 'Inter',Arial; width:100%; resize:vertical; }\n.cr-namelink { background:none; border:0; padding:0; margin:0; color:inherit; font:inherit; letter-spacing:inherit; text-transform:inherit; text-align:left; cursor:pointer; }\n.cr-namelink:active { color:var(--lime); }\n.cr-stats-4 { grid-template-columns:repeat(4,1fr); } .cr-stats-4 .cr-stat { padding-left:4px; padding-right:4px; } .cr-stats-4 .cr-stat span { font-size:9px; letter-spacing:.04em; }\n.cr-mapprev { display:flex; gap:10px; align-items:center; background:#0e1623; border:1px solid var(--line); border-radius:12px; padding:14px 12px; } .cr-mapprev-card { min-width:0; flex:1; } .cr-mapprev-card p { overflow:hidden; text-overflow:ellipsis; }\n\n/* ===== v0.9.14.0 LIGHT THEME: dark stays the default; html[data-theme=light] re-declares the same semantic vars ===== */\nhtml[data-theme=\"light\"] .cr-app,\nhtml[data-theme=\"light\"] .cr-tabbar,\nhtml[data-theme=\"light\"] #auth,\nhtml[data-theme=\"light\"] #pview,\nhtml[data-theme=\"light\"] #csheet,\nhtml[data-theme=\"light\"] #cropview { --lime:#0a86c8; --lime-rgb:10,134,200; --lime-deep:#07679c; --line:rgba(10,134,200,.34); --glow:#dcebf6; --topglow:rgba(60,150,210,.25); --ink:#1b2733; --card:#ffffff; --card2:#f6f9fc; --bgbase:#f2f6fa; --inkhi:#0b1420; --muted:#47545f; --hair:#c9d5e0; --inbg:#eef3f7; --onlime:#fff; --gold:#a86f00; --gold-rgb:168,111,0; --on:#1f9d57; --off:#d63b3b; --pagebg:#f2f6fa; }\n:root { --bgbase:#07090b; }\nhtml[data-theme=\"light\"] { --bgbase:#f2f6fa; }\nhtml, body { background: var(--bgbase); }   /* v0.9.46.33: the token is declared at the root, so the canvas is never the browser's white */\nhtml[data-theme=\"light\"] body { background:#f2f6fa; }\nhtml[data-theme=\"light\"] #auth { background:#f2f6fa; color:var(--ink); }\nhtml[data-theme=\"light\"] #pview, html[data-theme=\"light\"] #cropview { background:#f2f6fa; color:var(--ink); }\nhtml[data-theme=\"light\"] .cr-tabbar { border-top-color:var(--hair); }\nhtml[data-theme=\"light\"] .cr-card { box-shadow:0 1px 10px rgba(20,60,100,.08); }\n.maplibregl-popup-content { background:var(--card); color:var(--ink); }\n.maplibregl-popup-anchor-bottom .maplibregl-popup-tip { border-top-color:var(--card); }\n.maplibregl-popup-anchor-top .maplibregl-popup-tip { border-bottom-color:var(--card); }\n.maplibregl-popup-anchor-left .maplibregl-popup-tip { border-right-color:var(--card); }\n.maplibregl-popup-anchor-right .maplibregl-popup-tip { border-left-color:var(--card); }\n.cr-theme-row { display:flex; gap:8px; margin-top:8px; }\n.cr-theme-row .cr-pill { flex:1; }\n/* text that sits on photo heroes stays light in both themes */\n.cr-feature-body .cr-feature-title, .cr-feature-body b { color:#fff; }\n.cr-feature-body .cr-small, .cr-feature-body p:not(.cr-feature-title) { color:#fff; text-shadow:0 1px 5px rgba(0,0,0,.8); }\n.cr-feature-gold .cr-btn[data-variant=ghost] { background:#1b232b; color:var(--ink); border:0; }\n.cr-feature-gold .cr-btn:not([data-variant=ghost]):not([data-variant=done]) { color:#0a0d10; background:var(--gold); border:0; box-shadow:0 4px 14px rgba(0,0,0,.5); }\n.cr-feature-gold .cr-btn-sm:not([data-variant=ghost]):not([data-variant=done]) { box-shadow:0 0 12px rgba(255,200,60,.55); }\n/* light-theme fills that were hard-coded dark tints */\nhtml[data-theme=\"light\"] .cr-xp { background:#cdd9e4; } /* v0.9.46.31 (Olly, light mode): the light palette was the dark accents darkened, so a filled gold button came out olive and secondary surfaces read dim on white. Filled gold buttons take a bright gold fill with near-black ink, gold text takes a darker gold on white, the challenge card sits on white with a stronger border, and the XP bar keeps a visible track and a warm fill. */ html[data-theme=light] .cr-feature-gold .cr-btn:not([data-variant=ghost]):not([data-variant=done]) { background:linear-gradient(180deg,#ffd968,#f0b02c); color:#1a1203; border:0; box-shadow:0 3px 12px rgba(170,120,10,.30); } html[data-theme=light] .cr-reward, html[data-theme=light] .cr-trophy, html[data-theme=light] .cr-chip-hot { color:#8a5c00; } html[data-theme=light] .cr-trophy { border-color:rgba(138,92,0,.45); } html[data-theme=light] .cr-challenge { background:linear-gradient(180deg,#ffffff,#f1f6fb); border-color:rgba(10,134,200,.42); } html[data-theme=light] .cr-challenge .cr-card-title { color:#0a1220; } html[data-theme=light] .cr-challenge .cr-small { color:#33424f; } html[data-theme=light] .cr-xp div { background:linear-gradient(90deg,#c98200,#f5b93a); box-shadow:none; } \nhtml[data-theme=\"light\"] .cr-btn[data-variant=\"done\"], html[data-theme=\"light\"] .cr-switch[aria-checked=\"true\"] { background:#d5f1e1; }\nhtml[data-theme=\"light\"] .cr-switch { background:#f6dcdd; }\nhtml[data-theme=\"light\"] .cr-avatars span, html[data-theme=\"light\"] .cr-rung-n, html[data-theme=\"light\"] .cr-sms { background:#e3eef7; }\nhtml[data-theme=\"light\"] .cr-cam-bar, html[data-theme=\"light\"] .cr-cam-msg { background:#f2f6fa; color:var(--ink); }\nhtml[data-theme=\"light\"] .cr-mapprev { background:#eef2f6; }\n\n/* v0.9.38.0: the outer start box is gone; the vehicle card carries 'Click to start' and a chevron (height lock 63 unchanged) */\n#map-wrap .cr-carpick { background:none; border:0; box-shadow:none; padding:0; gap:0; left:12px; right:12px; }\n#map-wrap .cr-carpick > .cr-kicker { display:none; }\n#carpick .cr-cc-mini { box-shadow:0 6px 20px rgba(0,0,0,.45); background:var(--card); }\n.cr-cc-kick { display:block; font:800 9.5px 'Inter',Arial; letter-spacing:.12em; text-transform:uppercase; color:var(--lime); line-height:1.2; animation:cr-kick-pulse 2.2s ease-in-out infinite; }\n.cr-cc-chev { flex:none; display:flex; align-items:center; padding:0 10px 0 0; color:var(--muted); cursor:pointer; }\n.cr-cc-chev svg { width:18px; height:18px; }\n.cr-cc-mini .cr-wheel-zone { min-width:74px; padding:0 2px; }\nhtml[data-theme=\"light\"] #carpick .cr-cc-mini { box-shadow:0 6px 18px rgba(20,60,100,.22); }\n\n/* v0.9.38.0: light theme map chrome (dark unchanged) */\nhtml[data-theme=\"light\"] .cr-mini-textbtn { background:rgba(255,255,255,.95); color:#1b2733; border-color:rgba(10,134,200,.5); box-shadow:0 2px 8px rgba(20,60,100,.14); }\nhtml[data-theme=\"light\"] .cr-mini-textbtn[disabled] { opacity:.55; color:#5a6775; }\nhtml[data-theme=\"light\"] .cr-mapbtn, html[data-theme=\"light\"] .cr-cogbtn { background:rgba(255,255,255,.95); color:#0a86c8; border-color:rgba(10,134,200,.5); box-shadow:0 2px 8px rgba(20,60,100,.14); }\nhtml[data-theme=\"light\"] #wxchip { background:rgba(255,255,255,.95); color:#0b1420; border-color:rgba(10,134,200,.4); box-shadow:0 2px 8px rgba(20,60,100,.14); }\nhtml[data-theme=\"light\"] .cr-carpick, html[data-theme=\"light\"] .cr-mini-card, html[data-theme=\"light\"] .cr-mini-lockcard, html[data-theme=\"light\"] .cr-followlist, html[data-theme=\"light\"] #signalcard, html[data-theme=\"light\"] #bumptoast, html[data-theme=\"light\"] .cr-crew-pill { background:rgba(255,255,255,.96); color:#1b2733; border-color:rgba(10,134,200,.4); box-shadow:0 4px 16px rgba(20,60,100,.16); }\nhtml[data-theme=\"light\"] .maplibregl-ctrl-scale { background:rgba(255,255,255,.85) !important; color:#1b2733 !important; border-color:#1b2733 !important; text-shadow:none; }\nhtml[data-theme=\"light\"] .cr-wheel-item[data-mode=\"friends\"] { color:#7a3fc4 !important; }\nhtml[data-theme=\"light\"] .cr-wheel-item[data-mode=\"public\"] { color:#0a86c8 !important; }\nhtml[data-theme=\"light\"] .cr-wheel-item[data-mode=\"private\"] { color:#3a4756 !important; }\nhtml[data-theme=\"light\"] .cr-wheel-item { opacity:.5; }\nhtml[data-theme=\"light\"] .cr-wheel-item[aria-selected=\"true\"] { opacity:1; }\n\n/* v0.9.15.0 directions HUD (navigation mode only): big arrow, big distance, short line, arrival / time left / distance left in one bar */\n#routecard.hud .cr-rc-text { display:none; }\n#routecard .cr-hud { flex:1 1 100%; min-width:0; padding-right:34px; }\n#routecard .cr-hud-top { display:flex; align-items:center; gap:12px; }\n#routecard .cr-hud-arrow { flex:0 0 60px; height:60px; border-radius:14px; background:rgba(69,200,255,.12); border:1.5px solid #45c8ff; color:#45c8ff; font:700 40px/58px Arial,sans-serif; text-align:center; }\n#routecard .cr-hud-main { min-width:0; flex:1; }\n#routecard .cr-hud-dist { display:flex; align-items:baseline; gap:6px; line-height:1; }\n#routecard .cr-hud-dist b { font:800 37px/1 'Inter',Arial; color:#fff; letter-spacing:-.5px; }\n#routecard .cr-hud-dist span { font:600 16px 'Inter',Arial; color:#9fb3c8; }\n#routecard .cr-hud-ins { margin-top:5px; font:700 17px/1.15 'Inter',Arial; color:#fff; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }\n#routecard .cr-hud-eta { display:flex; gap:14px; align-items:baseline; margin-top:8px; padding-top:7px; border-top:1px solid var(--line); font:600 13.5px 'Inter',Arial; color:#c4d0dc; }\n#routecard .cr-hud-eta .cr-hud-arr { color:#45c8ff; font-weight:800; font-size:15px; }\n#map-wrap.navmode #routecard { left:8px; right:8px; bottom:8px; padding:10px 10px 8px; }\n#map-wrap.navmode #routecard .cr-rc-x { top:8px; right:8px; bottom:auto; }\n#routecard .cr-rc-cog { position:absolute; top:7px; right:42px; width:30px; height:30px; z-index:1; }   /* v0.9.16.1: same gear as the pre-route card, left of the X */\nbody.onmap .cr-foot:has(#status:empty) { display:none; }\nhtml[lang=zh] body{font-family:-apple-system,'PingFang SC','Hiragino Sans GB','Microsoft YaHei','Noto Sans CJK SC',sans-serif}html[lang=zh] .cr-title,html[lang=zh] .cr-h2{font-style:normal;letter-spacing:0}\n/* v0.9.25 Home: Olly's reference look. Featured meet stays gold. */\n@media (min-height:760px) {\n    #view-home .cr-quick-btn { padding:14px 2px !important; gap:8px; border-radius:16px; font-size:11px !important; }\n  #view-home .cr-quick-btn svg { width:27px; height:27px; }\n  #view-home .cr-tiercard { padding:16px; }\n}\n.cr-tiercard { border-color:rgba(69,200,255,.6); box-shadow:0 0 26px rgba(69,200,255,.16), inset 0 1px 0 rgba(69,200,255,.35); }\n.cr-tiername { margin:0; font-style:italic; font-weight:900; font-size:26px; line-height:1.1; text-transform:uppercase; color:#fff; }\n.cr-lvlpill { border:1px solid currentColor; border-radius:999px; padding:5px 12px; font-size:12px; font-weight:700; letter-spacing:.04em; text-transform:uppercase; white-space:nowrap; }\n.cr-tiernext { color:var(--muted); }   /* v0.9.26.15 (Olly): \"Legend: top 1% this month\" stays the muted grey of the other secondary text, not white */\n.cr-feature-big .cr-feature-body { position:relative; }\n.cr-fstripes { position:absolute; right:14px; bottom:12px; display:flex; align-items:flex-end; gap:8px; transform:skewX(-24deg); pointer-events:none; opacity:.6; }\n.cr-fstripes i { display:block; width:15px; height:64px; background:linear-gradient(180deg, rgba(var(--gold-rgb),0), rgba(var(--gold-rgb),.6)); }\n.cr-fstripes i:nth-child(2) { height:84px; } .cr-fstripes i:nth-child(3) { height:104px; }\n.cr-featbtns { display:flex; gap:10px; align-items:center; flex-wrap:wrap; }\n.cr-featbtns .cr-btn:not([data-variant=ghost]) { flex:1.2 1 0; }\n.cr-featbtns .cr-btn[data-variant=ghost] { flex:1 1 0; }\n.cr-trophy { border-color:rgba(69,200,255,.55) !important; color:var(--lime) !important; }\n.cr-nearhead { display:flex; align-items:center; gap:10px; font-style:italic; font-weight:800; }\n.cr-nearhead .cr-bars i { width:4px; height:15px; }\n.cr-stat-ic .cr-stat-svg { width:22px; height:22px; color:var(--lime); display:block; margin:0 auto 2px; }\n/* v0.9.26.0 border streaks: two continuous light streaks run along the border (SVG dash segments on the true rounded-rectangle\n   path, constant speed, constant length, no dots), exactly opposite, clockwise, one 7s lap. A thin stationary border sits underneath.\n   Only important cards: featured meets (gold), the progression tier card (ice-blue) and weekly/monthly special challenges (XP purple). */\n.cr-feature-gold, .cr-tiercard, .cr-challenge { position:relative; }\n.cr-lap { position:absolute; inset:0; z-index:2; width:100%; height:100%; pointer-events:none; }\n.cr-challenge-sk { opacity:.45; min-height:112px; }\n@media (min-height:761px) and (max-height:900px) { #view-home .cr-challenge-sk { min-height:95px; } }\n/* v0.9.25.2 Home fit: the restyled Home must not scroll on 390x844 / 430x932 (Olly 1:02). Tiles trimmed in height tiers; same look, smaller paddings. */\n@media (min-height:761px) {\n  #view-home { gap:6px; }\n  #view-home .cr-quick-btn { padding:11px 2px !important; gap:6px; }\n  #view-home .cr-quick-btn svg { width:24px; height:24px; }\n  #view-home .cr-tiercard { padding:13px 16px; }\n  #view-home .cr-stat { padding:7px 4px; }\n}\n@media (min-height:761px) and (max-height:900px) {\n  #view-home { gap:5px; }\n  #view-home .cr-quick-btn { padding:8px 2px !important; gap:4px; border-radius:14px; }\n  #view-home .cr-quick-btn svg { width:21px; height:21px; }\n  #view-home .cr-tiercard { padding:9px 14px; }\n  .cr-tiername { font-size:22px; }\n  #view-home .cr-feature-big .cr-feature-body { min-height:0; padding:9px 12px; gap:3px; }\n  #view-home .cr-feature-big .cr-feature-title { font-size:17px; }\n  #view-home .cr-fstripes i { height:44px; } #view-home .cr-fstripes i:nth-child(2) { height:58px; } #view-home .cr-fstripes i:nth-child(3) { height:72px; }\n  #view-home .cr-challenge { padding:8px 12px; }\n  #view-home .cr-challenge .cr-trophy { width:34px; height:34px; }\n  #view-home .cr-mini { padding:6px 10px; }\n  #view-home .cr-stat { padding:5px 4px; }\n  #view-home .cr-stat-ic .cr-stat-svg { width:19px; height:19px; margin-bottom:0; }\n  #view-home .cr-feature-big .cr-feature-body .cr-small { font-size:12px; line-height:1.25; margin:0; }\n  #view-home .cr-feature-big .cr-btn { padding:7px 14px; font-size:12px; }\n  #view-home .cr-featbtns { gap:8px; }\n  #view-home > .cr-card { gap:2px; }\n  #view-home { gap:4px; padding-bottom:4px; }\n  #view-home .cr-feature-big .cr-feature-body { gap:1px; padding:8px 12px; }\n  #view-home .cr-featbtns { margin-top:4px; }\n  #view-home .cr-feature-big .cr-feature-title { font-size:16px; margin:0; }\n  #view-home .cr-feature-big .cr-tag { padding:2px 10px; }\n  #view-home .cr-feature-big .cr-btn { padding:6px 14px; }\n  #view-home .cr-challenge { padding:6px 12px; }\n  #view-home .cr-challenge .cr-trophy { width:30px; height:30px; }\n  #view-home .cr-mini { padding:4px 10px; }\n  #view-home .cr-tiercard { padding:8px 14px; }\n  #view-home .cr-challenge .cr-small, #view-home .cr-tiercard .cr-small { line-height:1.2; margin:0; }\n}\n@media (min-height:761px) and (max-height:820px) {\n    }\n/* v0.9.25.4 shorter phones (iPhone 8/SE-size, up to 830px): the shared page title stays, so the Home tiles tighten one more step to keep it from scrolling */\n@media (min-height:761px) and (max-height:830px) {\n  #view-home { gap:3px; padding-bottom:2px; }\n  #view-home .cr-quick-btn { padding:5px 2px !important; gap:2px; }\n  #view-home .cr-quick-btn svg { width:18px; height:18px; }\n  #view-home .cr-tiercard { padding:6px 12px; }\n  .cr-tiername { font-size:19px; }\n  #view-home .cr-feature-big .cr-feature-body { padding:6px 12px; }\n  #view-home .cr-feature-big .cr-feature-title { font-size:15px; }\n  #view-home .cr-feature-big .cr-btn { padding:4px 12px; }\n  #view-home .cr-challenge { padding:4px 12px; }\n  #view-home .cr-challenge .cr-trophy { width:26px; height:26px; }\n  #view-home .cr-mini { padding:3px 10px; }\n  #view-home .cr-stat { padding:3px 4px; }\n  #view-home .cr-challenge-sk { min-height:78px; }\n}\n\n.cr-evtabstrip{flex-wrap:wrap}[data-theme=light] .cr-tiername{color:var(--inkhi)}.cr-evlegend .cr-pin{background:var(--ev-pin);color:#07090b}.cr-evlegend .cr-pin::after{border-top-color:var(--ev-pin)}.cr-venue-events{max-height:35vh;overflow:auto;display:grid;gap:4px}.cr-venue-events .cr-mini{width:100%;text-align:left;min-height:42px}.cr-venue-events [aria-current=true]{border-color:#45c8ff}.cr-evlegend[hidden]{display:none}.cr-evlegend-row[aria-pressed=false]{opacity:.65}\n";
document.head.append(sheet);
startupCover.insertAdjacentHTML('afterend', "<div id=\"auth\" hidden inert></div>\n<div id=\"cam\" hidden></div>\n<div class=\"cr-app\" inert>\n  <dialog id=\"xp-notice\" class=\"cr-xp-notice\" aria-labelledby=\"xp-notice-title\" aria-describedby=\"xp-notice-award xp-notice-label\">\n    <h2 id=\"xp-notice-title\">XP earned</h2>\n    <p id=\"xp-notice-award\"></p>\n    <div id=\"xp-notice-rank\" hidden><progress id=\"xp-notice-bar\" max=\"100\" value=\"0\" aria-label=\"Level progress\"></progress><p id=\"xp-notice-level\"></p></div>\n    <p id=\"xp-notice-label\" hidden></p>\n    <button type=\"button\" id=\"xp-notice-done\" class=\"cr-btn cr-btn-sm\" data-variant=\"ghost\" autofocus>Done</button>\n  </dialog>\n\n  <div class=\"cr-topbar\">\n    <h1 class=\"cr-logo\">CRUISE<i>.</i></h1>\n    <button id=\"garagebtn\" class=\"cr-garage-pill\" data-act=\"garage\" aria-label=\"Open your garage\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><path d=\"M3 16l1.5-5.5A2 2 0 0 1 6.4 9h11.2a2 2 0 0 1 1.9 1.5L21 16\"/><path d=\"M3 16h18v3h-2M3 16v3h2\"/><circle cx=\"7.5\" cy=\"19\" r=\"1.8\"/><circle cx=\"16.5\" cy=\"19\" r=\"1.8\"/></svg><b>GARAGE</b></button>\n    <button id=\"cogbtn\" class=\"cr-ic-btn\" data-act=\"opensettings\" aria-label=\"Settings\" hidden><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 3v2.4M12 18.6V21M3 12h2.4M18.6 12H21M5.6 5.6l1.7 1.7M16.7 16.7l1.7 1.7M18.4 5.6l-1.7 1.7M7.3 16.7l-1.7 1.7\"/></svg></button>\n  </div>\n\n  <main class=\"cr-main\">\n\n    <section id=\"view-minimap\" class=\"cr-screen cr-screen-mini\">\n      <div id=\"map-wrap\">\n        <div id=\"map\"></div>\n        <div id=\"zonebadge\" class=\"cr-zonebadge\" hidden>Hidden - privacy zone</div>\n        <div class=\"cr-mini-topbar\">\n          <button class=\"cr-mini-textbtn\" data-act=\"mjoin\"><svg class=\"mi\" viewBox=\"0 0 24 24\"><circle cx=\"9\" cy=\"8\" r=\"3\"/><path d=\"M3.5 19c.5-3.2 2.8-4.8 5.5-4.8s5 1.6 5.5 4.8M16 5.5a3 3 0 010 5M18.5 19c-.2-2-1.1-3.4-2.7-4.2\"/></svg>JOIN</button>\n          <button class=\"cr-mini-textbtn\" data-act=\"msearch\">SEARCH <svg viewBox=\"0 0 24 24\"><circle cx=\"11\" cy=\"11\" r=\"6.5\"/><path d=\"M16 16l4.5 4.5\"/></svg></button>\n          <button id=\"carpark\" class=\"cr-mini-textbtn\" disabled><svg class=\"mi\" viewBox=\"0 0 24 24\"><rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"3\"/><path d=\"M10 17V8h3.2a2.6 2.6 0 010 5.2H10\"/></svg>PARK</button>\n          <button id=\"carchange\" class=\"cr-mapbtn cr-carcircle\" aria-label=\"Change vehicle\" title=\"Change vehicle\" ><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M3 16l1.5-5.5A2 2 0 0 1 6.4 9h11.2a2 2 0 0 1 1.9 1.5L21 16\"/><path d=\"M3 16h18v3h-2M3 16v3h2\"/><circle cx=\"7.5\" cy=\"19\" r=\"1.8\"/><circle cx=\"16.5\" cy=\"19\" r=\"1.8\"/></svg></button>\n        </div>\n        <div id=\"searchcard\" class=\"cr-mini-card\" hidden>\n          <form id=\"searchform\" class=\"cr-srow\"><input id=\"searchq\" type=\"search\" placeholder=\"Search an address or place\" autocomplete=\"off\" enterkeyhint=\"search\"><button class=\"cr-btn cr-btn-sm\" type=\"submit\">Search</button></form>\n          <div id=\"searchres\"></div>\n        </div>\n        <div id=\"followlist\" class=\"cr-mini-card\" hidden></div>\n        <div id=\"destpick\" hidden></div>\n        <button id=\"northbtn\" class=\"cr-mapbtn active\" title=\"Heading up / north up\">\n          <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M12 2l4.5 9L12 8.5 7.5 11 12 2z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M12 13v9\" stroke-dasharray=\"2 3\"/></svg>\n        </button>\n        <button id=\"recenter\" class=\"cr-mapbtn\" title=\"Back to following you\" aria-label=\"Back to following you\" hidden>\n          <svg viewBox=\"0 0 24 24\"><path d=\"M12 2.8 19.2 20 12 16.1 4.8 20 12 2.8Z\" fill=\"currentColor\" stroke=\"none\"/></svg>\n        </button>\n        \n        <button id=\"bumpbtn\" class=\"cr-mapbtn\" data-act=\"bumpreport\" aria-label=\"Report a speed bump here\" title=\"Report a speed bump\" hidden>\n          <svg viewBox=\"0 0 24 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\"><path d=\"M1 14h5.5C8 14 8.5 3 12 3s4 11 5.5 11H23\"/></svg><span>BUMP</span>\n        </button>\n        <div id=\"bumptoast\" role=\"status\" hidden><span>Bump reported</span><button data-act=\"bumpundo\">UNDO</button></div>\n        <div id=\"carstate\" class=\"cr-carstate\" hidden>\n          <span id=\"carstate-name\"></span>\n        </div>\n        <div id=\"presencelost\" hidden><span>Cruising on another device</span><button id=\"carstate-takeover\" class=\"cr-btn cr-btn-sm\" data-variant=\"ghost\" type=\"button\">Take over here</button></div>\n        <div id=\"carpick\" class=\"cr-carpick\" hidden>\n          <p class=\"cr-kicker\">Click your car to start</p>\n          <div id=\"cars\" style=\"display:flex;flex-direction:column;gap:10px;\"></div>\n        </div>\n      </div>\n    </section>\n\n    <section id=\"view-events\" class=\"cr-screen\"></section>\n    <section id=\"view-home\" class=\"cr-screen active\"></section>\n    <section id=\"view-clubs\" class=\"cr-screen\"></section>\n    <section id=\"view-profile\" class=\"cr-screen\"></section>\n    <section id=\"view-admin\" class=\"cr-screen\"></section>\n    <section id=\"view-sub\" class=\"cr-screen\"></section>\n    <footer class=\"cr-foot\"><p id=\"status\" class=\"cr-small\" style=\"text-align:center\">Not cruising yet.</p><span class=\"cr-foot-note\">Cruise beta. No payments or texts are sent.</span></footer>\n  </main>\n\n\n\n\n  <nav class=\"cr-tabbar\">\n    <button class=\"cr-tab\" data-view=\"view-minimap\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M9 20l-6-3V4l6 3 6-3 6 3v13l-6-3-6 3z\"/><path d=\"M9 7v13M15 4v13\"/></svg><span class=\"cr-tab-label\">Mini Map</span></button>\n    <button class=\"cr-tab\" data-view=\"view-events\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M8 3v4M16 3v4M3 10h18\"/></svg><span class=\"cr-tab-label\">Events</span></button>\n    <button class=\"cr-tab active\" data-view=\"view-home\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M3 11l9-8 9 8\"/><path d=\"M5 10v10h14V10\"/></svg><span class=\"cr-tab-label\">Home</span></button>\n    <button class=\"cr-tab\" data-view=\"view-clubs\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"9\" cy=\"8\" r=\"3\"/><circle cx=\"17\" cy=\"10\" r=\"2.5\"/><path d=\"M3 20c0-3 3-5 6-5s6 2 6 5\"/><path d=\"M15.5 15.5c2.8.3 5 1.9 5 4.5\"/></svg><span class=\"cr-tab-label\">Clubs</span></button>\n    <button class=\"cr-tab\" data-view=\"view-profile\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4 4-6 8-6s8 2 8 6\"/></svg><span class=\"cr-tab-label\">Profile</span></button>\n    <button class=\"cr-tab\" id=\"admintab\" data-view=\"view-admin\" hidden><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z\"/><path d=\"M9 12l2 2 4-4\"/></svg><span class=\"cr-tab-label\">Admin</span></button>\n  </nav>\n\n</div>\n\n\n\n\n<div id=\"zone-setup\" hidden>\n  <div id=\"zs-map\"></div>\n  <div id=\"zs-card\">\n    <p class=\"cr-card-title\" id=\"zs-title\">New privacy zone</p>\n    <div class=\"cr-pills\" id=\"zs-modes\"><button class=\"cr-pill\" data-zmode=\"circle\" aria-pressed=\"true\" data-act=\"zsmode\" data-arg=\"circle\">Circle</button><button class=\"cr-pill\" data-zmode=\"polygon\" aria-pressed=\"false\" data-act=\"zsmode\" data-arg=\"polygon\">Area</button></div>\n    <div id=\"zs-circle-ui\"><p class=\"cr-small\">Tap the map to place the zone centre.</p><div class=\"cr-field\"><label>Radius \u00b7 <b id=\"zs-radlab\">500 m</b></label><input type=\"range\" id=\"zs-radius\" min=\"100\" max=\"2000\" step=\"50\" value=\"500\"></div></div>\n    <div id=\"zs-poly-ui\" hidden><p class=\"cr-small\">Tap to drop dots. They connect into an area.</p><div class=\"cr-btnrow\"><button class=\"cr-btn cr-btn-sm\" data-variant=\"ghost\" data-act=\"zsundo\">UNDO</button><button class=\"cr-btn cr-btn-sm\" data-variant=\"ghost\" data-act=\"zsclear\">Clear</button></div></div>\n    <div class=\"cr-field\"><input id=\"zs-name\" maxlength=\"40\" placeholder=\"Zone name (optional)\"></div>\n    <div class=\"cr-btnrow\"><button class=\"cr-btn\" data-act=\"zssave\">Save zone</button><button class=\"cr-btn\" data-variant=\"ghost\" data-act=\"zscancel\">Cancel</button></div>\n  </div>\n</div>\n");
})();
// ---- CONFIG ----
const SUPABASE_URL      = "https://qjtazjkyqeghiofzancv.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_Dg-fCBb-4cmgmaYeKDVehA_MdQkghe0";  // publishable anon key, safe in client code
const REFRESH_MS = 5000;      // server share + nearby fetch cadence (Olly: every 5s; on-screen dot is smoothed at ~1s between fixes)

// Map styles: OpenFreeMap public instance, free, no key, attribution auto-added by MapLibre
const STYLE_LIGHT = "https://tiles.openfreemap.org/styles/dark";   // build 8: Navy Slate restyle (Olly picked mock-up B); applyTheme() in port.js recolours it. Name kept so every map shares one constant.
const STYLE_DARK  = "https://tiles.openfreemap.org/styles/dark";
// Mini Map driving camera. Speed is in metres/sec; no changes to location sharing or route RPCs.
const CAM = {
  idleZoom: 17.2, idlePitch: 0, idleAnchor: 0.12,
  driveZoom: 16.35, zoomOutMax: 1.05, slowMs: 4, fastMs: 29,
  drivePitch: 52, cruiseAnchor: 0.78,
  driveOnMs: 4, driveOnSec: 3, driveOffMs: 1, driveOffSec: 20,
  zoomTau: 420, pitchTau: 260, anchorTau: 300, headingTau: 130,
  speedMaxGap: 5000, glideLag: 1.15, glideMinMs: 700, glideMaxMs: 2200
};
const navIn = () => typeof navOn === 'function' && navOn();
let camPitch = 0, camFrameAt = 0;
let zoomOwned = false, zoomApplied = null;
let DRIVE = false, curSpeed = 0, camZoom = CAM.idleZoom, camAnchor = 0.5 + CAM.idleAnchor, driveSince = 0, stopSince = 0, speedFixAt = 0;
const driving = () => DRIVE || navIn();
const drivingFollow = () => driving() && !userFree;
const zoomForSpeed = v => !driving() ? CAM.idleZoom : CAM.driveZoom - CAM.zoomOutMax * Math.min(1, Math.max(0, (v - CAM.slowMs) / (CAM.fastMs - CAM.slowMs)));
const pitchTarget = () => driving() ? CAM.drivePitch : CAM.idlePitch;
const anchorTarget = () => CRUISE.active ? CAM.cruiseAnchor : 0.5 + CAM.idleAnchor;
function driveStep(speed, now=Date.now()) {
  if (!Number.isFinite(speed) || speed < 0) { driveSince = stopSince = 0; return; }
  if (speedFixAt && now - speedFixAt > CAM.speedMaxGap) driveSince = stopSince = 0;
  const dt = speedFixAt ? Math.max(100, Math.min(2000, now - speedFixAt)) : 1000;
  speedFixAt = now;
  curSpeed += (speed - curSpeed) * (1 - Math.exp(-dt / (speed >= curSpeed ? 850 : 1150)));
  if (curSpeed < 0.3) curSpeed = 0;
  if (curSpeed >= CAM.driveOnMs) {
    stopSince = 0; if (!driveSince) driveSince = now;
    if (now - driveSince >= CAM.driveOnSec * 1000) DRIVE = true;
  } else {
    driveSince = 0;
    if (curSpeed <= CAM.driveOffMs) { if (!stopSince) stopSince = now; if (now - stopSince >= CAM.driveOffSec * 1000) DRIVE = false; }
    else stopSince = 0;
  }
}
function driveReset() { DRIVE = false; curSpeed = 0; driveSince = stopSince = speedFixAt = camFrameAt = 0; }
const camEase = (old, value, dt, tau) => old + (value - old) * (1 - Math.exp(-dt / tau));


// ---- shell height (item 2) ----
// iOS home-screen apps can report a short innerHeight / layout viewport, leaving a dead band under the nav
// while the real screen is taller. Measure every plausible source, take the tallest, set --app-h from it.
const APPH = { h: 0, src: "" };
function measureApp() {
  const vv = window.visualViewport, de = document.documentElement;
  const c = { inner: window.innerHeight, client: de.clientHeight, vv: vv ? Math.round(vv.height + vv.offsetTop) : 0 };
  let h = Math.max(c.inner, c.client, c.vv), src = "viewport";   // tallest of the three viewport readings
  // NEVER the screen height: on Olly's iPhone (home-screen web app, display-mode browser) innerHeight 894 was the real drawable height
  // and screen.height 956 overshot it by 62px, clipping the nav. The viewport numbers are the only honest source.
  APPH.h = h; APPH.src = src;
  const app = document.querySelector(".cr-app");
  app.style.setProperty("--app-h", h + "px");   // debug readout only: the shell is sized by inset:0
  try { if (document.body.classList.contains("onmap")) map.resize(); } catch (e) {}   // map may not exist yet at first call
}
measureApp();
if (window.ResizeObserver) { const mw = document.getElementById('map-wrap'); if (mw) new ResizeObserver(() => { try { map.resize(); } catch (e) {} }).observe(mw); }   // map follows its box when the top bar hides or shows
["resize", "orientationchange", "pageshow", "focus"].forEach(ev => window.addEventListener(ev, () => { measureApp(); setTimeout(measureApp, 350); }));
if (window.visualViewport) window.visualViewport.addEventListener("resize", measureApp);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") { measureApp(); setTimeout(measureApp, 350); } });
setTimeout(measureApp, 600); setTimeout(measureApp, 2000);
// hidden debug readout: tap the CRUISE logo 5 times (or open with ?debug=1)
function debugReadout() {
  let el = document.getElementById("dbg");
  if (!el) { el = document.createElement("pre"); el.id = "dbg"; document.body.appendChild(el); el.addEventListener("click", () => { el.hidden = true; }); }
  const probe = document.createElement("div");
  probe.style.cssText = "position:fixed;left:0;top:0;visibility:hidden;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)";
  document.body.appendChild(probe); const cs = getComputedStyle(probe);
  const saf = [cs.paddingTop, cs.paddingRight, cs.paddingBottom, cs.paddingLeft].join(" "); probe.remove();
  const r = q => { const e = document.querySelector(q); if (!e) return "-"; const b = e.getBoundingClientRect(); return Math.round(b.top) + ".." + Math.round(b.bottom); };
  const vv = window.visualViewport;
  el.hidden = false;
  el.textContent = ["inner " + innerWidth + "x" + innerHeight, "client " + document.documentElement.clientWidth + "x" + document.documentElement.clientHeight,
    "visual " + (vv ? Math.round(vv.width) + "x" + Math.round(vv.height) + " top " + Math.round(vv.offsetTop) : "n/a"),
    "screen " + screen.width + "x" + screen.height + " dpr " + devicePixelRatio, "standalone " + navigator.standalone + " | display-mode " + (matchMedia("(display-mode: standalone)").matches ? "standalone" : "browser"),
    "app-h " + APPH.h + " (" + APPH.src + ")", "safe-area t r b l: " + saf, "shell " + r(".cr-app") + " nav " + r(".cr-tabbar") + " main " + r(".cr-main"), "tap to close"].join("\n");
}
(function () {
  let n = 0, t = 0;
  document.querySelector(".cr-logo").addEventListener("click", () => { const now = Date.now(); n = now - t < 3000 ? n + 1 : 1; t = now; if (n >= 5) { n = 0; debugReadout(); } });
  if (new URLSearchParams(location.search).get("debug")) setTimeout(debugReadout, 800);
})();
const statusEl = document.getElementById("status");
let nearbyRows = null, lastPos = null;
const carsEl = document.getElementById("cars");
const northBtn = document.getElementById("northbtn");

const map = new maplibregl.Map({
  container: "map",
  style: STYLE_LIGHT,          // light Google-style map is the single chosen look; no dark toggle
  center: [153.0341, -27.6839],
  zoom: 15,
  pitch: 0,
  maxPitch: 70,
  antialias: true,
  bearing: 0,
  attributionControl: { compact: true }
});
// two-finger twist rotation stays ON; right-drag rotate off (desktop)
map.dragRotate.disable();

// hide bus stop POI labels/icons (Olly: map is cluttered with them); keep rail/airport
function hideBusStops() {
  if (!map.isStyleLoaded()) return;
  if (map.getLayer("poi_transit")) map.setFilter("poi_transit", ["match", ["get", "class"], ["airport", "rail"], true, false]);
  for (const id of ["poi_r1", "poi_r7", "poi_r20"]) {
    if (map.getLayer(id)) map.setFilter(id, ["all", map.getFilter(id) || true, ["!=", ["get", "class"], "bus"]]);
  }
}
map.on("load", hideBusStops);
map.on("styledata", hideBusStops);

// v0.9.28.3 (Olly): suburb names follow zoom, nothing else. Zoomed out: no suburb names. From his reference zoom (measured from his screenshot, 13.5) and closer: every suburb name.
// The single moving centre-of-screen label is gone.
const SUBURB_ALL_ZOOM = 13.5;
function syncSuburbLabels() {
  if (!map.getLayer("place_suburb")) return;
  const vis = !drivingFollow() && map.getZoom() >= SUBURB_ALL_ZOOM ? "visible" : "none";
  if (map.getLayoutProperty("place_suburb", "visibility") !== vis) map.setLayoutProperty("place_suburb", "visibility", vis);
}
map.on("load", syncSuburbLabels);
map.on("styledata", syncSuburbLabels);
map.on("zoom", syncSuburbLabels);

// v0.9.28.0 (Olly): speed and red-light cameras on the Mini Map, icons only when zoomed in.
// Fixed = blue badge + the same white camera. Red-light (incl. combined red-light/speed) = red badge + white centred camera, no flash.
// Mobile zones are not shown (Olly). Data: Qld Government fixed and red-light camera lists (qld.gov.au), positions matched on OpenStreetMap roads. Not every camera is shown.
const CAM_MIN_ZOOM = 14;
const CAM_DATA = [[-27.15497,152.9775,"f"],[-27.68354,153.18847,"f"],[-27.52095,153.05242,"f"],[-27.57979,152.73617,"f"],[-27.61117,153.05108,"r"],[-27.36383,153.01707,"r"],[-27.68629,153.12257,"r"],[-27.56642,153.08781,"r"],[-27.41802,153.03574,"r"],[-27.41496,153.03643,"r"],[-27.41802,153.03574,"r"],[-27.10544,152.94757,"r"],[-27.103,152.94816,"r"],[-27.49456,153.05927,"r"],[-27.62024,152.91496,"r"],[-27.44594,152.98936,"r"],[-27.62501,153.11666,"r"],[-27.66165,153.04551,"r"],[-27.3638,153.01556,"r"],[-27.66393,153.06234,"r"],[-27.46945,153.02208,"r"],[-27.47022,153.02129,"r"],[-27.4554,153.03806,"r"],[-27.46945,153.02208,"r"],[-27.47454,153.02582,"r"],[-27.45466,153.00682,"r"],[-27.46358,153.02823,"r"],[-27.5028,153.1247,"r"],[-27.5028,153.1247,"r"],[-27.5028,153.1247,"r"],[-27.5028,153.1247,"r"],[-27.34601,153.01261,"r"],[-27.42238,153.01487,"r"],[-27.35636,153.01649,"r"],[-27.39338,153.0309,"r"],[-27.42875,153.03281,"r"],[-27.44263,153.03019,"r"],[-27.37591,153.04662,"r"],[-27.41446,153.04717,"r"],[-27.41597,153.05837,"r"],[-27.4195,153.05439,"r"],[-27.31754,153.01081,"r"],[-27.40427,153.01803,"r"],[-27.48312,153.06434,"r"],[-27.4919,153.10181,"r"],[-27.61134,153.06198,"r"],[-27.47553,153.01552,"r"],[-27.50406,153.03871,"r"],[-27.51388,153.03085,"r"],[-27.50102,153.03516,"r"],[-27.56047,153.0792,"r"],[-27.5607,153.06587,"r"],[-27.5607,153.06587,"r"],[-27.48601,153.0324,"r"],[-27.52091,153.06345,"r"],[-27.54196,153.08153,"r"],[-27.55302,153.07988,"r"],[-27.48455,153.03588,"r"],[-27.56884,153.06471,"r"],[-27.57159,153.06205,"r"],[-27.54353,153.09235,"r"],[-27.55725,153.04064,"r"],[-27.48601,153.0324,"r"],[-27.48748,153.04202,"r"],[-27.48409,153.03286,"r"],[-27.48455,153.03588,"r"],[-27.52422,153.04641,"r"],[-27.47018,153.10036,"r"],[-27.50201,152.97583,"r"],[-27.50746,152.94778,"r"],[-27.54921,152.97989,"r"],[-27.44594,152.98936,"r"],[-27.61504,152.7712,"r"],[-27.61549,152.76061,"r"],[-27.62139,152.78769,"r"],[-27.62433,152.76019,"r"],[-27.68093,153.08922,"r"],[-27.62902,153.1095,"r"],[-27.61003,153.11502,"r"],[-27.59544,153.12198,"r"],[-27.2186,153.07127,"r"],[-27.22898,153.10196,"r"],[-27.66018,153.03651,"r"],[-27.66902,153.12198,"r"],[-27.67768,153.12147,"r"],[-27.66018,153.03651,"r"],[-27.47368,153.11681,"r"]];
function camIcon(kind) {
  const S = 64, c = document.createElement("canvas"); c.width = c.height = S * 2; const g = c.getContext("2d"); g.scale(2, 2);
  const col = kind === "f" ? "#2f86ff" : "#e5322d";           // blue = fixed speed camera, red = red-light camera, same white camera glyph
  g.beginPath(); g.arc(S / 2, S / 2, S / 2 - 3, 0, Math.PI * 2); g.fillStyle = col; g.fill(); g.lineWidth = 4; g.strokeStyle = "#fff"; g.stroke();
  g.fillStyle = "#fff";
  g.save(); g.translate(0, -1.5);   // glyph bounding box centred on the dot (checked on rendered pixels)
  const rr = (x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); g.fill(); };
  rr(15, 24, 34, 24, 5); rr(24, 19, 16, 8, 3);
  g.beginPath(); g.arc(32, 36, 7.5, 0, Math.PI * 2); g.fillStyle = col; g.fill(); g.beginPath(); g.arc(32, 36, 3.6, 0, Math.PI * 2); g.fillStyle = "#fff"; g.fill();
  g.restore();
  return g.getImageData(0, 0, S * 2, S * 2);
}
function setupCameras() {
  if (!map.getStyle() || !map.getLayer("place_suburb") || map.getSource("cru-cams")) return;
  try {
  const camData = CAM_DATA;
  const feats = camData.map(d => ({ type: "Feature", properties: { t: d[2] }, geometry: { type: "Point", coordinates: [d[1], d[0]] } }));
  map.addSource("cru-cams", { type: "geojson", data: { type: "FeatureCollection", features: feats } });
  const font = (map.getLayer("place_suburb") && map.getLayoutProperty("place_suburb", "text-font")) || ["Noto Sans Regular"];
  ["f", "r"].forEach(k => {
    if (!map.hasImage("cru-cam-" + k)) map.addImage("cru-cam-" + k, camIcon(k), { pixelRatio: 2 });
  });
  map.addLayer({ id: "cru-cam-pins", type: "symbol", source: "cru-cams", minzoom: CAM_MIN_ZOOM,     layout: { "icon-image": ["concat", "cru-cam-", ["get", "t"]], "icon-size": ["interpolate", ["linear"], ["zoom"], 13, 0.28, 15, 0.38, 17, 0.52], "icon-allow-overlap": false, "icon-allow-overlap": true, "icon-pitch-alignment": "viewport" } });
  } catch (e) { if (map.getSource("cru-cams")) { ["cru-cam-pins"].forEach(l => map.getLayer(l) && map.removeLayer(l)); map.removeSource("cru-cams"); } }   // style not ready yet: undo and retry on the next style event
}
map.on("load", setupCameras);
map.on("idle", setupCameras);
map.on("styledata", setupCameras);

// ---- v0.9.40.0 PHOTO SPOTS (Olly 8 Dec): public places worth cruising to for a photo.
// v0.9.42.0 (Olly 9 Dec): spots moved off the Mini Map onto the events map (Events > Map), always on there; the Mini Map is routing-only.
// Our own data only: curated seeds + user submissions approved in Admin (photo_spots table, RPC-only like bumps).
const SPOT_CATS = ["lookout", "carpark", "tunnel", "mural", "industrial", "waterfront", "other"];
let SPOT_FEATS = [], SPOT_BY_ID = {}, spotKey = "", spotFetchT = 0, spotSeq = 0;
let SPOT_FORM_CAT = "lookout";
function spotIcon() {
  const SZ = 64, c = document.createElement("canvas"); c.width = c.height = SZ * 2; const g = c.getContext("2d"); g.scale(2, 2);
  g.beginPath(); g.arc(SZ / 2, SZ / 2, SZ / 2 - 3, 0, Math.PI * 2); g.fillStyle = "#45c8ff"; g.fill(); g.lineWidth = 4; g.strokeStyle = "#fff"; g.stroke();
  g.fillStyle = "#fff";
  g.beginPath(); g.arc(40, 22, 4.6, 0, Math.PI * 2); g.fill();   // sun
  g.beginPath(); g.moveTo(12, 44); g.lineTo(24, 28); g.lineTo(32, 38); g.lineTo(40, 30); g.lineTo(52, 44); g.closePath(); g.fill();   // ranges
  return g.getImageData(0, 0, SZ * 2, SZ * 2);
}
function spotDraw() {   // v0.9.42.0: spots live on the events map now
  const m = evmap;
  if (!m || m._cruSpotDrawing || !m.getStyle() || !m.getLayer("place_suburb")) return;
  m._cruSpotDrawing=true;
  try {
    if (!m.getSource("cru-spots")) m.addSource("cru-spots", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
    if (!m.getLayer("cru-spot-pins")) {   // source-exists does not mean layer-exists across a style reload: re-add either one independently
      if (!m.hasImage("cru-spot")) m.addImage("cru-spot", spotIcon(), { pixelRatio: 2 });
      m.addLayer({ id: "cru-spot-pins", type: "symbol", source: "cru-spots", layout: { "icon-image": "cru-spot", "icon-size": ["interpolate", ["linear"], ["zoom"], 13, 0.28, 15, 0.38, 17, 0.52], "icon-allow-overlap": true, "icon-pitch-alignment": "viewport" } });
    }
    const visibility = S.evTypes['Photo spots'] ? 'visible' : 'none';
    if (m.getLayoutProperty('cru-spot-pins','visibility') !== visibility) m.setLayoutProperty('cru-spot-pins','visibility',visibility);
    const source=m.getSource('cru-spots'); if(source._cruLast !== SPOT_FEATS){ source._cruLast=SPOT_FEATS; source.setData({type:'FeatureCollection',features:SPOT_FEATS}); }
  } catch (e) { if (m.getSource("cru-spots")) { if (m.getLayer("cru-spot-pins")) m.removeLayer("cru-spot-pins"); m.removeSource("cru-spots"); } } finally { m._cruSpotDrawing=false; }   // style not ready: undo, retry on next style event
}
async function spotFetch(now) {
  clearTimeout(spotFetchT);
  const run = async () => {
    const m=evmap; if (!m || !S.evTypes['Photo spots']) return; const seq=++spotSeq;
    const b = evmap.getBounds(), q = [b.getWest(), b.getSouth(), b.getEast(), b.getNorth()].map(v => +v.toFixed(3)), key = q.join(",");
    if (key === spotKey && !now) return;
    try {
      const r = await rpc("spots_in_bbox", { p_west: q[0], p_south: q[1], p_east: q[2], p_north: q[3] });
      if(m!==evmap || seq!==spotSeq || !S.evTypes['Photo spots']) return;
      spotKey = key; SPOT_BY_ID = {};
      SPOT_FEATS = (r || []).map(x => { SPOT_BY_ID["s" + x.id] = x; return { type: "Feature", geometry: { type: "Point", coordinates: [x.lon, x.lat] }, properties: { k: "s" + x.id } }; });
      spotDraw();
    } catch (e) {}   // signed out or offline: no pins, the map carries on
  };
  if (now === true) return run();
  spotFetchT = setTimeout(run, 600);
}
// ---- v0.9.42.0: add-a-spot flow lives on the events map, off a long-press ----
let EVPICK = null, evPickMarker = null;
function spotCardEl() {
  let el = document.getElementById('spotcard');
  if (!el) {
    el = document.createElement('div'); el.id = 'spotcard'; el.hidden = true;
    const mv = document.getElementById('evmap'), w = mv && mv.closest('.cr-evmap-wrap');
    if (w) w.appendChild(el);
  }
  return el;
}
function spotCardClear() {
  EVPICK = null;
  if (evPickMarker) { evPickMarker.remove(); evPickMarker = null; }
  const el = document.getElementById('spotcard'); if (el) { el.hidden = true; el.innerHTML = ''; }
}
function paintSpotCard() {
  const el = spotCardEl();
  if (!el) return;
  if (!EVPICK) { el.hidden = true; el.innerHTML = ''; return; }
  el.hidden = false;
  el.innerHTML = `<p class="cr-small cr-spot-addr">Pinning: ${esc(EVPICK.name)}${EVPICK.sub ? ', ' + esc(EVPICK.sub) : ''}</p><button class="cr-spotadd" data-act="spotadd"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="17" cy="7" r="2.2"/><path d="M3 19l5-6.5 4 5 3-3.5L21 19z"/></svg><span><b>Add photo spot</b><small>+25 XP when it's approved</small></span></button><button class="cr-btn cr-btn-sm" data-variant="ghost" data-act="spotcardclear">Clear</button>`;
}
async function evLongPress(x, y) {   // long-press the events map to pin a spot (same reverse-geocode as the Mini Map)
  if (!evmap) return;
  const r = evmap.getContainer().getBoundingClientRect(), px = [x - r.left, y - r.top], ll = evmap.unproject(px);
  if (S.evTypes['Photo spots'] && evmap.getLayer('cru-spot-pins')) {   // pressing an existing spot opens it - never stack a draft pin on a saved one
    const hits = evmap.queryRenderedFeatures(px, { layers: ['cru-spot-pins'] });
    if (hits && hits.length) { spotCardClear(); spotPinClick({ features: hits }); return; }
  }
  if (navigator.vibrate) try { navigator.vibrate(15); } catch (e) {}
  spotCardClear();
  const d = { lat: ll.lat, lon: ll.lng, name: 'Dropped pin', sub: '' };
  EVPICK = d;
  const pinEl = document.createElement('div');
  pinEl.className = 'cr-spotpick';
  pinEl.innerHTML = '<svg viewBox="0 0 24 32" aria-hidden="true"><path d="M12 1C6 1 1.5 5.7 1.5 11.5 1.5 19 10 28 11.2 29.4c.5.6 1.1.6 1.6 0C14 28 22.5 19 22.5 11.5 22.5 5.7 18 1 12 1z" fill="#ffd54a" stroke="#fff" stroke-width="1.6"/><g transform="translate(6 5.4) scale(0.5)"><path d="M8.2 6.5 9.6 4.6h4.8l1.4 1.9H18a2.4 2.4 0 0 1 2.4 2.4v8.2a2.4 2.4 0 0 1-2.4 2.4H6a2.4 2.4 0 0 1-2.4-2.4V8.9a2.4 2.4 0 0 1 2.4-2.4h2.2z" fill="#fff"/><circle cx="12" cy="12.6" r="3.4" fill="#ffd54a"/><circle cx="12" cy="12.6" r="1.7" fill="#fff"/></g></svg>';
  evPickMarker = new maplibregl.Marker({ element: pinEl, anchor: 'bottom' }).setLngLat([d.lon, d.lat]).addTo(evmap);
  evmap.easeTo({ center: [d.lon, d.lat], duration: 300 });
  paintSpotCard();
  try {
    const j = await (await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=18&lat=${d.lat}&lon=${d.lon}`)).json();
    if (EVPICK === d && j && j.display_name) { const p = String(j.display_name).split(', '); d.name = p[0]; d.sub = p.slice(1, 4).join(', '); paintSpotCard(); }
  } catch (e) {}
}
function spotPinClick(e) {
  if (!evmap || !S.evTypes['Photo spots']) return; evmap._photoPopup?.remove();
  const f = e.features && e.features[0], x = f && SPOT_BY_ID[f.properties.k]; if (!x) return;
  spotCardClear();
  evmap._photoPopup = new maplibregl.Popup({ closeButton: true, maxWidth: "250px", offset: 14, className: "cr-upop" })
    .setLngLat([x.lon, x.lat])
    .setHTML(`<div class="cr-spotpop"><p class="cr-card-title">${esc(x.name)}</p><p class="cr-small"><span class="cr-chip">${esc(x.category)}</span></p>${x.address ? `<p class="cr-small cr-spot-addr">${esc(x.address)}</p>` : ""}${x.notes ? `<p class="cr-small">${esc(x.notes)}</p>` : ""}${x.added_by_name ? `<p class="cr-small"><span>Added by</span> ${esc(x.added_by_name)}</p>` : ""}<div class="cr-spotph" data-spotph="${x.id}"></div><div class="cr-btnrow" style="margin-top:8px;gap:6px"><button class="cr-btn cr-btn-sm" data-spotgo="${x.id}">Cruise here</button><label class="cr-btn cr-btn-sm" data-variant="ghost" style="margin:0">Add a photo<input type="file" accept="image/*" data-spotphoto="${x.id}" hidden></label></div></div>`)
    .addTo(evmap);
  loadSpotPhotos(x.id);
}
document.addEventListener("click", e => {
  const g = e.target.closest && e.target.closest("[data-spotgo]");
  if (!g) return;
  const x = SPOT_BY_ID["s" + g.dataset.spotgo]; if (!x) return;
  routeTo({ lat: x.lat, lon: x.lon, name: x.name });   // same flow as an event's Get there
});
// v0.9.41.0: example photos on spots (Olly 8 Dec). Same upload core as the garage: shrinkJpeg + storageCall + a row via RPC, no orphan files.
const spotPhotoUrl = (p, kind) => SUPABASE_URL + "/storage/v1/object/public/spot-photos/" + (kind === "thumb" ? p.thumb_path : p.path);   // LIVE photos only; pending/rejected live in the private bucket and need storageGet
async function loadSpotPhotos(id) {
  try {
    const rows = (await rpc("spot_photos", { p_spot_id: id })) || [];
    const box = document.querySelector(`[data-spotph="${id}"]`); if (!box) return;
    box.innerHTML = rows.map(p => {
      const live = p.status === "live";
      const im = live ? `<img loading="lazy" decoding="async" alt="" src="${spotPhotoUrl(p, "thumb")}">` : `<img loading="lazy" decoding="async" alt="" data-spp="spot-photos-pending/${p.thumb_path}">`;
      return live ? `<a href="${spotPhotoUrl(p)}" target="_blank" rel="noopener">${im}</a>` : `<a>${im}<span class="cr-rev">In review</span></a>`;
    }).join("");
    spotThumbFill();
  } catch (e) {}
}
async function spotThumbFill() {   // pending thumbs are private: fetch each with the viewer's own credentials
  const els = document.querySelectorAll("img[data-spp]:not([data-spp-done])");
  for (const el of els) {
    el.dataset.sppDone = "1";
    try { const b = await storageGet(el.dataset.spp); if (b) el.src = URL.createObjectURL(b); } catch (e) {}
  }
}
const __spotDraw0 = draw;   // admin cards render in draw(): fill their private thumbs after every render
draw = function () { __spotDraw0.apply(this, arguments); spotThumbFill(); };
let SPOT_FORM_FILES = [];
async function uploadSpotPhotos(spotId, files, quiet) {
  const list = Array.from(files || []).filter(f => /^image\//.test(f.type) || /\.(jpe?g|png|webp|heic|heif)$/i.test(f.name)).slice(0, 3);
  let done = 0;
  for (const f of list) {
    if (!quiet) say("Uploading photo " + (done + 1) + " of " + list.length + "...");
    try {
      const blob = await shrinkJpeg(f), thumbBlob = await shrinkJpeg(f, 480);
      const uid = SESSION.uid, name = (crypto.randomUUID ? crypto.randomUUID() : Date.now() + "-" + Math.random().toString(36).slice(2)) + ".jpg";
      const path = uid + "/" + spotId + "/" + name, thumbPath = uid + "/" + spotId + "/thumb_" + name;
      if (!MOCK) { await storageCall("POST", "spot-photos-pending/" + path, blob, "image/jpeg"); await storageCall("POST", "spot-photos-pending/" + thumbPath, thumbBlob, "image/jpeg"); }
      try { await rpc("add_spot_photo", { p_spot_id: spotId, p_path: path, p_thumb_path: thumbPath }); }
      catch (e) { if (!MOCK) await deleteFiles([path, thumbPath], "spot-photos-pending").catch(() => {}); throw e; }   // no orphan file if the row is refused
      done++;
    } catch (e) {
      const m = String(e && e.message || "");
      say(/too_many/.test(m) ? "Five photos are already waiting for review." : /spot_full/.test(m) ? "That spot has enough photos for now." : /bad_spot/.test(m) ? "That spot is not available." : /not_signed_in/.test(m) ? "Sign in to add photos." : "Could not upload that photo. Try again.");
      break;
    }
  }
  if (done && !quiet) say(done === 1 ? "Photo sent for review." : done + " photos sent for review.");
  return done;
}
document.addEventListener("change", e => {
  const t = e.target; if (!t || !t.dataset) return;
  if (t.dataset.spotphoto) { const id = Number(t.dataset.spotphoto), f = t.files; uploadSpotPhotos(id, f).then(() => { t.value = ""; loadSpotPhotos(id); }); }
  if (t.id === "spotform-photos") {
    SPOT_FORM_FILES = Array.from(t.files || []).filter(f => /^image\//.test(f.type) || /\.(jpe?g|png|webp|heic|heif)$/i.test(f.name)).slice(0, 3);
    const prev = document.getElementById("spotform-prev");
    if (prev) prev.innerHTML = SPOT_FORM_FILES.map(f => `<img alt="" src="${URL.createObjectURL(f)}">`).join("");
  }
});
let rotateMode = "heading";   // "heading" = travel direction up, "north" = north-up
let manualHold = false;       // true after a manual twist: auto heading-up pauses until the compass button

// a user-initiated twist pauses auto heading-up so it doesn't snap back
map.on("rotatestart", (e) => {
  if (e.originalEvent) {
    manualHold = true;
    northBtn.classList.remove("active");
  }
});


northBtn.addEventListener("click", () => {
  if (manualHold) {                       // compass button resets / re-enables heading-up
    manualHold = false;
    rotateMode = "heading";
    northBtn.classList.add("active");
    return;                               // next location tick re-applies the heading
  }
  rotateMode = rotateMode === "heading" ? "north" : "heading";
  northBtn.classList.toggle("active", rotateMode === "heading");
  if (rotateMode === "north" && (!drivingFollow() || !hasFix)) { camBearing = 0; map.easeTo({ bearing: 0, duration: 600 }); }
});

// ---- follow state (Olly 6:15, Google Maps style): a manual zoom or pan pauses auto-follow;
// the dot keeps moving but the camera stays put until the Recenter button (or a new cruise) ----
const recenterBtn = document.getElementById("recenter");
// Calculate the centre in the FINAL frustum. The release pins the MapLibre vendor;
// the feature-detected public projection fallback keeps camera follow available on other builds.
function jumpDriverFrame(lat, lon, zoom, bearing, pitch, anchor) {
  const el = map.getContainer(), w = el.clientWidth, h = el.clientHeight;
  if (!w || !h) return;
  const dock = navIn() ? document.getElementById('routecard') : null;
  const clearance = dock && !dock.hidden ? dock.offsetHeight + 21 : 29;
  const rect = el.getBoundingClientRect();
  // Active cruise point is 78% of the full app viewport, not of the shorter canvas.
  // Clamp only on a genuinely constrained viewport to keep the driver out of the route card.
  const activeY = APPH.h * CAM.cruiseAnchor - rect.top;
  const parkedY = h * (0.5 + CAM.idleAnchor);
  const mix = (anchor - (0.5 + CAM.idleAnchor)) / (CAM.cruiseAnchor - (0.5 + CAM.idleAnchor));
  const targetY = Math.max(h * 0.54, Math.min(parkedY + (activeY - parkedY) * mix, h - clearance));
  const opts = { zoom, bearing, pitch };
  try {
    const t = map.transform.clone();
    t.zoom = zoom; t.bearing = bearing; t.pitch = pitch;
    t.setLocationAtPoint(new maplibregl.LngLat(lon, lat), new maplibregl.Point(w / 2, targetY));
    if (!Number.isFinite(t.center.lng) || !Number.isFinite(t.center.lat)) throw new Error('Invalid camera centre');
    map.jumpTo({ ...opts, center: t.center });
  } catch (_) {
    map.jumpTo({ ...opts, center: [lon, lat] });
    const q = map.unproject([w / 2, h / 2 - (targetY - h / 2)]);
    map.jumpTo({ center: [q.lng, q.lat] });
  }
}
function snapToDriver(lat, lon, bearing) {
  camPitch = pitchTarget(); camZoom = zoomForSpeed(curSpeed); camAnchor = anchorTarget(); zoomOwned = driving(); zoomApplied = zoomOwned ? camZoom : null;
  jumpDriverFrame(lat, lon, camZoom, bearing, camPitch, camAnchor);
  syncDriveMapStyle();
}
function stepDriverCamera(lat, lon, now) {
  const dt = camFrameAt ? Math.max(0, Math.min(50, now - camFrameAt)) : 16.67;
  camFrameAt = now;
  const pitchGoal = pitchTarget(), anchorGoal = anchorTarget(), zoomGoal = zoomForSpeed(curSpeed);
  camPitch = camEase(camPitch, pitchGoal, dt, CAM.pitchTau);
  camAnchor = camEase(camAnchor, anchorGoal, dt, CAM.anchorTau);
  if (Math.abs(camPitch - pitchGoal) < 0.1) camPitch = pitchGoal;
  if (Math.abs(camAnchor - anchorGoal) < 0.001) camAnchor = anchorGoal;
  const actual = map.getZoom();
  if (driving() && !zoomOwned) { zoomOwned = true; camZoom = actual; }
  if (zoomOwned && zoomApplied != null && Math.abs(actual - zoomApplied) > 0.05) {
    camZoom = actual; if (!driving()) zoomOwned = false;
  }
  if (zoomOwned) {
    camZoom = camEase(camZoom, zoomGoal, dt, CAM.zoomTau);
    if (Math.abs(camZoom - zoomGoal) < 0.012) camZoom = zoomGoal;
    zoomApplied = camZoom;
    if (!driving() && camZoom === zoomGoal) { zoomOwned = false; zoomApplied = null; }
  } else { camZoom = actual; zoomApplied = null; }
  if (!manualHold) {
    const bearingGoal = rotateMode === 'north' ? 0 : (curHeading ?? camBearing);
    const delta = ((bearingGoal - camBearing + 540) % 360) - 180;
    camBearing = Math.abs(delta) < 0.1 ? bearingGoal : (camEase(camBearing, camBearing + delta, dt, CAM.headingTau) + 360) % 360;
  }
  jumpDriverFrame(lat, lon, camZoom, manualHold ? map.getBearing() : camBearing, camPitch, camAnchor);
  return camPitch !== pitchGoal || camAnchor !== anchorGoal || (zoomOwned && camZoom !== zoomGoal);
}
let userFree = false;
function setUserFree(v) { userFree = v; recenterBtn.hidden = !v; camFrameAt = 0; syncDriveMapStyle(); }
const userTookCamera = e => e.originalEvent && hasFix && (typeof DEST === "undefined" || !DEST || navIn());
map.on("dragstart", e => { if (userTookCamera(e)) setUserFree(true); });
map.on("dragend", e => { if (userFree) { camPitch = 0; if (meSm.raf) { cancelAnimationFrame(meSm.raf); meSm.raf = 0; } camFrameAt = 0; map.easeTo({ pitch: 0, duration: 500, essential: true }); } });   // dragged away: back to the normal flat view; Recenter returns to follow (and the drive view if still driving)
map.on("zoomstart", e => { if (userTookCamera(e)) setUserFree(true); });
recenterBtn.addEventListener("click", () => {
  setUserFree(false);
  camBearing = rotateMode === "north" ? 0 : (curHeading ?? camBearing);
  snapToDriver(meSm.lat, meSm.lon, camBearing);
});

const dotEl = document.createElement("div");
dotEl.className = "me-dot";
const meMarker = new maplibregl.Marker({ element: dotEl }).setLngLat([153.0341, -27.6839]).addTo(map);
let hasFix = false;

function switchView(v) { go(v); }

function fmtDist(m) {
  m = Math.round(m);
  return m < 1000 ? m + " m" : (m / 1000).toFixed(1) + " km";
}

// smooth own dot: interpolate between GPS fixes (~1s apart) so it glides instead of jumping
const meSm = { lat: -27.6839, lon: 153.0341, sLat: 0, sLon: 0, tLat: 0, tLon: 0, from: 0, dur: 1000, raf: 0 };
let curHeading = null, camBearing = 0;
// (the car anchor now lives in CAM and eases in camAnchor)
const DOT_ANCHOR = CAM.idleAnchor;   // Olly 1:29: dot anchored ~62% down the map (between his two red lines), look-ahead
function meSmoothTo(lat, lon, durMs) {
  meSm.sLat = meSm.lat; meSm.sLon = meSm.lon;
  meSm.tLat = lat; meSm.tLon = lon;
  meSm.from = performance.now(); meSm.dur = durMs || 1000;
  if (!meSm.raf) meSm.raf = requestAnimationFrame(meSmStep);
}
function meSmStep(now) {
  let more = false;
  try {
    const k = Math.min(1, (now - meSm.from) / meSm.dur);
    meSm.lat = meSm.sLat + (meSm.tLat - meSm.sLat) * k;
    meSm.lon = meSm.sLon + (meSm.tLon - meSm.sLon) * k;
    meMarker.setLngLat([meSm.lon, meSm.lat]);
   
    const canFollow = (typeof DEST === "undefined" || !DEST || navIn()) && !userFree && !GESTURE;
    const settling = canFollow ? stepDriverCamera(meSm.lat, meSm.lon, now) : false;
    if (!canFollow) camFrameAt = 0;
    more = k < 1 || settling;
  } catch (e) { more = false; }   // one bad frame (e.g. mid style reload) must not kill the glide loop for good: stop cleanly, the next GPS fix restarts it
  meSm.raf = more ? requestAnimationFrame(meSmStep) : 0;
}

let lastFixT = 0;
function render(lat, lon, rows, heading) {
  lastPos = { lat, lon };
  if (typeof zsMePaint === 'function') zsMePaint();   // v0.9.44.0: own dot on the zone setup map
  if (typeof bumpTrail === "function") bumpTrail(lat, lon, heading);   // v0.9.15.0: the recent path, so a bump report lands where the car WAS
  if (typeof routeTick === "function") routeTick(lat, lon);   // ETA countdown + auto re-route while DEST set
  curHeading = heading;
  const following = (typeof DEST === "undefined" || !DEST || navIn());   // follow the driver. A route PREVIEW holds the overview; once the cruise is live with that route it is navigation and the camera follows
  if (!hasFix) {
    meSm.lat = meSm.tLat = lat; meSm.lon = meSm.tLon = lon; meMarker.setLngLat([lon, lat]);
    setUserFree(false);   // every new cruise starts in follow mode
    if (following) {
      camBearing = rotateMode === "north" ? 0 : (heading ?? camBearing);   // start aligned, no opening spin
      snapToDriver(lat, lon, camBearing);
    }
    hasFix = true;
  } else {
    const nowT = performance.now(), gap = lastFixT ? nowT - lastFixT : 1000; lastFixT = nowT;
    meSmoothTo(lat, lon, Math.min(CAM.glideMaxMs, Math.max(CAM.glideMinMs, gap * CAM.glideLag)));   // glide for as long as the fixes are apart: constant motion, no stop-and-jump. The per-frame camera lives in meSmStep
  }
  paintNearbyStrip(rows);
}

let nearbySig = "";
function paintNearbyStrip(rows) {
  const sig = rows.map(r => (r.name || r.ref || r.kind) + "|" + r.kind + "|" + fmtDist(r.distance_m)).join(";");   // v0.9.9.1: rebuild the strip only when what it SHOWS changes (was: full DOM rebuild on every GPS fix)
  if (sig === nearbySig) return;
  nearbySig = sig;
  nearbyRows = rows;
  paintNearby();
}

// ================= BETA ACCOUNTS: auth, cars, cruising, map dots =================
const QS0 = new URLSearchParams(location.search);
const MOCK = QS0.get("mock");            // test-only backend stub for screenshots
const SKEY = "cruise_session_v1";
let SESSION = null, ME = null, MY_CARS = [], profileReady = false;
let authEpoch=0, authRefresh=null, startupXpBaseline=null, startupXp=null;
const accountLive=(uid,epoch)=>!!SESSION && SESSION.uid===uid && authEpoch===epoch;

// v0.9.10.0 route prefs (migration Q): saved to the account, applied to Private and Lead routes.
// The osrm-demo backend honours none of them (live-checked: exclude=* is HTTP 400); the Cruise routing
// server (slice 2) honours all three. The toggles persist and re-route today, the tag says the rest.
let ROUTE_PREFS = { avoid_tolls: false, avoid_bumps: false, main_roads: false };
function getRoutePrefs() { return ROUTE_PREFS; }
async function setRoutePref(key, val) {
  ROUTE_PREFS = Object.assign({}, ROUTE_PREFS, { [key]: !!val });
  try { const r = await rpc("set_route_prefs", { p_tolls: ROUTE_PREFS.avoid_tolls, p_bumps: ROUTE_PREFS.avoid_bumps, p_main: ROUTE_PREFS.main_roads }); if (r) ROUTE_PREFS = Object.assign({ avoid_tolls: false, avoid_bumps: false, main_roads: false }, r); } catch (e) {}
}
let ADMIN_USER = null, ADMIN_UD = null;   // detail page: handle + loaded data
let IS_ADMIN = false;   // v0.9.2: server decides (is_admin()); the client only shows or hides
try { SESSION = JSON.parse(localStorage.getItem(SKEY) || "null"); } catch (e) {}
function saveSession(s) {
  if (!s || SESSION?.uid!==s.uid) { authEpoch++; authRefresh=null; }
  SESSION=s; if (s) localStorage.setItem(SKEY,JSON.stringify(s)); else localStorage.removeItem(SKEY);
}

async function authCall(path, body) {
  const r = await fetch(SUPABASE_URL + "/auth/v1/" + path, { method: "POST", headers: { apikey: SUPABASE_ANON_KEY, "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.msg || j.error_description || j.message || ("auth " + r.status));
  return j;
}
function toSession(j, old) {
  return { access_token: j.access_token, refresh_token: j.refresh_token, expires_at: Math.floor(Date.now() / 1000) + (j.expires_in || 3600), uid: (j.user && j.user.id) || (old && old.uid) };
}
async function freshToken() {
  const prior=SESSION, epoch=authEpoch;
  if (!prior) throw new Error('not_signed_in');
  if (prior.expires_at-60 >= Date.now()/1000) return prior.access_token;
  if (authRefresh) return authRefresh;
  const task=authCall('token?grant_type=refresh_token',{refresh_token:prior.refresh_token}).then(j=>{
    if (!accountLive(prior.uid,epoch) || SESSION!==prior) throw new Error('not_signed_in');
    const next=toSession(j,prior); if(next.uid!==prior.uid) throw new Error('not_signed_in');
    saveSession(next); return next.access_token;
  }).finally(()=>{ if(authRefresh===task) authRefresh=null; });
  authRefresh=task;
  return task;
}
async function api(method, path, body, extra, signal) {
  if (MOCK) return mockApi(method, path, body);
  const uid=SESSION?.uid, epoch=authEpoch;
  const tok = await freshToken();
  const r = await fetch(SUPABASE_URL + "/rest/v1/" + path, {
    method, signal, headers: Object.assign({ apikey: SUPABASE_ANON_KEY, Authorization: "Bearer " + tok, "Content-Type": "application/json" }, extra || {}),
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  const txt = await r.text(); let j = null; try { j = txt ? JSON.parse(txt) : null; } catch (e) {}
  if (!r.ok) {
    if (r.status === 401 && !signal?.aborted && accountLive(uid,epoch)) { forceLogout("Your session ended. Log in again."); }
    throw new Error((j && (j.message || j.hint)) || ("server " + r.status));
  }
  return j;
}
const rpc=(n,b)=>api('POST','rpc/'+n,b||{});
// v0.9.46.34: presence session. A random token per cruise + a sample number, so the server can drop
// a write or a stop that belongs to a session that has already ended. Falls back to the old calls if
// a token could not be made, so a client can never end up sending nothing at all.
let PRESENCE_TOKEN = null, PRESENCE_SEQ = 0, PRESENCE_LOST = false;
function presenceStart() {
  try { PRESENCE_TOKEN = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : null; } catch (e) { PRESENCE_TOKEN = null; }
  PRESENCE_SEQ = 0;
  if (PRESENCE_TOKEN && SESSION && !MOCK) rpc('cruise_start_guard', { p_token: PRESENCE_TOKEN }).catch(() => {});
}
function presenceStop() {
  const t = PRESENCE_TOKEN;
  PRESENCE_TOKEN = null; PRESENCE_SEQ = 0;
  if (t && SESSION && !MOCK) rpc('cruise_stop_guard', { p_token: t }).catch(() => {});
}
// v0.9.46.34 (Olly 9:31am): a second device takes the cruise over. This one stops posting and says so,
// with one way back. Nothing is hidden: the state line is the whole point of last-claim-wins.
function presenceLost() {
  if (PRESENCE_LOST || !CRUISE.active) return;
  PRESENCE_LOST = true;
  const el = document.getElementById("presencelost"); if (el) el.hidden = false;
}
function presenceTakeOver() {
  PRESENCE_LOST = false;
  const el = document.getElementById('presencelost'); if (el) el.hidden = true;
  presenceStart();   // a fresh token claims the session back
}
async function optionalRead(run){
  const c=new AbortController(),timer=setTimeout(()=>c.abort(),8000);
  try{return await run(c.signal);}finally{clearTimeout(timer);}
}
const optionalRpc=(n,b)=>optionalRead(signal=>api('POST','rpc/'+n,b||{},undefined,signal));

// ---- mock backend (only with ?mock=1) ----
let MOCK_CARS = [{ id: "c1", make: "Nissan", model: "Silvia S14", year: 1996, plate: "OLLY14", is_favorite: false }, { id: "c2", make: "Nissan", model: "S13 Barra", year: 1993, plate: null, is_favorite: true }];   // favourite is the second car so ordering is visible
let MOCK_PHOTOS = [];
// v0.9.9 mock cruise session: MOCK_SESS mirrors the migration K payload { id, members:[{handle,car,leader,me}] }
let MOCK_SESS = null;
const MOCK_SHARE = { jess_barra: "public", kai_gtr: "friends", mia_s13: "friends" };   // kai friended me but I did not friend back (not mutual, not joinable); mia is mutual
function mockSessPayload() { return MOCK_SESS ? { id: MOCK_SESS.id, members: MOCK_SESS.members.map(m => Object.assign({}, m)), route: MOCK_SESS.route ? Object.assign({}, MOCK_SESS.route) : null } : null; }
// one nearby-cruiser base list: nearby_cruisers and cruise_join both read it (tests extend via window.MOCK_EXTRA_NEARBY)
function mockNearbyBase(lat, lon) {
  return [
    { handle: "jess_barra", car: "2007 Ford Falcon XR6T", lat: lat + 0.0012, lon: lon + 0.0009, heading: 40, age_s: 12 },
    { handle: "kai_gtr", car: "1992 Nissan R32 GT-R", lat: lat - 0.0010, lon: lon + 0.0016, heading: 200, age_s: 30 },
    { handle: "mia_s13", car: "1993 Nissan S13", lat: lat + 0.0006, lon: lon - 0.0017, heading: 90, age_s: 8 }].concat(window.MOCK_EXTRA_NEARBY || []);
}
function mockSessLeave() {
  if (!MOCK_SESS) return;
  MOCK_SESS.members = MOCK_SESS.members.filter(m => !m.me);
  if (!MOCK_SESS.members.length) { MOCK_SESS = null; return; }
  if (!MOCK_SESS.members.some(m => m.leader)) MOCK_SESS.members[0].leader = true;   // leader left: longest-cruising member takes over
}
let MOCK_RPREFS = { avoid_tolls: false, avoid_bumps: false, main_roads: false };
let MOCK_ZONES = [], MOCK_ZCONV = true;   // v0.9.43.0: privacy zones
function mockApi(method, path, body) {
  const lat = parseFloat(QS0.get("lat") || "-27.68"), lon = parseFloat(QS0.get("lon") || "153.04");
  if (path.startsWith("profiles")) return Promise.resolve([{ handle: "olly", share_mode: "public", route_prefs: Object.assign({}, MOCK_RPREFS) }]);
  if (path.startsWith("garage_cars")) {
    if (QS0.get("nofav") === "1" && /is_favorite|created_at/.test(path)) return Promise.reject(new Error("column garage_cars.is_favorite does not exist"));
    if (method === "POST") { if (body.plate && MOCK_CARS.some(c => c.plate && c.plate.toUpperCase() === body.plate.toUpperCase())) return Promise.reject(new Error("duplicate key value violates unique constraint")); const c = Object.assign({ id: "c" + Date.now() }, body, { is_favorite: !MOCK_CARS.length }); MOCK_CARS.push(c); return Promise.resolve([c]); }
    if (method === "PATCH") { const id = path.split("id=eq.")[1]; if (body.plate && MOCK_CARS.some(c => c.id !== id && c.plate && c.plate.toUpperCase() === body.plate.toUpperCase())) return Promise.reject(new Error("duplicate key value violates unique constraint")); const c = MOCK_CARS.find(x => x.id === id); if (c) Object.assign(c, body); return Promise.resolve(null); }
    if (method === "DELETE") { const was = MOCK_CARS.find(c => path.indexOf(c.id) >= 0); MOCK_CARS = MOCK_CARS.filter(c => path.indexOf(c.id) < 0); if (was && was.is_favorite && MOCK_CARS[0]) MOCK_CARS[0].is_favorite = true; return Promise.resolve(null); }
    return Promise.resolve(MOCK_CARS.map(c => Object.assign({}, c)));
  }
  if (path === "rpc/set_favourite_car") { MOCK_CARS.forEach(c => { c.is_favorite = c.id === body.p_car; }); return Promise.resolve(null); }
  if (path.startsWith("garage_photos")) {
    if (method === "POST") { const p = Object.assign({ id: "p" + Date.now() + Math.random().toString(36).slice(2, 5), created_at: new Date().toISOString() }, body); p.is_cover = !MOCK_PHOTOS.some(x => x.car_id === p.car_id && x.is_cover); MOCK_PHOTOS.push(p); return Promise.resolve([p]); }
    if (method === "PATCH") { if (QS0.get("cropfail") === "1" || window.__cropfail) return Promise.reject(new Error("column garage_photos.crop does not exist")); const id = path.split("id=eq.")[1]; const p = MOCK_PHOTOS.find(x => x.id === id); if (p) Object.assign(p, body); return Promise.resolve(null); }
    if (method === "DELETE") { const id = path.split("id=eq.")[1]; const gone = MOCK_PHOTOS.find(x => x.id === id); MOCK_PHOTOS = MOCK_PHOTOS.filter(x => x.id !== id); if (gone && gone.is_cover) { const n = MOCK_PHOTOS.find(x => x.car_id === gone.car_id); if (n) n.is_cover = true; } return Promise.resolve(null); }
    return Promise.resolve(MOCK_PHOTOS.map(x => Object.assign({}, x)));
  }
  if (path.startsWith("rpc/") && /bump/.test(path)) { const x = mockBumps(path.slice(4), body); if (x) return x; }
  if (path === "rpc/set_route_prefs") { MOCK_RPREFS = { avoid_tolls: !!body.p_tolls, avoid_bumps: !!body.p_bumps, main_roads: !!body.p_main }; return Promise.resolve(Object.assign({}, MOCK_RPREFS)); }
  { const x = mockSocial(path, body); if (x) return x; }
  { const x = typeof mockClubs === "function" ? mockClubs(path, body) : null; if (x) return x; }   // clubs (beta/clubsys.js)
  { const x = mockXp(path, body); if (x) return x; }   // XP, leaderboards and their admin functions (beta/xp.js)
  { const x = mockProg(path, body); if (x) return x; }   // progression: my_progression (beta/prog.js)
  { const x = mockDisc(path, body); if (x) return x; }   // road discovery (beta/prog.js)
  if (path === "rpc/set_cover_photo") { const t = MOCK_PHOTOS.find(x => x.id === body.p_photo); if (t) { MOCK_PHOTOS.forEach(x => { if (x.car_id === t.car_id) x.is_cover = false; }); t.is_cover = true; } return Promise.resolve(null); }
  if (path === "rpc/my_account_state") { const h = QS0.get("host") !== "0", r = QS0.get("runner") === "1"; return Promise.resolve({ host_member: h, club_runner: r, can_run_club: h || r, host_plan: h ? (QS0.get("plan") || "middle") : null }); }
  if (path === "rpc/create_club") return Promise.resolve("00000000-0000-0000-0000-0000000000c1");
  if (path === "rpc/is_admin") return Promise.resolve(QS0.get("admin") === "1");
  if (path === "rpc/admin_overview") return QS0.get("admin") === "1" ? Promise.resolve({ signups: 7, cap: 30, signups_7d: 7, signups_24h: 2, cars: 11, photos: 19, events: 0, active_cruises: 2, live_now: 3, share_public: 5, share_friends: 1, share_private: 1 }) : Promise.reject(new Error("not_admin"));
  if (path === "rpc/admin_users") return QS0.get("admin") === "1" ? Promise.resolve([{ handle: "olly", joined: "2026-12-02T10:00:00Z", cars: 3, photos: 8, last_seen: new Date().toISOString() }, { handle: "jess_barra", joined: "2026-12-02T11:00:00Z", cars: 2, photos: 5, last_seen: null }]) : Promise.reject(new Error("not_admin"));
  if (path === "rpc/admin_user_detail") return QS0.get("admin") === "1" ? Promise.resolve({ handle: body.p_handle, joined: "2026-12-02T10:00:00Z", share_mode: "public", last_seen: null, photos: 8, cars: [{ make: "Nissan", model: "Silvia S14", year: 1996, photos: 5 }, { make: "Nissan", model: "S13 Barra", year: 1993, photos: 3 }] }) : Promise.reject(new Error("not_admin"));
  if (path === "rpc/nearest3") return Promise.resolve([{ kind: "user", ref: "x", name: "jess_barra", distance_m: 220 }, { kind: "spot", ref: "y", name: "Hillcrest servo meet spot", distance_m: 185 }, { kind: "meet", ref: "z", name: "Sunday cruise at Browns Plains", distance_m: 2400 }].sort((a, b) => a.distance_m - b.distance_m));
  if (path === "rpc/nearby_cruisers") return Promise.resolve(mockNearbyBase(lat, lon)
    .map(c => { const m = MOCK_SESS && MOCK_SESS.members.find(x => x.handle === c.handle);   // v0.9.9.4: cruise info rides the feed like migration P
      return Object.assign({ cruise_size: 0, cruise_leader: false }, c, m ? { cruise_size: MOCK_SESS.members.length, cruise_leader: !!m.leader } : {}); }));
  if (path === "rpc/cruise_join") {
    const h = body.p_handle, feed = mockNearbyBase(lat, lon);
    const t = feed.find(c => c.handle === h);
    const mutual = u => MOCK_SOC.follows.some(f => f[0] === "olly" && f[1] === u) && MOCK_SOC.follows.some(f => f[0] === u && f[1] === "olly");
    if (!t || (MOCK_SOC.hidden || []).includes(h)) return Promise.reject(new Error("not_available"));
    const sm = MOCK_SHARE[h] || "public";
    if (sm === "friends" && !mutual(h)) return Promise.reject(new Error("not_available"));
    if (MOCK_SESS && MOCK_SESS.members.length > 1 && MOCK_SESS.members.some(m => m.me) && !MOCK_SESS.members.some(m => m.handle === h)) return Promise.reject(new Error("already_in_cruise"));   // v0.9.9.4: leave your cruise before joining another
    mockSessLeave();
    if (!MOCK_SESS || !MOCK_SESS.members.some(m => m.handle === h)) MOCK_SESS = { id: "s1", members: [{ handle: h, car: t.car, leader: true, me: false }] };
    MOCK_SESS.members.push({ handle: "olly", car: CRUISE.car || "Test car", leader: false, me: true });
    return Promise.resolve(mockSessPayload());
  }
  if (path === "rpc/cruise_set_route") { if (!MOCK_SESS || !MOCK_SESS.members.some(m => m.me && m.leader)) return Promise.reject(new Error("not_leader")); MOCK_SESS.route = { name: body.p_name, lat: body.p_lat, lon: body.p_lon, at: new Date(Date.now() + Math.random()).toISOString(), by: "olly" }; return Promise.resolve(mockSessPayload()); }
  if (path === "rpc/cruise_clear_route") { if (!MOCK_SESS || !MOCK_SESS.members.some(m => m.me && m.leader)) return Promise.reject(new Error("not_leader")); MOCK_SESS.route = null; return Promise.resolve(mockSessPayload()); }
  if (path === "rpc/cruise_leave") { mockSessLeave(); return Promise.resolve(null); }
  if (path === "rpc/cruise_remove") {
    if (!MOCK_SESS || !MOCK_SESS.members.some(m => m.me && m.leader)) return Promise.reject(new Error("not_leader"));
    MOCK_SESS.members = MOCK_SESS.members.filter(m => m.handle !== body.p_handle || m.me);
    if (!MOCK_SESS.members.length) MOCK_SESS = null;
    return Promise.resolve(null);
  }
  if (path === "rpc/cruise_session") return Promise.resolve(mockSessPayload());
  if (path === "rpc/my_zones") return Promise.resolve(MOCK_ZONES.map(z => JSON.parse(JSON.stringify(z))));
  if (path === "rpc/zone_save") {
    if (body.p_kind === "circle" && (body.p_radius_m < 100 || body.p_radius_m > 2000)) return Promise.reject(new Error("bad_radius"));
    if (body.p_kind === "polygon" && (!Array.isArray(body.p_points) || body.p_points.length < 3 || body.p_points.length > 20)) return Promise.reject(new Error("bad_points_count"));
    if (!body.p_id && MOCK_ZONES.length >= 10) return Promise.reject(new Error("zone_limit"));
    const row = { id: body.p_id || "z" + Date.now(), name: body.p_name || "", kind: body.p_kind,
      center_lat: body.p_lat, center_lon: body.p_lon, radius_m: body.p_radius_m, points: body.p_points || null, created_at: new Date().toISOString() };
    const i = MOCK_ZONES.findIndex(z => z.id === row.id); if (i >= 0) MOCK_ZONES[i] = row; else MOCK_ZONES.push(row);
    return Promise.resolve(row.id);
  }
  if (path === "rpc/zone_delete") { MOCK_ZONES = MOCK_ZONES.filter(z => z.id !== body.p_id); return Promise.resolve(null); }
  if (path === "rpc/my_zone_settings") return Promise.resolve({ convoy_visible: MOCK_ZCONV });
  if (path === "rpc/set_zone_convoy") { MOCK_ZCONV = !!body.p_on; return Promise.resolve(null); }
  return Promise.resolve(null);
}


// v0.9.46.22: legal pages, 16+ gate, business details.
const LEGAL_UPDATED = '27 December 2026';
const LEGAL = {
  privacy: {
    title: 'Privacy Policy',
    body: `
<p class="cr-small">Last updated: ${LEGAL_UPDATED}. This is the beta policy for the invite-only test.</p>
<h2 class="cr-h2">1. Who we are</h2>
<p>Cruise is a beta app built and run by KNT Industries, in Australia. For anything in this policy, contact <a href="mailto:industriesknt@gmail.com">industriesknt@gmail.com</a>.</p>
<h2 class="cr-h2">2. What we collect</h2>
<ul>
<li><b>Account:</b> your email, password (handled by our sign-in provider, never stored in plain text by us), handle and invite code.</li>
<li><b>Your profile:</b> the cars in your garage, car photos you add, your favourite car, XP, rank, meets you join and clubs you follow.</li>
<li><b>Location while you are cruising:</b> latitude, longitude, heading, speed and GPS accuracy. Other beta testers see it only while you are cruising and only within your share setting (Open to cruise, Friends only, or Ghost mode). When you stop cruising the live position is deleted, and when you close the app it is cleared straight away. Other people's screens ignore anything older than about 25 seconds.</li>
<li><b>Privacy zones:</b> places you ask us to hide you near. They are only used to decide when to hide your dot.</li>
<li><b>Meets and drives:</b> events you create, join or add to your calendar.</li>
<li><b>Technical basics:</b> what is needed to serve the app and keep it working, such as error reports and your session.</li>
</ul>
<h2 class="cr-h2">3. What we do not do</h2>
<p>No advertising. No analytics or tracking pixels. We do not sell or rent your data. We do not read your contacts, and we do not track you in the background while the app is closed.</p>
<h2 class="cr-h2">4. Why we hold it</h2>
<p>To run the app: accounts, the live map, XP, meets and clubs. To keep the beta safe and fix bugs. To meet our legal obligations.</p>
<h2 class="cr-h2">5. Who processes it for us</h2>
<p>Supabase (database and sign-in), GitHub Pages (app hosting), OpenFreeMap and OpenStreetMap (map tiles), and Open-Meteo (weather). They host and serve data for us and do not get to use it for their own marketing. Some of them may store data outside Australia.</p>
<h2 class="cr-h2">6. How long we keep it</h2>
<p>Live location only while you are cruising. Account and profile data until you delete them. During the beta, test data may be wiped or reset.</p>
<h2 class="cr-h2">7. Your choices</h2>
<p>Your share mode and privacy zones are in the app. You can delete your account at any time from Profile, then Delete my account, which removes your account, cars, garage and location. For a copy of your data or a correction, email us at the address above.</p>
<h2 class="cr-h2">8. Children</h2>
<p>Cruise is for people aged 16 and over. We do not knowingly collect data from anyone under 16. If we learn we have, we delete the account.</p>
<h2 class="cr-h2">9. Security</h2>
<p>We take reasonable steps to protect your data, including encryption in transit. No system is perfect, and this is a beta.</p>
<h2 class="cr-h2">10. Complaints</h2>
<p>Email us first and we will try to fix it. If you are not satisfied, you can complain to the Office of the Australian Information Commissioner at oaic.gov.au.</p>
<h2 class="cr-h2">11. Changes</h2>
<p>If this policy changes we update this page and the date at the top.</p>`
  },
  terms: {
    title: 'Terms of Service',
    body: `
<p class="cr-small">Last updated: ${LEGAL_UPDATED}. These terms cover the invite-only beta.</p>
<h2 class="cr-h2">1. The agreement</h2>
<p>By creating an account you agree to these terms and to the Privacy Policy. If you do not agree, do not use Cruise.</p>
<h2 class="cr-h2">2. What Cruise is</h2>
<p>Cruise is a free, invite-only beta for car meets, drives and the map that goes with them. Features change, data can be wiped or reset, and we may pause or stop the beta at any time.</p>
<h2 class="cr-h2">3. Who can use it</h2>
<p>You must be 16 or older. Give accurate details, keep your password to yourself, use one account, and do not share your invite code beyond the person you are inviting.</p>
<h2 class="cr-h2">4. Your content</h2>
<p>Photos, car details and events you post stay yours. You give us permission to show them inside Cruise to other testers. Only post things you have the right to post, including photos.</p>
<h2 class="cr-h2">5. Meets and drives</h2>
<p>Events are created by testers and organisers, not by us. Cruise is not the organiser and is not a party to any meet. We do not vet locations, conduct or safety. If you go, you go at your own risk, and you are responsible for your own car and behaviour.</p>
<h2 class="cr-h2">6. Driving</h2>
<p>Do not use the app in a way that takes your attention off the road. Obey the road rules and the law where you are. Do not use Cruise to organise or take part in illegal driving, street racing, or anything that puts people at risk. We can remove content and suspend accounts that do.</p>
<h2 class="cr-h2">7. Location</h2>
<p>You control who sees you with your share mode, and privacy zones hide you near places you choose. GPS is not perfect, so treat those settings as a strong help rather than a guarantee.</p>
<h2 class="cr-h2">8. XP and points</h2>
<p>XP and any points have no cash value, cannot be bought or sold, and can be adjusted or reset during the beta.</p>
<h2 class="cr-h2">9. Acceptable use</h2>
<p>No harassment, no impersonation, no scraping or bulk copying, no fake events or fake attendance, no attempts to break or probe the service, and no commercial use without our written OK.</p>
<h2 class="cr-h2">10. Our content</h2>
<p>The Cruise name, logo, design and code belong to KNT Industries. Do not copy or reuse them without permission.</p>
<h2 class="cr-h2">11. Ending it</h2>
<p>You can delete your account any time from Profile. We can suspend or end access if these terms are broken, or to protect other testers.</p>
<h2 class="cr-h2">12. Liability</h2>
<p>Cruise is provided as-is for a beta, and we do not promise it will always be available or error free. Nothing in these terms excludes any right you have under the Australian Consumer Law. Apart from that, our liability is limited to re-supplying the service.</p>
<h2 class="cr-h2">13. Which law applies</h2>
<p>Queensland, Australia.</p>
<h2 class="cr-h2">14. Contact</h2>
<p>KNT Industries, <a href="mailto:industriesknt@gmail.com">industriesknt@gmail.com</a>.</p>`
  }
};
function openLegal(kind) {
  const d = LEGAL[kind]; if (!d) return;
  let el = document.getElementById('legal');
  if (!el) { el = document.createElement('div'); el.id = 'legal'; document.body.appendChild(el); }
  el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', d.title);
  el.innerHTML = '<div class="cr-legal-bar"><button class="cr-btn cr-btn-sm" data-variant="ghost" id="legal-close">Close</button></div><h1 class="cr-h2" style="font-size:22px">' + d.title + '</h1><div class="cr-legal-body">' + d.body + '</div>';
  el.hidden = false;
  document.documentElement.style.overflow = 'hidden';
  const c = document.getElementById('legal-close');
  if (c) c.focus();
}
function closeLegal() {
  const el = document.getElementById('legal');
  if (el) { el.hidden = true; el.innerHTML = ''; }
  document.documentElement.style.overflow = '';
}
document.addEventListener('click', ev => {
  const t = ev.target.closest('[data-legal],#legal-close');
  if (!t) return;
  ev.preventDefault(); ev.stopPropagation();
  if (t.id === 'legal-close') { closeLegal(); return; }
  openLegal(t.dataset.legal);
}, true);
const LEGAL_CSS = '#legal{position:fixed;inset:0;z-index:210;background:#07090b;color:#eaf2f8;font-family:Inter,Arial,sans-serif;overflow:auto;padding:14px 16px 40px;box-sizing:border-box;line-height:1.5}' +
  '#legal[hidden]{display:none}#legal .cr-legal-bar{display:flex;justify-content:flex-end;margin-bottom:6px}' +
  '#legal h2{font-size:15px;margin:18px 0 6px;letter-spacing:.3px}#legal p,#legal li{font-size:13.5px;color:#c9d6de;margin:0 0 8px}' +
  '#legal ul{margin:0 0 10px;padding-left:18px}#legal a{color:#45c8ff}#legal .cr-legal-body{max-width:680px;margin:0 auto}';
if (!document.getElementById('legal-css')) { const st = document.createElement('style'); st.id = 'legal-css'; st.textContent = LEGAL_CSS; document.head.appendChild(st); }


// v0.9.46.24: event page rebuilt in the calm reference layout (cover, kicker, title, date row with
// add-to-calendar, venue row, who's going, About card with the XP line, JOIN EVENT, Get directions).
function evDetail2(e) {
  const cid = clubIdByName(e.club);
  const parts = String(e.date || '').split(', ');
  const dayLine = parts[0] || '';
  const timeLine = parts.slice(1).join(', ');
  const vp = String(e.place || '').split(', ');
  const venueName = vp[0] || '';
  const venueAddr = vp.slice(1).join(', ');
  const canMap = evDiscoverable(e) && Number.isFinite(e.lat) && Number.isFinite(e.lon);
  const cred = e.credit || '';
  const going = evCount(e);
  const avs = ['KD', 'JR', 'MT', 'DP', 'SK'];
  return `<div class="cr-ev2">
  <div class="cr-ev2-cover">${e.cover ? `<img class="cr-ev2-img" src="${COVER}" alt="">` : evArt(e, 'cr-ev2-img')}${cred ? `<span class="cr-ev2-credit">${cred}</span>` : ''}</div>
  <p class="cr-ev2-kicker">${e.label} &middot; FREE ENTRY</p>
  <h1 class="cr-ev2-title">${e.name}</h1>
  <div class="cr-ev2-row">
    <span class="cr-ev2-ic">${ic('cal')}</span>
    <span class="cr-ev2-body"><b>${dayLine}</b><span>${timeLine}</span></span>
    <button class="cr-ev2-iconbtn" aria-label="${S.cal[e.id] ? 'In calendar' : 'Add to calendar'}" ${act('cal', e.id)}>${ic('cal')}</button>
  </div>
  <div class="cr-ev2-row"${canMap ? ` ${act('evfocus', e.id)} style="cursor:pointer"` : ''}>
    <span class="cr-ev2-ic">${ic('pin')}</span>
    <span class="cr-ev2-body"><b>${venueName}</b><span>${venueAddr}</span></span>
    ${canMap ? '<span class="cr-ev2-chev">&rsaquo;</span>' : ''}
  </div>
  <div class="cr-ev2-row">
    <span class="cr-ev2-ic">${ic('ppl')}</span>
    <span class="cr-ev2-body"><b>Who's going</b><span>${going > 0 ? going + ' going' : 'Be the first to join'}</span><span class="cr-ev2-avs">${avs.map(i => `<i>${i}</i>`).join('')}</span></span>
  </div>
  <details class="cr-ev2-about2" ontoggle="this.closest('.cr-ev2').classList.toggle('ev2-open',this.open)">
    <summary><span class="cr-ev2-aboutlabel">About this event</span><span class="cr-ev2-chev2">&#8964;</span></summary>
    <div class="cr-ev2-aboutbody"><p>${e.blurb}</p><p class="cr-ev2-host">Hosted by ${cid ? `<button class="cr-link" ${act('sub', 'club', cid)}>${e.club}</button>` : e.club}</p></div>
  </details>
  <div class="cr-ev2-xp">${ic('trophy')}<span>+${e.xp} XP for joining</span></div>
  <div class="cr-ev2-actions">
    ${joinBtn(e)}
    <button class="cr-btn" data-variant="ghost" ${act('routemap', e.id)}>Get directions</button>
  </div>
  <div class="cr-ev2-more">
    ${canMap ? `<button class="cr-btn cr-btn-sm" data-variant="ghost" ${act('evfocus', e.id)}>View on map</button>` : ''}
    <button class="cr-btn cr-btn-sm" data-variant="ghost" ${act('routemap', e.id)}>Route in mini map</button>
    <button class="cr-btn cr-btn-sm" data-variant="ghost" ${act('waze', e.id)}>Waze</button>
  </div>
</div>`;
}
const EV2_CSS = `.cr-ev2{padding:0 0 8px}
.cr-ev2-cover{position:relative;border-radius:14px;overflow:hidden;background:#0b1016;margin:0 0 9px;height:190px;transition:height .18s ease}
.cr-ev2-cover img,.cr-ev2-cover svg{width:100%;height:100%;object-fit:cover;display:block}
.cr-ev2-credit{position:absolute;left:8px;bottom:8px;background:rgba(7,9,11,.72);color:#eaf2f8;font:600 10px Inter,Arial,sans-serif;padding:4px 9px;border-radius:999px}
.cr-ev2-kicker{font:800 10.5px Inter,Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--lime);margin:0 0 3px}
.cr-ev2-title{font:800 21px/1.1 Inter,'Helvetica Neue',Arial,sans-serif;color:var(--inkhi);margin:0 0 2px;letter-spacing:-.2px}
.cr-ev2-row{display:flex;align-items:center;gap:10px;padding:7px 0;border-top:1px solid var(--hair)}
.cr-ev2-ic{flex:none;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#101820;color:var(--lime)}
.cr-ev2-ic svg{width:14px;height:14px}
.cr-ev2-body{flex:1;min-width:0}
.cr-ev2-body b{display:block;font:700 14px Inter,Arial,sans-serif;color:var(--inkhi);line-height:1.2}
.cr-ev2-body span{display:block;font:400 12px Inter,Arial,sans-serif;color:var(--muted);margin-top:1px;line-height:1.25}
.cr-ev2-body .cr-ev2-avs{display:flex;gap:3px;margin-top:4px;flex-wrap:wrap}
.cr-ev2-body .cr-ev2-avs i{width:20px;height:20px;border-radius:50%;background:#16202a;border:1px solid var(--line);color:var(--ink);font:700 8px Inter,Arial,sans-serif;display:flex;align-items:center;justify-content:center;font-style:normal}
.cr-ev2-chev{flex:none;color:var(--muted);font-size:20px;line-height:1}
.cr-ev2-iconbtn{flex:none;width:32px;height:32px;border-radius:50%;border:1px solid var(--line);background:none;color:var(--lime);display:flex;align-items:center;justify-content:center;cursor:pointer}
.cr-ev2-iconbtn svg{width:15px;height:15px}
.cr-ev2-about2{border-top:1px solid var(--hair);margin:0}
.cr-ev2-about2>summary{display:flex;align-items:center;gap:8px;padding:9px 0;cursor:pointer;list-style:none}
.cr-ev2-about2>summary::-webkit-details-marker{display:none}
.cr-ev2-aboutlabel{flex:1;font:800 14px Inter,Arial,sans-serif;color:var(--inkhi)}
.cr-ev2-chev2{flex:none;color:var(--muted);font-size:15px;line-height:1;transition:transform .18s ease}
.cr-ev2-about2[open] .cr-ev2-chev2{transform:rotate(180deg)}
.cr-ev2-aboutbody{padding:0 0 10px}
.cr-ev2-aboutbody p{font:400 12.5px/1.4 Inter,Arial,sans-serif;color:var(--muted);margin:0 0 6px}
.cr-ev2-aboutbody p:last-child{margin-bottom:0}
.cr-ev2-host{font:600 11.5px Inter,Arial,sans-serif;color:var(--muted)}
.cr-ev2-xp{display:flex;align-items:center;gap:7px;border-top:1px solid var(--hair);margin:0 0 8px;padding-top:7px;font:700 12.5px Inter,Arial,sans-serif;color:var(--gold)}
.cr-ev2-xp svg{width:14px;height:14px;color:var(--gold)}
.cr-ev2-actions{display:flex;flex-direction:column;gap:6px}
.cr-ev2-actions .cr-btn{width:100%;padding:11px 14px;font-size:11px}
.cr-ev2-more{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin-top:6px}
.cr-ev2-more .cr-btn{padding:7px 11px;font-size:9.5px}
.cr-ev2.ev2-open .cr-ev2-avs{display:none}
.cr-ev2.ev2-open .cr-ev2-cover{height:168px}
@media (min-width:400px){.cr-ev2-cover{height:225px}.cr-ev2.ev2-open .cr-ev2-cover{height:200px}}
main.cr-main:has(#view-sub.active .cr-ev2) .cr-foot{display:none}
html[data-theme=light] .cr-ev2-ic{background:#eef3f7}
html[data-theme=light] .cr-ev2-body .cr-ev2-avs i{background:#eef3f7}`;
if (!document.getElementById('ev2-css')) { const st = document.createElement('style'); st.id = 'ev2-css'; st.textContent = EV2_CSS; document.head.appendChild(st); }

// ---- auth overlay ----
const authEl = document.getElementById("auth");
const bootAppShell = document.querySelector('.cr-app');
const BOOT_HOME_GRACE_MS = 750;
let bootRevealPending = true, bootGraceTimer = 0;
function revealStartupCover() {
  if (!bootRevealPending) return;
  bootRevealPending = false;
  clearTimeout(bootLongTimer);
  clearTimeout(bootGraceTimer);
  startupCover.inert = true;
  startupCover.setAttribute('aria-hidden', 'true');
  bootAppShell.inert = false;
  authEl.inert = false;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) startupCover.hidden = true;
  else {
    startupCover.dataset.leaving = '';
    // Visual cleanup only. Input and accessibility already went to the app.
    setTimeout(() => { startupCover.hidden = true; }, 200);
  }
  queueMicrotask(syncXpNotice);
}
function considerStartupHome() {
  if (!bootRevealPending || !profileReady) return;
  // Keep the current opening destination. Only Home gets the short grace window.
  if (cur.sub || cur.v !== 'view-home' ||
      ((personalRankReady() || PROG.failed) && eventFeed.state !== 'loading')) {
    revealStartupCover();
  } else if (!bootGraceTimer) {
    bootGraceTimer = setTimeout(revealStartupCover, BOOT_HOME_GRACE_MS);
  }
}
let authMode = "signup", authMsg = "";
const ERR = {
  bad_code: "That invite code isn't right.", beta_full: "The beta is full for now.", handle_taken: "That handle is taken. Try another.",
  bad_handle: "Handle must be 2 to 20 characters.", "User already registered": "That email already has an account. Log in instead.",
  "Invalid login credentials": "Wrong email or password."
};
const friendly = m => ERR[m] || (/password/i.test(m) ? m : m);
function showAuth(mode, msg) {
  authMode = mode || authMode; authMsg = msg || "";
  const su = authMode === "signup", claim = authMode === "claim";
  authEl.hidden = false;
  authEl.innerHTML = `<div class="cr-auth-box">
    <h1 class="cr-logo" style="font-size:34px;text-align:center">CRUISE<i>.</i></h1>
    <p class="cr-kicker" style="text-align:center">Beta · invite only</p>
    ${claim ? '<p class="cr-small">Finish your spot: pick a handle and enter your invite code.</p>' : `<div class="cr-subtabs" style="justify-content:center"><button class="cr-subtab" aria-selected="${su}" data-auth="signup">Sign up</button><button class="cr-subtab" aria-selected="${!su}" data-auth="login">Log in</button></div>`}
    <div class="cr-form" style="display:flex;flex-direction:column;gap:10px;margin-top:6px">
      ${claim ? "" : `<div class="cr-field"><label>Email</label><input id="au-email" type="email" autocomplete="email" inputmode="email"></div>
      <div class="cr-field"><label>Password</label><input id="au-pass" type="password" autocomplete="${su ? "new-password" : "current-password"}" placeholder="${su ? "At least 8 characters" : ""}"></div>`}
      ${su || claim ? '<div class="cr-field"><label>Handle (shown to other testers)</label><input id="au-handle" maxlength="20" autocomplete="nickname"></div><div class="cr-field"><label>Invite code</label><input id="au-code" autocapitalize="characters" autocomplete="off"></div>' : ""}
      ${su || claim ? '<label class="cr-small" style="display:flex;gap:8px;align-items:flex-start;cursor:pointer"><input type="checkbox" id="au-age" style="margin-top:2px;width:16px;height:16px;flex:none"><span>Cruise is 16+. I am 16 or older, and I agree to the <button class="cr-link" data-legal="terms" style="font:inherit">Terms of Service</button> and <button class="cr-link" data-legal="privacy" style="font:inherit">Privacy Policy</button>.</span></label>' : ""}
      <p id="au-msg" class="cr-small" style="color:var(--off);min-height:16px">${authMsg}</p>
      <button class="cr-btn" id="au-go">${claim ? "Join the beta" : su ? "Create account" : "Log in"}</button>
      ${claim ? '<button class="cr-btn cr-btn-sm" data-variant="ghost" data-auth="logout">Log out</button>' : ""}
    </div>
    <p class="cr-note">This is a beta. Test data may be wiped. Your location is only shared while you are cruising, only with other beta testers, and is deleted when you stop. You can delete your account any time from Profile.</p>
  </div>`;
  revealStartupCover();
}
function hideAuth() { authEl.hidden = true; authEl.innerHTML = ""; }
const gv = id => { const e = document.getElementById(id); return e ? e.value.trim() : ""; };
const setMsg = t => { const e = document.getElementById("au-msg"); if (e) e.textContent = t; };
authEl.addEventListener("click", async ev => {
  const t = ev.target.closest("[data-auth],#au-go"); if (!t) return;
  if (t.dataset.auth === "logout") { forceLogout(""); return; }
  if (t.dataset.auth) { showAuth(t.dataset.auth, ""); return; }
  const btn = t; btn.disabled = true; setMsg("");
  try {
    if (authMode === "claim") {
      await rpc("claim_beta", { p_code: gv("au-code"), p_handle: gv("au-handle") });
      await loadMe();
    } else {
      const email = gv("au-email"), pass = document.getElementById("au-pass").value;
      if (!email || pass.length < 8) throw new Error(pass.length < 8 ? "Password needs at least 8 characters." : "Enter your email.");
      const ageBox = document.getElementById("au-age");
      if (!ageBox || !ageBox.checked) throw new Error("You need to be 16 or older, and accept the Terms and Privacy Policy.");
      if (authMode === "signup") {
        if (!gv("au-code")) throw new Error("Enter your invite code.");
        const j = await authCall("signup", { email, password: pass });
        if (!j.access_token) throw new Error("Sign-up needs email confirmation, which is off for the beta. Tell Olly.");
        saveSession(toSession(j));
        try { await rpc("claim_beta", { p_code: gv("au-code"), p_handle: gv("au-handle") }); }
        catch (e) { try { await rpc("delete_me"); } catch (e2) {} saveSession(null); throw e; }
      } else {
        const j = await authCall("token?grant_type=password", { email, password: pass });
        saveSession(toSession(j));
      }
      await loadMe();
    }
  } catch (e) { setMsg(friendly(e.message)); btn.disabled = false; }
});

async function loadMe() {
  const uid=SESSION?.uid, epoch=authEpoch;
  if (!uid) return false;
  let p;
  try { p=await api('GET','profiles?select=handle,share_mode,route_prefs'); }
  catch(e) { if(!accountLive(uid,epoch)) return false; p=await api('GET','profiles?select=handle,share_mode'); }
  if (!accountLive(uid,epoch)) return false;
  if (!p?.length) { showAuth('claim',''); return false; }
  ME=p[0];
  ROUTE_PREFS=Object.assign({avoid_tolls:false,avoid_bumps:false,main_roads:false},p[0].route_prefs||{});
  S.status={public:'Open to cruise',friends:'Friends only',private:'Ghost mode'}[ME.share_mode]||'Open to cruise';
  const carLoad=loadCars(), accountLoad=loadAcct(), adminLoad=rpc('is_admin').then(v=>v===true,()=>false);
  // Preserve the existing zone sync and server-side location limits. None of the optional data below enables cruising.
  const zones=zonesLoad();
  startupXpBaseline=readXpNotices(true);
  startupXp=loadXp(false);
  void loadDbEvents();
  void loadPhotos().then(()=>{if(!accountLive(uid,epoch)||!profileReady)return;if(!CRUISE.active)renderCars();if(['garage','mycar','photos'].includes(cur.sub))draw();});
  const [, , admin]=await Promise.all([carLoad,accountLoad,adminLoad,zones]);
  if (!accountLive(uid,epoch)) return false;
  CAR_MODE=MODES.findIndex(m=>m.mode===ME.share_mode); if(CAR_MODE<0) CAR_MODE=1;
  CARS_FULL=false; IS_ADMIN=admin;
  try { const c=JSON.parse(localStorage.getItem(PROG_CK)||'null'); if(c?.uid===uid){c.admin=IS_ADMIN; localStorage.setItem(PROG_CK,JSON.stringify(c));} } catch(e) {}
  profileReady=true; hideAuth(); renderCars();
  // Evaluation can grant new XP. Its request holds for initial receipts, but Home doesn't hold for either.
  void loadProgression(false);
  draw();
  loadSocial();
  if (typeof csSync==='function') csSync(true);
  if (typeof csHandleLink==='function') csHandleLink();
  return true;
}
function forceLogout(msg) {
  resetXpNotices(); cruiseStop(); ADMIN_USER = null; ADMIN_UD = null; resetEventCatalog();
  saveSession(null); ME=null; MY_CARS=[]; IS_ADMIN=false; profileReady=false; startupXpBaseline=null; startupXp=null;
  photoLoadState='loading'; Object.keys(PHOTOS).forEach(k=>delete PHOTOS[k]);
  Object.assign(XP,{state:'loading',boardsState:'loading',boards:[],boardsAt:0,board:0,rows:null,boardsTask:null});
  Object.assign(PROG, { ok:false, failed:false, at:0, tried:0, uid:null, rank:null, xp:null, stats:{}, achievements:[], challenges:[], queue:[], seen:{} });
  S.xp = 0; S.acct = { host:false, runner:false, plan:null }; XP.ok = false; XP.log = []; Object.keys(LIC).forEach(k => delete LIC[k]); try { localStorage.removeItem(PROG_CK); } catch (e) {}
  showAuth("login", msg || "");
}
async function boot() {
  if (MOCK) { SESSION = { uid: "mock" }; await loadMe(); return; }
  if (!SESSION) { showAuth("signup", ""); return; }
  progHydrate(); try { draw(); } catch (e) {}   // v0.9.25.3: paint Home from the last known data right away
  try { await loadMe(); } catch (e) { showAuth("login", "Log in to continue."); }
}

// ---- cars ----
const carLabel = c => [c.year, c.make, c.model].filter(Boolean).join(" ");
const carsEl2 = document.getElementById("cars");
const carpickEl = document.getElementById("carpick");
const carstateEl = document.getElementById("carstate");
const carstateName = document.getElementById("carstate-name");
// The garage is ordered favourite first. is_favorite is kept by the database (one per owner); older servers without the column just show insertion order.
const carOrder = () => MY_CARS.sort((x, y) => (y.is_favorite ? 1 : 0) - (x.is_favorite ? 1 : 0));
let CARS_ERR = false;
async function loadCars() {
  const uid=SESSION?.uid,epoch=authEpoch;
  let rows,failed=false;
  try { rows=await api('GET','garage_cars?select=id,make,model,year,plate,is_favorite&order=created_at,id'); }
  catch(e) {
    if(!accountLive(uid,epoch)) return;
    try { rows=await api('GET','garage_cars?select=id,make,model,year,plate&order=id'); }
    catch(e2) { failed=true; }
  }
  if(!accountLive(uid,epoch)) return;
  MY_CARS=rows||[]; CARS_ERR=failed; carOrder();
}
const favCar = () => MY_CARS.find(c => c.is_favorite) || MY_CARS[0] || null;
// ---- the three ride modes (the wheel on the Mini Map card). Same values as the Profile visibility pills. ----
const MODES = [
  { mode: "friends", label: "Friends only", short: "Friends only", col: "#c084fc" },
  { mode: "public", label: "Open to cruise", short: "Cruise", col: "#45c8ff" },
  { mode: "private", label: "Ghost mode", short: "Ghost mode", col: "#ffffff" }
];
let CAR_MODE = 1, CARS_FULL = false;
const WHEEL_ITEM = 24;
// ---- ONE car card, used by the Profile garage and the Mini Map card: cover, plate tag, name, year. `main` is what tapping the card does; `side` is the slot on the right. ----
function carCardHtml(c, i, o) {
  const cv = o.cover !== undefined ? o.cover : coverOf(c.id), scs = ["night", "garage", "lot"];
  return `<div class="cr-evrow cr-cc ${o.cls || ""}" data-car-id="${esc(c.id)}">
    <button class="cr-cc-main" ${o.main} aria-label="${esc(o.aria)}">${cv ? coverImgHtml(cv, "cr-evrow-img") : scene(scs[i % 3], "cr-evrow-img")}<span class="cr-evrow-body">${o.kicker ? `<span class="cr-cc-kick">${o.kicker}</span>` : `<span class="cr-evlabel">${esc(c.plate || "No plate")}</span>`}<span class="cr-evname">${esc(c.make)} ${esc(c.model)}</span><span class="cr-small">${esc(o.kicker ? [c.plate, c.year].filter(Boolean).join(" \u00b7 ") : (c.year || ""))}</span></span></button>${o.side || ""}</div>`;
}
function wheelHtml() {
  const widest = MODES.reduce((a, m) => m.short.length > a.length ? m.short : a, "");
  return `<div class="cr-wheel-zone"><span class="cr-wheel-size" aria-hidden="true">${widest}</span><div class="cr-wheel" id="modewheel" role="listbox" aria-label="Ride mode">${MODES.map((m, k) => `<div class="cr-wheel-item" role="option" aria-selected="${k === CAR_MODE}" data-mode="${m.mode}" style="color:${m.col}">${m.short}</div>`).join("")}</div></div>`;
}
const chevHtml = k => `<span class="cr-cc-chev" ${act("pickcar", k)} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></span>`;
function renderCars() {
  // v0.9.39.0: the skeleton ships the picker hidden and empty; this shared renderer is the only thing that fills it, after the garage load lands.
  if (CARS_ERR) { carsEl2.innerHTML = `<p class="cr-note" style="text-align:center;margin:8px 0">Could not load your cars. <button class="cr-link" data-act="reloadcars">Retry</button></p>`; }
  else if (!MY_CARS.length) { carsEl2.innerHTML = `<p class="cr-note" style="text-align:center;margin:8px 0">No cars yet. Add one in Profile > Garage first.</p>`; }
  else {
    const list = CARS_FULL ? MY_CARS : [favCar()];
    carsEl2.innerHTML = list.map(c => carCardHtml(c, MY_CARS.indexOf(c), { cls: "cr-cc-mini", main: act("pickcar", MY_CARS.indexOf(c)), aria: "Start cruising with " + c.make + " " + c.model, kicker: "Click to start", side: (CARS_FULL ? "" : wheelHtml()) + chevHtml(MY_CARS.indexOf(c)) })).join("");
    paintCoverCrops(carsEl2);
    syncWheel();
  }
  carpickEl.hidden = !!(CRUISE && CRUISE.active);   // visible whenever not cruising; pickCar hides it again on the same path
}
// a hidden element has no layout, so its scroll position is lost: put the wheel on the remembered mode whenever it is rendered or the card is shown

// v0.9.38.0: scale bar + weather chip on the Mini Map (Open-Meteo: free, no key, one small request per 15 minutes while the map is open).
map.addControl(new maplibregl.ScaleControl({ maxWidth: 90, unit: 'metric' }), 'bottom-left');
{
  const wrap = document.getElementById('map-wrap'), chip = document.createElement('div'); chip.id = 'wxchip'; chip.hidden = true; wrap.appendChild(chip);
  const WX = c => c === 0 ? 'Clear' : c <= 2 ? 'Partly cloudy' : c === 3 ? 'Overcast' : c <= 48 ? 'Fog' : c <= 57 ? 'Drizzle' : c <= 67 ? 'Rain' : c <= 77 ? 'Snow' : c <= 82 ? 'Showers' : c <= 86 ? 'Snow showers' : 'Storm';
  const ICO = (day, c) => c >= 95 ? '<path d="M7 15a4 4 0 11.8-7.9A5 5 0 0117 9a3.5 3.5 0 010 7h-3l-2 4 .6-4H7z"/>' : c >= 51 ? '<path d="M7 14a4 4 0 11.8-7.9A5 5 0 0117 8a3.5 3.5 0 010 7H7zM9 18l-1 2M13 18l-1 2M17 18l-1 2"/>' : c >= 2 ? '<path d="M7 18a4 4 0 11.8-7.9A5 5 0 0117 12a3 3 0 010 6H7z"/>' : day ? '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"/>' : '<path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/>';
  let wxAt = 0, wxBusy = false;
  async function wxLoad() {
    if (wxBusy || Date.now() - wxAt < 15 * 60000 || document.hidden) return;
    const pos = (typeof lastPos !== 'undefined' && lastPos) ? [lastPos.lat, lastPos.lon] : [map.getCenter().lat, map.getCenter().lng];
    wxBusy = true;
    try {
      const r = await fetch('https://api.open-meteo.com/v1/forecast?latitude=' + pos[0].toFixed(3) + '&longitude=' + pos[1].toFixed(3) + '&current=temperature_2m,is_day,weather_code&timezone=auto');
      const j = await r.json(), c = j.current;
      if (c && c.temperature_2m != null) { chip.innerHTML = '<svg viewBox="0 0 24 24">' + ICO(c.is_day === 1, c.weather_code) + '</svg><span>' + Math.round(c.temperature_2m) + '\u00b0C<small>' + WX(c.weather_code) + '</small></span>'; chip.hidden = false; wxAt = Date.now(); }
    } catch (e) {}
    wxBusy = false;
  }
  map.once('idle', wxLoad); setInterval(wxLoad, 60000);
  const sync = () => wrap.classList.toggle('picking', !carpickEl.hidden);
  new MutationObserver(sync).observe(carpickEl, { attributes: true, attributeFilter: ['hidden'] }); sync();
}
function syncWheel() { const w = document.getElementById("modewheel"); if (!w || carpickEl.hidden) return; wheelMute = performance.now() + 300; wheelDriven = false; w.scrollTop = CAR_MODE * WHEEL_ITEM; requestAnimationFrame(() => { const w2 = document.getElementById("modewheel"); if (w2 && !carpickEl.hidden && !wheelDriven) w2.scrollTop = CAR_MODE * WHEEL_ITEM; }); }
new MutationObserver(syncWheel).observe(carpickEl, { attributes: true, attributeFilter: ["hidden"] });
if (window.ResizeObserver) new ResizeObserver(syncWheel).observe(carsEl2);   // the Mini Map tab gets its layout only when opened
// reading the wheel: the centred item is the mode, but only while a finger (or mouse wheel) is driving it; moves we make ourselves (syncWheel) are never read back. Scrolling alone changes nothing on the server.
let wheelDriven = false, wheelTimer = 0, wheelMute = 0;
const wheelDrive = e => { if (e.target && e.target.closest && e.target.closest("#modewheel")) { wheelDriven = true; clearTimeout(wheelTimer); wheelTimer = setTimeout(() => { wheelDriven = false; }, 1200); } };
["touchstart", "pointerdown", "wheel", "keydown"].forEach(n => document.addEventListener(n, wheelDrive, { capture: true, passive: true }));
document.addEventListener("scroll", e => {
  const w = e.target; if (!w || w.id !== "modewheel" || !wheelDriven || performance.now() < wheelMute) return;
  clearTimeout(wheelTimer); wheelTimer = setTimeout(() => { wheelDriven = false; }, 400);   // momentum keeps it driven until it settles
  const k = Math.max(0, Math.min(MODES.length - 1, Math.round(w.scrollTop / WHEEL_ITEM)));
  if (k !== CAR_MODE) { CAR_MODE = k; [...w.children].forEach((el, j) => el.setAttribute("aria-selected", String(j === k))); }
}, true);
// start cruising: write the mode first (so a Ghost or Friends cruise is never public for a moment), then pick the car
async function startCruise(i) {
  const c = MY_CARS[i]; if (!c) return;
  const m = MODES[CAR_MODE];
  if (!ME || ME.share_mode !== m.mode) await setShare(m.label);
  S.status = m.label;
  pickCar(c);
}
async function setFavourite(id) {
  const c = MY_CARS.find(x => String(x.id) === String(id)); if (!c || c.is_favorite) return;
  try { await rpc("set_favourite_car", { p_car: c.id }); } catch (e) { say("Could not set your favourite: " + e.message); return; }
  MY_CARS.forEach(x => { x.is_favorite = x === c; }); carOrder(); renderCars(); draw(); sayOk("Favourite set");
}
// one form for adding and editing a car
// ---- FORM SHEET (v0.9.10.1): the one safe place to type. Views are disposable: live data (the 5s social
// poll on Profile, XP earns, the bell) re-renders them through draw(), and rebuilding a view's innerHTML
// recreates every input inside it - typed text gone, keyboard dropped (a tester could not enter a car).
// The sheet is a body-level overlay like #pview/#cam, so no view redraw can touch it. Data-entry forms
// (garage add/edit car, build sheet) open here instead of inline in a view. ----
let FSHEET = null;
function formSheet(o) {
  let el = document.getElementById("csheet");
  if (!el) {
    el = document.createElement("div"); el.id = "csheet"; el.hidden = true; document.body.appendChild(el);
    el.addEventListener("click", async ev => {
      const b = ev.target.closest("[data-fs]"); if (!b || !FSHEET) return;
      if (b.dataset.fs === "cancel") { formSheetClose(false); return; }
      if (b.dataset.fs === "save") {
        if (b.disabled) return; b.disabled = true;
        const values = {}; FSHEET.fields.forEach(f => { const i = document.getElementById("fs-" + f.key); values[f.key] = i ? i.value.trim() : ""; });
        const msg = m => { const p2 = document.getElementById("fs-msg"); if (p2) p2.textContent = m; };
        let ok2 = false;
        try { ok2 = await FSHEET.onSave(values, msg); } catch (e) { msg((e && e.message) || "Something went wrong."); }
        b.disabled = false;
        if (ok2) formSheetClose(true);
      }
    });
  }
  FSHEET = o;
  el.innerHTML = `<div class="cr-fs-back" data-fs="cancel"></div><div class="cr-fs-card" role="dialog" aria-modal="true" aria-label="${esc(o.title)}">
    <p class="cr-card-title">${esc(o.title)}</p>
    ${o.fields.map(f => `<div class="cr-field"><label for="fs-${f.key}">${esc(f.label)}</label><input id="fs-${f.key}"${f.inputmode ? ` inputmode="${f.inputmode}"` : ""}${f.placeholder ? ` placeholder="${esc(f.placeholder)}"` : ""} value="${f.value != null ? esc(String(f.value)) : ""}"></div>`).join("")}
    <p id="fs-msg" class="cr-small" style="color:var(--off);min-height:16px"></p>
    <div class="cr-btnrow"><button class="cr-btn" data-fs="save">${esc(o.submitLabel || "Save")}</button><button class="cr-btn" data-variant="ghost" data-fs="cancel">Cancel</button></div></div>`;
  el.hidden = false;
  const first = el.querySelector("input"); if (first) first.focus();
}
function formSheetClose(redraw) {
  const el = document.getElementById("csheet");
  if (el) { el.hidden = true; el.innerHTML = ""; }
  FSHEET = null;
  if (redraw) draw();
}

const plateMsg = e => /duplicate|unique/i.test(e.message) ? "That plate is already registered." : e.message;
// car fields <-> garage_cars row: one mapping for add and edit
function carRowFrom(v) {
  const year = parseInt(v.year || "", 10);
  return { make: v.make, model: v.model, year: isNaN(year) ? null : year, plate: (v.plate || "").toUpperCase() || null };
}
function openCarForm(id) {
  const c = id ? MY_CARS.find(x => String(x.id) === String(id)) : null;
  if (id && !c) { say("That car is not in your garage any more."); return; }
  formSheet({
    title: c ? "Edit car" : "Add car",
    fields: [
      { key: "make", label: "Make", value: c && c.make },
      { key: "model", label: "Model", value: c && c.model },
      { key: "year", label: "Year", value: c && c.year, inputmode: "numeric" },
      { key: "plate", label: "Plate (optional)", value: c && c.plate },
    ],
    submitLabel: c ? "Save changes" : "Add to garage",
    onSave: async (v, msg) => {
      const f = carRowFrom(v);
      if (!f.make || !f.model) { msg("Add a make and model."); say("Add a make and model."); return false; }
      if (c) {
        try { await api("PATCH", "garage_cars?id=eq." + c.id, f); Object.assign(c, f); renderCars(); sayOk("Saved"); return true; }
        catch (e) { const m = plateMsg(e); msg(m); say(m); return false; }
      }
      if (MY_CARS.length >= 8) { say("8 cars is the beta limit."); return false; }
      try {
        const row = Object.assign({ owner_id: SESSION.uid }, f);
        const res = await api("POST", "garage_cars", row, { Prefer: "return=representation" });
        MY_CARS.push((res && res[0]) || row); carOrder(); renderCars(); sayOk("Car added"); return true;
      } catch (e) { const m = plateMsg(e); msg(m); say(m); return false; }
    },
  });
}
async function removeCar(i) {
  const c = MY_CARS[i]; if (!c || !c.id) return;
  if (photoLoadState!=='ready') { say(photoStateText()); return; }
  const np = (PHOTOS[c.id] || []).length;
  if (np && !confirm("Remove this car and its " + np + " photo" + (np === 1 ? "" : "s") + "? This can't be undone.")) return;
  try {
    await deleteFiles((PHOTOS[c.id] || []).map(p => p.path)); await api("DELETE", "garage_cars?id=eq." + c.id); delete PHOTOS[c.id];
    if (c.is_favorite) await loadCars(); else MY_CARS.splice(i, 1);   // the database promotes the next car; read it back instead of guessing
    renderCars(); draw(); sayOk("Car removed");
  } catch (e) { say(e.message); }
}
function garageHtml() {
  return `<h2 class="cr-h2" id="garage-head">Garage</h2>${photoStateHtml()}
  <div class="cr-row-between"><p class="cr-small">${MY_CARS.length} car${MY_CARS.length === 1 ? "" : "s"}</p><div class="cr-btnrow" style="margin:0"><button class="cr-btn cr-btn-sm" data-variant="ghost" ${act("addcar")}>Add car</button><button class="cr-btn cr-btn-sm" data-variant="ghost" ${act("sub", "scan")}>${ic("scan")} Scan</button></div></div>
  ${MY_CARS.map((c, i) => carCardHtml(c, i, { cls: "cr-cc-garage", main: act("sub", "mycar", c.id), aria: "Open " + c.make + " " + c.model, side: `<div class="cr-cc-side"><button class="cr-star" aria-pressed="${!!c.is_favorite}" aria-label="${c.is_favorite ? "Favourite car" : "Make favourite"}" ${act("favcar", c.id)}>${c.is_favorite ? "\u2605" : "\u2606"}</button><button class="cr-link" ${act("editcar", c.id)}>Edit</button><button class="cr-link cr-link-off" ${act("delcar", i)}>Remove</button></div>` })).join("")}
  ${MY_CARS.length ? "" : '<p class="cr-note">No cars yet. Add yours, then pick it on the Mini Map tab to go live.</p>'}`;
}
function accountHtml() {
  if (!profileReady || !ME) return profileWait('Loading your account…');
  return `<h2 class="cr-h2">Account</h2><div class="cr-card"><p class="cr-small">Signed in as <b>${esc(ME.handle)}</b>. Your location is only shared while you are cruising and is deleted when you stop.</p><div class="cr-btnrow"><button class="cr-btn cr-btn-sm" data-variant="ghost" ${act("logout")}>Log out</button><button class="cr-btn cr-btn-sm" style="background:var(--off);box-shadow:none" ${act("delme")}>Delete my account</button></div></div>
  <div class="cr-card"><p class="cr-card-title">Cruise</p><p class="cr-small">Built and run by KNT Industries, Australia. Contact <a href="mailto:industriesknt@gmail.com" style="color:var(--lime)">industriesknt@gmail.com</a>.</p><div class="cr-btnrow"><button class="cr-btn cr-btn-sm" data-variant="ghost" data-legal="privacy">Privacy Policy</button><button class="cr-btn cr-btn-sm" data-variant="ghost" data-legal="terms">Terms of Service</button></div></div>`;
}
async function setShare(statusLabel) {
  const mode = { "Open to cruise": "public", "Friends only": "friends", "Ghost mode": "private" }[statusLabel];
  try { await rpc("set_share_mode", { p_mode: mode }); if (ME) ME.share_mode = mode; const k = MODES.findIndex(m => m.mode === mode); if (k >= 0) { CAR_MODE = k; if (document.getElementById("modewheel")) renderCars(); } } catch (e) { say(e.message); }
}
async function deleteAccount() {
  if (photoLoadState!=='ready') { say(photoStateText()); return; }
  if (!confirm("Delete your Cruise account, cars and location for good?")) return;
  try { await deleteFiles(Object.values(PHOTOS).flat().map(p => p.path)); await rpc("delete_me"); } catch (e) { say(e.message); return; }
  forceLogout("Account deleted.");
}

// ================= GARAGE PHOTOS (item 10) =================
// Files live in the Supabase Storage bucket garage-photos under <owner>/<car>/<uuid>.jpg; rows in garage_photos.
// The client shrinks every photo to <=1280px JPEG (~200 KB) before upload, so the free tier lasts.
const PHOTOS = {};            // car id -> [{id, car_id, path, is_cover, created_at, url?}] (mine)
const PH_CAR_MAX = 10, PH_USER_MAX = 60, PH_SIDE = 1280;
// v0.9.44.2: garage photos are private files with NO shareable link. Each image is fetched through the
// authenticated storage endpoint with the viewer's own session token - storage policy photo_owner_visible
// re-checks entitlement on every fetch. Logged out, or not entitled: the fetch is refused, and the result
// only ever lives as a device-local blob URL that dies with the page.
const PH_BLOB = {};   // path -> {url, at, pending}
const PH_EMPTY = "data:image/gif;base64,R0lGODlhAQABAAAAACw=";
const photoUrl = (p, kind) => {
  const direct = kind === "thumb" ? p.thumb_url : p.url;
  if (direct) return direct;   // this-session upload or the mock backend (blob/data URL)
  const path = kind === "thumb" && p.thumb_path ? p.thumb_path : p.path;
  if (!path || MOCK) return "";
  const hit = PH_BLOB[path];
  if (hit && hit.url) return hit.url;
  photoFetch(path);
  return PH_EMPTY;   // transparent pixel until the fetch lands (photoRefresh redraws); never the page URL
};
async function photoFetch(path) {
  const c = PH_BLOB[path] || (PH_BLOB[path] = { url: "", at: 0, pending: false });
  if (c.url || c.pending) return;   // already loaded, or one in flight
  if (Date.now() - c.at < 30000) return;   // a recent refusal retries after 30s
  c.pending = true;
  try {
    const tok = await freshToken();
    const r = await fetch(SUPABASE_URL + "/storage/v1/object/garage-photos/" + path, { headers: { apikey: SUPABASE_ANON_KEY, Authorization: "Bearer " + tok } });
    c.url = r.ok ? URL.createObjectURL(await r.blob()) : "";
  } catch (e) { c.url = ""; }
  c.at = Date.now(); c.pending = false;
  if (c.url) photoRefresh();
}
function photoRefresh() { if (document.querySelector('img[src^="data:image/gif;base64,R0lGODlh"]')) draw(); }
function photosLoadAll() {
  if (MOCK || !SESSION) return;
  Object.values(PHOTOS).forEach(l => (l || []).forEach(p => {
    if (p.path && !p.url) photoFetch(p.path);
    if (p.thumb_path && !p.thumb_url) photoFetch(p.thumb_path);
  }));
}
{ const _drawP = draw; draw = function () { const r = _drawP.apply(this, arguments); try { photosLoadAll(); } catch (e) {} return r; }; }
const coverOf = id => { const l = PHOTOS[id] || []; return l.find(p => p.is_cover) || l[0] || null; };
// ---- non-destructive cover (v0.9.8.3): the cover is the original photo plus a saved crop rect
// {x,y,w,h,iw,ih} in image pixels (the framed 96:78 region; it may reach past the edges when zoomed out,
// where the blurred fill shows, same as the editor). No crop (older covers, whose crop was baked into the
// file before v0.9.8.3) renders as the plain whole photo. ----
function coverImgHtml(p, cls, fit) {
  if (!p.crop) return `<img class="${cls}" loading="lazy" decoding="async" alt="" src="${photoUrl(p)}" style="object-fit:cover">`;
  return `<span class="${cls} cr-cropcov" data-crop='${JSON.stringify(p.crop)}'${fit ? ` data-crop-fit="${fit}"` : ""}><img class="cr-cropcov-bg" alt="" src="${photoUrl(p)}"><img class="cr-cropcov-fg" alt="" src="${photoUrl(p)}"></span>`;
}
function paintCoverCrops(root) {
  (root || document).querySelectorAll(".cr-cropcov[data-crop]").forEach(w => {
    let c; try { c = JSON.parse(w.dataset.crop); } catch (e) { return; }
    const W = w.clientWidth, H = w.clientHeight, fg = w.querySelector(".cr-cropcov-fg");
    if (!W || !H || !fg || !c.w || !c.h || !c.iw || !c.ih) return;
    const s = w.dataset.cropFit === "contain" ? Math.min(W / c.w, H / c.h)   // whole framed region visible, blurred fill around it (the viewer)
                                              : Math.max(W / c.w, H / c.h);   // the saved region covers the slot, centred, like object-fit:cover on the region
    fg.style.width = c.iw * s + "px"; fg.style.height = c.ih * s + "px";
    fg.style.left = (-c.x * s + (W - c.w * s) / 2) + "px"; fg.style.top = (-c.y * s + (H - c.h * s) / 2) + "px";
  });
}
window.paintCoverCrops = paintCoverCrops;
window.addEventListener("resize", () => paintCoverCrops());
let photoLoadState='loading';
async function loadPhotos() {
  const uid=SESSION?.uid,epoch=authEpoch;
  if(!uid) return;
  try {
    let rows;
    try{rows=await optionalRead(signal=>api('GET','garage_photos?select=id,car_id,path,thumb_path,is_cover,crop,created_at&owner_id=eq.'+uid+'&order=created_at',undefined,undefined,signal));}
    catch(e){if(!accountLive(uid,epoch)) return; if(e.name==='AbortError')throw e; rows=await optionalRead(signal=>api('GET','garage_photos?select=id,car_id,path,is_cover,crop,created_at&owner_id=eq.'+uid+'&order=created_at',undefined,undefined,signal));}
    if(!accountLive(uid,epoch)) return;
    for(const k of Object.keys(PHOTOS)) delete PHOTOS[k];
    for(const r of rows||[]) (PHOTOS[r.car_id]=PHOTOS[r.car_id]||[]).push(r);
    photoLoadState='ready';
  }catch(e){if(accountLive(uid,epoch)) photoLoadState='failed';}
}
function photoStateText(){return photoLoadState==='failed'?'Photos unavailable.':'Loading photos…';}
function photoStateHtml(){return photoLoadState==='ready'?'':`<p class="cr-small" role="status">${photoStateText()}</p>${photoLoadState==='failed'?'<button class="cr-btn cr-btn-sm" data-act="retryphotos">Retry</button>':''}`;}
async function shrinkJpeg(file, max) {
  let bmp;
  try { bmp = await createImageBitmap(file, { imageOrientation: "from-image" }); }
  catch (e) { bmp = await new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => no(new Error("That file is not a readable image.")); im.src = URL.createObjectURL(file); }); }
  const w = bmp.width || bmp.naturalWidth, h = bmp.height || bmp.naturalHeight, k = Math.min(1, (max || PH_SIDE) / Math.max(w, h));
  const c = document.createElement("canvas"); c.width = Math.round(w * k); c.height = Math.round(h * k);
  c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
  return new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(new Error("Could not shrink that photo.")), "image/jpeg", 0.82));
}
async function storageCall(method, path, body, type) {
  const tok = await freshToken();
  const r = await fetch(SUPABASE_URL + "/storage/v1/object/" + path, { method, headers: Object.assign({ apikey: SUPABASE_ANON_KEY, Authorization: "Bearer " + tok, "cache-control": "max-age=31536000" }, type ? { "Content-Type": type } : {}), body });
  if (!r.ok) { const j = await r.json().catch(() => ({})); throw new Error(j.message || ("storage " + r.status)); }
}
async function storageGet(path) {   // authed read for private buckets (owner or admin); returns a Blob
  if (MOCK) return null;
  const tok = await freshToken();
  const r = await fetch(SUPABASE_URL + "/storage/v1/object/" + path, { headers: { apikey: SUPABASE_ANON_KEY, Authorization: "Bearer " + tok } });
  if (!r.ok) throw new Error("storage " + r.status);
  return r.blob();
}
async function deleteFiles(paths, bucket) {
  if (!paths.length || MOCK) return;
  const tok = await freshToken();
  await fetch(SUPABASE_URL + "/storage/v1/object/" + (bucket || "garage-photos"), { method: "DELETE", headers: { apikey: SUPABASE_ANON_KEY, Authorization: "Bearer " + tok, "Content-Type": "application/json" }, body: JSON.stringify({ prefixes: paths }) });
}
async function uploadPhotos(carId, files) {
  const list = Array.from(files || []).filter(f => /^image\//.test(f.type) || /\.(jpe?g|png|webp|heic|heif)$/i.test(f.name));
  if (!list.length) { say("Pick an image file."); return; }
  const mineCount = () => Object.values(PHOTOS).reduce((n, l) => n + l.length, 0);
  let done = 0;
  for (const f of list) {
    if ((PHOTOS[carId] || []).length >= PH_CAR_MAX) { say("10 photos per car is the beta limit."); break; }
    if (mineCount() >= PH_USER_MAX) { say("60 photos total is the beta limit."); break; }
    sayOk("Uploading " + (done + 1) + " of " + list.length + "...");
    try {
      const blob = await shrinkJpeg(f);
      const uid = SESSION.uid, name = (crypto.randomUUID ? crypto.randomUUID() : Date.now() + "-" + Math.random().toString(36).slice(2)) + ".jpg";
      const path = uid + "/" + carId + "/" + name;
      const thumbBlob = await shrinkJpeg(f, 480);   // v0.9.9.1: gallery tiles load the 480px thumb, not the 1280px original
      const thumbPath = uid + "/" + carId + "/thumb_" + name;
      let url = null, thumbUrl = null;
      if (MOCK) { url = URL.createObjectURL(blob); thumbUrl = URL.createObjectURL(thumbBlob); }
      else { await storageCall("POST", "garage-photos/" + path, blob, "image/jpeg"); await storageCall("POST", "garage-photos/" + thumbPath, thumbBlob, "image/jpeg"); }
      let row;
      try {
        const res = await api("POST", "garage_photos", { car_id: carId, owner_id: uid, path, thumb_path: thumbPath }, { Prefer: "return=representation" });
        row = res && res[0];
      } catch (e) { if (!MOCK) await deleteFiles([path, thumbPath]).catch(() => {}); throw e; }   // no orphan file if the row is refused
      if (!row) throw new Error("Could not save the photo.");
      if (url) row.url = url;
      if (thumbUrl) row.thumb_url = thumbUrl;
      (PHOTOS[carId] = PHOTOS[carId] || []).push(row);
      if (row.is_cover) PHOTOS[carId].forEach(p => { if (p.id !== row.id) p.is_cover = false; });
      done++;
    } catch (e) { say(/photo_limit/.test(e.message) ? "Photo limit reached." : e.message); break; }
  }
  if (done) sayOk(done + " photo" + (done === 1 ? "" : "s") + " added");
  draw();
}
async function setCoverPhoto(id) {
  try { await rpc("set_cover_photo", { p_photo: id }); } catch (e) { say(e.message); return false; }
  for (const l of Object.values(PHOTOS)) if (l.some(p => p.id === id)) l.forEach(p => { p.is_cover = p.id === id; });
  sayOk("Cover photo set"); return true;
}
async function deletePhoto(id) {
  let carId = null, ph = null;
  for (const [k, l] of Object.entries(PHOTOS)) { const f = l.find(p => p.id === id); if (f) { carId = k; ph = f; } }
  if (!ph) return false;
  try { await deleteFiles([ph.path]); await api("DELETE", "garage_photos?id=eq." + id); } catch (e) { say(e.message); return false; }
  PHOTOS[carId] = PHOTOS[carId].filter(p => p.id !== id);
  if (ph.is_cover && PHOTOS[carId].length) PHOTOS[carId][0].is_cover = true;   // same rule as the DB trigger
  sayOk("Photo deleted"); return true;
}
// pages: the car page (cover hero, specs, build sheet) and the gallery. Called from vSub.
function betaSub(d) {
  { const sx = socialSub(d); if (sx != null) return sx; }
  { const cx = typeof clubSub === "function" ? clubSub(d) : null; if (cx != null) return cx; }   // club page + MANAGE area (beta/clubsys.js)
  if (d.sub === "boards") return boardsScreenHtml();
  if (d.sub !== "mycar" && d.sub !== "photos") return null;
  const c = MY_CARS.find(x => String(x.id) === d.arg);
  if (!c) return subHead("Back") + '<p class="cr-note">That car is not in your garage any more.</p>';
  const ph = PHOTOS[c.id] || [], cv = coverOf(c.id), name = c.make + " " + c.model;
  if (d.sub === "photos") {
    if(photoLoadState!=='ready') return `${subHead("Back")}${title(esc(name))}${photoStateHtml()}`;
    return `${subHead("Back")}${title(esc(name))}<p class="cr-small">${ph.length} of ${PH_CAR_MAX} photos · the cover is the first card on your car page.</p>
    ${ph.length < PH_CAR_MAX ? `<label class="cr-upload">+ Add photos<input id="photoin" type="file" accept="image/*" multiple data-car="${c.id}"></label>` : ""}
    <div class="cr-pgrid">${ph.map((p, i) => `<button class="cr-pthumb" data-act="pvopen" data-arg="${c.id}|${i}" aria-label="Open photo ${i + 1}"><img loading="lazy" decoding="async" alt="" src="${photoUrl(p, "thumb")}" onload="this.classList.add('ld')">${p.is_cover ? '<span class="cr-cover-tag">COVER</span>' : ""}</button>`).join("")}</div>
    ${ph.length ? "" : '<p class="cr-note">No photos yet. Add some shots of your build.</p>'}`;
  }
  const row = (a, b) => b ? `<tr><td>${a}</td><td>${esc(b)}</td></tr>` : "";
  return `${subHead("Back")}<div class="cr-hero cr-hero-tap" ${act("sub", "photos", c.id)} role="button" aria-label="Open photos">${cv ? coverImgHtml(cv, "cr-hero-img") : scene("night", "cr-hero-img")}<div class="cr-hero-text"><p class="cr-hero-plate">${esc(c.plate || "NO PLATE")}</p><p class="cr-hero-model">${esc(name)}</p><p class="cr-small">${photoLoadState!=='ready' ? photoStateText() : ph.length ? ph.length + " photo" + (ph.length === 1 ? "" : "s") + " · tap to open" : "Tap to add photos"}</p></div></div>
  <div class="cr-card"><table class="cr-specs"><tbody>${row("Year", c.year)}${row("Plate", c.plate)}${row("Owner", ME ? ME.handle : "you")}</tbody></table></div>
  ${buildCard(String(c.id), true)}<p class="cr-note">Build sheet text stays on this device for now (demo). Photos are saved to your account and visible to other testers.</p>`;
}
// full-size viewer: swipe between photos; the owner can set the cover or delete
let PV = null;
function pvOpen(carId, i) {
  const l = PHOTOS[carId] || []; if (!l.length) return;
  PV = { carId, ro: !MY_CARS.some(x => String(x.id) === String(carId)) };   // someone else's car: view only
  let el = document.getElementById("pview");
  if (!el) { el = document.createElement("div"); el.id = "pview"; document.body.appendChild(el); }
  el.hidden = false;
  el.innerHTML = `<div class="cr-pv-track">${l.map(p => `<div class="cr-pv-slide" data-pid="${p.id}">${p.crop ? coverImgHtml(p, "cr-pv-crop", "contain") : `<img alt="" src="${photoUrl(p)}">`}</div>`).join("")}</div><div class="cr-pv-bar"><button class="cr-btn cr-btn-sm" data-variant="ghost" data-act="pvclose">Close</button><span class="cr-small" id="pv-n"></span><span style="display:flex;gap:8px"><button class="cr-btn cr-btn-sm" data-variant="ghost" data-act="pvcover" id="pv-cover">Make cover</button><button class="cr-btn cr-btn-sm" style="background:var(--off);box-shadow:none" data-act="pvdel">Delete</button></span></div>`;
  if (PV.ro) el.querySelector('[data-act=pvdel]').hidden = true;
  const tr = el.querySelector(".cr-pv-track");
  tr.scrollLeft = i * tr.clientWidth;
  const upd = () => { const k = pvIndex(); document.getElementById("pv-n").textContent = (k + 1) + " / " + l.length; const cb = document.getElementById("pv-cover"); cb.hidden = PV.ro; cb.textContent = l[k] && l[k].is_cover ? "Adjust cover" : "Make cover"; };
  tr.addEventListener("scroll", () => { clearTimeout(PV.t); PV.t = setTimeout(upd, 60); }, { passive: true });
  upd();
  paintCoverCrops(el);
}
const pvIndex = () => { const tr = document.querySelector("#pview .cr-pv-track"); return tr ? Math.round(tr.scrollLeft / Math.max(1, tr.clientWidth)) : 0; };
function pvClose() { const el = document.getElementById("pview"); if (el) { el.hidden = true; el.innerHTML = ""; } PV = null; draw(); }
// ---- cover crop editor: one fixed "allowed" cover shape - the garage card's image slot (96:78).
// Pinch, drag or scroll to frame the photo; zoom right out for the blurred tinted fill; tick to save.
// Non-destructive (v0.9.8.3): the tick saves only the framed region ({x,y,w,h,iw,ih} in image pixels) on the
// photo row; the original file is never rewritten, so the editor can re-open on the same framing later. ----
const COVER_BOX = { w: 96, h: 78 };
function cropCover(p, save) {
  return new Promise(resolve => {
    const gone = document.getElementById("cropview"); if (gone) gone.remove();
    const el = document.createElement("div"); el.id = "cropview";
    el.innerHTML = `<div class="cr-crop-wrap"><div class="cr-crop-stage"><img class="cr-crop-bg" alt="" src="${photoUrl(p)}"><img class="cr-crop-img" alt="" src="${photoUrl(p)}"><p class="cr-crop-state">Loading photo\u2026</p></div><p class="cr-small cr-crop-hint">Drag to move \u00b7 pinch or scroll to zoom \u00b7 zoom right out for the blurred fill</p><div class="cr-crop-bar"><button class="cr-btn cr-btn-sm" data-variant="ghost" data-crop="out" aria-label="Zoom out" disabled>\u2212</button><button class="cr-btn cr-btn-sm" data-variant="ghost" data-crop="in" aria-label="Zoom in" disabled>+</button><span style="flex:1"></span><button class="cr-btn cr-btn-sm" data-variant="ghost" data-crop="cancel">Cancel</button><button class="cr-btn cr-btn-sm" data-crop="ok" aria-label="Use this cover" disabled>\u2713</button></div></div>`;
    document.body.appendChild(el);
    const stage = el.querySelector(".cr-crop-stage"), img = el.querySelector(".cr-crop-img"), okBtn = el.querySelector("[data-crop=ok]");
    const tools = [...el.querySelectorAll("[data-crop=in],[data-crop=out],[data-crop=ok]")];
    const setBusy = b => tools.forEach(x => { x.disabled = b; });
    const done = v => { el.remove(); resolve(v); };
    el.querySelector("[data-crop=cancel]").addEventListener("click", () => done(null));   // cancel always works, even mid-load
    (async () => {
      try { await img.decode(); } catch { say("Could not load that photo. Check your connection and try again."); return done(null); }
      const iw = img.naturalWidth, ih = img.naturalHeight;
      if (!iw || !ih) { say("That photo could not be read."); return done(null); }
      const stW = () => stage.clientWidth || 340, stH = () => stage.clientHeight || 276;
      const coverS = () => Math.max(stW() / iw, stH() / ih), fitS = () => Math.min(stW() / iw, stH() / ih);
      let s = coverS(), ox = 0, oy = 0;
      if (p.crop && p.crop.w > 0) {   // re-open on the saved framing so it can be adjusted, not reframed from scratch
        s = stW() / p.crop.w; ox = -p.crop.x * s + iw * s / 2 - stW() / 2; oy = -p.crop.y * s + ih * s / 2 - stH() / 2;
      }
      const paint = () => {
        s = Math.max(fitS() * 0.9, Math.min(coverS() * 6, s));   // zoom-out allowed past the edges; the blurred fill shows behind
        ox = Math.max(-stW() * 0.75, Math.min(stW() * 0.75, ox));
        oy = Math.max(-stH() * 0.75, Math.min(stH() * 0.75, oy));
        img.style.width = iw * s + "px"; img.style.height = ih * s + "px";
        img.style.left = (stW() / 2 + ox - iw * s / 2) + "px"; img.style.top = (stH() / 2 + oy - ih * s / 2) + "px";
      };
      paint();
      const pts = new Map(); let pinch0 = 0, s0 = 1;
      stage.addEventListener("pointerdown", e => { e.preventDefault(); if (stage.setPointerCapture) stage.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 2) { const a = [...pts.values()]; pinch0 = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]) || 1; s0 = s; } });
      stage.addEventListener("pointermove", e => {
        const prev = pts.get(e.pointerId); if (!prev) return; pts.set(e.pointerId, [e.clientX, e.clientY]);
        if (pts.size === 1) { ox += e.clientX - prev[0]; oy += e.clientY - prev[1]; }
        else if (pts.size === 2 && pinch0) { const a = [...pts.values()]; s = s0 * Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]) / pinch0; }
        paint();
      });
      const up = e => { pts.delete(e.pointerId); if (pts.size < 2) pinch0 = 0; };
      stage.addEventListener("pointerup", up); stage.addEventListener("pointercancel", up);
      stage.addEventListener("wheel", e => { e.preventDefault(); s *= e.deltaY < 0 ? 1.08 : 1 / 1.08; paint(); }, { passive: false });
      el.querySelector("[data-crop=in]").addEventListener("click", () => { s *= 1.15; paint(); });
      el.querySelector("[data-crop=out]").addEventListener("click", () => { s /= 1.15; paint(); });
      const state = el.querySelector(".cr-crop-state"); if (state) state.remove();
      setBusy(false);
      okBtn.addEventListener("click", () => {
        setBusy(true); okBtn.textContent = "\u2026"; okBtn.setAttribute("aria-busy", "true");   // busy while the crop saves; one tap only
        const unbusy = () => { setBusy(false); okBtn.textContent = "\u2713"; okBtn.removeAttribute("aria-busy"); };
        const L = stW() / 2 + ox - iw * s / 2, T = stH() / 2 + oy - ih * s / 2, r2 = v => Math.round(v * 100) / 100;
        const crop = { x: r2(-L / s), y: r2(-T / s), w: r2(stW() / s), h: r2(stH() / s), iw, ih };
        Promise.resolve()
          .then(() => save(crop))
          .then(() => done(crop))
          .catch(e => { say("Could not save the cover: " + (e.message || e)); unbusy(); });   // stays open on the framing, never silent
      });
    })();
  });
}
async function saveCoverCrop(p, crop) {
  await api("PATCH", "garage_photos?id=eq." + p.id, { crop });   // settings only; the photo file is untouched
  p.crop = crop;
}
async function pvCover() {
  const l = PHOTOS[PV.carId] || [], p = l[pvIndex()]; if (!p) return;
  const crop = await cropCover(p, cr => saveCoverCrop(p, cr)); if (!crop) return;   // cancelled: nothing changes
  if (p.is_cover) { sayOk("Cover updated"); pvOpen(PV.carId, pvIndex()); draw(); return; }
  if (await setCoverPhoto(p.id)) pvOpen(PV.carId, pvIndex());
}
async function pvDelete() {
  const carId = PV.carId, k = pvIndex(), p = (PHOTOS[carId] || [])[k];
  if (!p || !confirm("Delete this photo?")) return;
  if (await deletePhoto(p.id)) { if ((PHOTOS[carId] || []).length) pvOpen(carId, Math.min(k, PHOTOS[carId].length - 1)); else pvClose(); }
}
document.addEventListener("change", e => { const t = e.target; if (t && t.id === "photoin") { const f = t.files; uploadPhotos(t.dataset.car, f).then(() => { t.value = ""; }); } });

// ================= CRUISE LIFECYCLE =================
// One state object, one place that starts/stops the GPS feed, timers and dot
// loops, and one set of app-lifecycle handlers. Everything else (UI, dots,
// nearby list) hangs off these functions; nothing else touches the watch.
const CRUISE = {
  active: false,      // cruising on/off - the single source of truth
  car: null,          // label of the car being cruised
  watchId: null,      // real GPS watch handle
  fakeTimer: 0,       // mock-mode (?fake=1) fix driver
  watchdogId: 0,      // interval that revives a silently dead GPS feed
  lastPush: 0,        // last server upload time
  lastFixAt: 0,       // last position fix time (watchdog input)
  pushes: 0, resumes: 0, restarts: 0,   // counters, also used by tests
};
const GPS_OPTS = { enableHighAccuracy: true, maximumAge: 1000, timeout: 20000 };
const WATCHDOG_MS = (MOCK && parseInt(QS0.get("wd") || "", 10)) || 10000;   // ?wd= overrides in tests
const WATCHDOG_GAP = 20000;    // no fix for this long while on screen = feed presumed dead

// ---- UI (elements declared up by renderCars) ----
function pickCar(c) {
  CARS_FULL = false;   // v0.9.46.32: a pick closes the change-car list, so the start card is one car again
  CRUISE.car = typeof c === "string" ? c : carLabel(c);
  carpickEl.hidden = true;
  carstateName.textContent = "Cruising: " + CRUISE.car;
  carstateEl.hidden = false;
  cruiseStart();
}
document.addEventListener("click", (e) => { if (e.target && e.target.id === "carstate-takeover") { e.preventDefault(); presenceTakeOver(); } });   // v0.9.46.34
document.getElementById("carchange").addEventListener("click", () => { if (!(CRUISE && CRUISE.active)) { if (typeof ucCloseAll === "function") ucCloseAll(); navStack.push(cur); show({ sub: "garage", tab: "view-profile" }); return; } cruiseStop(); CARS_FULL = true; carpickEl.hidden = false; renderCars(); });   // the round icon opens every car once
// Olly 6:12: Park ends the route AND the cruise in one tap
document.getElementById("carpark").addEventListener("click", () => {
  if (typeof clearRoute === "function") clearRoute();
  cruiseStop();
  CARS_FULL = false; carpickEl.hidden = false; renderCars();
  sayOk("Parked. Route and cruise ended.");
});

// ---- position feed (real GPS or the mock driver) ----
function feedStart() {
  feedStop();
  CRUISE.lastFixAt = Date.now();
  if (MOCK && QS0.get("fake")) {   // test driver: ?mock=1&fake=1&lat=&lon=&heading=
    const flat = parseFloat(QS0.get("lat") || "-27.68"), flon = parseFloat(QS0.get("lon") || "153.04");
    const fhdg = QS0.get("heading") != null ? parseFloat(QS0.get("heading")) : null;
    CRUISE.fakeTimer = setInterval(() => tick({ coords: { latitude: flat, longitude: flon, heading: fhdg, speed: fhdg != null ? 8 : 0 } }), 1500);
    return;
  }
  if (!("geolocation" in navigator)) { statusEl.textContent = "This browser has no geolocation."; return; }
  CRUISE.watchId = navigator.geolocation.watchPosition(tick, onGpsError, GPS_OPTS);   // ~1s fixes; render() glides between them
}
function feedStop() {
  if (CRUISE.watchId != null) { navigator.geolocation.clearWatch(CRUISE.watchId); CRUISE.watchId = null; }
  if (CRUISE.fakeTimer) { clearInterval(CRUISE.fakeTimer); CRUISE.fakeTimer = 0; }
}
function feedRestart() { if (CRUISE.active) { CRUISE.restarts++; feedStart(); } }
// a lost GPS signal or a slow fix must NOT end the cruise - only a permission denial does
function onGpsError(err) {
  if (err && err.code === 1) {
    cruiseStop();
    CARS_FULL = false; carpickEl.hidden = false; renderCars();
    statusEl.textContent = "Location blocked: " + err.message + ". Allow location for this site in your browser settings.";
  } else {
    statusEl.textContent = "GPS weak, still trying\u2026";
  }
}
function watchdogStart() {
  watchdogStop();
  CRUISE.watchdogId = setInterval(() => {
    if (!CRUISE.active || document.visibilityState !== "visible") return;
    if (Date.now() - CRUISE.lastFixAt > WATCHDOG_GAP) feedRestart();   // iOS can silently stop delivering fixes after lock/background
  }, WATCHDOG_MS);
}
function watchdogStop() { if (CRUISE.watchdogId) { clearInterval(CRUISE.watchdogId); CRUISE.watchdogId = 0; } }

// ---- start / stop ----
// ---- v0.9.9 cruise session: the shared Cruising List. The 5s push loop polls cruise_session;
// crewSet (port.js) repaints the HUD; diffs between polls drive the toasts. Migration K is the server half.
let SESS = null, sessBusy = false, selfLeave = false, sessRemoved = null;
async function sessSync() {
  if (!SESSION || !CRUISE.active) { if (SESS) { SESS = null; if (typeof crewSet === "function") crewSet(null); } return; }
  if (sessBusy) return; sessBusy = true;
  try { sessApply(await rpc("cruise_session", {})); } catch (e) {} finally { sessBusy = false; }
}
// ---- convoy route (v0.9.9.3): the leader's started route rides the cruise_session payload ----
let CONVOY_AT = null, CONVOY_ROUTE = false, routeShareBusy = false;
function cruiseRouteShare() {   // leader just started a lead route: publish it if the convoy is live
  if (!DEST || !SESS || !SESS.members.some(m => m.me && m.leader) || routeShareBusy) return;
  routeShareBusy = true;
  rpc("cruise_set_route", { p_name: DEST.name, p_lat: DEST.lat, p_lon: DEST.lon })
    .catch(() => {})
    .finally(() => { routeShareBusy = false; });
}
function cruiseRouteClear() {   // clearRoute() hook: leader clears the shared route, members just drop their copy
  CONVOY_AT = null; CONVOY_ROUTE = false;
  if (SESS && SESS.route && SESS.members.some(m => m.me && m.leader)) rpc("cruise_clear_route", {}).then(sess => { if (sess !== undefined) sessApply(sess); }).catch(() => {});
}
function sessRouteApply(s) {
  const rt = s && s.route ? s.route : null;
  const myLead = !!(s && s.members.some(m => m.me && m.leader));
  if (myLead) {
    if (rt) CONVOY_AT = rt.at;   // server already knows my route
    else if (S.convoy && DEST) cruiseRouteShare();   // I set a convoy route before the session was live: publish now
    return;
  }
  if (rt) {
    if (CONVOY_AT !== rt.at) {   // new or changed convoy route: start the same nav here
      CONVOY_AT = rt.at; CONVOY_ROUTE = true;
      routeTo({ lat: rt.lat, lon: rt.lon, name: rt.name }, false, "Convoy to " + rt.name + (rt.by ? " \u00b7 led by " + rt.by : ""));
      say("Convoy route started \u00b7 " + rt.name);
    }
  } else if (CONVOY_AT) {   // leader ended the route (or I left): drop only a route I adopted from the convoy
    CONVOY_AT = null;
    if (CONVOY_ROUTE && DEST) clearRoute();
    CONVOY_ROUTE = false;
  }
}
function sessApply(s) {
  const prev = SESS, prevMap = new Map(prev ? prev.members.map(m => [m.handle, m]) : []);
  SESS = s;
  const cur = new Map(s ? s.members.map(m => [m.handle, m]) : []);
  const myH = ME && ME.handle;
  if (typeof crewSet === "function") crewSet(s);
  if (prev && (!s || s.id !== prev.id)) { if (!selfLeave) say("Cruise ended"); }
  if (s) {
    if (prev && prev.id === s.id) cur.forEach((m, h) => { if (!prevMap.has(h) && !m.me) say(h + " joined the cruise"); });
    if (prev && prev.id === s.id) prevMap.forEach((m, h) => { if (!cur.has(h) && !m.me && h !== sessRemoved) say(h + " left the cruise"); });
    const pl = prev && prev.id === s.id ? prev.members.find(m => m.leader) : null;
    const cl = s.members.find(m => m.leader);
    if (pl && cl && pl.handle !== cl.handle) say(cl.handle === myH ? "You now lead the cruise" : cl.handle + " now leads the cruise");
  }
  sessRouteApply(s);
  selfLeave = false; sessRemoved = null;
}
async function cruiseJoin(h) {
  selfLeave = true;   // switching cruises is my own move, never an "ended" toast
  try { sessApply(await rpc("cruise_join", { p_handle: h })); return true; }
  catch (e) { selfLeave = false; say(e && e.message === "already_in_cruise" ? "Leave your current cruise first" : h + " is not open to join right now"); return false; }
}
async function cruiseLeave() {
  if (!SESS) return;
  selfLeave = true;
  try { await rpc("cruise_leave", {}); } catch (e) {}
  sessApply(null);
}
async function cruiseRemove(h) {
  try { await rpc("cruise_remove", { p_handle: h }); sayOk(h + " removed from the cruise"); sessRemoved = h; await sessSync(); if (typeof ucRepaint === "function") ucRepaint(); }
  catch (e) { say("Could not remove " + h); }
}
window.__sessCtl = {
  leader: () => !!(SESS && SESS.members.some(m => m.me && m.leader)),
  member: h => !!(SESS && SESS.members.some(m => m.handle === h && !m.me))
};

// v0.9.21.0: the top bar is hidden only while cruising AND on the Mini Map; every other screen keeps it
function chromeSync() {
  const on = document.body.classList.contains('onmap') && typeof CRUISE !== 'undefined' && !!CRUISE.active;
  if (document.body.classList.contains('cruisefull') === on) return;
  document.body.classList.toggle('cruisefull', on);
  try { map.resize(); } catch (e) {}
  requestAnimationFrame(() => { try { map.resize(); } catch (e) {} }); setTimeout(() => { try { map.resize(); } catch (e) {} }, 150);   // settle after the bar's layout change
}
function cruiseStart() {
  statusEl.innerHTML = `Cruising in <b>${CRUISE.car}</b> · getting location\u2026`;
  hasFix = false;   // first fix after a car pick always snaps the camera to the driver
  if (CRUISE.active) { CRUISE.lastPush = 0; return; }   // switching car keeps the same session, just re-snaps and re-pushes
  CRUISE.active = true;
  presenceStart();   // v0.9.46.34: one token per cruise, so a late write cannot outlive it
  syncXpNotice();
  CRUISE.lastPush = 0;
  chromeSync();
  feedStart();
  watchdogStart();
  if (typeof routeCardSync === "function") routeCardSync();
}
function cruiseStop() {
  CARS_FULL = false;   // v0.9.46.32: ending a cruise closes the change-car list
  const was = CRUISE.active;
  CRUISE.active = false; CRUISE.car = null; CRUISE.lastPush = 0;
  chromeSync();
  feedStop(); watchdogStop();
  carstateEl.hidden = true;
  const resetZoom = zoomOwned && !userFree;
  if (meSm.raf) { cancelAnimationFrame(meSm.raf); meSm.raf = 0; }
  driveReset(); camAnchor = 0.5 + CAM.idleAnchor; camZoom = CAM.idleZoom; camPitch = 0; zoomOwned = false; zoomApplied = null;
  map.easeTo({ pitch: 0, ...(resetZoom ? { zoom: CAM.idleZoom } : {}), duration: 500 });
  syncDriveMapStyle();
  LIVE = []; if (typeof endFollow === "function") endFollow(); if (typeof crewClear === "function") crewClear();
  dotMarkers.forEach(m => m.remove()); dotMarkers.clear();
  dotSm.clear(); if (dotRaf) { cancelAnimationFrame(dotRaf); dotRaf = 0; }
  nearbyRows = null; if (typeof paintNearby === "function") paintNearby();
  statusEl.textContent = "Not cruising yet.";
  if (was && SESSION && !MOCK) presenceStop();   // v0.9.46.34: only this session can clear the dot
  PRESENCE_LOST = false; const tko = document.getElementById('carstate-takeover'); if (tko) tko.hidden = true;
  if (was && SESSION) { const uid = SESSION.uid; cruiseLeave().then(() => { if (SESSION?.uid === uid) loadProgression(false,true); }); }   // refresh after leaving; no changes to live GPS polling
  syncXpNotice();
  if (typeof routeCardSync === "function") routeCardSync();
}

// ---- app lifecycle: one resume path, one pause path ----
// Olly 4:08: vanish when the app closes. iOS often skips pagehide, so
// visibilitychange-hidden sends the same keepalive clear; the server freshness
// window is the backstop. On return, the watch may be silently dead: restart it.
function cruisePause() {
  if (CRUISE.active && SESSION && !MOCK) {
    fetch(SUPABASE_URL + "/rest/v1/rpc/stop_cruising", { method: "POST", keepalive: true, headers: { apikey: SUPABASE_ANON_KEY, Authorization: "Bearer " + SESSION.access_token, "Content-Type": "application/json" }, body: "{}" }).catch(() => {});
  }
}
function cruiseResume() {
  if (!CRUISE.active) return;
  CRUISE.resumes++;
  CRUISE.lastPush = 0;            // push a fresh position right away
  feedRestart();                  // the old watch may never fire again after backgrounding
  if (!(MOCK && QS0.get("fake")) && "geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(tick, () => {}, { enableHighAccuracy: true, maximumAge: 5000, timeout: 10000 });   // instant fix, best effort
  }
}
window.addEventListener("pagehide", cruisePause);
window.addEventListener("pageshow", cruiseResume);
window.addEventListener("focus", cruiseResume);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") cruisePause(); else cruiseResume();
});

// ---- other cruisers' dots: fetched every 5s, glide between fetches ----
const dotMarkers = new Map();
let LIVE = [];   // last fresh nearby_cruisers list: feeds the JOIN menu
const dotSm = new Map();   // handle -> {lat,lon,sLat,sLon,tLat,tLon,from,dur}
let dotRaf = 0;
function dotSmTo(handle, lat, lon) {
  let s = dotSm.get(handle);
  if (!s) { dotSm.set(handle, { lat, lon, sLat: lat, sLon: lon, tLat: lat, tLon: lon, from: 0, dur: 1 }); return; }
  s.sLat = s.lat; s.sLon = s.lon; s.tLat = lat; s.tLon = lon;
  s.from = performance.now(); s.dur = 5000;
  if (!dotRaf) dotRaf = requestAnimationFrame(dotStep);
}
function dotStep(now) {
  let more = false;
  try {
    dotSm.forEach((s, h) => {
      const k = Math.min(1, (now - s.from) / s.dur);
      s.lat = s.sLat + (s.tLat - s.sLat) * k;
      s.lon = s.sLon + (s.tLon - s.sLon) * k;
      const m = dotMarkers.get(h); if (m) { m.setLngLat([s.lon, s.lat]); if (SOC.popup && SOC.handle === h) ucSyncAnchor(); }   // driving dot: card tip follows it
      if (typeof FOLLOW_H !== "undefined" && FOLLOW_H === h) chaseFollowed(s.lat, s.lon);   // JOIN: the camera rides the followed dot
      if (k < 1) more = true;
    });
  } catch (e) { more = false; }   // stop cleanly on a bad frame; the next fetch restarts the loop
  dotRaf = more ? requestAnimationFrame(dotStep) : 0;
}
function paintCruisers(list) {
  LIVE = list || [];
  const seen = new Set();
  for (const c of list || []) {
    seen.add(c.handle);
    let m = dotMarkers.get(c.handle);
    if (!m) {
      const el = document.createElement("div"); el.className = "cr-dot";
      el.innerHTML = '<span class="cr-dot-pt"></span><span class="cr-dot-lbl"></span>';
      m = new maplibregl.Marker({ element: el }).setLngLat([c.lon, c.lat]).addTo(map);
      el.addEventListener("click", ev => { ev.stopPropagation(); openUserCard(c.handle); });
      dotMarkers.set(c.handle, m);
      dotSm.delete(c.handle);
    }
    dotSmTo(c.handle, c.lat, c.lon);
    m.getElement().querySelector(".cr-dot-lbl").textContent = c.handle;
  }
  dotMarkers.forEach((m, k) => { if (!seen.has(k)) { if (SOC.handle === k) ucCloseAll(); m.remove(); dotMarkers.delete(k); dotSm.delete(k); } });
  if (typeof crewSync === "function") crewSync(list);
  if (typeof FOLLOW_H !== "undefined" && FOLLOW_H && !seen.has(FOLLOW_H)) { const h = FOLLOW_H; endFollow(); setUserFree(false); say(h + " went offline"); }
}

// v0.9.46.21: parking privacy - arrival cut-off and the parked auto-hide.
const PRIV_OPTS = [['off', 'Off'], ['500', '500 m'], ['1000', '1 km'], ['2000', '2 km']];
const PRIV = { cut: 1000, hide: false, parkSince: 0, why: '' };
try {
  const v = localStorage.getItem('cruise-privacy-cut');
  if (v === 'off') PRIV.cut = 0; else if (v && !isNaN(+v)) PRIV.cut = +v;
} catch (e) { }
function privSetCut(v) {
  PRIV.cut = v === 'off' ? 0 : +v;
  try { localStorage.setItem('cruise-privacy-cut', v === 'off' ? 'off' : String(PRIV.cut)); } catch (e) { }
  say(PRIV.cut ? 'Dot hides ' + (PRIV.cut >= 1000 ? (PRIV.cut / 1000) + ' km' : PRIV.cut + ' m') + ' before arrival' : 'Arrival cut-off off');
  draw();
}
function privMetres(lat, lon, t) {
  return (Number.isFinite(lat) && Number.isFinite(lon) && t && Number.isFinite(t.lat) && Number.isFinite(t.lon)) ? segMetres(lon, lat, t.lon, t.lat, lat) : Infinity;
}
function privAtEvent(lat, lon) {
  try { return evActive().some(e => Number.isFinite(e.lat) && privMetres(lat, lon, { lat: e.lat, lon: e.lon }) <= 150); } catch (e) { return false; }
}
function privUpdate(lat, lon, speed, now) {
  let hide = false, why = '';
  if (DEST && PRIV.cut > 0 && privMetres(lat, lon, DEST) < PRIV.cut) { hide = true; why = 'arriving'; }
  if (!hide && !DEST) {
    if (!(speed < 0.3)) PRIV.parkSince = 0;
    else {
      if (!PRIV.parkSince) PRIV.parkSince = now;
      if (now - PRIV.parkSince >= 10 * 60 * 1000 && !privAtEvent(lat, lon)) { hide = true; why = 'parked'; }
    }
  }
  if (DEST) PRIV.parkSince = 0;
  if (hide && !PRIV.hide) presenceStop();   // v0.9.46.34: drop the dot the moment it hides, by token
  PRIV.hide = hide; PRIV.why = why;
  if (typeof zoneBadge === 'function') zoneBadge(lat, lon);
  return hide;
}
// ---- every position fix lands here ----
function tick(pos) {
  const { latitude: lat, longitude: lon } = pos.coords;
  const spd = pos.coords.speed, hdg = pos.coords.heading;
  driveStep(spd);
  syncDriveMapStyle();
  const heading = (hdg != null && !isNaN(hdg) && spd != null && spd > 1) ? hdg : null;
  CRUISE.lastFixAt = Date.now();
  if (typeof zoneBadge === 'function') zoneBadge(lat, lon);   // v0.9.43.0: calm hidden-state on the owner's own Mini Map
  statusEl.textContent = "";   // v0.9.15.0: no GPS coordinates on screen; an empty status hides the footer so the map reaches the tab bar
  const now = Date.now();
  if (now - CRUISE.lastPush >= REFRESH_MS) {
    CRUISE.lastPush = now;
    render(lat, lon, nearbyRows || [], heading);   // Olly 1:29: dot/camera update instantly, never wait on the server roundtrip
    CRUISE.pushes++;
    // v0.9.9.1: all four calls in parallel - dots, the strip and the cruise list land one roundtrip sooner
    Promise.all([
      (privUpdate(lat, lon, curSpeed, now) || PRESENCE_LOST ? Promise.resolve(null) : (PRESENCE_TOKEN
        ? rpc("cruise_push_guard", { p_token: PRESENCE_TOKEN, p_seq: ++PRESENCE_SEQ, p_lat: lat, p_lon: lon, p_heading: heading, p_car: CRUISE.car, p_accuracy: (pos.coords.accuracy != null && !isNaN(pos.coords.accuracy)) ? Math.round(pos.coords.accuracy) : null })
        : rpc("update_position", { p_lat: lat, p_lon: lon, p_heading: heading, p_car: CRUISE.car, p_accuracy: (pos.coords.accuracy != null && !isNaN(pos.coords.accuracy)) ? Math.round(pos.coords.accuracy) : null }))
        .then(ok => { if (ok === false && CRUISE.active && PRESENCE_TOKEN) presenceLost(); return ok; })),
      rpc("nearest3", { my_lat: lat, my_lon: lon }),
      rpc("nearby_cruisers", { my_lat: lat, my_lon: lon }),
      rpc("cruise_session", {})
    ])
      .then(([, rows, cr, sess]) => {
        nearbyRows = rows || []; paintNearbyStrip(nearbyRows);
        // Olly 4:09: only paint live dots - anything older than 25s (5 missed 5s uploads) is gone
        paintCruisers((cr || []).filter(c => c.age_s == null || c.age_s <= 25));
        sessApply(sess || null);   // v0.9.9: the cruise list rides the same tick
      })
      .catch(err => { statusEl.textContent = "Location works, server said: " + err.message; });
  } else {
    render(lat, lon, nearbyRows || [], heading);
  }
}

// ================= v0.9.43.0 PRIVACY ZONES =================
// Owner-only hidden areas. The server flags each position push zone_hidden and filters every read
// view; this module only draws the owner's own zones on their own maps and runs the setup editor.
let MY_ZONES = null, ZONE_CONV = true;
async function zonesLoad() {
  if (typeof ME==='undefined'||!ME){MY_ZONES=[];return;}
  const uid=SESSION?.uid,epoch=authEpoch;
  const [zones, settings]=await Promise.allSettled([rpc('my_zones',{}),rpc('my_zone_settings',{})]);
  if(!accountLive(uid,epoch))return;
  MY_ZONES=zones.status==='fulfilled'?(zones.value||[]):[];
  if(settings.status==='fulfilled')ZONE_CONV=!settings.value||settings.value.convoy_visible!==false;
  zonesPaint();
}
function zDistM(a, b, c, d) { const R = 6371000, r = Math.PI / 180, x = (c - a) * r, y = (d - b) * r, h = Math.sin(x / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin(y / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); }
function zInPoly(lat, lon, pts) { let inside = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const xi = pts[i][1], yi = pts[i][0], xj = pts[j][1], yj = pts[j][0]; if ((yi > lat) !== (yj > lat) && lon < (xj - xi) * (lat - yi) / (yj - yi) + xi) inside = !inside; } return inside; }
function zoneAt(lat, lon) { return (MY_ZONES || []).find(z => z.kind === 'circle' ? zDistM(lat, lon, z.center_lat, z.center_lon) <= z.radius_m : zInPoly(lat, lon, z.points || [])); }
function zoneBadge(lat, lon) { const b = document.getElementById('zonebadge'); if (b) b.hidden = !(S.driving && zoneAt(lat, lon)); }
function zCircleRing(lon, lat, r) { const pts = [], n = 64, dLat = r / 111320, dLon = r / (111320 * Math.max(0.087, Math.cos(lat * Math.PI / 180))); for (let i = 0; i <= n; i++) { const a = i / n * 2 * Math.PI; pts.push([lon + dLon * Math.cos(a), lat + dLat * Math.sin(a)]); } return pts; }
function zGeo(list) {
  return { type: 'FeatureCollection', features: (list || []).filter(z => z.kind === 'polygon' ? (z.points || []).length >= 3 : true).map(z => ({ type: 'Feature', properties: {},
    geometry: { type: 'Polygon', coordinates: [z.kind === 'circle' ? zCircleRing(z.center_lon, z.center_lat, z.radius_m) : z.points.map(p => [p[1], p[0]]).concat([[z.points[0][1], z.points[0][0]]])] } })) };
}
function zonesPaintOn(m) {
  if (!m || !m.getContainer) return;
  const put = () => {
    try {
      const data = zGeo(MY_ZONES || []);
      if (m.getSource('cru-zones')) m.getSource('cru-zones').setData(data);
      else {
        m.addSource('cru-zones', { type: 'geojson', data });
        m.addLayer({ id: 'cru-zones-fill', type: 'fill', source: 'cru-zones', paint: { 'fill-color': '#45c8ff', 'fill-opacity': 0.10 } });
        m.addLayer({ id: 'cru-zones-line', type: 'line', source: 'cru-zones', paint: { 'line-color': '#45c8ff', 'line-width': 1.5, 'line-opacity': 0.55 } });
      }
    } catch (e) { setTimeout(() => zonesPaintOn(m), 900); }   // style still loading: try again shortly
  };
  if (m.isStyleLoaded && m.isStyleLoaded()) put(); else m.once('load', put);
}
function zonesPaint() { zonesPaintOn(map); zonesPaintOn(typeof evmap !== 'undefined' ? evmap : null); }

function vZones() {
  const zs = MY_ZONES || [];
  return `${subHead('Back')}${title('Privacy zones')}
  <div class="cr-card"><p class="cr-small">While your car is inside a zone it is hidden from everyone. Only you ever see your zones.</p></div>
  ${zs.map((z, i) => `<div class="cr-card"><div class="cr-row-between"><div><p class="cr-card-title">${esc(z.name || 'Zone ' + (i + 1))}</p><p class="cr-small">${z.kind === 'circle' ? 'Circle · ' + z.radius_m + ' m' : 'Area · ' + (z.points || []).length + ' dots'}</p></div><span style="display:flex;gap:6px"><button class="cr-btn cr-btn-sm" data-variant="ghost" ${act('zoneedit', z.id)}>Edit</button><button class="cr-btn cr-btn-sm" data-variant="ghost" data-zdel="${z.id}" ${act('zonedel', z.id)}>Delete</button></span></div></div>`).join('')}
  <div class="cr-card"><p class="cr-card-title">Before you arrive</p><p class="cr-small">Your dot disappears this far before a destination, so nobody watching sees where you park. Navigation keeps running.</p><div class="cr-pills">${PRIV_OPTS.map(([v, l]) => `<button class="cr-pill" aria-pressed="${(v === 'off' ? 0 : +v) === PRIV.cut}" ${act('privacycut', v)}>${l}</button>`).join('')}</div></div>
  <div class="cr-card"><p class="cr-card-title">When you park</p><p class="cr-small">Parked 10 minutes somewhere that is not an event and your dot hides itself until you move. Closing the app drops your dot straight away.</p></div>
  <button class="cr-btn" style="width:100%" data-zoneadd ${act('zoneadd')}>Add a privacy zone</button>`;
}

// ---- setup editor: a dedicated blank map, circle slider or dot-drop area ----
let zsSaving = false;
let zsMap = null, zsMode = 'circle', zsCenter = null, zsRadius = 500, zsDots = [], zsEdit = null, zsWired = false;
function zoneSetupOpen(edit) {
  if (zsSaving) return;
  zsEdit = edit || null;
  zsMode = edit && edit.kind === 'polygon' ? 'polygon' : 'circle';
  zsCenter = edit && edit.kind === 'circle' ? [edit.center_lat, edit.center_lon] : null;
  zsRadius = edit && edit.radius_m ? edit.radius_m : 500;
  zsDots = edit && edit.kind === 'polygon' ? (edit.points || []).map(p => [p[0], p[1]]) : [];
  const ov = document.getElementById('zone-setup'); ov.hidden = false;
  document.getElementById('zs-title').textContent = edit ? 'Edit privacy zone' : 'New privacy zone';
  document.getElementById('zs-name').value = edit ? (edit.name || '') : '';
  if (!zsWired) {
    zsWired = true;
    wireZoneSaveTouch();
    document.getElementById('zs-radius').addEventListener('input', e => { zsRadius = +e.target.value; document.getElementById('zs-radlab').textContent = zsRadius + ' m'; zsPaintDraft(); });
  }
  document.getElementById('zs-radius').value = zsRadius;
  document.getElementById('zs-radlab').textContent = zsRadius + ' m';
  zsSetMode(zsMode);
  setTimeout(() => {   // let the overlay layout before the map measures it
    if (!zsMap) {
      const c = zsCenter ? [zsCenter[1], zsCenter[0]] : (lastPos ? [lastPos.lon, lastPos.lat] : (typeof map !== 'undefined' && map && map.getCenter ? (() => { const mc = map.getCenter(); return [mc.lng, mc.lat]; })() : [153.03, -27.47]));   // centre where the owner is actually looking
      zsMap = new maplibregl.Map({ container: 'zs-map', style: STYLE_LIGHT, center: c, zoom: 14, pitch: 0, attributionControl: { compact: true } });
      zsMap.on('click', e => {
        if (zsSaving || document.getElementById('zone-setup').hidden) return;
        if (zsMode === 'circle') { zsCenter = [e.lngLat.lat, e.lngLat.lng]; }
        else if (zsDots.length < 20) { zsDots.push([e.lngLat.lat, e.lngLat.lng]); }
        zsPaintDraft();
      });
      zsMap.once('load', zsPaintDraft);
    } else { zsMap.resize(); if (zsCenter) zsMap.jumpTo({ center: [zsCenter[1], zsCenter[0]] }); zsPaintDraft(); }
    zsMePaint();   // v0.9.44.0
  }, 60);
}
function zoneSetupClose() { document.getElementById('zone-setup').hidden = true; }
// v0.9.44.0: the owner's own dot on the setup map, so they can see where they are while drawing a zone
let zsMeMarker = null;
function zsMePaint() {
  const ov = document.getElementById('zone-setup');
  if (!zsMap || !ov || ov.hidden) return;
  const p = lastPos || ((typeof hasFix !== 'undefined' && hasFix && typeof meSm !== 'undefined') ? { lat: meSm.lat, lon: meSm.lon } : null);   // the actual fix, not the mid-glide dot
  if (!p) return;
  if (!zsMeMarker) { const el = document.createElement('div'); el.className = 'me-dot'; zsMeMarker = new maplibregl.Marker({ element: el }).setLngLat([p.lon, p.lat]).addTo(zsMap); }
  else zsMeMarker.setLngLat([p.lon, p.lat]);
}
function zsSetMode(m) {
  zsMode = m === 'polygon' ? 'polygon' : 'circle';
  document.querySelectorAll('#zs-modes .cr-pill').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.zmode === zsMode)));
  document.getElementById('zs-circle-ui').hidden = zsMode !== 'circle';
  document.getElementById('zs-poly-ui').hidden = zsMode !== 'polygon';
  zsPaintDraft();
}
function zsPaintDraft() {
  if (!zsMap || !zsMap.isStyleLoaded()) return;
  const feats = [];
  if (zsMode === 'circle' && zsCenter) feats.push({ type: 'Feature', properties: { t: 'area' }, geometry: { type: 'Polygon', coordinates: [zCircleRing(zsCenter[1], zsCenter[0], zsRadius)] } });
  if (zsMode === 'polygon') {
    zsDots.forEach(d => feats.push({ type: 'Feature', properties: { t: 'dot' }, geometry: { type: 'Point', coordinates: [d[1], d[0]] } }));
    if (zsDots.length >= 2) feats.push({ type: 'Feature', properties: { t: 'line' }, geometry: { type: 'LineString', coordinates: zsDots.map(d => [d[1], d[0]]).concat(zsDots.length >= 3 ? [[zsDots[0][1], zsDots[0][0]]] : []) } });
    if (zsDots.length >= 3) feats.push({ type: 'Feature', properties: { t: 'area' }, geometry: { type: 'Polygon', coordinates: [zsDots.map(d => [d[1], d[0]]).concat([[zsDots[0][1], zsDots[0][0]]])] } });
  }
  const data = { type: 'FeatureCollection', features: feats };
  if (zsMap.getSource('zs-draft')) zsMap.getSource('zs-draft').setData(data);
  else {
    zsMap.addSource('zs-draft', { type: 'geojson', data });
    zsMap.addLayer({ id: 'zs-draft-area', type: 'fill', source: 'zs-draft', filter: ['==', ['get', 't'], 'area'], paint: { 'fill-color': '#45c8ff', 'fill-opacity': 0.14 } });
    zsMap.addLayer({ id: 'zs-draft-line', type: 'line', source: 'zs-draft', filter: ['in', ['get', 't'], ['literal', ['line', 'area']]], paint: { 'line-color': '#45c8ff', 'line-width': 2 } });
    zsMap.addLayer({ id: 'zs-draft-dots', type: 'circle', source: 'zs-draft', filter: ['==', ['get', 't'], 'dot'], paint: { 'circle-radius': 6, 'circle-color': '#45c8ff', 'circle-stroke-color': '#ffffff', 'circle-stroke-width': 2 } });
  }
}
// Some mobile launches suppress a synthetic click after moving the radius slider.
// Accept a completed touch on Save itself, without turning scrolls or drags into a write.
function wireZoneSaveTouch() {
  const save = document.querySelector('#zone-setup [data-act="zssave"]');
  const open = () => !document.getElementById('zone-setup').hidden && !save.disabled;
  let tap = null, lastActivation = -Infinity;
  const within = e => {
    const r = save.getBoundingClientRect();
    return r.width > 0 && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
  };
  save.style.touchAction = 'manipulation';
  save.addEventListener('pointerdown', e => {
    tap = e.pointerType === 'touch' && e.isPrimary !== false && e.button === 0 && open() && within(e)
      ? { id:e.pointerId, x:e.clientX, y:e.clientY, t:performance.now() } : null;
  }, { passive:true });
  const moved = e => Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>12 || !within(e);
  save.addEventListener('pointermove', e => { if (tap && e.pointerId===tap.id && moved(e)) tap=null; }, { passive:true });
  save.addEventListener('pointercancel', e => { if (tap && e.pointerId===tap.id) tap=null; }, { passive:true });
  save.addEventListener('pointerup', e => {
    if (!tap || e.pointerId!==tap.id) return;
    const activate = open() && !moved(e) && performance.now()-tap.t<=700;
    tap=null;
    if (activate) { lastActivation=performance.now(); void zoneSave(); }
  }, { passive:true });
  // Keep ordinary mouse, keyboard and assistive activation; swallow only the
  // compatibility click belonging to a recent touch activation.
  save.addEventListener('click', e => {
    const touchClick = e.pointerType==='touch' || e.sourceCapabilities?.firesTouchEvents===true;
    if (touchClick && e.detail>0 && performance.now()-lastActivation<700) {
      e.preventDefault(); e.stopPropagation();
    }
  }, true);
}
async function zoneSave() {
  if (zsSaving) return;
  const name = document.getElementById('zs-name').value.trim();
  let body;
  if (zsMode === 'circle') {
    if (!zsCenter) { say('Tap the map to place the zone centre.'); return; }
    body = { p_id: zsEdit ? zsEdit.id : null, p_name: name, p_kind: 'circle', p_lat: zsCenter[0], p_lon: zsCenter[1], p_radius_m: zsRadius };
  } else {
    if (zsDots.length < 3) { say('Drop at least 3 dots.'); return; }
    body = { p_id: zsEdit ? zsEdit.id : null, p_name: name, p_kind: 'polygon', p_points: zsDots };
  }
  const controls = Array.from(document.querySelectorAll('#zone-setup button, #zone-setup input'));
  const enabled = controls.filter(el => !el.disabled);
  zsSaving = true;
  enabled.forEach(el => { el.disabled = true; });
  try {
    await rpc("zone_save", body);
    zoneSetupClose();
    await zonesLoad();
    draw();
    say('Zone saved.');
  } catch (e) { say(e.message); }
  finally {
    zsSaving = false;
    enabled.forEach(el => { el.disabled = false; });
  }
}
let ZONE_DEL_ARM = null;
async function zoneDel(id) {
  if (ZONE_DEL_ARM !== id) { ZONE_DEL_ARM = id; say('Tap delete again to remove this zone.'); setTimeout(() => { if (ZONE_DEL_ARM === id) ZONE_DEL_ARM = null; }, 3000); return; }
  ZONE_DEL_ARM = null;
  try { await rpc("zone_delete", { p_id: id }); say('Zone deleted.'); } catch (e) { say(e.message); }
  await zonesLoad(); draw();
}

// mock + fake: start cruising straight away so tests exercise the whole lifecycle
if (MOCK && QS0.get("fake")) pickCar("Test car");
// test/debug handle (mock builds only): lets the suite drive the lifecycle directly
// v0.9.9.1.1 root-cause fix (live blank Home): every test hook lives inside this one MOCK guard. The old
// unguarded `window.__cruise.join = ...` line after the blocks threw on live (no __cruise object), killing the
// rest of the script: XP/S/cur/VIEWS never initialised and boot() never ran, so app views stayed blank.
function signalSend() {   // v0.9.9.4: backend send arrives with the real update; the mock fires a demo incoming signal back so the card feel is testable
  if (MOCK) setTimeout(() => { if (typeof showSignalCard === "function") showSignalCard({ from: "mia_s13" }); }, 3000);
}
if (MOCK) window.__cruise = { s: CRUISE, start: cruiseStart, stop: cruiseStop, pause: cruisePause, resume: cruiseResume, gpsError: onGpsError, feedStop, feedStart, feedRestart, join: cruiseJoin, leave: cruiseLeave, remove: cruiseRemove, sessSync, sess: () => SESS, signal: showSignalCard, signalSend };
if (MOCK) window.__mockCruise = {   // test hook: simulate the other phones in the session
  join: (h, car) => {   // another cruiser joins MY cruise (I lead when I was solo)
    if (!MOCK_SESS) MOCK_SESS = { id: "s1", members: [{ handle: "olly", car: CRUISE.car || "Test car", leader: true, me: true }] };
    if (!MOCK_SESS.members.some(m => m.handle === h)) MOCK_SESS.members.push({ handle: h, car: car || "Test car", leader: false, me: false });
  },
  leave: h => { if (!MOCK_SESS) return; MOCK_SESS.members = MOCK_SESS.members.filter(m => m.handle !== h); if (!MOCK_SESS.members.length) MOCK_SESS = null; else if (!MOCK_SESS.members.some(m => m.leader)) MOCK_SESS.members[0].leader = true; },
  end: () => { MOCK_SESS = null; }
};

// v0.9.12.0 (notes 18-20): account state comes from the server (host_member / club_runner are separate flags); every screen reads S.acct.
async function loadAcct() {
  const uid=SESSION?.uid,epoch=authEpoch;
  let v;
  try { v=await rpc('my_account_state'); } catch(e) {}
  if(accountLive(uid,epoch)) S.acct={host:v?.host_member===true,runner:v?.club_runner===true,plan:v?.host_plan||null};
}
function clubSubmitHook(f) {
  return rpc("create_club", { p_name: f.name.trim(), p_style: f.style, p_location: f.where.trim(), p_rules: f.rules || "", p_description: (f.desc || "").slice(0, 150), p_visibility: f.vis, p_nights: f.nights, p_listing: f.vis === "invite" ? f.listing || "listed" : "listed", p_photos: [] })
    .catch(e => { throw new Error(/club_runner_required/.test(e.message) ? "This account cannot run a club yet." : /duplicate|unique/.test(e.message) ? "That club name is taken." : "Could not create the club. Try again."); });
}

// ---- XP (v0.9.4). All XP lives on the server: one ledger, written only by award_xp(). The app never keeps its own total. ----
const XP={ok:false,state:'loading',log:[],boards:[],boardsAt:0,boardsState:'loading',boardsTask:null,board:0,rows:null,busy:false};
async function loadXp(withBoards=true) {
  const uid=SESSION?.uid,epoch=authEpoch;
  try {
    const m=await optionalRpc('my_xp');
    if(!accountLive(uid,epoch)) return;
    if(!m || !Number.isFinite(Number(m.total))) throw new Error('Missing XP');
    if(!PROG.at) S.xp=Number(m.total)||0;
    XP.log=m.log||[];XP.ok=true;XP.state='ready';
    if(!PROG.at) (m.levels||[]).forEach(l=>{const t=TIERS[l.level-1];if(t){t.name=l.name;t.at=l.at;t.perk=l.perk||t.perk;}});
  } catch(e) { if(!accountLive(uid,epoch)) return; XP.ok=false;XP.state='failed'; }
  if(cur.sub==='rewards') draw();
  if(withBoards) await refreshBoards(true);
}
function refreshBoards(force) {
  if(XP.boardsTask) return XP.boardsTask;
  if(!SESSION || (!force&&Date.now()-XP.boardsAt<30000)) return Promise.resolve(false);
  XP.boardsAt=Date.now();
  const uid=SESSION.uid,epoch=authEpoch;
  const prior=XP.boardsState; if(prior!=='ready') XP.boardsState='loading';
  const task=optionalRpc('list_boards').then(list=>{
    if(!accountLive(uid,epoch)) return false;
    if(!Array.isArray(list)) throw new Error('Missing boards');
    const changed=prior!=='ready'||JSON.stringify(list)!==JSON.stringify(XP.boards);XP.boards=list;XP.boardsState='ready';
    if(XP.board&&!list.some(b=>b.id===XP.board)){XP.board=0;XP.rows=null;}
    return changed;
  }).catch(()=>{if(!accountLive(uid,epoch))return false;XP.boardsState='failed';return prior!=='failed';}).then(changed=>{
    if(changed&&accountLive(uid,epoch)&&((cur.v==='view-profile'&&!cur.sub)||cur.sub==='boards'))draw();
    return changed;
  }).finally(()=>{if(XP.boardsTask===task)XP.boardsTask=null;});
  XP.boardsTask=task;return task;
}
const XP_REFUSED = { already: "Already counted.", cooldown: "Too fast. Try again in a moment.", daily_cap: "Daily limit reached for that.", no_rule: "That doesn't earn XP right now." };
// the single entry point the UI uses: ask the server, then show what it decided
async function earnXp(rule, ref, why) {
  const xpSession=XP_NOTICE.session,uid=SESSION?.uid,epoch=authEpoch;
  if(!XP.ok && startupXp) await startupXp;
  if(startupXpBaseline) await startupXpBaseline;
  if(!accountLive(uid,epoch)||XP_NOTICE.session!==xpSession)return false;
  if (!XP.ok) { say("XP isn't available right now."); return false; }
  try {
    const r = await rpc("award_xp", { p_rule: rule, p_ref: ref || null });
    if (XP_NOTICE.session !== xpSession) return false;
    if (r && r.awarded) {
      S.xp = r.total; XP.log.unshift({ at: new Date().toISOString(), label: r.label, xp: r.xp }); XP.log.length = Math.min(XP.log.length, 30); sayOk("+" + r.xp + " XP \u00b7 " + why);
      if (r.xp > 0) { XP_NOTICE.rankAttempt=r.total; void readXpNotices(true); }
      if (rule === "join_event" || r.xp > 0) await loadProgression(true,true);
      if (XP_NOTICE.session !== xpSession) return false;
      draw(); return true;
    }
    say(XP_REFUSED[r && r.reason] || "No XP awarded.");
  } catch (e) { if (XP_NOTICE.session === xpSession) say(e.message); }
  return false;
}
// One read-only receipt path for every positive award in the ledger.
const XP_NOTICE={session:0,uid:null,start:null,acked:new Set(),rows:[],showing:[],total:null,supported:null,task:null,controller:null,again:false,last:null,rankAttempt:null};
const xpDialog=document.getElementById('xp-notice');
const xpId=s=>typeof s==='string' && /^[1-9]\d{0,19}$/.test(s);
const xpMicros=s=>typeof s==='string' && /^\d{16,17}$/.test(s);
const xpMemoKey=uid=>'cruise-xp-notice-v1:'+uid;
function resetXpNotices() {
  const n=XP_NOTICE;
  n.controller?.abort(); if (xpDialog.open) xpDialog.close();
  Object.assign(n,{session:n.session+1,uid:null,start:null,acked:new Set(),rows:[],showing:[],total:null,supported:null,task:null,controller:null,again:false,last:null,rankAttempt:null});
}
function xpNoticeSafe() {
  if (bootRevealPending || !SESSION || !profileReady || document.hidden || CRUISE.active || DRIVE || (DEST && !ARRIVED) || cur.v==='view-minimap' || cur.tab==='view-minimap') return false;
  if (document.activeElement?.matches('input:not([type=button]), textarea, select, [contenteditable=true]')) return false;
  return !['auth','cam','pview','cropview','csheet','zone-setup'].some(id => {
    const e=document.getElementById(id); return !!e && !e.hidden && !!e.getClientRects().length;
  });
}
function saveXpNoticeMemo() {
  const n=XP_NOTICE;
  if (!n.uid || !n.start) return;
  try { localStorage.setItem(xpMemoKey(n.uid),JSON.stringify({start:n.start,acked:[...n.acked].slice(-350)})); } catch (e) {}
}
function receiveXpNotices(data) {
  const n=XP_NOTICE;
  if (!data || !xpMicros(data.as_of_us) || !Array.isArray(data.rows) || !Number.isSafeInteger(data.total)) return false;
  if (!n.start) {
    let saved; try { saved=JSON.parse(localStorage.getItem(xpMemoKey(n.uid))||'null'); } catch (e) {}
    n.start=xpMicros(saved?.start) && BigInt(saved.start)<=BigInt(data.as_of_us) ? saved.start : data.as_of_us;
    n.acked=new Set(Array.isArray(saved?.acked) ? saved.acked.filter(xpId).slice(-350) : []);
    saveXpNoticeMemo();
  }
  const map=new Map();
  for (const row of data.rows) if (xpId(row?.id) && Number.isSafeInteger(row.xp) && row.xp>0 && xpMicros(row.at_us) && BigInt(row.at_us)>BigInt(n.start)) map.set(row.id,row);
  n.rows=[...map.values()]; n.total=data.total; n.supported=true;
  if (n.showing.some(row=>!map.has(row.id))) { n.showing=[]; if (xpDialog.open) xpDialog.close(); }
  return true;
}
function readXpNotices(earned=false) {
  if (!SESSION || MOCK) return Promise.resolve();
  const n=XP_NOTICE;
  if (n.uid!==SESSION.uid) { if (n.uid) resetXpNotices(); n.uid=SESSION.uid; }
  if (n.task) { if (earned) n.again=true; return n.task; }
  if (!earned && n.last!==null && Date.now()-n.last<60000) return Promise.resolve();
  n.last=Date.now(); const uid=n.uid, gen=n.session;
  const controller=new AbortController(); n.controller=controller;
  const timeout=setTimeout(()=>controller.abort(),4000);
  const current=()=>n.session===gen && SESSION?.uid===uid;
  const task=api('POST','rpc/my_xp_notices',{},undefined,controller.signal).then(m=>{
    if (current()) { receiveXpNotices(m); syncXpNotice(); }
  }).catch(err=>{
    if (current() && n.supported===null && /could not find the function[^\n]*my_xp_notices/i.test(err.message||'')) n.supported=false;
  }).finally(()=>{
    clearTimeout(timeout);
    if (current() && n.task===task) { n.task=null; n.controller=null; if(n.again) { n.again=false; void readXpNotices(true); } }
  });
  n.task=task;
  return task;
}
function syncXpNotice() {
  const n=XP_NOTICE;
  if (!xpNoticeSafe()) {
    if (xpDialog.open) xpDialog.close();
    n.showing=[]; return;
  }
  if (!xpDialog.open) {
    const rows=n.rows.filter(row=>!n.acked.has(row.id));
    if (!rows.length || !xpDialog.showModal) return;
    const one=rows.length===1 ? rows[0] : null;
    document.getElementById('xp-notice-title').textContent=one?.kind==='challenge' ? 'Challenge complete' : one?.kind==='achievement' ? 'Achievement unlocked' : 'XP earned';
    document.getElementById('xp-notice-award').textContent='+ '+n0(rows.reduce((xs,row)=>xs+row.xp,0))+' XP';
    const label=document.getElementById('xp-notice-label');
    label.textContent=one ? (typeof one.label==='string' ? one.label.slice(0,120) : '') : `${rows.length} XP awards`;
    label.hidden=!label.textContent || ['Challenge complete','Achievement unlocked','XP earned'].includes(label.textContent);
    n.showing=rows;
  }
  const rank=PROG.ok && PROG.xp===n.total ? PROG.rank : null;
  const pct=Number.isFinite(rank?.pct) && Number.isInteger(rank?.level) ? Math.max(0,Math.min(100,rank.pct)) : null;
  document.getElementById('xp-notice-rank').hidden=pct===null;
  if (pct!==null) {
    document.getElementById('xp-notice-bar').value=pct;
    document.getElementById('xp-notice-level').textContent='Level '+rank.level;
  }
  if (!xpDialog.open) xpDialog.showModal();
  if (pct===null && n.rankAttempt!==n.total) { n.rankAttempt=n.total; void loadProgression(false); }
}
function dismissXpNotice() {
  const n=XP_NOTICE;
  n.showing.forEach(row=>n.acked.add(row.id));
  n.acked=new Set([...n.acked].slice(-350)); n.showing=[]; saveXpNoticeMemo();
  if (xpDialog.open) xpDialog.close();
  queueMicrotask(syncXpNotice);
}
document.getElementById('xp-notice-done').addEventListener('click', dismissXpNotice);
xpDialog.addEventListener('cancel', e=>{ e.preventDefault(); dismissXpNotice(); });
function xpNoticeReturned() { syncXpNotice(); if (xpNoticeSafe()) void readXpNotices(); }
document.addEventListener('visibilitychange', xpNoticeReturned);
window.addEventListener('pageshow', xpNoticeReturned);
window.addEventListener('pagehide', ()=>{ if (xpDialog.open) xpDialog.close(); XP_NOTICE.showing=[]; });
document.addEventListener('focusout', e=>{ if (e.target.matches('input, textarea, select, [contenteditable=true]')) queueMicrotask(syncXpNotice); });

// ---- leaderboards (read side) ----
function boardsLinkHtml() {
  void refreshBoards();
  if(XP.boardsState!=='ready') return boardsStateHtml();
  if (!XP.boards.length) return "";   // master switch off (or none visible): nothing shows
  return `<button class="cr-card cr-hostlink" id="boards-row" ${act("sub", "boards")}><div><p class="cr-card-title">Leaderboards</p><p class="cr-small">${XP.boards.map(b => esc(b.name)).join(" \u00b7 ")}</p></div><span class="cr-chev">\u203a</span></button>`;
}
async function openBoard(id) {
  XP.board = id; XP.rows = null; draw();
  try { XP.rows = (await rpc("board_rows", { p_board: id })) || []; } catch (e) { XP.rows = []; }
  if (cur.sub === "boards") draw();
}
function boardsStateHtml(){return `<p class="cr-small" role="status">${XP.boardsState==='failed'?'Leaderboards unavailable.':'Loading leaderboards…'}</p>${XP.boardsState==='failed'?'<button class="cr-btn cr-btn-sm" data-act="retryboards">Retry</button>':''}`;}
function boardsScreenHtml() {
  if(XP.boardsState!=='ready')return `${subHead("Back")}${title("Leaderboards")}${boardsStateHtml()}`;
  if (!XP.boards.length) return `${subHead("Back")}${title("Leaderboards")}<p class="cr-note">No leaderboards right now.</p>`;
  if (!XP.board || !XP.boards.some(b => b.id === XP.board)) setTimeout(() => openBoard(XP.boards[0].id), 0);
  const cur_ = XP.boards.find(b => b.id === XP.board) || XP.boards[0], rows = XP.rows;
  return `${subHead("Back")}${title("Leaderboards")}
  <div class="cr-pills" role="tablist">${XP.boards.map(b => `<button class="cr-pill" role="tab" aria-pressed="${b.id === cur_.id}" ${act("boardpick", b.id)}>${esc(b.name)}</button>`).join("")}</div>
  <p class="cr-small">${esc(cur_.metric)} \u00b7 ${({ day: "resets every day", week: "resets Monday 12am", month: "resets on the 1st", all: "never resets" })[cur_.period] || ""} (Brisbane time)</p>
  ${rows == null ? '<p class="cr-small">Loading\u2026</p>' : rows.length ? rows.map(r => `<div class="cr-card cr-board-row" data-me="${!!r.me}"><span class="cr-board-rank">${r.rank}</span><span class="cr-card-title" style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis">${r.me ? esc(r.handle) : unName(r.handle)}${r.me ? " (you)" : ""}</span><span class="cr-chip cr-xptext">${Number(r.xp).toLocaleString("en-AU")} XP</span></div>`).join("") : '<p class="cr-note">Nobody on this board yet.</p>'}`;
}
function xpLogHtml() {
  if(XP.state!=='ready')return `<h2 class="cr-h2">Recent XP</h2><p class="cr-small" role="status">${XP.state==='failed'?'Recent XP unavailable.':'Loading recent XP…'}</p>`;
  return `<h2 class="cr-h2">Recent XP</h2>${XP.log.length ? XP.log.slice(0, 10).map(x => `<p class="cr-build-line"><span>${esc(x.label)}</span><b class="cr-xptext">+${x.xp} XP</b></p>`).join("") : '<p class="cr-note">Nothing yet. Join an event, post a meet or find a spot to earn XP.</p>'}`;
}

// ---- mock backend for the XP functions (only with ?mock=1), so the whole flow can be tested without a server ----
const MOCK_XP = (() => {
  const day = 86400000, now = Date.now(), ago = ms => new Date(now - ms).toISOString();
  return {
    rules: [
      { key: "join_event", label: "Joined an event", xp: 150, enabled: true, daily_cap: 10, cooldown_s: 0, burst_n: 10, sort: 1 },
      { key: "weekly_challenge", label: "Weekly challenge done", xp: 750, enabled: true, daily_cap: 1, cooldown_s: 0, burst_n: 10, sort: 2 },
      { key: "new_spot", label: "Found a new spot", xp: 100, enabled: true, daily_cap: 10, cooldown_s: 0, burst_n: 3, sort: 3 },
      { key: "meet_posted", label: "Posted a meet", xp: 100, enabled: true, daily_cap: 5, cooldown_s: 0, burst_n: 10, sort: 4 }],
    levels: [{ level: 1, name: "Rookie", at: 0, perk: "Join meets, basic profile" }, { level: 2, name: "Street", at: 2000, perk: "Your car shows on the map, custom plate tag" }, { level: 3, name: "Enthusiast", at: 6000, perk: "Early meet alerts, profile badge" }, { level: 4, name: "Veteran", at: 15000, perk: "Host a convoy, partner discounts unlock" }, { level: 5, name: "Elite", at: 30000, perk: "Elite badge, first dibs on new features" }],
    ledger: [{ id: 1, handle: "jess_barra", rule: "join_event", xp: 150, ref: "x", at: ago(2 * 3600000) }, { id: 2, handle: "jess_barra", rule: "weekly_challenge", xp: 750, ref: "y", at: ago(3600000) }, { id: 3, handle: "kai_gtr", rule: "join_event", xp: 150, ref: "z", at: ago(day * 3) }],
    chs: [
      { key: "daily_km", name: "Cruise 10 km", descr: "Log 10 km of cruising today.", pool: "daily", xp: 50, stat: "km_total", target: 10, active: true, sort: 1, starts_at: null, ends_at: null, started: 8, done: 5, done_30d: 12 },
      { key: "weekly_photos", name: "Share 3 photos", descr: "Add three car photos this week.", pool: "weekly", xp: 150, stat: "photos_total", target: 3, active: true, sort: 2, starts_at: null, ends_at: null, started: 4, done: 1, done_30d: 2 },
      { key: "monthly_meet", name: "Join 2 meets", descr: "Join two meets this month.", pool: "monthly", xp: 400, stat: "events_joined", target: 2, active: true, sort: 3, starts_at: new Date(now + 3 * day).toISOString(), ends_at: null, started: 0, done: 0, done_30d: 0 },
      { key: "old_daily", name: "Report a bump", descr: "Report one speed bump.", pool: "daily", xp: 30, stat: "bumps_reported", target: 1, active: false, sort: 4, starts_at: null, ends_at: null, started: 3, done: 3, done_30d: 1 }],
    achs: [
      { key: "first_cruise", name: "First cruise", descr: "Finish your first cruise.", category: "road", rarity: "common", xp: 100, stat: "cruises_total", target: 1, secret: false, active: true, sort: 1, icon: "flag", unlocked: 9 },
      { key: "photo_pro", name: "Photo pro", descr: "Upload 25 photos.", category: "garage", rarity: "rare", xp: 300, stat: "photos_total", target: 25, secret: false, active: true, sort: 2, icon: null, unlocked: 1 },
      { key: "night_owl", name: "Night owl", descr: "A hidden one.", category: "secret", rarity: "epic", xp: 500, stat: "km_total", target: 500, secret: true, active: false, sort: 3, icon: "star", unlocked: 0 }],
    seq: 10, flags: [{ id: 1, at: ago(600000), kind: "burst", detail: "3 awards in 60 seconds", rule_key: "new_spot", handle: "kai_gtr", resolved_at: null }],
    boards: [{ id: 1, name: "This week", rule_key: null, period: "week", top_n: 20, visible: true, sort: 1, since: null }, { id: 2, name: "All time", rule_key: null, period: "all", top_n: 20, visible: true, sort: 2, since: null }, { id: 3, name: "Spots", rule_key: "new_spot", period: "month", top_n: 10, visible: false, sort: 3, since: null }],
    events: [{ id: "ev_mock1", kind: "Meets", label: "Car meet", name: "Test Night Meet", raw_date: "Sat 19 Dec, 8:00 am to 10:00 am", starts_at: new Date(Date.now() - 86400000).toISOString(), ends_at: new Date(Date.now() - 82800000).toISOString(), going: 5, scene: "night", icon: "ppl", place: "South Bank, Brisbane", club: "", blurb: "Mock event.", xp: 250, lat: -27.4745, lon: 153.0178, published: true, created_at: new Date().toISOString() }, { id: "ev_mock2", kind: "Drives", label: "Sunday drive", name: "Draft Sunday Run", raw_date: "Sun 20 Dec, 7:00 am", starts_at: new Date(Date.now() + 172800000).toISOString(), ends_at: new Date(Date.now() + 183600000).toISOString(), host_handle: "olly", going: 0, scene: "sunset", icon: "mtn", place: "Mt Glorious", club: "", blurb: "", xp: 250, lat: null, lon: null, published: false, created_at: new Date().toISOString() }],
    featured: null,
    master: true, calls: []
  };
})();
function mockXp(path, body) {
  const M = MOCK_XP, adm = QS0.get("admin") === "1", ok = v => Promise.resolve(v), no = m => Promise.reject(new Error(m));
  const live = M.ledger.filter(l => !l.void_at), me = "olly", sum = h => live.filter(l => l.handle === h).reduce((a, l) => a + l.xp, 0);
  const n = path.replace("rpc/", ""); if (path.indexOf("rpc/") !== 0) return null;
  M.calls.push(n);
  if (n === "award_xp") {
    const r = M.rules.find(x => x.key === body.p_rule); if (!r || !r.enabled) return ok({ awarded: false, reason: "no_rule" });
    const mine = live.filter(l => l.handle === me && l.rule === r.key);
    if (body.p_ref && mine.some(l => l.ref === body.p_ref)) return ok({ awarded: false, reason: "already" });
    if (r.cooldown_s && mine.some(l => Date.now() - new Date(l.at) < r.cooldown_s * 1000)) return ok({ awarded: false, reason: "cooldown" });
    const today = mine.filter(l => Date.now() - new Date(l.at) < 86400000).length;
    if (r.daily_cap && today >= r.daily_cap) { if (!M.flags.some(f => f.handle === me && f.kind === "cap_hit" && !f.resolved_at)) M.flags.unshift({ id: ++M.seq, at: new Date().toISOString(), kind: "cap_hit", detail: "kept earning after the daily cap of " + r.daily_cap, rule_key: r.key, handle: me, resolved_at: null }); return ok({ awarded: false, reason: "daily_cap" }); }
    M.ledger.push({ id: ++M.seq, handle: me, rule: r.key, xp: r.xp, ref: body.p_ref || null, at: new Date().toISOString() });
    return ok({ awarded: true, xp: r.xp, label: r.label, total: sum(me) + r.xp });
  }
  if (n === "my_xp") return ok({ total: sum(me), levels: M.levels, log: live.filter(l => l.handle === me).slice(-30).reverse().map(l => ({ at: l.at, label: M.rules.find(r => r.key === l.rule).label, xp: l.xp })) });
  if (n === "list_boards") return ok(M.master ? M.boards.filter(b => b.visible).map(b => ({ id: b.id, name: b.name, period: b.period, metric: (M.rules.find(r => r.key === b.rule_key) || { label: "All XP" }).label })) : []);
  if (n === "board_rows") {
    const b = M.boards.find(x => x.id === body.p_board); if (!b || (!adm && (!b.visible || !M.master))) return ok([]);
    const t = {}; live.filter(l => (!b.rule_key || l.rule === b.rule_key) && (!b.since || new Date(l.at) >= new Date(b.since))).forEach(l => { t[l.handle] = (t[l.handle] || 0) + l.xp; });
    const rows = Object.entries(t).sort((a, c) => c[1] - a[1]).map((e, i) => ({ rank: i + 1, handle: e[0], xp: e[1], me: e[0] === me }));
    return ok(rows);
  }
  if (n.indexOf("admin_") !== 0) return null;
  if (!adm) return no("not_admin");
  if (n === "admin_xp_overview") return ok({ total_xp: live.reduce((a, l) => a + l.xp, 0), earners: new Set(live.map(l => l.handle)).size, awards_24h: live.filter(l => Date.now() - new Date(l.at) < 86400000).length, xp_7d: live.filter(l => Date.now() - new Date(l.at) < 604800000).reduce((a, l) => a + l.xp, 0), open_flags: M.flags.filter(f => !f.resolved_at).length, boards_visible: M.master });
  if (n === "admin_clubs") return ok(MOCK_CLUBS.clubs.map(c => ({ id: c.id, name: c.name, style: c.style, location: c.location, visibility: c.visibility, listing: c.listing, nights: c.nights, owner: c.owner,
    members: MOCK_CLUBS.members.filter(m => m[0] === c.id && m[3] === "active").length, pending: MOCK_CLUBS.members.filter(m => m[0] === c.id && m[3] === "pending").length })));
  if (n === "admin_club_members") return ok(MOCK_CLUBS.members.filter(m => m[0] === body.p_club).map(m => ({ handle: m[1], role: m[2], status: m[3] })));
  if (n === "admin_set_club_listing") { const c = MOCK_CLUBS.clubs.find(x => x.id === body.p_club); if (!c) return no("not_found"); if (body.p_listing !== "listed" && body.p_listing !== "hidden") return no("bad_listing"); c.listing = body.p_listing; return ok(null); }
  if (n === "admin_partners") return ok((M.partners = M.partners || []).slice().reverse());
  if (n === "admin_save_partner") { M.partners = M.partners || []; const b = body; if (!b.p_name || b.p_name.length < 2) return no("bad_name"); if (!b.p_offer) return no("bad_offer");
    if (b.p_url && !/^https?:\/\/\S{3,300}$/.test(b.p_url)) return no("bad_url");
    if (b.p_id) { const r = M.partners.find(x => x.id === b.p_id); if (!r) return no("not_found"); Object.assign(r, { name: b.p_name, category: b.p_category, offer: b.p_offer, descr: b.p_descr, min_tier: b.p_min_tier, url: b.p_url, active: b.p_active }); }
    else M.partners.push({ id: "pt" + (M.partners.length + 1), name: b.p_name, category: b.p_category, offer: b.p_offer, descr: b.p_descr, min_tier: b.p_min_tier, url: b.p_url, active: b.p_active }); return ok(null); }
  if (n === "admin_delete_partner") { M.partners = (M.partners || []).filter(x => x.id !== body.p_id); return ok(null); }
  if (n === "admin_map_overview") return ok({ regions: 0, segments: 0, eligible_segments: 0, discovered: 0, discoverers: 0, car_discovered: 0, bumps_total: 37838, bumps_confirmed: 37837, bumps_pending: 1,
    eligibility: [{ highway: "primary", eligible: true, connector_only: false }, { highway: "residential", eligible: true, connector_only: false }, { highway: "service", eligible: false, connector_only: true }, { highway: "footway", eligible: false, connector_only: false }], excluded: ["private", "no"],
    places: [{ kind: "spot", name: "Sample spot", is_public: true }] });
  if (n === "admin_vehicles") return ok({ total: 3, public: 2, owners: 2, with_photo: 1, makes: [{ make: "Nissan", n: 2 }, { make: "Toyota", n: 1 }],
    cars: [{ id: "c1", make: "Nissan", model: "Silvia S15", year: 2001, colour: "White", is_public: true, owner: "olly", photos: 2 }, { id: "c2", make: "Toyota", model: "86", year: 2018, colour: "", is_public: false, owner: "kai_gtr", photos: 0 }, { id: "c3", make: "Nissan", model: "180SX", year: 1996, colour: "Black", is_public: true, owner: "kai_gtr", photos: 0 }] });
  if (n === "admin_app_settings") { M.beta = M.beta || { enabled: true, cap: 30 }; return ok({ beta_enabled: M.beta.enabled, beta_cap: M.beta.cap, users: 11, boards_visible: "true" }); }
  if (n === "admin_save_beta") { const b = body; if (b.p_cap == null || b.p_cap < 11 || b.p_cap > 500) return no("bad_cap"); if (b.p_code && (b.p_code.length < 4 || b.p_code.length > 30)) return no("bad_code"); M.beta = { enabled: b.p_enabled, cap: b.p_cap }; return ok(null); }
  if (n === "admin_featured") return ok({ ids: M.featured });
  if (n === "admin_save_featured") { const a = body.p_ids || []; if (!a.length || a.length > 5) return no("bad_count"); if (new Set(a).size !== a.length) return no("bad_dupe"); M.featured = a.slice(); return ok(null); }
  if (n === "admin_reset_featured") { M.featured = null; return ok(null); }
  if (n === "admin_events") return ok(M.events.map(r => Object.assign({}, r)));
  if (n === "admin_save_timed_event") { let r = body.p_id ? M.events.find(x => x.id === body.p_id) : null; if (body.p_id && !r) return no("not_found"); if (!r) { r = { id: "ev_m" + (++M.seq), created_at: new Date().toISOString() }; M.events.unshift(r); } Object.assign(r, { kind: body.p_kind, label: body.p_label, name: body.p_name, raw_date: body.p_date, going: body.p_going, scene: body.p_scene, icon: body.p_icon, place: body.p_place, club: body.p_club, blurb: body.p_blurb, xp: body.p_xp, lat: body.p_lat, lon: body.p_lon, published: !!body.p_published, starts_at: body.p_starts_at, ends_at: body.p_starts_at && !body.p_ends_at ? new Date(Date.parse(body.p_starts_at) + 10800000).toISOString() : body.p_ends_at, end_estimated: !!(body.p_starts_at && !body.p_ends_at), host_handle: body.p_event_host_handle || '' }); return ok(r.id); }
  if (n === "event_catalog_timed") return ok(M.events.filter(x => x.published).map(x => Object.assign({}, x)));
  if (n === "admin_save_event") { if (!body.p_name) return no("bad_name"); if (!body.p_place) return no("bad_place"); if ((body.p_lat == null) !== (body.p_lon == null)) return no("bad_pin"); let r = body.p_id ? M.events.find(x => x.id === body.p_id) : null; if (body.p_id && !r) return no("not_found"); if (!r) { r = { id: "ev_m" + (++M.seq), created_at: new Date().toISOString() }; M.events.unshift(r); } Object.assign(r, { kind: body.p_kind, label: body.p_label, name: body.p_name, raw_date: body.p_date, going: body.p_going, scene: body.p_scene, icon: body.p_icon, place: body.p_place, club: body.p_club, blurb: body.p_blurb, xp: body.p_xp, lat: body.p_lat, lon: body.p_lon, published: !!body.p_published }); return ok(r.id); }
  if (n === "admin_delete_event") { M.events = M.events.filter(x => x.id !== body.p_id); return ok(null); }
  if (n === "admin_rules") return ok(M.rules.map(r => Object.assign({}, r)));
  if (n === "admin_save_rule") { if (body.p_xp < 0) return no("xp must be 0 or more"); let r = M.rules.find(x => x.key === body.p_key); if (!r) { r = { key: body.p_key, sort: M.rules.length + 1 }; M.rules.push(r); } Object.assign(r, { label: body.p_label, xp: body.p_xp, enabled: body.p_enabled, daily_cap: body.p_daily_cap, cooldown_s: body.p_cooldown_s, burst_n: body.p_burst_n }); return ok(null); }
  if (n === "admin_challenges" || n === "admin_achievements") { const ch = n === "admin_challenges", rows = (ch ? M.chs : M.achs); return ok(Object.assign({ stats: ["km_total", "cruises_total", "photos_total", "events_joined", "bumps_reported"] }, ch ? {} : { users: 11 }, { rows: rows.map(r => Object.assign({}, r, ch ? { live: r.active && (!r.starts_at || new Date(r.starts_at) <= Date.now()) && (!r.ends_at || new Date(r.ends_at) > Date.now()) } : {})) })); }
  if (n === "admin_save_challenge" || n === "admin_save_achievement") { const ch = n === "admin_save_challenge", rows = (ch ? M.chs : M.achs); if (!/^[a-z0-9_]{3,40}$/.test(body.p_key)) return no("bad_key"); if (!body.p_name) return no("bad_name"); if (!(body.p_target > 0)) return no("bad_target"); if (body.p_starts && body.p_ends && body.p_ends <= body.p_starts) return no("bad_window"); let r = rows.find(x => x.key === body.p_key); if (!r) { r = ch ? { key: body.p_key, started: 0, done: 0, done_30d: 0 } : { key: body.p_key, unlocked: 0 }; rows.push(r); } Object.assign(r, ch ? { name: body.p_name, descr: body.p_descr, pool: body.p_pool, xp: body.p_xp, stat: body.p_stat, target: body.p_target, active: body.p_active, starts_at: body.p_starts, ends_at: body.p_ends } : { name: body.p_name, descr: body.p_descr, category: body.p_category, rarity: body.p_rarity, xp: body.p_xp, stat: body.p_stat, target: body.p_target, secret: body.p_secret, active: body.p_active, icon: body.p_icon || null }); return ok(null); }
  if (n === "admin_set_challenge_active" || n === "admin_set_achievement_active") { const r = (n.indexOf("challenge") > 0 ? M.chs : M.achs).find(x => x.key === body.p_key); if (!r) return no("not_found"); r.active = body.p_active; return ok(null); }
  if (n === "admin_levels") return ok(M.levels.map(l => Object.assign({}, l)));
  if (n === "admin_save_levels") { if (!body.p_levels || body.p_levels.length !== 5) return no("need_5_levels"); let prev = -1; for (const l of body.p_levels) { if (l.at <= prev) return no("thresholds_must_rise"); prev = l.at; } M.levels = body.p_levels.map(l => Object.assign({ perk: "" }, l)); return ok(null); }
  if (n === "admin_boards") return ok({ master: M.master, boards: M.boards.map(b => Object.assign({}, b)) });
  if (n === "admin_set_boards_master") { M.master = !!body.p_visible; return ok(null); }
  if (n === "admin_save_board") { let b = M.boards.find(x => x.id === body.p_id); if (!b) { b = { id: ++M.seq, since: null }; M.boards.push(b); } Object.assign(b, { name: body.p_name, rule_key: body.p_rule_key || null, period: body.p_period, top_n: body.p_top_n, visible: body.p_visible, sort: body.p_sort == null ? M.boards.length : body.p_sort }); return ok(b.id); }
  if (n === "admin_delete_board") { M.boards = M.boards.filter(b => b.id !== body.p_id); return ok(null); }
  if (n === "admin_reset_board") { M.boards.find(b => b.id === body.p_id).since = new Date().toISOString(); return ok(null); }
  if (n === "admin_user_log") { const rows = M.ledger.filter(l => l.handle === body.p_handle).slice().reverse().map(l => ({ id: l.id, at: l.at, label: M.rules.find(r => r.key === l.rule).label, xp: l.xp, ref: l.ref, void_at: l.void_at || null, void_reason: l.void_reason || null })); return ok({ total: sum(body.p_handle), rows }); }
  if (n === "admin_void_entry") { const l = M.ledger.find(x => x.id === body.p_id); if (l && !l.void_at) { l.void_at = new Date().toISOString(); l.void_reason = body.p_reason || "admin"; } return ok(null); }
  if (n === "admin_reset_user") { let c = 0; M.ledger.forEach(l => { if (l.handle === body.p_handle && !l.void_at) { l.void_at = new Date().toISOString(); l.void_reason = body.p_reason || "reset"; c++; } }); return ok(c); }
  if (n === "admin_reset_all") { if (body.p_confirm !== "RESET ALL") return no("confirm_required"); let c = 0; M.ledger.forEach(l => { if (!l.void_at) { l.void_at = new Date().toISOString(); l.void_reason = body.p_reason || "reset all"; c++; } }); return ok(c); }
  if (n === "admin_flags") return ok(M.flags.filter(f => body.p_include_resolved || !f.resolved_at).map(f => Object.assign({}, f)));
  if (n === "admin_resolve_flag") { const f = M.flags.find(x => x.id === body.p_id); if (f) f.resolved_at = new Date().toISOString(); return ok(null); }
  if (n === "admin_activity") return ok([{ id: 3, action: "admin_save_rule", detail: { p_key: "photo" }, at: new Date().toISOString(), handle: "OLLY KNT" }, { id: 2, action: "admin_bump_set", detail: { p_id: 41, p_status: "confirmed" }, at: new Date(Date.now() - 3600000).toISOString(), handle: "OLLY KNT" }, { id: 1, action: "admin_set_boards_master", detail: { p_visible: true }, at: new Date(Date.now() - 7200000).toISOString(), handle: "OLLY KNT" }]);
  return null;
}

// ---- Progression (v0.9.9.2): 6 ranks with levels inside, 109 achievements, rotating challenges. ----
// Everything is earned and judged by the server engine (migration N): the app only reads
// my_progression() and shows what it says. Achievements/challenges whose feature is not built
// stay hidden ("coming soon") because the server never returns them as active.
const PROG = { ok: false, at: 0, tried: 0, rank: null, levels: [], achievements: [], challenges: [], stats: {}, unlocked: 0, activeTotal: 0, queue: [], seen: {} };
const PROG_CATS = [
  ["driving", "Driving"], ["road", "Road discovery"], ["group", "Group cruising"], ["leadership", "Leadership"],
  ["garage", "Garage and vehicles"], ["events", "Events"], ["clubs", "Clubs"], ["community", "Community"], ["secret", "Secret"]
];
const PROG_RARITY = { common: "#8b98a5", uncommon: "#5fd68a", rare: "#45c8ff", epic: "#c084fc", legendary: "#f5c542", mythic: "#ff6b6b" };
// v0.9.25.3: last known progression (rank, challenges, XP, admin flag) is kept on the phone and loaded BEFORE the first draw, so Home opens already complete instead of
// showing Rookie and no challenge for a few seconds and then jumping. The server answer still replaces it as soon as it arrives.
const PROG_CK = "cruise-prog-v2";
function progCacheSave(p) { try { localStorage.setItem(PROG_CK, JSON.stringify({ uid: SESSION && SESSION.uid, xp: PROG.xp, p: { rank: p.rank || null, levels: p.levels || [], achievements: p.achievements || [], challenges: p.challenges || [], stats: p.stats || {}, unlocked: p.unlocked || 0, active_total: p.active_total || 0 } })); } catch (e) {} }
function progHydrate() {
  try {
    if (!SESSION || MOCK) return;
    const c = JSON.parse(localStorage.getItem(PROG_CK) || "null");
    if (!c || !c.uid || c.uid !== SESSION.uid || !c.p) return;
    PROG.ok = true; PROG.tried = Date.now(); PROG.at = 0; PROG.rank = c.p.rank; PROG.levels = c.p.levels; PROG.achievements = c.p.achievements; PROG.challenges = c.p.challenges;
    PROG.stats = c.p.stats; PROG.unlocked = c.p.unlocked; PROG.activeTotal = c.p.active_total; S.xp = Number(c.xp) || 0; PROG.xp = S.xp; PROG.uid = SESSION.uid;
    applyRanks();
  } catch (e) {}
}
let progressFlight=null;
function loadProgression(silent=false,afterInFlight=false){
  const uid=SESSION?.uid,epoch=authEpoch;
  if(!uid || !profileReady)return Promise.resolve();
  if(progressFlight?.uid===uid&&progressFlight.epoch===epoch){
    const f=progressFlight;
    if(!silent)f.paint=true;
    if(afterInFlight&&f.sent){if(!f.trailing)f.trailing=f.task.then(()=>accountLive(uid,epoch)?loadProgression(silent):undefined);return f.trailing;}
    return f.task;
  }
  const f={uid,epoch,paint:!silent,sent:false,task:null,trailing:null};
  const task=Promise.resolve().then(async()=>{
    if(startupXpBaseline)await startupXpBaseline;
    if(accountLive(uid,epoch)){f.sent=true;await fetchProgression(uid,epoch);}
  }).finally(()=>{
    if(progressFlight===f)progressFlight=null;
    if(f.paint&&accountLive(uid,epoch)&&(!cur.sub&&['view-home','view-events','view-profile'].includes(cur.v)||['rewards','license','achievements','achcat','achievement'].includes(cur.sub)))draw();
  });
  f.task=task;progressFlight=f;return task;
}
async function fetchProgression(uid,epoch) {
  PROG.tried = Date.now();   // counted whether it works or not: a failing server retries once a minute, never in a loop
  try {
    const p = await optionalRpc("my_progression");
    if (!accountLive(uid,epoch)) return;
    if (!p?.rank || typeof p.xp !== 'number' || !Number.isFinite(p.xp)) throw new Error('Invalid progression');
    PROG.uid = uid; PROG.xp = p.xp; PROG.failed = false;
    PROG.ok = true; PROG.at = Date.now();
    PROG.rank = p.rank || null; PROG.levels = p.levels || [];
    PROG.achievements = p.achievements || []; PROG.challenges = p.challenges || [];
    PROG.stats = p.stats || {}; PROG.unlocked = p.unlocked || 0; PROG.activeTotal = p.active_total || 0;
    S.xp = Number(p.xp) || 0;
    applyRanks();
    progCacheSave(p);
    const fresh = (p.new || []).filter(x => !PROG.seen[x.kind + ":" + x.key]);
    fresh.forEach(x => { PROG.seen[x.kind + ":" + x.key] = 1; });
    const toastOnly=XP_NOTICE.supported === false ? fresh : fresh.filter(u => !(u.xp > 0));
    if (toastOnly.length) queueUnlocks(toastOnly);
    if (p.new_xp > 0) void readXpNotices(true);
  } catch (e) { if (!accountLive(uid,epoch)) return; PROG.ok = false; PROG.failed = true; }
  syncXpNotice();
}
// throttled refresh for pages that show live progress (once a minute at most, failures included)
function progRefresh() { if (!profileReady || progressFlight || Date.now()-PROG.tried < 60000) return; loadProgression(); }
function applyRanks() {
  if (!PROG.levels.length) return;
  const t = PROG.levels.map(l => ({ name: l.name, at: l.at, perk: l.perk || "" }));
  t.push({ name: "Legend", at: Infinity, perk: "Monthly top 1%: best deals, free merch drops, featured car" });
  TIERS.length = 0; t.forEach(x => TIERS.push(x));
  if (!applyRanks.remapped) { applyRanks.remapped = true; REWARDS.forEach(r => { if (r[1] === 5) r[1] = 6; }); }   // Legend rewards move from rung 5 to rung 6
}
// rank + level shown everywhere (Home card, Profile, Rewards). Server rank wins; local estimate only until the first load.
level = function () {
  if (PROG.ok && PROG.rank) {
    const r = PROG.rank;
    const line = n0(PROG.xp) + " XP · level " + r.level;
    let next;
    if (r.legend) next = "Legend: top 1% this month";
    else if (r.next_at != null) next = n0(Math.max(0, r.next_at - PROG.xp)) + " XP to " + r.next_name;
    else next = r.base_name === "Elite" ? "Monthly top 1% reaches Legend" : "";
    return { n: r.rank, name: r.name, pct: r.legend ? 100 : r.pct, line: line, next: next, lvl: r.level };
  }
  let i = 0; TIERS.forEach((t, k) => { if (isFinite(t.at) && S.xp >= t.at) i = k; });
  const c = TIERS[i], x = TIERS[i + 1];
  if (!x || !isFinite(x.at)) return { n: i + 1, name: c.name, pct: 100, line: n0(S.xp) + " XP", next: "Monthly top 1% reaches Legend" };
  return { n: i + 1, name: c.name, pct: Math.round((S.xp - c.at) / (x.at - c.at) * 100), line: n0(S.xp) + " / " + n0(x.at) + " XP", next: n0(x.at - S.xp) + " XP to " + x.name };
};
// unlock notifications: new events, not confirmations, so they show - but never over the drive. They queue while cruising.
function queueUnlocks(list) {
  PROG.queue = PROG.queue.concat(list);
  flushUnlocks();
}
function flushUnlocks() {
  if (typeof CRUISE !== "undefined" && CRUISE.active) return;   // eyes on the road; they pop when the cruise ends
  while (PROG.queue.length) {
    const u = PROG.queue.shift();
    say((u.kind === "challenge" ? "Challenge done: " : "Achievement unlocked: ") + u.name + " · +" + u.xp + " XP");
    if (PROG.queue.length) break;   // one toast at a time; the rest show on the next draw
  }
  if (PROG.queue.length) setTimeout(flushUnlocks, 2600);
}
// challenges: real rotated picks with live progress. They complete by driving, never by tapping.
const openChallenges = () => PROG.challenges.filter(c => !c.done);   // daily / weekly / monthly picks still in play
const CH_TICK = '<svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true"><path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const challengeBar = c => `${xpBar(Math.min(100, (c.target ? c.progress / c.target * 100 : 0)), true)}<div class="cr-row-between"><p class="cr-small">${achProg(c, c.progress)}</p>${c.done ? '<span class="cr-chdone-chip">'+CH_TICK+' Completed</span>' : ""}</div>`;
const challengeContentHtml = c => `<div class="cr-trophy">${ic("trophy", "")}</div>
      <div style="flex:1;min-width:0;">
        <div class="cr-row-between"><p class="cr-card-title">${c.pool.charAt(0).toUpperCase() + c.pool.slice(1)} challenge</p><span class="cr-reward cr-xptext">+${c.xp} XP</span></div>
        <p class="cr-small cr-chaldesc">${c.name}: ${c.descr}</p>
        ${challengeBar(c)}
      </div>`;
const challengeCardHtml = c => `<div class="cr-card cr-challenge"${c.pool !== 'daily' ? ' data-special="1"' : ''} ${act("evtab", "Challenges")} style="cursor:pointer">${challengeContentHtml(c)}</div>`;
// the Home challenge strip is a source for the one shared carousel (port.js carInit): same drag, snap, dots and auto-advance as the featured meets
(window.CAR_SOURCES = window.CAR_SOURCES || {}).challenges = { list: openChallenges, frameOpen: () => `<div class="cr-card cr-challenge cr-car-frame" data-special="1" ${act("evtab", "Challenges")} style="cursor:pointer">`, slide: (i) => { const l = openChallenges(); return `<div class="cr-slide"><div class="cr-chcont cr-challenge">${challengeContentHtml(l[(i + l.length) % l.length])}</div></div>`; } };
challengeCard = function (home) {
  progRefresh();
  if (!PROG.ok) return home && SESSION && !PROG.failed ? '<div class="cr-card cr-challenge cr-challenge-sk" aria-hidden="true"><div class="cr-trophy"></div><div style="flex:1;min-width:0;"><div class="cr-row-between"><p class="cr-card-title">&nbsp;</p></div><p class="cr-small">&nbsp;</p>' + xpBar(0, true) + '<div class="cr-row-between"><p class="cr-small">&nbsp;</p></div></div></div>' : "";
  if (home) {
    const nextUp = PROG.challenges.find(c => !c.done);
    if (!nextUp) return `<div class="cr-card cr-challenge"><div class="cr-trophy">${ic("trophy", "")}</div><div style="flex:1;min-width:0;"><div class="cr-row-between"><p class="cr-card-title">Challenges</p></div><p class="cr-small">All of today's challenges are done. New ones land at midnight.</p></div></div>`;
    return openChallenges().length > 1 ? carouselHtml("challenges", true) : challengeCardHtml(nextUp);   // note 17: several active challenges cycle in the shared carousel
  }
  const resets = { daily: "New ones at midnight", weekly: "Resets Monday midnight", monthly: "Resets on the 1st" };
  return ["daily", "weekly", "monthly"].map(pool => {
    const list = PROG.challenges.filter(c => c.pool === pool);
    if (!list.length) return "";
    return `<h2 class="cr-h2">${pool.charAt(0).toUpperCase() + pool.slice(1)} challenges</h2><p class="cr-small" style="margin-top:-6px">${resets[pool]} (Brisbane time).</p>`
      + list.map(c => `<div class="cr-card"${c.done ? ' data-done="1"' : ' data-active="1"'}><div class="cr-row-between"><p class="cr-card-title">${c.done ? '<span class="cr-chtick">' + CH_TICK + '</span>' : ""}${c.name}</p><span class="cr-reward cr-xptext">${c.done ? "+" + c.xp + " XP earned" : "+" + c.xp + " XP"}</span></div><p class="cr-small cr-chaldesc">${c.descr}</p>${challengeBar(c)}</div>`).join("");
  }).join("") + `<p class="cr-note">Challenges complete themselves as you cruise. Nothing to tap, nothing to claim.</p>`;
};
// the real Achievements page: every active achievement with live progress, grouped by category.
// Categories whose features are not built yet show one Coming soon card; secrets stay ??? until unlocked.
// ONE formatter for every achievement progress number: distance stats show km to the nearest 100 m (31.7), everything else whole numbers.
// Server values are raw floats (31.7120163243225), so nothing in Achievements prints a progress number except through this.
const achIsKm = a => !!a && (/(^|_)km($|_)/.test(a.stat || "") || (!a.stat && /\bkm\b|kilomet/i.test(a.descr || "")));   // challenges may not carry a stat: fall back to the wording
function achFmt(a, v) {
  v = Number(v) || 0;
  if (achIsKm(a)) return (Math.round(v * 10) / 10).toLocaleString("en-AU", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  return Math.round(v).toLocaleString("en-AU");
}
const achProg = (a, v) => achFmt(a, v) + " / " + achFmt(a, a.target).replace(/\.0$/, "") + (achIsKm(a) ? " km" : "");
vAchievements = function (catKey) {
  progRefresh(); discRefresh();
  if (!PROG.ok) return `${subHead("Back")}${title("Achievements")}${discSectionHtml()}<p class="cr-note">Achievements load once you're signed in and the progression update is on the server.</p>`;
  // v0.9.16.0: Olly's Achievements layout. Same data as before (my_progression), new presentation.
  const A = PROG.achievements, total = A.length, done = A.filter(a => a.unlocked_at).length, pct = total ? Math.round(done / total * 100) : 0;
  const filt = catKey && (catKey === "all" || PROG_CATS.some(c => c[0] === catKey)) ? catKey : "all", isCat = !!catKey;   // v0.9.18.0: a tile opens its own page (sub "achcat")
  const catIc = {
    driving: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.2"/><path d="M3.5 10.5 9.8 11.6M20.5 10.5 14.2 11.6M12 14.2V21"/>',
    road: '<path d="M12 21s-6-5.3-6-10a6 6 0 0 1 12 0c0 4.7-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/>',
    group: '<path d="M2.5 16l1.3-4.2A2 2 0 0 1 5.7 10.5h6.6a2 2 0 0 1 1.9 1.3L15.5 16M2.5 16h13v2.5h-1.5M2.5 16v2.5H4"/><circle cx="5.6" cy="18.8" r="1.3"/><circle cx="12.4" cy="18.8" r="1.3"/><path d="M17 8.5h3a1.5 1.5 0 0 1 1.5 1.1L22 13"/>',
    leadership: '<path d="M5 21V3M5 4h12l-2.5 4L17 12H5"/>',
    garage: '<path d="M3 21V9l9-5 9 5v12M7 21v-7h10v7M7 17h10M7 19h10"/>',
    events: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    clubs: '<path d="M12 3l8 3v6c0 4.5-3.2 7.9-8 9-4.8-1.1-8-4.5-8-9V6l8-3z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
    community: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3 20c0-3.4 2.7-5.6 6-5.6s6 2.2 6 5.6"/><circle cx="17" cy="9.5" r="2.5"/><path d="M17 14.2c2.6 0 4.5 1.8 4.5 4.6"/>',
    secret: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z"/>' };
  const ic2 = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${catIc[k] || catIc.driving}</svg>`;
  const catN = k => A.filter(a => a.category === k);
  const ACH_TROPHY = '<svg viewBox="0 0 24 24"><path d="M8 4h8v5a4 4 0 0 1-8 0V4zM8 6H4.5v1.5A3 3 0 0 0 8 10.5M16 6h3.5v1.5A3 3 0 0 1 16 10.5M12 13v4M8.5 20h7M10 17h4"/></svg>';
  const row = a => {
    const un = !!a.unlocked_at, hide = a.secret && !un, p = Math.min(100, a.target ? a.progress / a.target * 100 : 0);
    return `<div class="ach-row" data-ach-key="${a.key}" data-unlocked="${un ? 1 : 0}"${un || hide ? "" : ` style="--g:${(p / 100).toFixed(3)}"`} title="${esc(PROG_RARITY[a.rarity] ? a.rarity : "")}">
      <span class="ach-ic">${ic2(a.category)}</span>
      <div class="ach-mid"><div class="ach-top"><b>${hide ? "???" : esc(a.name)}</b><span class="ach-xp">+${a.xp} XP</span></div>
        <p class="ach-d">${hide ? "A secret. Keep cruising." : esc(a.descr)}</p>
        <div class="ach-bar${un ? " done" : ""}"><i style="width:${un ? 100 : p}%"></i></div></div>
      <div class="ach-end">${un ? `<span class="ach-stamp" title="Unlocked">${ACH_TROPHY}</span>` : `<span class="ach-chk"></span><span class="ach-n">${hide ? "" : achProg(a, a.progress)}</span>`}</div>
    </div>`;
  };
  // milestone card: the biggest XP prize still to earn (in progress first), so it always shows something real
  const open = A.filter(a => !a.unlocked_at && !a.secret).sort((x, y) => (y.progress > 0) - (x.progress > 0) || y.xp - x.xp);
  const ms = open[0];
  const msHtml = ms ? `<div class="ach-ms"><svg class="ach-wreath" viewBox="0 0 24 24"><path d="M8 4h8v5a4 4 0 0 1-8 0V4zM8 6H4.5v1.5A3 3 0 0 0 8 10.5M16 6h3.5v1.5A3 3 0 0 1 16 10.5M12 13v4M8.5 20h7M10 17h4"/></svg>
      <div class="ach-ms-b"><small>Milestone achievement</small><b>${esc(ms.name)}</b><p class="ach-d">${esc(ms.descr)}</p><div class="ach-bar ms"><i style="width:${Math.min(100, ms.target ? ms.progress / ms.target * 100 : 0)}%"></i></div></div>
      <span class="ach-xp ach-ms-xp">+${ms.xp} XP</span><span class="ach-n ach-ms-n">${achProg(ms, ms.progress)}</span></div>` : "";
  // in progress first (closest to done on top, hidden secrets last), completed after (newest unlock first); same order inside a category
  const pr = a => a.secret || !a.target ? -1 : Math.min(1, a.progress / a.target);
  const list = (filt === "all" ? A.slice() : catN(filt)).sort((x, y) => (!!x.unlocked_at - !!y.unlocked_at) || (x.unlocked_at ? String(y.unlocked_at).localeCompare(String(x.unlocked_at)) : pr(y) - pr(x)));
  const tile = (k, l, sub, d, n, icon) => `<button class="ach-cat" ${act("sub", "achcat", k)}><span class="ach-ic">${icon}</span><div><b>${l}</b><small>${sub}</small><div class="ach-bar"><i style="width:${n ? d / n * 100 : 0}%"></i></div></div><span class="ach-n">${d} / ${n}</span></button>`;
  const allTile = tile("all", "All", total + " Achievements", done, total, '<svg viewBox="0 0 24 24"><path d="M4 5h16M4 12h16M4 19h16"/></svg>');   // v0.9.25.1: ALL is the last tile (Olly), after Secret
  const cats = PROG_CATS.map(([k, l]) => { const c = catN(k), d = c.filter(a => a.unlocked_at).length;
    return tile(k, l, c.length ? c.length + " Achievements" : "Coming soon", d, c.length, ic2(k)); }).join("") + allTile;
  const curLabel = filt === "all" ? "All achievements" : (PROG_CATS.find(c => c[0] === filt) || ["", ""])[1];
  if (isCat) { const c = filt === "all" ? A : catN(filt), d = c.filter(a => a.unlocked_at).length;
    return `${subHead("Achievements")}${title(curLabel)}
  <div class="ach-prog"><svg viewBox="0 0 24 24" aria-hidden="true">${filt === "all" ? '<path d="M4 5h16M4 12h16M4 19h16"/>' : catIc[filt]}</svg>
    <div class="ach-prog-b"><b>${curLabel}</b><small>${d} / ${c.length} Completed</small><div class="ach-bar"><i style="width:${c.length ? Math.round(d / c.length * 100) : 0}%"></i></div></div><span class="ach-pct">${c.length ? Math.round(d / c.length * 100) : 0}%</span></div>
  <div class="ach-list">${list.length ? list.map(row).join("") : `<div class="cr-card"><p class="cr-small">Coming soon. ${esc(curLabel)} achievements unlock here once that feature ships.</p></div>`}</div>
  <p class="cr-note">XP rewards exploring and showing up, never speed or dangerous driving.</p>`; }
  return `${subHead("Back")}${title("Achievements")}
  <div class="ach-prog"><svg viewBox="0 0 24 24" aria-hidden="true">${'<path d="M8 4h8v5a4 4 0 0 1-8 0V4zM8 6H4.5v1.5A3 3 0 0 0 8 10.5M16 6h3.5v1.5A3 3 0 0 1 16 10.5M12 13v4M8.5 20h7M10 17h4"/>'}</svg>
    <div class="ach-prog-b"><b>Achievement progress</b><small>${done} / ${total} Completed · ${n0(S.xp)} XP</small><div class="ach-bar"><i style="width:${pct}%"></i></div></div><span class="ach-pct">${pct}%</span></div>
  ${msHtml}
  <div class="ach-cats">${cats}</div>
  ${discSectionHtml()}
  <p class="cr-note">XP rewards exploring and showing up, never speed or dangerous driving.</p>`;
};
// Events > Challenges tab shows the real rotating challenges instead of the demo list
// v0.9.46.35 (Olly 9:57am): the feed states its size only once it is worth stating - at least 10 meets
// listed, otherwise nothing is shown at all. Count and sync date come from the same catalog the list uses.
function evFeedLine() {
  const now = Date.now();
  const n = evActive(now).filter(e => e.id !== 'home' && e.kind === 'Meets').length;
  if (n < 10) return "";
  const at = eventFeed.lastRead ? new Date(eventFeed.lastRead) : null;
  const when = at ? at.toLocaleDateString("en-AU", { day: "numeric", month: "short" }) : "";
  return `<p class="cr-small cr-feedline">${n} meets listed${when ? " \u00b7 synced " + when : ""}</p>`;
}
vEvents = function () {
  const t = S.evtab;
  const shown = eventListForTab(t);
  let h = `${title("Events")}${evTabsHtml(t)}${t === "Meets" ? evFeedLine() : ""}`;
  if (t === "Map") return h + evMapHtml();
  if (t === "Meets") h += featuredCarousel();
  if (t === "Challenges") return h + challengeCard(false);
  if (t === "Meets" || t === "Drives") h += shown.map(e => `<div class="cr-evrow${tc(e)}" ${act("sub", "event", e.id)}>${evArt(e, "cr-evrow-img")}<div class="cr-evrow-body"><span class="cr-evlabel">${ic(e.icon)} ${e.label}</span><p class="cr-evname">${e.name}</p><p class="cr-small">${e.date}</p><div class="cr-row-between"><p class="cr-small">${e.going + (S.joined[e.id] ? 1 : 0)} attending</p>${joinBtn(e, true)}</div></div></div>`).join("");
  return h + `<p class="cr-note">Real meets from public listings. Check the organiser's page before you go, details can change.</p>`;
};

// ---- mock backend for my_progression (only with ?mock=1) ----
const MOCK_PROG = (() => {
  const ach = (key, name, descr, category, rarity, xp, stat, target, extra) => Object.assign({ key, name, descr, category, rarity, xp, stat, target, secret: false, unlocked_at: null, detail: "" }, extra || {});
  return {
    stats: { km: 42.6, group_km: 12.3, sess_count: 7, cruise_secs: 5400, morning: 1, evening: 2, weekend: 2, sunday: 1, car_km_max: 30, car_sess_max: 5, cars_cruised: 2, cars: 2, cars_complete: 1, meets: 3, hosted: 0, cruises_joined: 3, largest_cruise: 4, cruises_led: 1, largest_led: 4, lead_routes: 1, unique_joiners: 3, unique_partners: 3, top_partner_cruises: 2, friend_cruises: 1, member_days: 5, beta_member: 1 },
    achievements: [
      ach("ignition", "Ignition", "Complete your first cruise", "driving", "common", 100, "sess_count", 1),
      ach("run_in", "Run In", "Cruise 100 km", "driving", "common", 100, "km", 100),
      ach("behind_the_wheel", "Behind the Wheel", "Cruise 500 km", "driving", "common", 100, "km", 500),
      ach("weekend_warrior", "Weekend Warrior", "Cruise on 10 separate weekends", "driving", "uncommon", 250, "weekend", 10),
      ach("better_together", "Better Together", "Join your first cruise", "group", "common", 100, "cruises_joined", 1),
      ach("rolling_deep", "Rolling Deep", "Participate in a five-car cruise", "group", "common", 100, "largest_cruise", 5),
      ach("familiar_faces", "Familiar Faces", "Cruise with the same person five times", "group", "uncommon", 250, "top_partner_cruises", 5),
      ach("side_by_side", "Side by Side", "Accumulate 500 group cruising kilometres", "group", "rare", 500, "group_km", 500),
      ach("lead_the_way", "Lead the Way", "Lead your first cruise", "leadership", "common", 100, "cruises_led", 1),
      ach("trusted_leader", "Trusted Leader", "Complete 10 lead routes", "leadership", "uncommon", 250, "lead_routes", 10),
      ach("the_beginning", "The Beginning", "Add your first vehicle", "garage", "common", 100, "cars", 1),
      ach("garage_built", "Garage Built", "Complete your first vehicle profile", "garage", "common", 100, "cars_complete", 1),
      ach("maiden_voyage", "Maiden Voyage", "Complete a vehicle's first cruise", "garage", "common", 100, "car_sess_max", 1),
      ach("getting_acquainted", "Getting Acquainted", "Cruise 100 km in one vehicle", "garage", "common", 100, "car_km_max", 100),
      ach("first_appearance", "First Appearance", "Attend your first meet", "events", "common", 100, "meets", 1),
      ach("making_an_appearance", "Making an Appearance", "Attend five meets", "events", "common", 100, "meets", 5),
      ach("first_host", "First Host", "Host your first verified meet", "events", "common", 100, "hosted", 1),
      ach("day_one", "Day One", "Participate in the original beta", "community", "legendary", 2500, "beta_member", 1),
      ach("og", "OG", "Reach one year of membership", "community", "epic", 1000, "member_days", 365),
      ach("the_reunion", "The Reunion", "???", "secret", "uncommon", 250, "secret_reunion", 1, { secret: true })
    ],
    challenges: [
      { key: "d_better_together", name: "Better Together", descr: "Participate in a cruise", pool: "daily", xp: 150, stat: "cruises_joined", target: 1 },
      { key: "d_behind_the_wheel", name: "Behind the Wheel", descr: "Complete a normal cruising session", pool: "daily", xp: 100, stat: "sess_count", target: 1 },
      { key: "d_meet_someone_new", name: "Meet Someone New", descr: "Cruise with a new participant", pool: "daily", xp: 150, stat: "unique_partners", target: 1 },
      { key: "w_the_weekend_crew", name: "The Weekend Crew", descr: "Participate in two separate cruises", pool: "weekly", xp: 500, stat: "cruises_joined", target: 2 },
      { key: "w_make_an_appearance", name: "Make an Appearance", descr: "Attend a car meet", pool: "weekly", xp: 750, stat: "meets", target: 1 },
      { key: "w_garage_time", name: "Garage Time", descr: "Cruise in two different vehicles", pool: "weekly", xp: 500, stat: "cars_cruised", target: 2 },
      { key: "m_rolling_together", name: "Rolling Together", descr: "Participate in five group cruises", pool: "monthly", xp: 2500, stat: "cruises_joined", target: 5 },
      { key: "m_part_of_the_scene", name: "Part of the Scene", descr: "Attend three car meets", pool: "monthly", xp: 3000, stat: "meets", target: 3 }
    ],
    fresh: [],   // tests set MOCK_PROG.fresh to exercise the unlock notifications
    baselines: null
  };
})();
function mockProg(path, body) {
  if (path !== "rpc/my_progression") return null;
  const M = MOCK_PROG, live = MOCK_XP.ledger.filter(l => !l.void_at);
  const xp = live.filter(l => l.handle === "olly").reduce((a, l) => a + l.xp, 0);
  if (!M.baselines) {   // first sight this period: baselines picked so the mock shows a realistic mix
    M.baselines = { d_better_together: 3, d_behind_the_wheel: 7, d_meet_someone_new: 2, w_the_weekend_crew: 2, w_make_an_appearance: 3, w_garage_time: 0, m_rolling_together: 1, m_part_of_the_scene: 1 };
  }
  const done = k => live.some(l => l.handle === "olly" && l.rule === "challenge" && l.ref === "chal:" + k);
  const challs = M.challenges.map(c => {
    const prog = Math.max(0, (M.stats[c.stat] || 0) - (M.baselines[c.key] || 0));
    return Object.assign({}, c, { progress: Math.min(c.target, prog), done: done(c.key) || prog >= c.target, period_start: "2026-12-03T14:00:00+10:00" });
  });
  const un = k => live.some(l => l.handle === "olly" && l.rule === "achievement" && l.ref === "ach:" + k);
  const achs = M.achievements.map(a => {
    const u = un(a.key) || (a.stat === "beta_member") || ((M.stats[a.stat] || 0) >= a.target && a.key !== "og");
    return Object.assign({}, a, { progress: Math.min(a.target, M.stats[a.stat] || (a.stat === "beta_member" ? 1 : 0)), stat_now: M.stats[a.stat] || 0, unlocked_at: u ? "2026-12-01T08:00:00+10:00" : null });
  });
  const lv = MOCK_XP.levels.map(l => ({ level: l.level, name: l.name, at: l.at, perk: l.perk, lvl_base: [1, 10, 20, 30, 50][l.level - 1], lvl_count: [9, 10, 10, 20, 25][l.level - 1] }));
  let base = lv[0]; lv.forEach(l => { if (xp >= l.at) base = l; });
  const monthUsers = 3, monthRank = 1;   // mock: tester is the monthly leader -> Legend shows
  const legend = xp > 0 && monthRank <= Math.max(1, Math.ceil(monthUsers * 0.01));
  const next = lv.find(l => l.at > base.at) || null;
  const band = { lvl_base: [1, 10, 20, 30, 50][base.level - 1], lvl_count: [9, 10, 10, 20, 25][base.level - 1] };
  const step = next ? (next.at - base.at) / band.lvl_count : base.at / band.lvl_count || 1;
  const lvlN = band.lvl_base + (next ? Math.min(band.lvl_count - 1, Math.floor((xp - base.at) / step)) : Math.floor((xp - base.at) / step));
  const fresh = M.fresh.splice(0);
  return Promise.resolve({
    xp: xp,
    rank: { rank: legend ? 6 : base.level, name: legend ? "Legend" : base.name, base_rank: base.level, base_name: base.name, legend: legend, level: lvlN, pct: legend ? 100 : Math.min(100, Math.floor(((xp - base.at - (lvlN - band.lvl_base) * step) / step) * 100)), at: base.at, next_at: next && next.at, next_name: next && next.name, perk: base.perk, month_xp: xp, month_rank: monthRank, month_users: monthUsers },
    levels: lv, achievements: achs, unlocked: achs.filter(a => a.unlocked_at).length, active_total: achs.length,
    challenges: challs, new: fresh, new_xp: fresh.reduce((a, x) => a + x.xp, 0), stats: M.stats
  });
}

// ---- Road discovery (v0.9.12.3): the completion map and numbers live inside Achievements, no tab of their own ----
// Server truth only: my_discovery() totals and my_discovery_geo() pieces (grey = eligible, green = discovered). Nothing is hardcoded.
const DISC_FETCH_ZOOM = 11;
async function loadDiscovery() {
  DISC.tried = Date.now();   // failures count too: retried once a minute at most
  try {
    DISC.d = await rpc("my_discovery", DISC.car ? { p_car: DISC.car } : {});
    DISC.ok = true;
  } catch (e) { DISC.ok = false; }
  discPaint();
}
function discRefresh(force) { if (!force && Date.now() - DISC.tried < 60000) return; loadDiscovery(); }
const kmFmt = n => (Number(n) || 0).toLocaleString("en-AU", { maximumFractionDigits: 1 });
function discStatsHtml() {
  if (!DISC.ok) return `<div class="cr-card" data-disc-state="offline"><p class="cr-small">Road discovery loads once you're signed in and the discovery update is on the server.</p></div>`;
  const d = DISC.d || {};
  if (!d.loaded) return `<div class="cr-card" data-disc-state="loading"><p class="cr-card-title">Map data loading</p><p class="cr-small">The road network for your area is still being loaded onto the server, so there is nothing to complete yet. Roads driven before it is ready are not counted.</p></div>`;
  const regs = (d.regions || []).map(r => `<div style="margin-bottom:10px" data-disc-region="${r.id}"><div class="cr-row-between cr-small"><span>${r.name} <span style="opacity:.6">${r.kind}</span></span><span>${kmFmt(r.discovered_km)} / ${kmFmt(r.eligible_km)} km</span></div>${xpBar(r.eligible_km > 0 ? Math.min(100, Math.round(r.discovered_km / r.eligible_km * 100)) : 0)}</div>`).join("");
  return `<div class="cr-card" data-disc-state="ready"><div class="cr-row-between"><p class="cr-card-title">Map completion</p><span class="cr-chip" data-disc-pct="1">${kmFmt(d.pct)}%</span></div>${xpBar(Math.min(100, Number(d.pct) || 0))}</div>
  <div class="cr-stats cr-stats-4"><div class="cr-stat"><b>${kmFmt(d.eligible_km)}</b><span>Eligible km</span></div><div class="cr-stat"><b>${kmFmt(d.discovered_km)}</b><span>Discovered</span></div><div class="cr-stat"><b>${kmFmt(d.remaining_km)}</b><span>Remaining</span></div><div class="cr-stat"><b>${kmFmt(d.new_km)}</b><span>New (24h)</span></div></div>
  <div class="cr-card"><p class="cr-card-title">Regions</p>${regs || `<p class="cr-small">Suburbs, cities and states appear here as soon as you drive in them.</p>`}</div>`;
}
function discCarsHtml() {
  if (typeof MY_CARS === "undefined" || !MY_CARS.length) return "";
  const chip = (id, label) => `<button class="cr-chip" data-disc-car="${id || ""}" style="${(DISC.car || "") === (id || "") ? "color:var(--lime);border-color:var(--lime)" : ""}">${label}</button>`;
  return `<div class="cr-row" style="gap:6px;flex-wrap:wrap;margin:6px 0">${chip("", "All cars")}${MY_CARS.map(c => chip(c.id, [c.year, c.make, c.model].filter(Boolean).join(" ") || "Car")).join("")}</div>`;
}
function discSectionHtml() {
  return `<h2 class="cr-h2" id="discsec">Road discovery</h2>
  <p class="cr-small" style="margin-top:-6px">Roads turn green as you drive them, automatically, with no mode to switch on. Only you can see your progress.</p>
  <div id="discstats">${discStatsHtml()}</div>${discCarsHtml()}
  <div class="cr-evmap-wrap"><div id="discmap" class="cr-evmap"></div><p id="discmsg" class="cr-small" style="position:absolute;left:10px;bottom:22px;z-index:2;margin:0;padding:4px 8px;border-radius:8px;background:rgba(0,0,0,.65)">${DISC.geoMsg}</p></div>
  <p class="cr-note"><span style="color:#3ddc84">Green</span> is discovered, <span style="color:var(--muted)">grey</span> is still to drive. Only main roads, highways and meaningful connectors count, not every side street.</p>`;
}
function discPaint() {
  const el = document.getElementById("discstats");
  if (el) el.innerHTML = discStatsHtml();
}
let discmap = null, discSeq = 0, discTimer = 0;
function discmapTeardown() { clearTimeout(discTimer); discSeq++; if (discmap) { discmap.remove(); discmap = null; } }
function discMsg(t) { DISC.geoMsg = t; const e = document.getElementById("discmsg"); if (e) { e.textContent = t; e.style.display = t ? "" : "none"; } }
async function discGeoLoad() {
  if (!discmap) return;
  const my = ++discSeq;
  if (discmap.getZoom() < DISC_FETCH_ZOOM) { discMsg("Zoom in to see roads"); return; }
  const b = discmap.getBounds();
  let r;
  try { r = await rpc("my_discovery_geo", Object.assign({ p_west: b.getWest(), p_south: b.getSouth(), p_east: b.getEast(), p_north: b.getNorth() }, DISC.car ? { p_car: DISC.car } : {})); }
  catch (e) { if (my === discSeq) discMsg("Road map unavailable right now"); return; }
  if (my !== discSeq || !discmap) return;   // a newer view (or leaving the page) wins
  if (r.too_wide) { discMsg("Zoom in to see roads"); return; }
  const g = [[], []];
  (r.pieces || []).forEach(p => g[p.d ? 1 : 0].push({ type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: p.c } }));
  ["disc-grey", "disc-green"].forEach((id, i) => { const s = discmap.getSource(id); if (s) s.setData({ type: "FeatureCollection", features: g[i] }); });
  discMsg(r.capped ? "Zoom in to see every road" : (r.pieces || []).length ? "" : "No eligible roads loaded in this view");
}
function discmapInit() {
  const el = document.getElementById("discmap");
  if (!el) return;
  discmap = new maplibregl.Map({ container: el, style: STYLE_LIGHT, center: [153.03, -27.47], zoom: 12, pitch: 0, attributionControl: { compact: true } });
  discmap.on("styledata", () => applyTheme(discmap));
  discmap.on("load", () => {
    const empty = { type: "geojson", data: { type: "FeatureCollection", features: [] } };
    discmap.addSource("disc-grey", empty); discmap.addSource("disc-green", empty);
    discmap.addLayer({ id: "disc-grey", type: "line", source: "disc-grey", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#9aa4ad", "line-opacity": 0.85, "line-width": ["interpolate", ["linear"], ["zoom"], 11, 1.5, 16, 4] } });
    discmap.addLayer({ id: "disc-green", type: "line", source: "disc-green", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#3ddc84", "line-width": ["interpolate", ["linear"], ["zoom"], 11, 2, 16, 5] } });
    discGeoLoad();
  });
  discmap.on("moveend", () => { clearTimeout(discTimer); discTimer = setTimeout(discGeoLoad, 250); });
  if (cur.arg === "discoveries") { const s = document.getElementById("discsec"); if (s && s.scrollIntoView) s.scrollIntoView(); }
}
document.addEventListener("click", e => {
  const b = e.target.closest && e.target.closest("[data-disc-car]");
  if (!b) return;
  DISC.car = b.dataset.discCar || null;
  draw();                 // chips + map rebuild with the chosen car
  discRefresh(true);
});

// ---- mock backend for road discovery (only with ?mock=1): tests flip MOCK_DISC.loaded / .fail ----
const MOCK_DISC = { loaded: true, fail: false, geoCalls: 0, lastCar: null,
  d: { loaded: true, eligible_km: 4210.5, discovered_km: 312.4, remaining_km: 3898.1, new_km: 12.6, pct: 7.4,
       regions: [{ id: 4, kind: "suburb", name: "Eagle Farm", eligible_km: 18.2, discovered_km: 18.2 }, { id: 3, kind: "city", name: "Brisbane", eligible_km: 4210.5, discovered_km: 312.4 }, { id: 2, kind: "state", name: "Queensland", eligible_km: 4210.5, discovered_km: 312.4 }] } };
function mockDisc(path, body) {
  const M = MOCK_DISC;
  if (path === "rpc/my_discovery") {
    if (M.fail) return Promise.reject(new Error("not_available"));
    M.lastCar = body && body.p_car || null;
    return Promise.resolve(Object.assign({}, M.d, { loaded: M.loaded }));
  }
  if (path === "rpc/my_discovery_geo") {
    M.geoCalls++; M.lastCar = body && body.p_car || null;
    if (M.fail) return Promise.reject(new Error("not_available"));
    if (body.p_east - body.p_west > 0.3) return Promise.resolve({ too_wide: true, pieces: [], capped: false });
    const pieces = [], w = body.p_west, s = body.p_south, dx = (body.p_east - w) / 8, dy = (body.p_north - s) / 8;
    for (let i = 1; i < 8; i++) {
      pieces.push({ d: i % 2, c: [[w + dx * i, s], [w + dx * i, s + dy * 8]] });
      pieces.push({ d: (i + 1) % 2, c: [[w, s + dy * i], [w + dx * 8, s + dy * i]] });
    }
    return Promise.resolve({ too_wide: false, pieces, capped: false });
  }
  return null;
}

// ---- ADMIN (v0.9.4): Profile > Settings > Admin. Accordion of groups; each group is one entry in ADMIN_GROUPS with its own loader and renderer.
// Shown only when the server says is_admin(); every function it calls re-checks that on the server. ----
const A_ = {};   // loaded data per group key
const A_BUSY = {}, A_ERR = {}, A_MSG = {};
let ADMIN_OPEN = "";   // "" = admin home (tiles); otherwise the open page key
const gc = id => { const e = document.getElementById(id); return !!(e && e.checked); };
const gnum = (id, dflt) => { const v = gv(id); if (v === "") return dflt; const n = Number(v); return isFinite(n) ? n : NaN; };
const pad2 = n => String(n).padStart(2, "0");
const when_ = s => s ? new Date(s).toLocaleString("en-AU", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" }) : "never";
const ago_ = s => { if (!s) return "never"; const m = Math.round((Date.now() - new Date(s).getTime()) / 60000); return m < 1 ? "now" : m < 60 ? m + "m ago" : m < 1440 ? Math.round(m / 60) + "h ago" : Math.round(m / 1440) + "d ago"; };
const tile_ = (v, l) => `<div class="cr-stat"><b>${v == null ? "\u2026" : Number(v).toLocaleString("en-AU")}</b><span>${l}</span></div>`;
const PERIODS = [["day", "Daily"], ["week", "Weekly (Mon)"], ["month", "Monthly"], ["all", "All time"]];
const fld_ = (id, label, val, attrs) => `<div class="cr-field"><label for="${id}">${label}</label><input id="${id}" value="${esc(val == null ? "" : val)}" ${attrs || ""}></div>`;
const chk_ = (id, label, on) => `<label class="cr-check"><input type="checkbox" id="${id}" ${on ? "checked" : ""}> ${label}</label>`;
const btn_ = (name, arg, label, cls) => `<button class="cr-btn cr-btn-sm ${cls || ""}" data-variant="ghost" ${act("adminact", name, arg == null ? "" : arg)}>${label}</button>`;
const msg_ = k => A_MSG[k] ? `<p class="cr-small" style="color:var(--lime)">${esc(A_MSG[k])}</p>` : "";

const spotAdminCard = (s, pending) => {
  if (ADMIN_EDIT.spots === s.id) return `<div class="cr-card cr-form"><p class="cr-card-title">Edit spot</p>${fld_("sp-name", "Name", s.name, 'maxlength="60"')}${sel_("sp-cat", "Category", SPOT_CATS, s.category)}${fld_("sp-address", "Address", s.address || "", 'maxlength="120"')}${fld_("sp-notes", "Notes", s.notes, 'maxlength="140"')}<div class="cr-btnrow" style="margin:0">${btn_("spotsave", s.id, "Save")}${btn_("spotcancel", s.id, "Cancel")}</div></div>`;
  const phs = Array.isArray(s.photos) ? s.photos : [];
  return `<div class="cr-card"><p class="cr-card-title" style="margin:0">${esc(s.name)} <span class="cr-chip">${esc(s.category)}</span></p>${s.notes ? `<p class="cr-small">${esc(s.notes)}</p>` : ""}<p class="cr-small">${esc(s.address || "No address yet")} \u00b7 <a href="https://www.google.com/maps?q=${s.lat},${s.lon}" target="_blank" rel="noopener" style="color:var(--lime)">map</a>${s.added_by_name ? ` \u00b7 <span>Added by</span> ${esc(s.added_by_name)}` : ""} \u00b7 ${ago_(s.created_at)}${s.source === "curated" ? ' \u00b7 curated' : ""}</p>${phs.length ? `<div class="cr-spotph">${phs.map(p => { const livePh = p.status === "live"; const im = livePh ? `<img loading="lazy" alt="" src="${spotPhotoUrl(p, "thumb")}">` : `<img loading="lazy" alt="" data-spp="spot-photos-pending/${p.thumb_path}">`; return `<span class="cr-spotph-i">${livePh ? `<a href="${spotPhotoUrl(p)}" target="_blank" rel="noopener">${im}</a>` : im}${p.status === "pending" ? '<span class="cr-rev" style="position:static">In review</span>' : ""}<span class="cr-spotph-b">${p.status === "pending" ? btn_("phok", p.id, "Approve") + btn_("phrej", p.id, "Reject") : btn_("phdel", p.id, "Delete")}</span></span>`; }).join("")}</div>` : ""}<div class="cr-btnrow" style="margin:0">${pending ? btn_("spotok", s.id, "Approve") + btn_("spotrej", s.id, "Reject") : btn_("spotedit", s.id, "Edit")}${btn_("spotdel", s.id, "Delete")}</div></div>`;
};
const ADMIN_GROUPS = [
  { key: "overview", sec: "overview", label: "Overview",
    load: async () => ({ o: await rpc("admin_overview"), x: await rpc("admin_xp_overview") }),
    body: d => { const o = d && d.o, x = d && d.x; return `<div class="cr-stats">${tile_(o && o.live_now, "Live now")}${tile_(o && o.active_cruises, "Cruising")}${tile_(o && o.signups, "Signups")}</div>
      <div class="cr-stats" style="margin-top:8px">${tile_(o && o.signups_7d, "Joined 7d")}${tile_(o && o.cars, "Cars")}${tile_(o && o.photos, "Photos")}</div>
      <div class="cr-stats" style="margin-top:8px">${tile_(o && o.events, "Events")}${tile_(x && x.xp_7d, "XP 7d")}${tile_(x && x.earners, "Earners")}</div>
      <p class="cr-small" style="margin-top:8px">Visibility: ${o ? `${o.share_public} open, ${o.share_friends} friends, ${o.share_private} ghost` : "\u2026"} \u00b7 24h joins: ${o ? o.signups_24h : "\u2026"} \u00b7 Beta cap: ${o ? o.cap : "\u2026"}</p>
      <p class="cr-small" style="margin-top:8px">Total XP: ${x ? Number(x.total_xp).toLocaleString("en-AU") : "\u2026"} \u00b7 Awards 24h: ${x ? x.awards_24h : "\u2026"} \u00b7 Open flags: ${x ? x.open_flags : "\u2026"} \u00b7 Leaderboards ${x ? (x.boards_visible ? "shown" : "hidden") : "\u2026"}</p>`; } },
  { key: "users", sec: "community", label: "Users",
    load: async () => (await rpc("admin_users", { p_limit: 100 })) || [],
    body: u => `<p class="cr-small">Most cars first, then most photos. Handles only.</p>${u ? (u.length ? u.map(x => `<button class="cr-build-line" style="width:100%;background:none;border:0;border-bottom:1px solid var(--hair);color:inherit;font:inherit;text-align:left;cursor:pointer" data-act="adminuser" data-arg="${esc(x.handle)}"><span><b style="color:var(--inkhi)">${esc(x.handle)}</b> \u203a</span><b>${x.cars} cars \u00b7 ${x.photos} photos \u00b7 ${ago_(x.last_seen)}</b></button>`).join("") : '<p class="cr-small">No users yet.</p>') : '<p class="cr-small">Loading\u2026</p>'}` },
  { key: "rules", sec: "gameplay", label: "XP rules",
    load: async () => (await rpc("admin_rules")) || [],
    body: rs => `<p class="cr-small">What each action earns. Daily cap and cooldown are per person; a burst raises a flag in Flags. Rules are switched off, not deleted.</p>${msg_("rules")}
      ${rs ? rs.map(r => `<div class="cr-card cr-form" data-rule="${esc(r.key)}"><p class="cr-card-title">${esc(r.key)}</p>
        ${fld_("ru-" + r.key + "-label", "Label", r.label)}
        <div class="cr-row-between" style="gap:8px">${fld_("ru-" + r.key + "-xp", "XP", r.xp, 'inputmode="numeric"')}${fld_("ru-" + r.key + "-cap", "Daily cap", r.daily_cap, 'inputmode="numeric" placeholder="none"')}</div>
        <div class="cr-row-between" style="gap:8px">${fld_("ru-" + r.key + "-cd", "Cooldown (s)", r.cooldown_s, 'inputmode="numeric"')}${fld_("ru-" + r.key + "-burst", "Flag at (per min)", r.burst_n, 'inputmode="numeric"')}</div>
        ${chk_("ru-" + r.key + "-on", "On", r.enabled)}${btn_("saverule", r.key, "Save")}</div>`).join("") : '<p class="cr-small">Loading\u2026</p>'}
      ${rs ? `<div class="cr-card cr-form"><p class="cr-card-title">New rule</p>${fld_("ru-new-key", "Key (a-z, 0-9, _)", "", 'autocapitalize="none"')}${fld_("ru-new-label", "Label", "")}${fld_("ru-new-xp", "XP", "", 'inputmode="numeric"')}${btn_("addrule", "", "Add rule")}</div>` : ""}` },
  { key: "levels", sec: "gameplay", label: "Levels",
    load: async () => (await rpc("admin_levels")) || [],
    body: ls => `<p class="cr-small">Rank names and the XP needed. Rookie starts at 0 and each rank needs more than the one before. Legend stays the monthly top 1%.</p>${msg_("levels")}
      ${ls ? ls.map(l => `<div class="cr-card cr-form">${fld_("lv-" + l.level + "-name", "Tier " + l.level, l.name)}${fld_("lv-" + l.level + "-at", "XP needed", l.at, 'inputmode="numeric"' + (l.level === 1 ? " disabled" : ""))}${fld_("lv-" + l.level + "-perk", "Perk", l.perk)}</div>`).join("") + btn_("savelevels", "", "Save levels") : '<p class="cr-small">Loading\u2026</p>'}` },
  { key: "boards", sec: "gameplay", label: "Leaderboards",
    load: async () => await rpc("admin_boards"),
    body: d => !d ? '<p class="cr-small">Loading\u2026</p>' : `<div class="cr-row-between"><p class="cr-card-title" style="margin:0">Show leaderboards to everyone</p>${btn_("boardsmaster", d.master ? "off" : "on", d.master ? "On \u00b7 tap to hide" : "Off \u00b7 tap to show")}</div>
      <p class="cr-small">The master switch hides every board from every user. Admins can still preview. Reset on a board restarts only that board; nobody's XP changes.</p>${msg_("boards")}
      ${d.boards.map(b => `<div class="cr-card cr-form" data-board="${b.id}">${fld_("bd-" + b.id + "-name", "Name", b.name)}
        <div class="cr-field"><label for="bd-${b.id}-period">Period</label><select id="bd-${b.id}-period">${PERIODS.map(p => `<option value="${p[0]}" ${p[0] === b.period ? "selected" : ""}>${p[1]}</option>`).join("")}</select></div>
        <div class="cr-field"><label for="bd-${b.id}-rule">Counts</label><select id="bd-${b.id}-rule"><option value="">All XP</option>${((A_.rules || []).map(r => `<option value="${esc(r.key)}" ${r.key === b.rule_key ? "selected" : ""}>${esc(r.label)} only</option>`)).join("")}</select></div>
        ${fld_("bd-" + b.id + "-top", "Show top", b.top_n, 'inputmode="numeric"')}${chk_("bd-" + b.id + "-vis", "Visible", b.visible)}
        <p class="cr-small">${b.since ? "Last reset " + when_(b.since) : "Never reset"}</p>
        <div class="cr-btnrow" style="margin:0">${btn_("saveboard", b.id, "Save")}${btn_("resetboard", b.id, "Reset board")}${btn_("delboard", b.id, "Delete")}</div></div>`).join("")}
      <div class="cr-card cr-form"><p class="cr-card-title">New board</p>${fld_("bd-new-name", "Name", "")}<div class="cr-field"><label for="bd-new-period">Period</label><select id="bd-new-period">${PERIODS.map(p => `<option value="${p[0]}">${p[1]}</option>`).join("")}</select></div>${btn_("addboard", "", "Add board")}</div>` },
  { key: "flags", sec: "community", label: "Flags",
    load: async () => (await rpc("admin_flags", { p_include_resolved: false })) || [],
    body: fs => `<p class="cr-small">Raised automatically: too many awards in a minute, or still earning after the daily cap. The XP is not removed; check the person's log under Users, then resolve.</p>
      ${fs ? (fs.length ? fs.map(f => `<div class="cr-card"><div class="cr-row-between"><p class="cr-card-title" style="margin:0">${esc(f.handle || "?")}</p><span class="cr-chip">${f.kind === "burst" ? "Burst" : "Cap hit"}</span></div><p class="cr-small">${esc(f.rule_key || "")} \u00b7 ${esc(f.detail)} \u00b7 ${ago_(f.at)}</p><div class="cr-btnrow" style="margin:0">${btn_("viewuser", f.handle || "", "Open log")}${btn_("resolveflag", f.id, "Resolve")}</div></div>`).join("") : '<p class="cr-note">No open flags.</p>') : '<p class="cr-small">Loading\u2026</p>'}` },
  { key: "bumps", sec: "community", label: "Speed bumps",
    load: async () => ({ c: await rpc("admin_bump_counts"), l: (await rpc("admin_bumps", { p_status: "pending", p_limit: 50 })) || [] }),
    body: d => !d ? '<p class="cr-small">Loading\u2026</p>' : `<p class="cr-small">A driver report waits here until 3 different people confirm it (2 if one is a trusted account, 1 if an admin reported it). OpenStreetMap bumps are loaded already confirmed.</p>${msg_("bumps")}
      <div class="cr-stats">${tile_(d.c && d.c.confirmed, "Confirmed")}${tile_(d.c && d.c.pending, "Waiting")}${tile_(d.c && d.c.osm, "From OSM")}</div>
      <p class="cr-small" style="margin-top:8px">Reports in the last 24h: ${d.c ? d.c.votes_24h : "\u2026"} \u00b7 Rejected: ${d.c ? d.c.rejected : "\u2026"}</p>
      ${d.l.length ? d.l.map(b => `<div class="cr-card"><p class="cr-card-title" style="margin:0">${Number(b.lat).toFixed(5)}, ${Number(b.lon).toFixed(5)}</p><p class="cr-small">${b.confirm_count} yes \u00b7 ${b.deny_count} no \u00b7 first reported ${when_(b.first_seen)} \u00b7 <a href="https://www.google.com/maps?q=${b.lat},${b.lon}" target="_blank" rel="noopener" style="color:var(--lime)">map</a></p><div class="cr-btnrow" style="margin:0">${btn_("bumpok", b.id, "Confirm")}${btn_("bumprej", b.id, "Reject")}${btn_("bumpdel", b.id, "Delete")}</div></div>`).join("") : '<p class="cr-small">No bump reports waiting.</p>'}` },
  { key: "spots", sec: "community", label: "Photo spots",
    load: async () => ({ p: (await rpc("admin_spots", { p_status: "pending", p_limit: 50 })) || [], l: (await rpc("admin_spots", { p_status: "live", p_limit: 100 })) || [] }),
    body: d => !d ? '<p class="cr-small">Loading\u2026</p>' : `<p class="cr-small">New spots wait here until you approve them. Approved spots show on the events map for everyone signed in.</p>${msg_("spots")}
      <p class="cr-kicker">Waiting (${d.p.length})</p>
      ${d.p.length ? d.p.map(s => spotAdminCard(s, true)).join("") : '<p class="cr-small">No spots waiting.</p>'}
      <p class="cr-kicker" style="margin-top:10px">Live (${d.l.length})</p>
      ${d.l.length ? d.l.map(s => spotAdminCard(s, false)).join("") : '<p class="cr-small">Nothing live yet.</p>'}` },
  { key: "reset", sec: "gameplay", label: "Reset XP",
    load: async () => ({}),
    body: () => `<p class="cr-small">Everyone back to 0. Rows are kept (marked voided with your reason) so the history stays. Boards and tiers follow automatically.</p>${msg_("reset")}
      <div class="cr-card cr-form">${fld_("rs-reason", "Reason", "", 'maxlength="120"')}${fld_("rs-confirm", "Type RESET ALL to confirm", "", 'autocapitalize="characters"')}${btn_("resetall", "", "Reset everyone to 0")}</div>` },
  { key: "activity", sec: "platform", label: "Admin activity",
    load: async () => (await rpc("admin_activity", { p_limit: 50 })) || [],
    body: rows => `<p class="cr-small">Every admin action, newest first. Kept on the server since this build.</p>${rows ? (rows.length ? rows.map(a => `<div class="cr-build-line"><span style="min-width:0"><b style="color:var(--inkhi)">${esc(a.handle || "admin")}</b> \u00b7 ${esc(a.action)}${a.detail && Object.keys(a.detail).length ? ` \u00b7 ${esc(JSON.stringify(a.detail))}` : ""}</span><b>${ago_(a.at)}</b></div>`).join("") : '<p class="cr-small">No actions logged yet.</p>') : '<p class="cr-small">Loading\u2026</p>'}` }
];
// v0.9.27.0 (admin stage 1): the panel is grouped into four sections per Olly's plan. Groups render as the same
// accordions as before; each section can carry honest "stage N" chips for the parts that land in later stages.
const ADMIN_SECTIONS = [
  { key: "overview", label: "Overview" },
  { key: "community", label: "Community", soon: `<p class="cr-small" style="margin:8px 2px 0">Events &amp; featured meets <span class="cr-chip">Stage 3</span></p>` },
  { key: "gameplay", label: "Gameplay", soon: `<p class="cr-small" style="margin:8px 2px 0">Challenges &amp; achievements <span class="cr-chip">Stage 2</span></p>` },
  { key: "platform", label: "Platform", soon: `<p class="cr-small" style="margin:8px 2px 0">Vehicle library <span class="cr-chip">Stage 4</span> \u00b7 Rewards <span class="cr-chip">Stage 5</span> \u00b7 App settings <span class="cr-chip">Stage 5</span></p>` }
];


// v0.9.30.0 (admin stage 2): Challenges and Achievements editors. Server: admin_challenges / admin_achievements (list + completion stats),
// admin_save_*, admin_set_*_active (migrations 201 to 203). Everything is retired (switched off), never deleted, so player progress stays.
let ADMIN_EDIT = { challenges: null, achievements: null, events: null, spots: null };   // null = list only; "new" or a key = form open
const AD_ICONS = ["", "trophy", "star", "flag", "bolt", "route", "car", "camera", "flame", "medal", "crown", "heart"];
const AD_CATS = ["road", "driving", "group", "leadership", "garage", "events", "clubs", "community", "secret"];
const AD_RARITY = ["common", "uncommon", "rare", "epic", "legendary", "mythic"];
const sel_ = (id, label, opts, cur) => `<div class="cr-field"><label for="${id}">${label}</label><select id="${id}">${opts.map(o => { const v = Array.isArray(o) ? o[0] : o, l = Array.isArray(o) ? o[1] : (o || "none"); return `<option value="${esc(v)}" ${String(v) === String(cur == null ? "" : cur) ? "selected" : ""}>${esc(l)}</option>`; }).join("")}</select></div>`;
const localDT = s => { if (!s) return ""; const d = new Date(s); return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()) + "T" + pad2(d.getHours()) + ":" + pad2(d.getMinutes()); };
const rate_ = r => r.started > 0 ? Math.round(100 * r.done / r.started) + "%" : "\u2014";
const chState_ = r => { const now = Date.now(); if (!r.active) return ["Off", ""]; if (r.starts_at && new Date(r.starts_at) > now) return ["Scheduled " + when_(r.starts_at), "sched"]; if (r.ends_at && new Date(r.ends_at) <= now) return ["Ended " + when_(r.ends_at), ""]; return ["Live", "live"]; };
const ADMIN_ERRS = { bad_key: "Key: 3 to 40 characters, a-z, 0-9 and _.", bad_name: "Name needed (60 characters max).", bad_descr: "Description is too long (160 max).", bad_pool: "Pick daily, weekly or monthly.", bad_xp: "XP must be 0 to 20,000.", bad_stat: "Pick a stat to count.", bad_target: "Target must be more than 0.", bad_window: "End must be after start.", bad_category: "Pick a category.", bad_rarity: "Pick a rarity.", not_found: "Not found." };
const adErr_ = e => /not_admin/.test(e.message) ? "Not allowed." : (ADMIN_ERRS[(e.message.match(/bad_[a-z]+|not_found/) || [])[0]] || e.message);
const statOpts_ = (d, cur) => (d.stats || []).slice().sort().map(k => [k, k]).concat(cur && !(d.stats || []).includes(cur) ? [[cur, cur]] : []);
const chForm_ = (d, r) => { const n = !r; r = r || { pool: "daily", xp: 50, target: 1, active: true, stat: (d.stats || [])[0] };
  return `<div class="cr-form" style="margin-top:8px">${n ? fld_("ch-key", "Key (a-z, 0-9, _)", "", 'autocapitalize="none"') : `<p class="cr-small">Key: ${esc(r.key)}</p>`}
    ${fld_("ch-name", "Name", r.name || "", 'maxlength="60"')}${fld_("ch-descr", "Description", r.descr || "", 'maxlength="160"')}
    <div class="cr-row-between" style="gap:8px">${sel_("ch-pool", "Pool", [["daily", "Daily"], ["weekly", "Weekly"], ["monthly", "Monthly"]], r.pool)}${fld_("ch-xp", "XP reward", r.xp, 'inputmode="numeric"')}</div>
    ${sel_("ch-stat", "Counts this stat", statOpts_(d, r.stat), r.stat)}${fld_("ch-target", "Target", r.target, 'inputmode="decimal"')}
    <div class="cr-field"><label for="ch-starts">Starts (optional)</label><input id="ch-starts" type="datetime-local" value="${esc(localDT(r.starts_at))}"></div>
    <div class="cr-field"><label for="ch-ends">Ends (optional)</label><input id="ch-ends" type="datetime-local" value="${esc(localDT(r.ends_at))}"></div>
    ${chk_("ch-on", "Active", r.active)}<p class="cr-small">A start date schedules it for later; an end date retires it automatically. Players keep progress either way.</p>
    <div class="cr-btnrow" style="margin:0">${btn_("chsave", n ? "new" : r.key, n ? "Create" : "Save")}${btn_("chedit", "", "Cancel")}</div></div>`; };
const acForm_ = (d, r) => { const n = !r; r = r || { category: "road", rarity: "common", xp: 50, target: 1, active: true, secret: false, stat: (d.stats || [])[0] };
  return `<div class="cr-form" style="margin-top:8px">${n ? fld_("ac-key", "Key (a-z, 0-9, _)", "", 'autocapitalize="none"') : `<p class="cr-small">Key: ${esc(r.key)}</p>`}
    ${fld_("ac-name", "Name", r.name || "", 'maxlength="60"')}${fld_("ac-descr", "Description", r.descr || "", 'maxlength="160"')}
    <div class="cr-row-between" style="gap:8px">${sel_("ac-cat", "Category", AD_CATS, r.category)}${sel_("ac-rarity", "Rarity", AD_RARITY, r.rarity)}</div>
    <div class="cr-row-between" style="gap:8px">${fld_("ac-xp", "XP reward", r.xp, 'inputmode="numeric"')}${sel_("ac-icon", "Icon", AD_ICONS, r.icon)}</div>
    ${sel_("ac-stat", "Unlocks when this stat reaches the target", statOpts_(d, r.stat), r.stat)}${fld_("ac-target", "Target", r.target, 'inputmode="decimal"')}
    ${chk_("ac-secret", "Hidden until unlocked", r.secret)}${chk_("ac-on", "Active", r.active)}
    <div class="cr-btnrow" style="margin:0">${btn_("acsave", n ? "new" : r.key, n ? "Create" : "Save")}${btn_("acedit", "", "Cancel")}</div></div>`; };
ADMIN_GROUPS.push(
  { key: "challenges", sec: "gameplay", label: "Challenges",
    load: async () => await rpc("admin_challenges"),
    body: d => !d ? '<p class="cr-small">Loading\u2026</p>' : `<p class="cr-small">Each day, week and month the app picks a few live challenges from the matching pool. Retire one to take it out; nobody loses progress. Rate = players who finished out of players who started.</p>${msg_("challenges")}
      ${ADMIN_EDIT.challenges === "new" ? `<div class="cr-card"><p class="cr-card-title">New challenge</p>${chForm_(d, null)}</div>` : btn_("chedit", "new", "+ New challenge")}
      ${["daily", "weekly", "monthly"].map(pl => { const rs = d.rows.filter(r => r.pool === pl); return `<p class="cr-kicker" style="margin:14px 0 6px">${pl} \u00b7 ${rs.filter(r => r.live).length} live of ${rs.length}</p>` + (rs.length ? rs.map(r => { const st = chState_(r); return `<div class="cr-card" data-ch="${esc(r.key)}"><div class="cr-row-between" style="gap:8px"><p class="cr-card-title" style="margin:0;min-width:0">${esc(r.name)}</p><span class="cr-chip ad-chip-${st[1]}">${esc(st[0])}</span></div>
        <p class="cr-small">${esc(r.descr || "")}</p><p class="cr-small">${esc(r.stat)} \u2265 ${r.target} \u00b7 ${r.xp} XP \u00b7 started ${r.started} \u00b7 done ${r.done} (${rate_(r)}) \u00b7 30d ${r.done_30d}</p>
        ${ADMIN_EDIT.challenges === r.key ? chForm_(d, r) : `<div class="cr-btnrow" style="margin:0">${btn_("chedit", r.key, "Edit")}${btn_("chtoggle", r.key, r.active ? "Retire" : "Restore")}</div>`}</div>`; }).join("") : '<p class="cr-small">None.</p>'); }).join("")}` },
  { key: "achievements", sec: "gameplay", label: "Achievements",
    load: async () => await rpc("admin_achievements"),
    body: d => !d ? '<p class="cr-small">Loading\u2026</p>' : `<p class="cr-small">Permanent unlocks. A hidden one shows as a mystery until someone earns it. Retire one to stop new unlocks; people who already have it keep it. Unlocked = people who hold it, out of ${d.users} accounts.</p>${msg_("achievements")}
      ${ADMIN_EDIT.achievements === "new" ? `<div class="cr-card"><p class="cr-card-title">New achievement</p>${acForm_(d, null)}</div>` : btn_("acedit", "new", "+ New achievement")}
      ${AD_CATS.filter(c => d.rows.some(r => r.category === c)).map(c => `<p class="cr-kicker" style="margin:14px 0 6px">${c}</p>` + d.rows.filter(r => r.category === c).map(r => `<div class="cr-card" data-ac="${esc(r.key)}"><div class="cr-row-between" style="gap:8px"><p class="cr-card-title" style="margin:0;min-width:0">${esc(r.name)}</p><span class="cr-chip ${r.active ? "ad-chip-live" : ""}">${r.active ? esc(r.rarity) : "Off"}</span></div>
        <p class="cr-small">${esc(r.descr || "")}</p><p class="cr-small">${esc(r.stat)} \u2265 ${r.target} \u00b7 ${r.xp} XP${r.secret ? " \u00b7 hidden" : ""}${r.icon ? " \u00b7 icon " + esc(r.icon) : ""} \u00b7 unlocked ${r.unlocked}${d.users ? " (" + Math.round(100 * r.unlocked / d.users) + "%)" : ""}</p>
        ${ADMIN_EDIT.achievements === r.key ? acForm_(d, r) : `<div class="cr-btnrow" style="margin:0">${btn_("acedit", r.key, "Edit")}${btn_("actoggle", r.key, r.active ? "Retire" : "Restore")}</div>`}</div>`).join("")).join("")}` }
);

// v0.9.38.0 (admin tile: Events). Server: admin_events / admin_save_event / admin_delete_event (migration 204), table meet_events. Published rows show in the app.
Object.assign(ADMIN_ERRS, { bad_event_window: "Check the start and end times.", bad_event_host: "No cruiser has that handle.", bad_event_club: "Pick a listed club.", bad_kind: "Pick Meets or Drives.", bad_date: "Pick a start date and time.", bad_place: "A place is needed (100 characters max).", bad_text: "Label or club is too long.", bad_blurb: "Description is too long (400 max).", bad_scene: "Pick a picture style.", bad_icon: "Pick an icon.", bad_going: "Going must be 0 or more.", bad_pin: "Latitude and longitude go together (use Find on map)." });
const EV_DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], EV_MONS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const evClock_ = d => (d.getHours() % 12 || 12) + ":" + pad2(d.getMinutes()) + (d.getHours() < 12 ? " am" : " pm");
function evRaw_(startLocal, endTime) {   // "2026-12-19T08:00" + "10:00" -> "Sat 19 Dec, 8:00 am to 10:00 am", the same shape the built-in events use
  const d = new Date(startLocal); if (isNaN(d)) return "";
  let t = EV_DOW[d.getDay()] + " " + d.getDate() + " " + EV_MONS[d.getMonth()] + ", " + evClock_(d);
  if (endTime) { const [h, m] = endTime.split(":").map(Number); const e = new Date(d); e.setHours(h, m, 0, 0); if (e > d) t += " to " + evClock_(e); }
  return t;
}
function evParse_(raw) { return { start: "", end: "" }; }   // legacy text is display-only; real schedules come from starts_at/ends_at
const evForm_ = r => { const n = !r; r = r || { kind: "Meets", label: "Car meet", xp: 250, going: 0, scene: "garage", icon: "ppl", published: false }; const pr = n ? { start: "", end: "" } : (r.starts_at ? evSchedule_(r) : evParse_(r.raw_date));
  return `<div class="cr-form" style="margin-top:8px">
    ${fld_("ev-name", "Event name", r.name || "", 'maxlength="60"')}
    <div class="cr-row-between" style="gap:8px">${sel_("ev-kind", "Type", ["Meets", "Drives"], r.kind)}${fld_("ev-label", "Tag (e.g. Car meet)", r.label || "", 'maxlength="30"')}</div>
    <div class="cr-field"><label for="ev-start">Starts</label><input id="ev-start" type="datetime-local" value="${esc(pr.start)}"></div>
    <div class="cr-field"><label for="ev-end">Ends at (optional - defaults to 3 hours after start, marked estimated)</label><input id="ev-end" type="time" value="${esc(pr.end)}"></div>
    <div class="cr-field"><label for="ev-host">Host handle (optional, links past events to their profile)</label><input id="ev-host" value="${esc(r.host_handle || "")}" maxlength="20"></div>
    ${!n && !pr.start ? `<p class="cr-small">Current date text: ${esc(r.raw_date)}. Pick a new start to replace it.</p>` : ""}
    ${fld_("ev-place", "Place", r.place || "", 'maxlength="100"')}
    <div class="cr-btnrow" style="margin:0 0 6px">${btn_("evfind", "", "Find on map")}</div>
    <div class="cr-row-between" style="gap:8px">${fld_("ev-lat", "Latitude", r.lat == null ? "" : r.lat, 'inputmode="decimal"')}${fld_("ev-lon", "Longitude", r.lon == null ? "" : r.lon, 'inputmode="decimal"')}</div>
    ${fld_("ev-club", "Club or host (optional)", r.club || "", 'maxlength="60"')}
    <div class="cr-field"><label for="ev-blurb">Description</label><textarea id="ev-blurb" rows="3" maxlength="400">${esc(r.blurb || "")}</textarea></div>
    <div class="cr-row-between" style="gap:8px">${fld_("ev-xp", "XP for joining", r.xp, 'inputmode="numeric"')}${fld_("ev-going", "Going (starting count)", r.going, 'inputmode="numeric"')}</div>
    <div class="cr-row-between" style="gap:8px">${sel_("ev-scene", "Picture style", [["garage", "Garage"], ["night", "Night"], ["lot", "Car park"], ["sunset", "Sunset"]], r.scene)}${sel_("ev-icon", "Pin icon", [["ppl", "People"], ["mtn", "Road"]], r.icon)}</div>
    ${chk_("ev-pub", "Published (shows in the app)", r.published)}<p class="cr-small">Drafts stay hidden. Without a pin the event shows in lists but not on the map.</p>
    <div class="cr-btnrow" style="margin:0">${btn_("evsave", n ? "new" : r.id, n ? "Create" : "Save")}${btn_("evedit", "", "Cancel")}</div></div>`; };
ADMIN_GROUPS.push({ key: "events", sec: "community", label: "Events",
  load: async () => await rpc("admin_events"),
  body: d => !d ? '<p class="cr-small">Loading\u2026</p>' : `<p class="cr-small">Meets and drives you add here show in the Events tab and on the map once published. The ${EV.filter(e => !e.db && e.id !== "home").length} built-in events are sample content and cannot be edited here.</p>${msg_("events")}
    ${ADMIN_EDIT.events === "new" ? `<div class="cr-card"><p class="cr-card-title">New event</p>${evForm_(null)}</div>` : btn_("evedit", "new", "+ New event")}
    ${d.length ? d.map(r => `<div class="cr-card" data-ev="${esc(r.id)}"><div class="cr-row-between" style="gap:8px"><p class="cr-card-title" style="margin:0;min-width:0">${esc(r.name)}</p><span class="cr-chip ${r.published ? "ad-chip-live" : ""}">${r.published ? "Published" : "Draft"}</span></div>
      <p class="cr-small">${esc(r.kind)} \u00b7 ${esc(r.raw_date)} \u00b7 ${esc(r.place)}${r.lat == null ? " \u00b7 no pin" : ""}${r.starts_at ? "" : ' \u00b7 <b style="color:var(--gold)">needs schedule</b>'}</p>
      ${ADMIN_EDIT.events === r.id ? evForm_(r) : `<div class="cr-btnrow" style="margin:0">${btn_("evedit", r.id, "Edit")}${btn_("evtoggle", r.id, r.published ? "Unpublish" : "Publish")}${btn_("evdel", r.id, "Delete")}</div>`}</div>`).join("") : '<p class="cr-small" style="margin-top:10px">No events of your own yet.</p>'}` });

// v0.9.38.0 (admin tile: Featured content). Server: admin_featured / admin_save_featured / admin_reset_featured (migration 205), table featured_config.
// The first three eligible entries share the gold slots; extra manual picks are reserves.
Object.assign(ADMIN_ERRS, { bad_count: "Feature between 1 and 5 events.", bad_id: "That event cannot be featured.", bad_dupe: "That event is already featured." });
const ftIds_ = d => cleanFeaturedIds(d?.ids).filter(id => featuredEligible(evById(id)));
ADMIN_GROUPS.push({ key: "featured", sec: "community", label: "Featured content",
  load: async () => await rpc("admin_featured"),
  body: d => { if (!d) return '<p class="cr-small">Loading\u2026</p>'; const ids = ftIds_(d), others = evActive().filter(e => featuredEligible(e) && !ids.includes(e.id));
    return `<p class="cr-small">Home and Events share three gold slots. Pick up to five meets in order of priority. Any open slots fill automatically. Ended or unpublished picks stop showing.</p>${msg_("featured")}
    ${ids.map((id, i) => { const e = evById(id); return `<div class="cr-card" data-ft="${esc(id)}"><p class="cr-card-title" style="margin:0">${i + 1}. ${esc(e.name)}</p><p class="cr-small">${esc(e.rawDate)} \u00b7 ${esc(e.place)}</p>
      <div class="cr-btnrow" style="margin:0">${i > 0 ? btn_("featup", id, "Up") : ""}${i < ids.length - 1 ? btn_("featdown", id, "Down") : ""}${btn_("featrm", id, "Remove")}</div></div>`; }).join("")}
    ${ids.length < 5 && others.length ? `<div class="cr-card"><p class="cr-card-title">Add an event</p><div class="cr-field"><label for="ft-add">Event</label><select id="ft-add">${others.map(e => `<option value="${esc(e.id)}">${esc(e.name)}</option>`).join("")}</select></div><div class="cr-btnrow" style="margin:0">${btn_("featadd", "", "Add to carousel")}</div></div>` : ""}
    ${d.ids ? `<div class="cr-btnrow" style="margin:10px 0 0">${btn_("featreset", "", "Use auto-fill only")}</div>` : ""}`; } });

// v0.9.38.0 (admin tile: Clubs). Server: admin_clubs / admin_club_members / admin_set_club_listing (migration 206). Real clubs only. Read plus a listed/hidden switch, audited. Nothing is deleted.
Object.assign(ADMIN_ERRS, { bad_listing: "Pick listed or hidden.", not_found: "That club no longer exists." });
const CLSTYLE_ = { open_garage: "Open garage", meets: "Meets", cruises: "Cruises", other: "Other" };
ADMIN_GROUPS.push({ key: "clubs", sec: "community", label: "Clubs",
  load: async () => ({ rows: (await rpc("admin_clubs")) || [] }),
  body: d => { if (!d) return '<p class="cr-small">Loading\u2026</p>'; const cm = A_.clubmem || {};
    if (!d.rows.length) return '<p class="cr-small">No clubs yet.</p>';
    return `<p class="cr-small">${d.rows.length} club${d.rows.length === 1 ? "" : "s"}. Hide takes an invite club out of the public finder. Public clubs always show. Nothing here deletes a club.</p>${msg_("clubs")}
    ${d.rows.map(c => `<div class="cr-card" data-cl="${esc(c.id)}"><p class="cr-card-title" style="margin:0">${esc(c.name)}</p>
      <p class="cr-small">${esc(CLSTYLE_[c.style] || c.style)} \u00b7 ${esc(c.location || "No place set")} \u00b7 by ${esc(c.owner)}</p>
      <p class="cr-small">${c.members} member${c.members === 1 ? "" : "s"}${c.pending ? " \u00b7 " + c.pending + " waiting" : ""} \u00b7 ${c.visibility === "invite" ? "Invite only" : "Public"} \u00b7 ${c.listing === "hidden" ? "Hidden" : "Listed"}</p>
      <div class="cr-btnrow" style="margin:0">${btn_("clmembers", c.id, cm.id === c.id ? "Hide members" : "Members")}${c.visibility === "invite" ? btn_("cllisting", c.id + "~" + (c.listing === "hidden" ? "listed" : "hidden"), c.listing === "hidden" ? "Show in finder" : "Hide from finder") : ""}</div>
      ${cm.id === c.id ? `<div class="cr-small" style="margin-top:8px">${cm.rows.length ? cm.rows.map(m => `<div>${esc(m.handle)} \u00b7 ${esc(m.role)} \u00b7 ${esc(m.status)}</div>`).join("") : "No members."}</div>` : ""}</div>`).join("")}`; } });

// v0.9.38.0 (admin tile: Rewards & partners). Server: admin_partners / admin_save_partner / admin_delete_partner (migration 207), table partners.
// Real businesses only. Active partners show in "Partner deals" on the Rewards page. No payments and no claim codes.
Object.assign(ADMIN_ERRS, { bad_category: "Pick a category.", bad_offer: "Offer needed, up to 60 characters.", bad_descr: "Description: 200 characters at most.", bad_tier: "Pick a tier.", bad_url: "Link must start with http:// or https://." });
const PCAT_ = [["detailing", "Detailing"], ["tyres", "Tyres"], ["fuel", "Fuel"], ["parts", "Parts"], ["food", "Food and drink"], ["other", "Other"]];
const pForm_ = r => { const n = !r; r = r || { name: "", category: "detailing", offer: "", descr: "", min_tier: 1, url: "", active: true };
  return `<div class="cr-form">${fld_("pt-name", "Business name", r.name)}${sel_("pt-cat", "Category", PCAT_, r.category)}${fld_("pt-offer", "Offer (e.g. 10% off for Cruise members)", r.offer)}${fld_("pt-descr", "Details (optional)", r.descr)}${fld_("pt-url", "Link (optional, https://...)", r.url, 'inputmode="url"')}
    ${sel_("pt-tier", "Unlocks at tier", [[1, "1"], [2, "2"], [3, "3"], [4, "4"], [5, "5"], [6, "6 (Legend)"]], r.min_tier)}${chk_("pt-active", "Active (shows in the app)", r.active)}
    <div class="cr-btnrow" style="margin:0">${btn_("ptsave", n ? "new" : r.id, n ? "Add partner" : "Save")}${btn_("ptedit", "", "Cancel")}</div></div>`; };
ADMIN_GROUPS.push({ key: "rewards", sec: "community", label: "Rewards & partners",
  load: async () => ({ rows: (await rpc("admin_partners")) || [] }),
  body: d => { if (!d) return '<p class="cr-small">Loading\u2026</p>';
    return `<p class="cr-small">Real businesses that offer Cruise members a deal. Active partners show under Partner deals on the Rewards page. The demo rewards in the app are placeholders and are not edited here. No payments or codes are handled.</p>${msg_("rewards")}
    ${ADMIN_EDIT.rewards === "new" ? `<div class="cr-card"><p class="cr-card-title">New partner</p>${pForm_(null)}</div>` : btn_("ptedit", "new", "+ New partner")}
    ${d.rows.length ? d.rows.map(r => `<div class="cr-card" data-pt="${esc(r.id)}"><div class="cr-row-between" style="gap:8px"><p class="cr-card-title" style="margin:0;min-width:0">${esc(r.name)}</p><span class="cr-chip ${r.active ? "ad-chip-live" : ""}">${r.active ? "Active" : "Off"}</span></div>
      <p class="cr-small">${esc((PCAT_.find(c => c[0] === r.category) || [0, r.category])[1])} \u00b7 ${esc(r.offer)} \u00b7 tier ${r.min_tier}+</p>
      ${ADMIN_EDIT.rewards === r.id ? pForm_(r) : `<div class="cr-btnrow" style="margin:0">${btn_("ptedit", r.id, "Edit")}${btn_("pttoggle", r.id, r.active ? "Turn off" : "Turn on")}${btn_("ptdel", r.id, "Delete")}</div>`}</div>`).join("") : '<p class="cr-small" style="margin-top:10px">No partners yet.</p>'}`; } });

// v0.9.38.0 (admin tile: Map & discoveries). Server: admin_map_overview (migration 208). Read-only, real counts, changes nothing.
const n0m_ = v => Number(v || 0).toLocaleString("en-AU");
ADMIN_GROUPS.push({ key: "map", sec: "community", label: "Map & discoveries",
  load: async () => await rpc("admin_map_overview"),
  body: d => { if (!d) return '<p class="cr-small">Loading\u2026</p>';
    const stat = (v, l) => `<div class="cr-card" style="flex:1;min-width:130px"><p class="cr-card-title" style="margin:0">${n0m_(v)}</p><p class="cr-small">${l}</p></div>`;
    const empty = !d.segments;
    return `<p class="cr-small">What the map and discovery system holds right now. Read-only.</p>
    ${empty ? '<div class="cr-card"><p class="cr-card-title">Road discovery is not loaded</p><p class="cr-small">There are no road segments or regions in the database yet, so no one can discover roads and the discovery counts stay at zero. The rules below are ready for when roads are loaded.</p></div>' : ""}
    <p class="cr-kicker" style="margin-top:10px">Discovery</p>
    <div class="cr-row-between" style="gap:8px;flex-wrap:wrap">${stat(d.regions, "regions")}${stat(d.segments, "road segments")}${stat(d.eligible_segments, "eligible segments")}</div>
    <div class="cr-row-between" style="gap:8px;flex-wrap:wrap">${stat(d.discovered, "roads discovered")}${stat(d.discoverers, "people discovering")}${stat(d.car_discovered, "car discoveries")}</div>
    <p class="cr-kicker" style="margin-top:10px">Speed bumps</p>
    <div class="cr-row-between" style="gap:8px;flex-wrap:wrap">${stat(d.bumps_total, "spots")}${stat(d.bumps_confirmed, "confirmed")}${stat(d.bumps_pending, "pending")}</div>
    <p class="cr-kicker" style="margin-top:10px">Which roads count</p>
    <div class="cr-card"><p class="cr-small">${(d.eligibility || []).map(r => `<span>${esc(r.highway)}: ${r.eligible ? "counts" : r.connector_only ? "connector only" : "does not count"}</span>`).join("<br>") || "No rules."}</p>${(d.excluded || []).length ? `<p class="cr-small" style="margin-top:8px">Excluded access: ${(d.excluded || []).map(esc).join(", ")}</p>` : ""}</div>
    <p class="cr-kicker" style="margin-top:10px">Saved places (${(d.places || []).length})</p>
    <div class="cr-card"><p class="cr-small">${(d.places || []).map(p => `<span>${esc(p.name)} \u00b7 ${esc(p.kind)}${p.is_public ? "" : " \u00b7 private"}</span>`).join("<br>") || "None."}</p><p class="cr-small" style="margin-top:8px">The app does not read this list yet. Meets and spots people see come from Events.</p></div>`; } });

// v0.9.38.0 (admin tile: Vehicle library). Server: admin_vehicles (migration 209). Read-only. No plates or mods are sent to the admin screen.
ADMIN_GROUPS.push({ key: "vehicles", sec: "community", label: "Vehicle library",
  load: async () => await rpc("admin_vehicles"),
  body: d => { if (!d) return '<p class="cr-small">Loading\u2026</p>';
    const stat = (v, l) => `<div class="cr-card" style="flex:1;min-width:130px"><p class="cr-card-title" style="margin:0">${n0m_(v)}</p><p class="cr-small">${l}</p></div>`;
    return `<p class="cr-small">The cars members have added to their garages. Read-only. Make and model are typed by members, so there is no fixed catalogue yet. Plates and mods are not shown here.</p>
    <div class="cr-row-between" style="gap:8px;flex-wrap:wrap">${stat(d.total, "cars")}${stat(d.owners, "owners")}${stat(d.public, "shown publicly")}${stat(d.with_photo, "with a photo")}</div>
    <p class="cr-kicker" style="margin-top:10px">Makes</p>
    <div class="cr-card"><p class="cr-small">${(d.makes || []).map(m => `${esc(m.make || "No make")}: ${m.n}`).join("<br>") || "None."}</p></div>
    <p class="cr-kicker" style="margin-top:10px">Cars</p>
    ${(d.cars || []).map(c => `<div class="cr-card" data-vh="${esc(c.id)}"><p class="cr-card-title" style="margin:0">${esc([c.year, c.make, c.model].filter(Boolean).join(" ") || "Unnamed car")}</p><p class="cr-small">${esc(c.colour || "No colour")} \u00b7 by ${esc(c.owner)} \u00b7 ${c.is_public ? "Public" : "Private"} \u00b7 ${c.photos} photo${c.photos === 1 ? "" : "s"}</p></div>`).join("") || '<p class="cr-small">No cars yet.</p>'}`; } });

// v0.9.38.0 (admin tile: App settings). Server: admin_app_settings / admin_save_beta (migration 210). Beta access: sign-ups on/off, member cap, optional new invite code.
// The current code is never sent to the screen. A blank code field keeps the current one.
Object.assign(ADMIN_ERRS, { bad_cap: "Cap must be at least the number of members now, and 500 at most.", bad_code: "Invite code: 4 to 30 characters." });
ADMIN_GROUPS.push({ key: "settings", sec: "community", label: "App settings",
  load: async () => await rpc("admin_app_settings"),
  body: d => { if (!d) return '<p class="cr-small">Loading\u2026</p>';
    return `<p class="cr-small">Who can join the beta. These are the only app settings stored in the database today.</p>${msg_("settings")}
    <div class="cr-card"><p class="cr-card-title">Beta access</p><p class="cr-small">${n0m_(d.users)} of ${n0m_(d.beta_cap)} places used \u00b7 sign-ups are ${d.beta_enabled ? "open" : "closed"}</p>
    <div class="cr-form">${chk_("bs-on", "Sign-ups open (people with the code can join)", d.beta_enabled)}${fld_("bs-cap", "Member cap", d.beta_cap, 'inputmode="numeric"')}${fld_("bs-code", "New invite code (leave blank to keep the current one)", "", 'autocomplete="off" autocapitalize="off"')}
    <p class="cr-small">Changing the code stops the old one working straight away. People already in are not affected. The code is never shown here.</p>
    <div class="cr-btnrow" style="margin:0">${btn_("bssave", "", "Save")}</div></div></div>
    <div class="cr-card"><p class="cr-card-title">Leaderboards</p><p class="cr-small">${d.boards_visible === "false" ? "Hidden from members" : "Visible to members"} \u00b7 changed in the Leaderboards tile.</p></div>`; } });
// v0.9.29.0: admin home is a tile menu (layout per Olly's reference; ice blue stays). A tile opens one page; XP & Levels shows two groups.
const ADMIN_PAGES = { xp: ["rules", "levels"] };
const adminPageGroups = k => k ? (ADMIN_PAGES[k] || [k]) : ["overview"];
const AD_ICO = {
  spots: '<circle cx="16.6" cy="7.4" r="2.2"/><path d="M3.5 19.5 9 11l4 5 2.8-3.3 4.7 6.8z"/>',
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 19c.6-3.4 3-5 6-5s5.4 1.6 6 5"/><path d="M16 5.3a3 3 0 010 5.4M18.5 19c-.2-2.2-1.2-3.7-2.8-4.5"/>',
  events: '<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M4 10h16M8.5 3v4M15.5 3v4"/>',
  clubs: '<circle cx="12" cy="8" r="3"/><circle cx="5.5" cy="10" r="2.2"/><circle cx="18.5" cy="10" r="2.2"/><path d="M6.5 19c.4-3 2.4-4.6 5.5-4.6s5.1 1.6 5.5 4.6M1.8 17c.3-2 1.6-3.2 3.7-3.2M22.2 17c-.3-2-1.6-3.2-3.7-3.2"/>',
  featured: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9 6.8 19.7l1-5.9L3.5 9.7l5.9-.8z"/>',
  challenges: '<path d="M8 4h8v5a4 4 0 01-8 0V4z"/><path d="M8 6H4.5c0 3 1.3 4.5 3.5 5M16 6h3.5c0 3-1.3 4.5-3.5 5M12 13v4M8.5 20h7M10 17h4"/>',
  achievements: '<circle cx="12" cy="9" r="5"/><path d="M9 13.5L7.5 21l4.5-2.5 4.5 2.5L15 13.5"/><path d="M12 6.8l.8 1.6 1.7.2-1.2 1.2.3 1.7-1.6-.8-1.6.8.3-1.7-1.2-1.2 1.7-.2z"/>',
  xp: '<path d="M4 7l4 5-4 5M10 7l4 5-4 5"/><path d="M16.5 7h3.5M16.5 12h3.5M16.5 17h3.5"/>',
  boards: '<rect x="4" y="11" width="4" height="9" rx="1"/><rect x="10" y="4" width="4" height="16" rx="1"/><rect x="16" y="8" width="4" height="12" rx="1"/>',
  map: '<path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 10-13 0c0 5.4 6.5 11 6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
  vehicles: '<path d="M4 15v-3l2-4.5A2 2 0 017.8 6h8.4a2 2 0 011.8 1.5L20 12v3M4 15h16M4 15v2.5M20 15v2.5"/><circle cx="8" cy="15" r="1"/><circle cx="16" cy="15" r="1"/>',
  rewards: '<path d="M3 11l5-4 4 1.5L16 7l5 4-4.5 4.5a2 2 0 01-2.8 0L12 14l-1.7 1.7a2 2 0 01-2.8 0z"/><path d="M8 7l-5 4M16 7l5 4"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8"/>',
  flags: '<path d="M6 21V4M6 5h11l-2 4 2 4H6"/>',
  bumps: '<path d="M3 17c3 0 3-6 6-6s3 6 6 6 3-3 6-3"/><path d="M3 20.5h18"/>',
  reset: '<path d="M4 12a8 8 0 112.6 5.9"/><path d="M4 5v5h5"/>',
  activity: '<path d="M3 12h4l2.5-6 4 12 2.5-6H21"/>',
  signups: '<circle cx="10" cy="8" r="3.2"/><path d="M4 19c.6-3.4 3-5 6-5s5.4 1.6 6 5M19 6v6M16 9h6"/>',
  cars: '<path d="M4 15v-3l2-4.5A2 2 0 017.8 6h8.4a2 2 0 011.8 1.5L20 12v3M4 15h16M4 15v2.5M20 15v2.5"/>',
  photos: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="M4 17l5-4.5 4 3.5 3-2.5 4.5 3.5"/>',
  live: '<path d="M3 12h4l2.5-6 4 12 2.5-6H21"/>',
  cruises: '<path d="M4 15v-3l2-4.5A2 2 0 017.8 6h8.4a2 2 0 011.8 1.5L20 12v3M4 15h16"/><circle cx="8" cy="15" r="1"/><circle cx="16" cy="15" r="1"/>',
  earners: '<circle cx="12" cy="9" r="5"/><path d="M9 13.5L7.5 21l4.5-2.5 4.5 2.5L15 13.5"/>',
  cal: '<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M4 10h16M8.5 3v4M15.5 3v4"/>'
};
const adIco = k => `<svg class="ad-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${AD_ICO[k] || ""}</svg>`;
// soon: true = the section is not built yet (plain "Coming soon", not tappable)
const ADMIN_TILES = [
  { key: "community", label: "Community", tiles: [
    { k: "users", ico: "users", t: "Users", s: "Manage accounts" },
    { k: "events", ico: "events", t: "Events", s: "Create & manage meets" },
    { k: "clubs", ico: "clubs", t: "Clubs", s: "Manage clubs & members" },
    { k: "featured", ico: "featured", t: "Featured content", s: "Home, events & promotions" },
    { k: "flags", ico: "flags", t: "Flags", s: "Review XP alerts" },
    { k: "bumps", ico: "bumps", t: "Speed bumps", s: "Review driver reports" },
    { k: "spots", ico: "spots", t: "Photo spots", s: "Approve & edit map spots" } ] },
  { key: "gameplay", label: "Gameplay", tiles: [
    { k: "challenges", ico: "challenges", t: "Challenges", s: "Daily / weekly / monthly" },
    { k: "achievements", ico: "achievements", t: "Achievements", s: "Create & edit unlocks" },
    { k: "xp", ico: "xp", t: "XP & Levels", s: "XP rules, rewards & tiers" },
    { k: "boards", ico: "boards", t: "Leaderboards", s: "View & manage ranks" },
    { k: "reset", ico: "reset", t: "Reset XP", s: "Restart everyone at 0" } ] },
  { key: "platform", label: "Platform", tiles: [
    { k: "map", ico: "map", t: "Map & discoveries", s: "Routes, spots & locations" },
    { k: "vehicles", ico: "vehicles", t: "Vehicle library", s: "Cars, trims & customisation" },
    { k: "rewards", ico: "rewards", t: "Rewards & partners", s: "Businesses & member perks" },
    { k: "settings", ico: "settings", t: "App settings", s: "Platform & feature config" },
    { k: "activity", ico: "activity", t: "Admin activity", s: "Every admin action" } ] }
];
const ADMIN_TITLES = { settings: "App settings", vehicles: "Vehicle library", map: "Map & discoveries", rewards: "Rewards & partners", clubs: "Clubs", events: "Events", featured: "Featured content", challenges: "Challenges", achievements: "Achievements", users: "Users", flags: "Flags", bumps: "Speed bumps", spots: "Photo spots", xp: "XP & Levels", boards: "Leaderboards", reset: "Reset XP", activity: "Admin activity" };
const adTile = t => t.soon
  ? `<div class="ad-tile ad-soon" aria-disabled="true">${adIco(t.ico)}<span class="ad-tt"><b>${t.t}</b><small>Coming soon</small></span></div>`
  : `<button class="ad-tile" data-act="admingroup" data-arg="${t.k}">${adIco(t.ico)}<span class="ad-tt"><b>${t.t}</b><small>${t.s}</small></span><span class="ad-chev">\u203a</span></button>`;
const adStat = (ico, v, l, loaded) => `<div class="ad-stat">${adIco(ico)}<b>${v == null ? (loaded ? "\u2014" : "\u2026") : Number(v).toLocaleString("en-AU")}</b><span>${l}</span></div>`;
const groupOf = k => ADMIN_GROUPS.find(g => g.key === k);

async function loadAdminGroup(k, force) {
  if (!IS_ADMIN || A_BUSY[k]) return;
  if (!force && A_[k] !== undefined) return;
  A_BUSY[k] = true; A_ERR[k] = "";
  try {
    if (k === "boards" && A_.rules === undefined) A_.rules = await groupOf("rules").load();   // the board form lists the rules
    A_[k] = await groupOf(k).load();
  } catch (e) { if (/not_admin/.test(e.message)) { IS_ADMIN = false; adminClear(); } else A_ERR[k] = "Could not load this section."; }
  A_BUSY[k] = false;
  if (typeof cur !== "undefined" && cur.v === "view-admin" && !cur.sub) draw();
}
function adminClear() { ADMIN_EDIT = { challenges: null, achievements: null, events: null, spots: null }; Object.keys(A_).forEach(k => delete A_[k]); ADMIN_USER = null; ADMIN_UD = null; ADMIN_OPEN = ""; }
function toggleAdminGroup(k) {
  if (!IS_ADMIN) return;
  ADMIN_OPEN = ADMIN_OPEN === k ? "" : k;
  adminPageGroups(ADMIN_OPEN).forEach(g => loadAdminGroup(g, false));
  draw();
}
// note 11: the Overview numbers follow the database on their own. One 20s poll, only while the Admin tab is on screen, the page is visible,
// the Overview group is open and nobody is typing (a redraw would eat the text). Refresh stays as the manual fallback.
const ADMIN_POLL_MS = 20000;
setInterval(() => {
  if (!IS_ADMIN || ADMIN_OPEN !== "" || ADMIN_USER || A_BUSY.overview) return;
  if (typeof cur === "undefined" || cur.v !== "view-admin" || cur.sub || document.hidden) return;
  const a = document.activeElement; if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) return;
  loadAdminGroup("overview", true);
}, ADMIN_POLL_MS);
function refreshAdmin() { (ADMIN_OPEN ? adminPageGroups(ADMIN_OPEN) : ["overview"]).forEach(g => loadAdminGroup(g, true)); draw(); }

// user page: summary, cars, XP log with per-row void and a reset for this person
async function openAdminUser(h) {
  ADMIN_USER = h; ADMIN_UD = null; ADMIN_OPEN = "users"; draw();
  try { const [d, lg] = await Promise.all([rpc("admin_user_detail", { p_handle: h }), rpc("admin_user_log", { p_handle: h })]); ADMIN_UD = Object.assign({}, d, { xplog: lg }); }
  catch (e) { if (/not_admin/.test(e.message)) { IS_ADMIN = false; adminClear(); } else ADMIN_UD = { error: "Could not load this user." }; }
  draw();
}
function closeAdminUser() { ADMIN_USER = null; ADMIN_UD = null; ADMIN_OPEN = "users"; draw(); }   // back lands on the Users group
function adminUserHtml() {
  const d = ADMIN_UD, vis = { public: "Open to cruise", friends: "Friends only", private: "Ghost mode" }, lg = d && d.xplog;
  const tile = (n, l) => `<div class="cr-stat"><b>${d && !d.error ? n : "\u2026"}</b><span>${l}</span></div>`;
  return `<div id="admin-section"><button class="cr-back" data-act="adminback">\u2039 Users</button><h2 class="cr-h2" style="margin:0">${esc(ADMIN_USER)}</h2>
  ${d && d.error ? `<div class="cr-card"><p class="cr-small">${esc(d.error)}</p></div>` : `
  <div class="cr-card"><p class="cr-card-title">Summary</p>
    <div class="cr-stats">${tile(d && d.cars.length, "Cars")}${tile(d && d.photos, "Photos")}${tile(d && vis[d.share_mode] || "", "Visibility")}</div>
    <p class="cr-small" style="margin-top:8px">${d ? `Joined ${when_(d.joined)} \u00b7 last seen ${when_(d.last_seen)}` : "Loading\u2026"}</p></div>
  <div class="cr-card"><p class="cr-card-title">Cars</p>${d ? (d.cars.length ? d.cars.map(c => `<p class="cr-build-line"><span><b style="color:var(--inkhi)">${esc([c.year, c.make, c.model].filter(Boolean).join(" "))}</b></span><b>${c.photos} photo${c.photos === 1 ? "" : "s"}</b></p>`).join("") : '<p class="cr-small">No cars yet.</p>') : '<p class="cr-small">Loading\u2026</p>'}</div>
  <div class="cr-card" id="admin-log-slot"><div class="cr-row-between"><p class="cr-card-title" style="margin:0">XP log</p><span class="cr-chip cr-xptext">${lg ? Number(lg.total).toLocaleString("en-AU") : "\u2026"} XP</span></div>${msg_("user")}
    ${lg ? (lg.rows.length ? lg.rows.map(r => `<div class="cr-build-line" data-entry="${r.id}" data-void="${!!r.void_at}" style="gap:8px"><span style="min-width:0;${r.void_at ? "text-decoration:line-through;opacity:.5" : ""}">${esc(r.label)} \u00b7 ${when_(r.at)}${r.void_at ? ` <i>voided: ${esc(r.void_reason || "")}</i>` : ""}</span><span style="display:flex;gap:6px;align-items:center"><b class="cr-xptext">${r.xp > 0 ? "+" : ""}${r.xp}</b>${r.void_at ? "" : btn_("voidentry", r.id, "Void")}</span></div>`).join("") : '<p class="cr-small">No XP yet.</p>') : '<p class="cr-small">Loading\u2026</p>'}
    ${lg && lg.rows.length ? btn_("resetuser", ADMIN_USER, "Reset this person to 0") : ""}</div>`}</div>`;
}

function adminScreenHtml() {
  if (!IS_ADMIN) return null;   // non-admins never get admin markup
  if (ADMIN_USER) return adminUserHtml();
  adminPageGroups(ADMIN_OPEN).forEach(g => { if (A_[g] === undefined && !A_BUSY[g]) setTimeout(() => loadAdminGroup(g, false), 0); });
  const busy = adminPageGroups(ADMIN_OPEN).some(g => A_BUSY[g]);
  const refresh = `<button class="cr-btn cr-btn-sm" data-variant="ghost" data-act="adminrefresh">${busy ? "Loading\u2026" : "Refresh"}</button>`;
  if (ADMIN_OPEN) {
    const gs = adminPageGroups(ADMIN_OPEN);
    return `<div id="admin-section"><button class="cr-back" data-act="admingroup" data-arg="">\u2039 Admin</button>
    <div class="cr-row-between"><h2 class="cr-title ad-h1" style="font-size:22px"><span class="cr-bars"><i></i><i></i><i></i></span>${esc(ADMIN_TITLES[ADMIN_OPEN] || ADMIN_OPEN)}</h2>${refresh}</div>
    ${gs.map(k => `<div class="cr-card ad-page" data-group="${k}">${gs.length > 1 ? `<p class="cr-kicker" style="margin-bottom:8px">${esc(groupOf(k).label)}</p>` : ""}${groupOf(k).body(A_[k])}${A_ERR[k] ? `<p class="cr-small">${esc(A_ERR[k])}</p>` : ""}</div>`).join("")}</div>`;
  }
  const d = A_.overview, o = d && d.o, x = d && d.x, ld = d !== undefined;
  return `<div id="admin-section">
  <div class="cr-row-between" style="align-items:flex-start"><div><h2 class="cr-title ad-h1"><span class="cr-bars"><i></i><i></i><i></i></span>Admin</h2><p class="ad-sub">Platform control centre</p></div>${refresh}</div>
  <div class="ad-over"><div class="cr-row-between"><div><h3 class="ad-h3">Overview</h3><p class="ad-sub2">Live platform activity</p></div><span class="ad-live"><i></i>LIVE</span></div>
    <div class="ad-stats3">${adStat("signups", o && o.signups, "Registered users", ld)}${adStat("live", o && o.live_now, "Live now", ld)}${adStat("cruises", o && o.active_cruises, "Active cruises", ld)}</div>
    <div class="ad-stats6">${adStat("signups", o && o.signups_7d, "Joined 7d", ld)}${adStat("cars", o && o.cars, "Cars", ld)}${adStat("photos", o && o.photos, "Photos", ld)}${adStat("cal", o && o.events, "Events", ld)}${adStat("xp", x && x.xp_7d, "XP awarded 7d", ld)}${adStat("earners", x && x.earners, "Earners", ld)}</div>
    <p class="cr-small" style="margin-top:8px">Visibility: ${o ? `${o.share_public} open, ${o.share_friends} friends, ${o.share_private} ghost` : "\u2026"} \u00b7 Beta cap: ${o ? o.cap : "\u2026"} \u00b7 Total XP: ${x ? Number(x.total_xp).toLocaleString("en-AU") : "\u2026"} \u00b7 Open flags: ${x ? x.open_flags : "\u2026"}</p>
    ${A_ERR.overview ? `<p class="cr-small">${esc(A_ERR.overview)}</p>` : ""}</div>
  ${ADMIN_TILES.map(sec => `<h3 class="ad-sec"><span class="cr-bars"><i></i><i></i><i></i></span>${sec.label}</h3><div class="ad-grid">${sec.tiles.map(adTile).join("")}</div>`).join("")}</div>`;
}

// ---- every admin write goes through here: validate, call the server function, reload that group, say what happened ----
async function adminDo(name, arg) {
  if (!IS_ADMIN) return;
  const done = async (group, text, key) => { if (key) A_MSG[key] = text; await loadAdminGroup(group, true); await loadXp(); draw(); };
  const fail = (key, e) => { A_MSG[key] = /not_admin/.test(e.message) ? "Not allowed." : e.message; draw(); };
  try {
    if (name === "featup" || name === "featdown" || name === "featrm" || name === "featadd" || name === "featreset") {
      const useAuto = async () => { await rpc("admin_reset_featured"); await loadDbEvents(); return done("featured", "Auto-fill only.", "featured"); };
      if (name === "featreset") return await useAuto();
      let ids = ftIds_(A_.featured).slice(); const i = ids.indexOf(arg);
      if (name === "featadd") { const v = (document.getElementById("ft-add") || {}).value; if (!featuredEligible(evById(v)) || ids.includes(v)) return; if (ids.length >= 5) { A_MSG.featured = ADMIN_ERRS.bad_count; return draw(); } ids.push(v); }
      else if (i < 0) return;
      else if (name === "featrm") { ids.splice(i, 1); if (!ids.length) return await useAuto(); }
      else { const j = name === "featup" ? i - 1 : i + 1; if (j < 0 || j >= ids.length) return; [ids[i], ids[j]] = [ids[j], ids[i]]; }
      await rpc("admin_save_featured", { p_ids: ids }); await loadDbEvents(); return done("featured", "Featured list updated.", "featured");
    }
    if (name === "clmembers") {
      if (A_.clubmem && A_.clubmem.id === arg) { A_.clubmem = null; return draw(); }
      A_.clubmem = { id: arg, rows: (await rpc("admin_club_members", { p_club: arg })) || [] }; return draw();
    }
    if (name === "cllisting") {
      const [cid, lst] = String(arg).split("~"); await rpc("admin_set_club_listing", { p_club: cid, p_listing: lst });
      return done("clubs", lst === "hidden" ? "Hidden from the finder." : "Back in the finder.", "clubs");
    }
    if (name === "ptedit") { ADMIN_EDIT.rewards = arg || null; A_MSG.rewards = ""; return draw(); }
    if (name === "pttoggle") {
      const r = ((A_.rewards || {}).rows || []).find(x => x.id === arg); if (!r) return;
      await rpc("admin_save_partner", { p_id: r.id, p_name: r.name, p_category: r.category, p_offer: r.offer, p_descr: r.descr, p_min_tier: r.min_tier, p_url: r.url, p_active: !r.active });
      await loadDbEvents(); return done("rewards", (r.active ? "Turned off " : "Turned on ") + r.name + ".", "rewards");
    }
    if (name === "ptdel") {
      const r = ((A_.rewards || {}).rows || []).find(x => x.id === arg); if (!r) return;
      if (!window.confirm("Delete " + r.name + "? This cannot be undone.")) return;
      await rpc("admin_delete_partner", { p_id: r.id }); ADMIN_EDIT.rewards = null; await loadDbEvents(); return done("rewards", "Deleted " + r.name + ".", "rewards");
    }
    if (name === "ptsave") {
      const nw = arg === "new", u = gv("pt-url");
      if (gv("pt-name").length < 2) { A_MSG.rewards = ADMIN_ERRS.bad_name; return draw(); }
      if (!gv("pt-offer")) { A_MSG.rewards = ADMIN_ERRS.bad_offer; return draw(); }
      if (u && !/^https?:\/\/[^ ]{3,300}$/.test(u)) { A_MSG.rewards = ADMIN_ERRS.bad_url; return draw(); }
      await rpc("admin_save_partner", { p_id: nw ? null : arg, p_name: gv("pt-name"), p_category: gv("pt-cat"), p_offer: gv("pt-offer"), p_descr: gv("pt-descr"), p_min_tier: Number(gv("pt-tier")), p_url: u, p_active: gc("pt-active") });
      const sn = gv("pt-name"); ADMIN_EDIT.rewards = null; await loadDbEvents(); return done("rewards", "Saved " + sn + ".", "rewards");
    }
    if (name === "bssave") {
      const cap = gnum("bs-cap", NaN), code = gv("bs-code");
      if (!(cap >= 1 && cap <= 500)) { A_MSG.settings = ADMIN_ERRS.bad_cap; return draw(); }
      if (code && (code.length < 4 || code.length > 30)) { A_MSG.settings = ADMIN_ERRS.bad_code; return draw(); }
      await rpc("admin_save_beta", { p_enabled: gc("bs-on"), p_cap: Math.round(cap), p_code: code });
      return done("settings", code ? "Saved. The invite code is changed." : "Saved.", "settings");
    }
    if (name === "evedit") { ADMIN_EDIT.events = arg || null; A_MSG.events = ""; return draw(); }
    if (name === "evfind") {
      const q = gv("ev-place"); if (!q) { A_MSG.events = "Type the place first."; return draw(); }
      const keep = { n: gv("ev-name"), k: gv("ev-kind"), l: gv("ev-label"), c: gv("ev-club"), b: (document.getElementById("ev-blurb") || {}).value || "" };
      let res; try { res = await geocode(q); } catch (e) { A_MSG.events = "Search failed. Enter latitude and longitude by hand."; return draw(); }
      if (!res.length) { A_MSG.events = "No match. Try a fuller address or enter the pin by hand."; return draw(); }
      const ids = ["ev-name", "ev-label", "ev-start", "ev-end", "ev-place", "ev-club", "ev-blurb", "ev-xp", "ev-going", "ev-kind", "ev-scene", "ev-icon"], vals = {}; ids.forEach(i => { const e = document.getElementById(i); if (e) vals[i] = e.value; });
      const pub = gc("ev-pub"); A_MSG.events = "Pin set to " + res[0].name + (res[0].sub ? ", " + res[0].sub : "") + ". Check it, then save.";
      ADMIN_EDIT.events = ADMIN_EDIT.events || "new"; draw();
      ids.forEach(i => { const e = document.getElementById(i); if (e && vals[i] !== undefined) e.value = vals[i]; });
      const la = document.getElementById("ev-lat"), lo = document.getElementById("ev-lon"); if (la) la.value = res[0].lat.toFixed(5); if (lo) lo.value = res[0].lon.toFixed(5);
      const pe = document.getElementById("ev-pub"); if (pe) pe.checked = pub; return;
    }
    if (name === "evtoggle") {
      const r = (A_.events || []).find(x => x.id === arg); if (!r) return;
      await rpc("admin_save_event", { p_id: r.id, p_kind: r.kind, p_label: r.label, p_name: r.name, p_date: r.raw_date, p_going: r.going, p_scene: r.scene, p_icon: r.icon, p_place: r.place, p_club: r.club, p_blurb: r.blurb, p_xp: r.xp, p_lat: r.lat, p_lon: r.lon, p_published: !r.published });
      await loadDbEvents(); return done("events", (r.published ? "Unpublished " : "Published ") + r.name + ".", "events");
    }
    if (name === "evdel") {
      const r = (A_.events || []).find(x => x.id === arg); if (!r) return;
      if (!window.confirm("Delete " + r.name + "? This cannot be undone.")) return;
      await rpc("admin_delete_event", { p_id: r.id }); ADMIN_EDIT.events = null; await loadDbEvents(); return done("events", "Deleted " + r.name + ".", "events");
    }
    if (name === "evsave") {
      const nm = gv("ev-name"), nw = arg === "new", raw = evRaw_(gv("ev-start"), gv("ev-end")), la = gv("ev-lat"), lo = gv("ev-lon"), xp = gnum("ev-xp", NaN), go = gnum("ev-going", NaN);
      if (!gv("ev-name")) { A_MSG.events = ADMIN_ERRS.bad_name; return draw(); }
      const keepRaw = !raw && !nw ? ((A_.events || []).find(x => x.id === arg) || {}).raw_date : raw;
      if (!keepRaw) { A_MSG.events = ADMIN_ERRS.bad_date; return draw(); }
      if (!gv("ev-place")) { A_MSG.events = ADMIN_ERRS.bad_place; return draw(); }
      if (!(xp >= 0 && xp <= 2000)) { A_MSG.events = "XP must be 0 to 2,000."; return draw(); }
      if (!(go >= 0)) { A_MSG.events = ADMIN_ERRS.bad_going; return draw(); }
      if ((la === "") !== (lo === "") || (la !== "" && (isNaN(Number(la)) || isNaN(Number(lo))))) { A_MSG.events = ADMIN_ERRS.bad_pin; return draw(); }
      const sMs = evLocalToMs(gv("ev-start")), eEnd = gv("ev-end"), eMs = sMs && eEnd ? evLocalToMs(gv("ev-start").slice(0, 10) + "T" + eEnd) : NaN;
      const endMs = Number.isFinite(eMs) && eMs > sMs ? eMs : (Number.isFinite(eMs) && Number.isFinite(sMs) ? eMs + 86400000 : NaN);   // overnight meets end after midnight
      try {
        await rpc("admin_save_timed_event", { p_id: nw ? null : arg, p_kind: gv("ev-kind"), p_label: gv("ev-label"), p_name: gv("ev-name"), p_date: keepRaw, p_going: Math.round(go), p_scene: gv("ev-scene"), p_icon: gv("ev-icon"), p_place: gv("ev-place"), p_club: gv("ev-club"), p_blurb: (document.getElementById("ev-blurb") || {}).value.trim(), p_xp: Math.round(xp), p_lat: la === "" ? null : Number(la), p_lon: lo === "" ? null : Number(lo), p_published: gc("ev-pub"), p_starts_at: Number.isFinite(sMs) ? new Date(sMs).toISOString() : null, p_ends_at: Number.isFinite(endMs) ? new Date(endMs).toISOString() : null, p_event_club_id: null, p_event_host_handle: gv("ev-host") || null });
      } catch (err) { A_MSG.events = ADMIN_ERRS[err.message] || err.message; return draw(); }
      ADMIN_EDIT.events = null; await loadDbEvents(); return done("events", "Saved " + nm + ".", "events");
    }
    if (name === "chedit" || name === "acedit") { const g = name === "chedit" ? "challenges" : "achievements"; ADMIN_EDIT[g] = arg || null; A_MSG[g] = ""; return draw(); }
    if (name === "chtoggle" || name === "actoggle") {
      const g = name === "chtoggle" ? "challenges" : "achievements", r = (A_[g] && A_[g].rows || []).find(x => x.key === arg);
      if (!r) return;
      await rpc(g === "challenges" ? "admin_set_challenge_active" : "admin_set_achievement_active", { p_key: arg, p_active: !r.active });
      return done(g, (r.active ? "Retired " : "Restored ") + r.name + ".", g);
    }
    if (name === "chsave") {
      const nw = arg === "new", k = nw ? gv("ch-key").toLowerCase() : arg, xp = gnum("ch-xp", NaN), tg = gnum("ch-target", NaN);
      if (!/^[a-z0-9_]{3,40}$/.test(k)) { A_MSG.challenges = ADMIN_ERRS.bad_key; return draw(); }
      if (!gv("ch-name")) { A_MSG.challenges = ADMIN_ERRS.bad_name; return draw(); }
      if (!(xp >= 0 && xp <= 20000)) { A_MSG.challenges = ADMIN_ERRS.bad_xp; return draw(); }
      if (!(tg > 0)) { A_MSG.challenges = ADMIN_ERRS.bad_target; return draw(); }
      const st = gv("ch-starts"), en = gv("ch-ends");
      if (st && en && new Date(en) <= new Date(st)) { A_MSG.challenges = ADMIN_ERRS.bad_window; return draw(); }
      await rpc("admin_save_challenge", { p_key: k, p_name: gv("ch-name"), p_descr: gv("ch-descr"), p_pool: gv("ch-pool"), p_xp: Math.round(xp), p_stat: gv("ch-stat"), p_target: tg, p_active: gc("ch-on"), p_starts: st ? new Date(st).toISOString() : null, p_ends: en ? new Date(en).toISOString() : null });
      ADMIN_EDIT.challenges = null; return done("challenges", "Saved " + gv("ch-name") + ".", "challenges");
    }
    if (name === "acsave") {
      const nw = arg === "new", k = nw ? gv("ac-key").toLowerCase() : arg, xp = gnum("ac-xp", NaN), tg = gnum("ac-target", NaN);
      if (!/^[a-z0-9_]{3,40}$/.test(k)) { A_MSG.achievements = ADMIN_ERRS.bad_key; return draw(); }
      if (!gv("ac-name")) { A_MSG.achievements = ADMIN_ERRS.bad_name; return draw(); }
      if (!(xp >= 0 && xp <= 20000)) { A_MSG.achievements = ADMIN_ERRS.bad_xp; return draw(); }
      if (!(tg > 0)) { A_MSG.achievements = ADMIN_ERRS.bad_target; return draw(); }
      await rpc("admin_save_achievement", { p_key: k, p_name: gv("ac-name"), p_descr: gv("ac-descr"), p_category: gv("ac-cat"), p_rarity: gv("ac-rarity"), p_xp: Math.round(xp), p_stat: gv("ac-stat"), p_target: tg, p_secret: gc("ac-secret"), p_active: gc("ac-on"), p_icon: gv("ac-icon") });
      ADMIN_EDIT.achievements = null; return done("achievements", "Saved " + gv("ac-name") + ".", "achievements");
    }
    if (name === "saverule" || name === "addrule") {
      const k = name === "addrule" ? gv("ru-new-key").toLowerCase() : arg, p = "ru-" + (name === "addrule" ? "new" : k) + "-";
      const label = gv(p + "label"), xp = gnum(p + "xp", NaN);
      if (!/^[a-z][a-z0-9_]{1,31}$/.test(k)) { A_MSG.rules = "Key: 2 to 32 characters, a-z, 0-9 and _, starting with a letter."; return draw(); }
      if (label.length < 2 || !(xp >= 0)) { A_MSG.rules = "Needs a label and an XP of 0 or more."; return draw(); }
      const cap = name === "addrule" ? 10 : gnum(p + "cap", null), cd = name === "addrule" ? 0 : gnum(p + "cd", 0), bu = name === "addrule" ? 10 : gnum(p + "burst", 10);
      if ([cap, cd, bu].some(v => v !== null && isNaN(v))) { A_MSG.rules = "Cap, cooldown and flag level must be numbers."; return draw(); }
      await rpc("admin_save_rule", { p_key: k, p_label: label, p_xp: Math.round(xp), p_enabled: name === "addrule" ? true : gc(p + "on"), p_daily_cap: cap, p_cooldown_s: cd, p_burst_n: bu });
      return done("rules", "Saved " + k + ".", "rules");
    }
    if (name === "savelevels") {
      const nums = (A_.levels || [1, 2, 3, 4, 5]).map(l => l.level || l);   // five ranks since v0.9.9.2 (Elite added)
      const ls = nums.map(n => ({ level: n, name: gv("lv-" + n + "-name"), at: n === 1 ? 0 : gnum("lv-" + n + "-at", NaN), perk: gv("lv-" + n + "-perk") }));
      if (ls.some(l => l.name.length < 2 || isNaN(l.at))) { A_MSG.levels = "Every tier needs a name and a number."; return draw(); }
      for (let i = 1; i < ls.length; i++) if (ls[i].at <= ls[i - 1].at) { A_MSG.levels = "Each tier needs more XP than the one before."; return draw(); }
      await rpc("admin_save_levels", { p_levels: ls });
      return done("levels", "Levels saved.", "levels");
    }
    if (name === "boardsmaster") { await rpc("admin_set_boards_master", { p_visible: arg === "on" }); return done("boards", arg === "on" ? "Leaderboards are now shown." : "Leaderboards are now hidden from everyone.", "boards"); }
    if (name === "saveboard" || name === "addboard") {
      const id = name === "addboard" ? null : Number(arg), p = "bd-" + (name === "addboard" ? "new" : id) + "-", nm = gv(p + "name");
      if (nm.length < 2) { A_MSG.boards = "A board needs a name."; return draw(); }
      const top = name === "addboard" ? 20 : gnum(p + "top", 20); if (!(top >= 3 && top <= 100)) { A_MSG.boards = "Show top: 3 to 100."; return draw(); }
      await rpc("admin_save_board", { p_id: id, p_name: nm, p_rule_key: name === "addboard" ? "" : (document.getElementById(p + "rule") || {}).value || "", p_period: (document.getElementById(p + "period") || {}).value || "week", p_top_n: Math.round(top), p_visible: name === "addboard" ? true : gc(p + "vis"), p_sort: null });
      return done("boards", "Saved " + nm + ".", "boards");
    }
    if (name === "resetboard") { if (!confirm("Restart this board from zero? Nobody's XP changes.")) return; await rpc("admin_reset_board", { p_id: Number(arg) }); return done("boards", "Board reset.", "boards"); }
    if (name === "delboard") { if (!confirm("Delete this board?")) return; await rpc("admin_delete_board", { p_id: Number(arg) }); return done("boards", "Board deleted.", "boards"); }
    if (name === "bumpok" || name === "bumprej") { await rpc("admin_bump_set", { p_id: Number(arg), p_status: name === "bumpok" ? "confirmed" : "rejected" }); return done("bumps", name === "bumpok" ? "Confirmed. It now steers routes." : "Rejected.", "bumps"); }
    if (name === "bumpdel") { if (!confirm("Delete this bump?")) return; await rpc("admin_bump_delete", { p_id: Number(arg) }); return done("bumps", "Deleted.", "bumps"); }
    if (name === "spotok" || name === "spotrej") { await rpc("admin_spot_set", { p_id: Number(arg), p_status: name === "spotok" ? "live" : "rejected" }); return done("spots", name === "spotok" ? "Approved. It is on the map." : "Rejected.", "spots"); }
    if (name === "spotdel") { if (!confirm("Delete this spot?")) return; const r = await rpc("admin_spot_delete", { p_id: Number(arg) }); if (!MOCK && r && r.photos) { const all2 = []; r.photos.forEach(p => { if (p.path) all2.push(p.path); if (p.thumb_path) all2.push(p.thumb_path); }); if (all2.length) { await deleteFiles(all2, "spot-photos").catch(() => {}); await deleteFiles(all2, "spot-photos-pending").catch(() => {}); } } return done("spots", "Deleted.", "spots"); }   // v0.9.41.2: the row cascade leaves files behind; remove them from both buckets
    if (name === "spotedit") { ADMIN_EDIT.spots = Number(arg); return draw(); }
    if (name === "spotcancel") { ADMIN_EDIT.spots = null; return draw(); }
    if (name === "spotsave") { const nm2 = gv("sp-name"); if (nm2.length < 2) { A_MSG.spots = "A spot needs a name (2+ characters)."; return draw(); } await rpc("admin_spot_edit", { p_id: Number(arg), p_name: nm2, p_category: (document.getElementById("sp-cat") || {}).value || "other", p_notes: gv("sp-notes"), p_address: gv("sp-address") }); ADMIN_EDIT.spots = null; return done("spots", "Saved.", "spots"); }
    if (name === "phok") {
      const all = [...((A_.spots && A_.spots.p) || []), ...((A_.spots && A_.spots.l) || [])], ph = all.flatMap(s => s.photos || []).find(p => String(p.id) === String(arg));
      if (!ph) { A_MSG.spots = "Reload the page, the photo list changed."; return draw(); }
      if (!MOCK) {   // promotion: copy private -> public BEFORE the row goes live, so nothing public is ever pending
        await deleteFiles([ph.path, ph.thumb_path], "spot-photos").catch(() => {});   // v0.9.41.2: clear residue from an interrupted earlier approve so the re-copy cannot hit a duplicate
        try {
          await storageCall("POST", "spot-photos/" + ph.path, await storageGet("spot-photos-pending/" + ph.path), "image/jpeg");
          await storageCall("POST", "spot-photos/" + ph.thumb_path, await storageGet("spot-photos-pending/" + ph.thumb_path), "image/jpeg");
        } catch (e) { A_MSG.spots = "Could not publish the photo files. Try again."; return draw(); }
      }
      await rpc("admin_photo_set", { p_photo_id: Number(arg), p_status: "live" });
      return done("spots", "Photo approved. It is public now.", "spots");
    }
    if (name === "phrej") { const r = await rpc("admin_photo_set", { p_photo_id: Number(arg), p_status: "rejected" }); if (!MOCK && r && r.path) await deleteFiles([r.path, r.thumb_path], "spot-photos").catch(() => {}); return done("spots", "Photo rejected.", "spots"); }   // v0.9.41.2: a rejected photo must not keep a public copy from an interrupted approve
    if (name === "phdel") { if (!confirm("Delete this photo?")) return; const r = await rpc("admin_photo_set", { p_photo_id: Number(arg), p_status: "deleted" }); if (!MOCK && r && r.path) { await deleteFiles([r.path, r.thumb_path], "spot-photos").catch(() => {}); await deleteFiles([r.path, r.thumb_path], "spot-photos-pending").catch(() => {}); } return done("spots", "Photo deleted.", "spots"); }   // v0.9.41.2: both buckets always - an interrupted approve can leave a public copy on a pending row
    if (name === "resolveflag") { await rpc("admin_resolve_flag", { p_id: Number(arg) }); A_[ "flags" ] = undefined; await loadAdminGroup("flags", true); return draw(); }
    if (name === "viewuser") { return openAdminUser(arg); }
    if (name === "voidentry") {
      const why = prompt("Why void this entry?", "exploit"); if (why === null) return;
      await rpc("admin_void_entry", { p_id: Number(arg), p_reason: why }); A_MSG.user = "Entry voided."; await openAdminUser(ADMIN_USER); return;
    }
    if (name === "resetuser") { if (!confirm("Set " + arg + " back to 0 XP? The rows are kept as voided.")) return; await rpc("admin_reset_user", { p_handle: arg, p_reason: "admin reset" }); A_MSG.user = "Reset to 0."; await openAdminUser(arg); return; }
    if (name === "resetall") {
      if (gv("rs-confirm") !== "RESET ALL") { A_MSG.reset = "Type RESET ALL to confirm."; return draw(); }
      if (!confirm("Set EVERYONE back to 0 XP?")) return;
      const n = await rpc("admin_reset_all", { p_confirm: "RESET ALL", p_reason: gv("rs-reason") || "reset all" });
      A_MSG.reset = "Done. " + n + " entries voided. Everyone is at 0."; await loadXp(); draw(); return;
    }
  } catch (e) { const tg_ = /^ev/.test(name) ? "events" : /^feat/.test(name) ? "featured" : /^cl/.test(name) ? "clubs" : /^pt/.test(name) ? "rewards" : /^bs/.test(name) ? "settings" : ""; if (tg_) { A_MSG[tg_] = adErr_(e); return draw(); }   // v0.9.38.0: server errors land on the tile that raised them, in plain words
    if (/^ch/.test(name) || /^ac(edit|save|toggle)/.test(name)) { const g = /^ch/.test(name) ? "challenges" : "achievements"; A_MSG[g] = adErr_(e); return draw(); } fail(name.indexOf("rule") >= 0 ? "rules" : name.indexOf("level") >= 0 ? "levels" : name.indexOf("board") >= 0 ? "boards" : name === "resetall" ? "reset" : "user", e); }
}

// ---- SOCIAL (v0.9.6): friending, the other-user card, the bell. One directed table on the server (follows); mutual = friends. ----
// States from my side: none | friended (I friended them) | fan (they friended me) | friends (both).
// v0.9.12.1 (note 16): one way to render a person's name that opens their Cruising License. Every entry point uses it.
const unName = h => `<button class="cr-namelink" data-act="license" data-arg="${esc(h)}" aria-label="Open ${esc(h)} cruising licence">${esc(h)}</button>`;   // v0.9.23: every other-user name opens the one shared profile card
const lcName = h => `<button class="cr-namelink" data-act="license" data-arg="${esc(h)}">${esc(h)}</button>`;
const LIC = {};   // handle -> license payload | 'loading' | {available:false}
async function licenseLoad(h) {
  LIC[h] = "loading";
  try { LIC[h] = await rpc("public_license", { p_handle: h }); } catch (e) { LIC[h] = { available: false }; }
  if (cur.sub === "license" && cur.arg === h) draw();
}
const SOC = { card: null, popup: null, handle: null, lists: null, tab: "admirers", notif: { unread: 0, items: [] }, busy: false, msg: "" };
// ONE place for the friends wording. Server/state keys (friended, fan, friended_by) are unchanged; only these strings are shown.
const LBL = { following: "Following", admirers: "Admirers", friends: "Friends", admiresYou: "Admires you", noAdmirers: "No admirers yet. When someone follows you, they show here.", noFollowing: "Not following anyone yet.", noFriends: "No friends yet. When you and someone else follow each other, they show here.", unfriend: "Unfriend", unfollow: "Unfollow", remove: "Remove", followBack: "Follow back", introAdmirers: "They follow you. Follow back to make it mutual.", introFollowing: "You follow them. Friends when they follow back.", introFriends: "You both follow each other.", bellEmpty: "Nothing yet. When someone adds you, it shows up here." };
const FR_LABEL = { none: "Add friend", fan: "Add friend", friended: LBL.following, friends: LBL.friends };
const FR_ERR = { not_available: "That person isn't available right now.", too_many_friends: "You've reached the friend limit.", not_signed_in: "Sign in first." };
const socErr = e => FR_ERR[e && e.message] || (e && e.message) || "Something went wrong.";
const closeX = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';

function updateBell() {
  document.querySelectorAll(".cr-ping").forEach(p => { p.hidden = !(SOC.notif.unread > 0); });
  document.querySelectorAll('[data-act="bell"]').forEach(b => b.setAttribute("aria-label", SOC.notif.unread > 0 ? "Notifications, " + SOC.notif.unread + " new" : "Notifications"));
}
async function refreshNotifs() {
  if (!ME) return;
  try { SOC.notif = (await rpc("my_notifications")) || { unread: 0, items: [] }; } catch (e) { return; }
  updateBell(); if (cur.sub === "notifs") draw();
}
async function loadSocial() { await refreshNotifs(); try { SOC.lists = await rpc("my_friends"); } catch (e) { SOC.lists = null; } }
// live: the bell, plus friends counts/lists wherever they show - the Friends page and the Profile row (5 s, the map cadence)
setInterval(() => { if (!ME || document.hidden) return; refreshNotifs(); const onSocial = cur.sub === "friends" || (cur.v === "view-profile" && !cur.sub); if (onSocial && !SOC.busy) loadSocial().then(() => { if (onSocial && !SOC.busy) draw(); }); }, 5000);

// ---- the card that opens when you tap another cruiser's dot ----
// Anchoring (v0.9.8.1): a fixed shift in the popup offset moves the TIP off the dot (Olly's screenshot), and maplibre's own
// auto anchor only compares the point against half the card size, which lets a wide card overflow on narrow screens. For a
// card wider than half the viewport there are dot positions where no maplibre anchor keeps both the card on screen and the
// tip on the dot, so we do the geometry ourselves every frame: the card sits above (or below) the dot, horizontally clamped
// to the map with 8px margins, and the tip slides along the card edge (--tipx) so its apex stays exactly on the dot. Runs on
// map 'move', on content swap, and when the dot itself drives (the nearby refresh in beta.js calls ucSyncAnchor).
function ucSyncAnchor() {
  if (!SOC.popup || !SOC.handle || !map) return;
  const m = dotMarkers.get(SOC.handle); if (!m) return;
  const el = SOC.popup.getElement(); if (!el || !el.isConnected) return;
  const c = map.getContainer(), p = map.project(m.getLngLat());
  const w = el.offsetWidth, h = el.offsetHeight, mw = c.clientWidth, mh = c.clientHeight, mrg = 8, off = 12;
  const above = p.y - off - h >= mrg || p.y + off + h > mh - mrg;   // prefer above; go below when above does not fit and below does
  const left = Math.round(Math.min(Math.max(p.x - w / 2, mrg), Math.max(mrg, mw - mrg - w)));
  const dx = left - Math.round(p.x - w / 2), anchor = above ? "bottom" : "top";
  if (SOC.popup.options.anchor !== anchor) SOC.popup.options.anchor = anchor;
  SOC.popup.options.offset = above ? [dx, -off] : [dx, off];
  el.style.setProperty("--tipx", Math.round(p.x - left - 10) + "px");   // 10 = half the tip's 20px outer width
  SOC.popup.setLngLat(m.getLngLat());   // applies anchor/offset and keeps the tip on a driving dot
}
function ucCloseAll() { if (SOC.popup) { if (map) map.off('move', ucSyncAnchor); SOC.popup.remove(); SOC.popup = null; } SOC.handle = null; }   // keep SOC.card: an open vehicle page still reads it
function ucInner(card, handle) {
  const x = `<button class="cr-ux" data-act="ucclose" aria-label="Close">${closeX}</button>`;
  if (card === "loading") return `<div class="cr-ucard">${x}<p class="cr-card-title">${esc(handle)}</p><p class="cr-small">Loading\u2026</p></div>`;
  if (!card || !card.available) return `<div class="cr-ucard">${x}<p class="cr-card-title">${esc(handle)}</p><p class="cr-small">No longer available.</p></div>`;
  const c = card.car, st = card.state;
  return `<div class="cr-ucard" data-ucard="${esc(card.handle)}">${x}<p class="cr-card-title">${lcName(card.handle)}</p>
  ${c ? carCardHtml(c, 0, { cls: "cr-cc-pop", main: act("sub", "ucar"), aria: "View " + c.make + " " + c.model, cover: (c.photos || []).length ? { path: c.photos[0].path, url: c.photos[0].url } : null }) : '<p class="cr-small">No car added yet.</p>'}
  <div class="cr-ububbles"><button class="cr-btn cr-btn-sm" id="uc-view" data-act="sub" data-arg="ucar" ${c ? "" : "disabled"}>View vehicle</button><button class="cr-btn cr-btn-sm" id="uc-friend" data-state="${st}" ${st === "friended" || st === "friends" ? 'data-variant="done"' : ""} data-act="ucfriend">${FR_LABEL[st] || "Add friend"}</button></div>${typeof window.__sessCtl === "object" && window.__sessCtl.leader() && window.__sessCtl.member(card.handle) ? `<div class="cr-ububbles"><button class="cr-btn cr-btn-sm" data-variant="ghost" data-act="uckick">Remove from cruise</button></div>` : ""}${SOC.msg ? `<p class="cr-small" style="margin-top:6px">${esc(SOC.msg)}</p>` : ""}</div>`;
}
async function openUserCard(handle) {
  ucCloseAll(); SOC.msg = ""; SOC.handle = handle;
  const m = dotMarkers.get(handle) || (map ? { getLngLat: () => map.getCenter() } : null);   // v0.9.9: cruise members can lack a live dot (aged out of the feed); the card still opens, centred on the map
  if (!m || !map) return;
  const cw = Math.min(300, window.innerWidth - 16);
  SOC.popup = new maplibregl.Popup({ closeButton: false, maxWidth: cw + "px", offset: 12, anchor: "bottom", className: "cr-upop" })
    .setLngLat(m.getLngLat()).setHTML(ucInner("loading", handle)).addTo(map);
  SOC.popup.on("close", () => { if (SOC.handle === handle) { if (map) map.off('move', ucSyncAnchor); SOC.handle = null; SOC.popup = null; } });
  map.on('move', ucSyncAnchor); ucSyncAnchor();
  let card = null; try { card = await rpc("user_card", { p_handle: handle }); } catch (e) { card = null; }
  if (SOC.handle !== handle || !SOC.popup) return;
  SOC.card = card; if (card && card.available && card.car) PHOTOS[card.car.id] = (card.car.photos || []).map(p => ({ id: p.path, car_id: card.car.id, path: p.path, url: p.url, is_cover: !!p.is_cover, crop: p.crop || null })).sort((a, b) => (b.is_cover ? 1 : 0) - (a.is_cover ? 1 : 0));   // v0.9.26.9: cover first, then the gallery, and keep the owner's saved cover framing
  SOC.popup.setHTML(ucInner(card, handle)); ucSyncAnchor();
  if (typeof cur === "object" && cur && cur.sub === "ucar" && typeof draw === "function") draw();   // v0.9.9.4: the open vehicle page snaps to this user as soon as their card lands
}
function ucRepaint() { if (SOC.popup && SOC.card) { SOC.popup.setHTML(ucInner(SOC.card, SOC.handle)); ucSyncAnchor(); } }
async function ucFriend() {
  const c = SOC.card; if (!c || !c.available || SOC.busy) return;
  SOC.busy = true; SOC.msg = "";
  try {
    if (c.state === "friended" || c.state === "friends") {
      if (!confirm("Unfriend " + c.handle + "?")) { SOC.busy = false; return; }
      c.state = (await rpc("remove_friend", { p_handle: c.handle })).state;
    } else c.state = (await rpc("add_friend", { p_handle: c.handle })).state;
    SOC.lists = null; loadSocial();
  } catch (e) { SOC.msg = socErr(e); }
  SOC.busy = false; ucRepaint();
}
// one shared list-row action for the bell and the Friends page (friend back / unfriend)
async function socAct(kind, handle) {
  if (SOC.busy) return; SOC.busy = true;
  try {
    if (kind === "unfriend" || kind === "unfollow" || kind === "remove") { if (!confirm((kind === "unfriend" ? LBL.unfriend : kind === "remove" ? LBL.remove : LBL.unfollow) + " " + handle + "?")) { SOC.busy = false; return; } await rpc(kind === "remove" ? "remove_admirer" : "remove_friend", { p_handle: handle }); }
    else await rpc("add_friend", { p_handle: handle });
  } catch (e) { say(socErr(e)); }
  SOC.busy = false; await loadSocial();
  if (SOC.card && SOC.card.handle === handle) { try { SOC.card = await rpc("user_card", { p_handle: handle }); ucRepaint(); } catch (e) {} }
  draw();
}

// ---- pages: View vehicle (read-only), the bell, Friends ----
function ucarPageHtml() {
  const card = SOC.card;
  if (!card || (SOC.handle && card.handle !== SOC.handle)) return subHead("Back") + '<p class="cr-note">Loading\u2026</p>';   // v0.9.9.4: never paint the previous user's car while this one loads
  const c = card.car;
  if (!card.available || !c) return subHead("Back") + '<p class="cr-note">That car is no longer available.</p>';
  const ph = PHOTOS[c.id] || [], cv = ph.find(p => p.is_cover) || ph[0] || null, row = (a, b, html) => b ? `<tr><td>${a}</td><td>${html ? b : esc(b)}</td></tr>` : "";   // v0.9.26.8: html=true for a value that is already safe markup (the Owner name button); it was being escaped and printed as raw code
  return `${subHead("Back")}<div class="cr-hero ${ph.length ? "cr-hero-tap" : ""}" ${ph.length ? act("pvopen", c.id, 0) : ""} role="${ph.length ? "button" : "img"}">${cv ? coverImgHtml(cv, "cr-hero-img") : scene("night", "cr-hero-img")}<div class="cr-hero-text"><p class="cr-kicker">${esc(card.handle)}</p><p class="cr-hero-title">${esc(c.make + " " + c.model)}</p></div></div>
  <div class="cr-card"><table class="cr-specs"><tbody>${row("Year", c.year)}${row("Colour", c.colour)}${row("Plate", c.plate)}${row("Owner", unName(card.handle), true)}</tbody></table></div>
  ${ph.length ? `<div class="cr-pgrid">${ph.map((p, i) => `<button class="cr-pthumb" data-act="pvopen" data-arg="${c.id}|${i}" aria-label="Open photo ${i + 1}"><img loading="lazy" decoding="async" alt="" src="${photoUrl(p)}" onload="this.classList.add('ld')"></button>`).join("")}</div>` : '<p class="cr-note">No photos yet.</p>'}`;
}
const ago2 = s => { const m = Math.round((Date.now() - new Date(s).getTime()) / 60000); return m < 1 ? "just now" : m < 60 ? m + "m ago" : m < 1440 ? Math.round(m / 60) + "h ago" : Math.round(m / 1440) + "d ago"; };
function notifsHtml() {
  const it = SOC.notif.items;
  return `${subHead("Back")}${title("Notifications")}
  ${it.length ? it.map(n => n.kind === "club" && typeof clubNoticeHtml === "function" ? clubNoticeHtml(n) : `<div class="cr-card cr-nrow" data-new="${!n.seen}"><div style="min-width:0;flex:1;cursor:pointer" ${act("license", n.handle)}><p class="cr-card-title">${esc(n.handle)}</p><p class="cr-small">${LBL.admiresYou} \u00b7 ${ago2(n.at)}</p></div>${n.state === "friends" ? '<span class="cr-chip">Friends</span>' : `<button class="cr-btn cr-btn-sm" ${act("socact", "add", n.handle)}>Add friend</button>`}</div>`).join("") : `<p class="cr-note">${LBL.bellEmpty}</p>`}`;
}
function friendsLinkHtml() {
  const L = SOC.lists; if (!L) return "";
  const nFollowing = L.fans.filter(r => r.dir === "you_friended").length + L.mutual.length, nAdmirers = L.fans.filter(r => r.dir === "friended_you").length + L.mutual.length;
  return `<button class="cr-card cr-hostlink" id="friends-row" ${act("sub", "friends")}><div><p class="cr-card-title">Friends</p><p class="cr-small">${L.mutual.length} ${LBL.friends.toLowerCase()} \u00b7 ${nFollowing} ${LBL.following.toLowerCase()} \u00b7 ${nAdmirers} ${LBL.admirers.toLowerCase()}</p></div><span class="cr-chev">\u203a</span></button>`;
}
function friendsPageHtml() {
  const L = SOC.lists; if (!L) return `${subHead("Back")}${title("Friends")}<p class="cr-small">Loading\u2026</p>`;
  // three disjoint lists: admirers (they follow you), following (you follow them), friends (mutual). The server payload
  // already splits directions in fans[].dir; the old page merged both one-way lists under the Admirers name, which read as a swap.
  // mutual follows count and show in all three lists (Olly 3 Dec): a friend is someone you follow AND who follows you
  const mutualRows = L.mutual.map(m => ({ handle: m.handle, at: m.at, mutual: true }));
  const admirers = L.fans.filter(r => r.dir === "friended_you").concat(mutualRows), following = L.fans.filter(r => r.dir === "you_friended").concat(mutualRows);
  const tile = (n, l) => `<div class="cr-stat"><b>${n}</b><span>${l}</span></div>`;
  const TABS = {
    admirers: { list: admirers, sub: LBL.admiresYou, btn: r => `${r.mutual ? "" : `<button class="cr-btn cr-btn-sm" ${act("socact", "add", r.handle)}>${LBL.followBack}</button>`}<button class="cr-btn cr-btn-sm" data-variant="ghost" ${act("socact", "remove", r.handle)}>${LBL.remove}</button>`, intro: LBL.introAdmirers, empty: LBL.noAdmirers },
    following: { list: following, sub: LBL.following, btn: r => `<button class="cr-btn cr-btn-sm" data-variant="ghost" ${act("socact", "unfollow", r.handle)}>${LBL.unfollow}</button>`, intro: LBL.introFollowing, empty: LBL.noFollowing },
    friends: { list: L.mutual, sub: LBL.friends, btn: r => `<button class="cr-btn cr-btn-sm" data-variant="ghost" ${act("socact", "unfriend", r.handle)}>${LBL.unfriend}</button>`, intro: LBL.introFriends, empty: LBL.noFriends } };
  const T = TABS[SOC.tab] || TABS.admirers;
  return `${subHead("Back")}${title("Friends")}
  <div class="cr-stats">${tile(following.length, LBL.following)}${tile(admirers.length, LBL.admirers)}${tile(L.mutual.length, LBL.friends)}</div>
  <div class="cr-pills" role="tablist" style="margin-top:10px">${["admirers", "following", "friends"].map(k => `<button class="cr-pill" role="tab" aria-pressed="${SOC.tab === k}" ${act("soctab", k)}>${LBL[k]}</button>`).join("")}</div>
  <p class="cr-small">${T.intro}</p>
  ${T.list.length ? T.list.map(r => `<div class="cr-card cr-nrow" data-row="${esc(r.handle)}"><div style="min-width:0;flex:1;cursor:pointer" ${act("license", r.handle)}><p class="cr-card-title">${unName(r.handle)}</p><p class="cr-small">${T.sub}</p></div>${T.btn(r)}</div>`).join("") : `<p class="cr-note">${T.empty}</p>`}`;
}
async function openBell() { go_notifs(); }
function go_notifs() {
  navStack.push(cur); show({ sub: "notifs", tab: cur.sub ? cur.tab : cur.v });
  refreshNotifs().then(async () => { if (SOC.notif.unread > 0) { setTimeout(async () => { try { await rpc("ack_notifications"); } catch (e) {} SOC.notif.unread = 0; updateBell(); }, 600); } });
}
function socialSub(d) {
  if (d.sub === "ucar") return ucarPageHtml();
  if (d.sub === "notifs") return notifsHtml();
  if (d.sub === "friends") { if (!SOC.lists) loadSocial().then(() => { if (cur.sub === "friends") draw(); }); return friendsPageHtml(); }
  return null;
}

// ---- mock backend (only with ?mock=1) so the whole flow tests without a server. "me" is olly. ----
const MOCK_SOC = {
  me: "olly", follows: [["kai_gtr", "olly"], ["olly", "mia_s13"], ["mia_s13", "olly"]], seen: { "kai_gtr>olly": false }, hidden: ["ghosty"],
  users: {
    jess_barra: { car: { id: "uc-jess", make: "Ford", model: "Falcon XR6T", year: 2007, colour: "Silver", plate: null, photos: [{ path: "j1.jpg", url: "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7", is_cover: true }] } },
    kai_gtr: { car: { id: "uc-kai", make: "Nissan", model: "Skyline R32 GT-R", year: 1992, colour: "Gunmetal", plate: "KAI32", photos: [] } },
    mia_s13: { car: { id: "uc-mia", make: "Nissan", model: "S13", year: 1993, colour: null, plate: null, photos: [] } },
    nocar: { car: null } }
};
function mockSocial(path, body) {
  if (path.indexOf("rpc/") !== 0) return null;
  const M = MOCK_SOC, n = path.slice(4), me = M.me, ok = v => Promise.resolve(v), no = m => Promise.reject(new Error(m));
  const has = (a, b) => M.follows.some(f => f[0] === a && f[1] === b), st = u => { const i = has(me, u), t = has(u, me); return i && t ? "friends" : i ? "friended" : t ? "fan" : "none"; };
  const vis = u => !M.hidden.includes(u) && M.users[u];
  if (n === "user_card") { const u = body.p_handle; if (!vis(u)) return ok({ available: false }); return ok({ available: true, handle: u, state: st(u), car: M.users[u].car }); }
  if (n === "public_license") { const u = body.p_handle; if (u === me) return ok({ available: true, handle: me, state: "self", tier: { name: "Street", level: 2, xp: 2840 }, car: { year: 1996, make: "Nissan", model: "S14", cover: null }, stats: { meets: 18, convoys: 12, km: 940, discoveries: null, streak: null }, clubs: [{ name: "Crew X", style: "cruises" }], achievements: [{ key: "a", name: "First convoy", rarity: "common" }], garage: [{ id: "g1", year: 1996, make: "Nissan", model: "S14", favourite: true, cover: null }] }); if (!vis(u)) return ok({ available: false }); const c = M.users[u].car; return ok({ available: true, handle: u, state: st(u), tier: { name: "Rookie", level: 1, xp: 120 }, car: c ? { year: c.year, make: c.make, model: c.model, cover: null } : null, stats: { meets: 3, convoys: 2, km: 80, discoveries: null, streak: null }, clubs: [], achievements: [], garage: c ? [{ id: c.id, year: c.year, make: c.make, model: c.model, favourite: true, cover: null }] : [] }); }
  if (n === "add_friend") { const u = body.p_handle; if (!vis(u) && !has(u, me)) return no("not_available"); if (!has(me, u)) { M.follows.push([me, u]); M.seen[me + ">" + u] = false; } return ok({ state: st(u) }); }
  if (n === "remove_friend") { M.follows = M.follows.filter(f => !(f[0] === me && f[1] === body.p_handle)); return ok({ state: st(body.p_handle) }); }
  if (n === "remove_admirer") { M.follows = M.follows.filter(f => !(f[0] === body.p_handle && f[1] === me)); return ok({ state: st(body.p_handle) }); }
  if (n === "my_notifications") { const items = M.follows.filter(f => f[1] === me).map(f => ({ kind: "friend", handle: f[0], at: new Date(Date.now() - 600000).toISOString(), seen: M.seen[f[0] + ">" + me] !== false, state: st(f[0]) })).concat(typeof mockClubNotices === "function" ? mockClubNotices(me) : []); return ok({ unread: items.filter(i => !i.seen).length, items }); }
  if (n === "ack_notifications") { Object.keys(M.seen).forEach(k => { if (k.endsWith(">" + me)) M.seen[k] = true; }); if (typeof MOCK_CLUBS !== "undefined") MOCK_CLUBS.notices.forEach(x => { if (x.user === me) x.seen = true; }); return ok(null); }
  if (n === "my_friends") {
    const names = new Set(); M.follows.forEach(f => { if (f[0] === me) names.add(f[1]); if (f[1] === me) names.add(f[0]); });
    const rows = [...names].map(h => ({ handle: h, i: has(me, h), t: has(h, me), at: new Date().toISOString() }));
    return ok({ friended: rows.filter(r => r.i).length, friended_by: rows.filter(r => r.t).length, friends: rows.filter(r => r.i && r.t).length,
      fans: rows.filter(r => r.i !== r.t).map(r => ({ handle: r.handle, dir: r.t ? "friended_you" : "you_friended", at: r.at })), mutual: rows.filter(r => r.i && r.t).map(r => ({ handle: r.handle, at: r.at })) });
  }
  return null;
}
updateBell();

// ---- CLUB SYSTEM (v0.9.13.0, notes 30-33): membership, requests through the bell, leader MANAGE area, invite links. ----
// One server source of truth (migrations W + X). Every view reads CS.list / CS.manage / the bell feed and every action re-reads
// them, so the Clubs tab, club page, MANAGE, bell and Profile move together. A 5 s poll keeps them live (same cadence as the bell).
const CS = { list: [], loaded: false, ok: false, manage: null, manageId: null, tab: "members", form: null, confirm: "", msg: "", busy: false, sig: "", preview: null };
const csStyle = v => (CLUB_STYLES.find(s => s[0] === v) || [0, v])[1];
const csClub = id => CS.list.find(c => c.id === id) || null;
// pending requests per club come from the bell feed itself (one source), so the badge and the bell can never disagree
const csPending = id => (SOC.notif.items || []).filter(n => n.kind === "club" && n.type === "join_request" && n.req_status === "pending" && (!id || n.club_id === id));
const csLink = t => location.origin + location.pathname + "?club=" + t;
async function csLoadList() {
  try { CS.list = (await rpc("list_clubs")) || []; CS.ok = true; } catch (e) { CS.ok = false; }
  CS.loaded = true;
}
async function csLoadManage() {
  if (!CS.manageId) return;
  try { CS.manage = await rpc("club_manage", { p_club: CS.manageId }); }
  catch (e) { if (/not_leader|not_available/.test(e.message)) { CS.manage = null; CS.manageId = null; if (cur.sub === "manage") { navStack = []; show({ v: "view-clubs" }); say("You can't manage that club."); } } }
}
// everything a screen shows about clubs, as one string: redraw only when it really changed (and never over a form being typed in)
const csSig = () => JSON.stringify([CS.list, CS.manage, csPending().map(n => n.club_id + n.handle), CS.preview, CS.confirm, CS.msg]);
const csOnClubScreen = () => !cur.sub ? (cur.v === "view-clubs" || cur.v === "view-profile") : ["rclub", "manage", "notifs"].includes(cur.sub);
async function csSync(force) {
  if (!ME) return;
  await Promise.all([csLoadList(), refreshNotifs(), csLoadManage()]);
  const s = csSig();
  if (force || (s !== CS.sig && csOnClubScreen())) {
    const editing = cur.sub === "manage" && CS.tab === "edit" && !force;
    CS.sig = s; if (!editing) draw();
  } else CS.sig = s;
}
setInterval(() => { if (ME && !document.hidden) csSync(); }, 5000);
// ---- views ----
function csBtn(c) {
  if (c.is_owner) return `<button class="cr-btn cr-btn-sm" ${act("cs", "manage", c.id)}>MANAGE</button>`;
  if (c.my_status === "active") return `<button class="cr-btn cr-btn-sm" data-variant="done" ${act("cs", "open", c.id)}>Joined ✓</button>`;
  if (c.my_status === "pending") return `<button class="cr-btn cr-btn-sm" data-variant="done" ${act("cs", "cancel", c.id)}>Requested · tap to cancel</button>`;
  return `<button class="cr-btn cr-btn-sm" ${act("cs", "join", c.id)}>${c.visibility === "invite" ? "Request to join" : "Join"}</button>`;
}
function clubsRealHtml() {
  if (typeof ME === "undefined" || !ME) return null;   // demo mode keeps the old list
  if (!CS.loaded) return `<p class="cr-note">Loading…</p>`;
  if (!CS.ok) return `<p class="cr-note">Clubs are not available right now. Try again in a bit.</p>`;
  return CS.list.map(c => `<div class="cr-card" data-club="${c.id}"><div class="cr-row-between"><button class="cr-link" ${act("cs", "open", c.id)} style="font-size:15px;color:var(--inkhi);text-transform:uppercase">${esc(c.name)}</button><span class="cr-chip">${c.visibility === "invite" ? "Invite only" : "Public"}</span></div>
    <p class="cr-small" style="margin-top:6px">${c.locked ? "Details are hidden until the leader accepts you." : esc(c.description || csStyle(c.style))}</p>
    <p class="cr-small"><b>${c.members}</b> member${c.members === 1 ? "" : "s"} · ${esc(csStyle(c.style))}</p>
    <div class="cr-btnrow"><button class="cr-btn cr-btn-sm" data-variant="ghost" ${act("cs", "open", c.id)}>Club page</button>${csBtn(c)}</div></div>`).join("") || `<p class="cr-note">No clubs yet. Start one above.</p>`;
}
// the START A CLUB row transforms once you have a club: it becomes your club's row and opens the club page (Olly 4 Dec). No separate MANAGE row.
function clubStartRowHtml() {
  if (typeof ME === "undefined" || !ME || !CS.ok) return null;   // demo mode or list not loaded: caller keeps its demo row
  const mine = CS.list.find(c => c.is_owner);
  if (mine) return `<button class="cr-card cr-hostlink" data-startclub ${act("cs", "open", mine.id)}><div><p class="cr-card-title">${esc(mine.name)}</p><p class="cr-small">Your club · members, requests and settings from its page.</p></div><span class="cr-chev">›</span></button>`;
  if (canRunClub()) return `<button class="cr-card cr-hostlink" data-startclub ${act("sub", "startclub")}><div><p class="cr-card-title">START A CLUB</p><p class="cr-small">Set up your club in one form.</p></div><span class="cr-chev">›</span></button>`;
  return `<div class="cr-card cr-locked" data-startclub data-locked="true"><p class="cr-card-title">START A CLUB</p><p class="cr-small">Locked. Needs a host membership or a club-runner unlock.</p></div>`;
}
function clubPageHtml(d) {
  const tok = String(d.arg || "").indexOf("tok:") === 0 ? d.arg.slice(4) : null;
  const c = tok ? CS.preview : csClub(d.arg);
  if (!c) return `${subHead("Back")}<p class="cr-note">${CS.loaded || tok ? "That club is not available." : "Loading…"}</p>`;
  const body = c.locked || tok ? `<p class="cr-small">Details are hidden until the leader accepts you.</p>` : `<p class="cr-small">${esc(c.description || "")}</p>
    ${c.location ? `<p class="cr-small">Location: <b>${esc(c.location)}</b></p>` : ""}${c.nights ? `<p class="cr-small">Club nights: <b>${esc(c.nights)}</b></p>` : ""}
    ${c.rules ? `<div class="cr-card"><p class="cr-card-title">Rules</p><p class="cr-small">${esc(c.rules)}</p></div>` : ""}`;
  const act1 = c.is_owner ? `<button class="cr-btn" ${act("cs", "manage", c.id)}>MANAGE CLUB</button>`
    : c.my_status === "active" ? (CS.confirm === "leave:" + c.id ? `<button class="cr-btn" data-variant="done" ${act("cs", "leave", c.id)}>Tap again to leave</button>` : `<button class="cr-btn" data-variant="ghost" ${act("cs", "leave", c.id)}>Leave club</button>`)
    : c.my_status === "pending" ? `<button class="cr-btn" data-variant="done" ${act("cs", "cancel", c.id)}>Request sent · tap to cancel</button>`
    : `<button class="cr-btn" ${act("cs", tok ? "jointoken" : "join", tok || c.id)}>${c.visibility === "invite" ? "Request to join" : "Join"}</button>`;
  return `${subHead("Back to clubs")}<div class="cr-hero">${scene("lot", "cr-hero-img")}<div class="cr-hero-text"><p class="cr-hero-plate">${esc(c.name).toUpperCase()}</p><p class="cr-small">${esc(csStyle(c.style))} · ${c.visibility === "invite" ? "Invite only" : "Public"} · ${c.members} member${c.members === 1 ? "" : "s"}</p></div></div>
  ${body}${evProfileHistory(e => e.clubId === c.id)}${act1}${CS.msg ? `<p class="cr-small" style="color:var(--lime)">${esc(CS.msg)}</p>` : ""}`;
}
const csField = (id, label, val, extra) => `<div class="cr-field"><label>${label}</label><input id="${id}" autocomplete="off" ${extra || ""} value="${esc(val)}"></div>`;
function manageHtml(d) {
  const m = CS.manage;
  if (!m || m.club.id !== d.arg) return `${subHead("Back")}${title("Manage")}<p class="cr-note">Loading…</p>`;
  const c = m.club, pend = m.requests.length;
  const tabs = [["members", "Members"], ["requests", "Requests" + (pend ? " (" + pend + ")" : "")], ["events", "Events"], ["edit", "Edit club"]];
  let h = `${subHead("Back")}${title("Manage")}<p class="cr-small" style="margin-top:-6px">${esc(c.name)}</p>
  <div class="cr-pills" role="tablist">${tabs.map(([k, l]) => `<button class="cr-pill" role="tab" aria-pressed="${CS.tab === k}" ${act("cs", "mtab", k)}>${l}</button>`).join("")}</div>`;
  if (CS.tab === "members") {
    h += m.members.map(x => `<div class="cr-card cr-nrow" data-member="${esc(x.handle)}"><div style="min-width:0;flex:1;cursor:pointer" ${act("license", x.handle)}><p class="cr-card-title">${esc(x.handle)}</p><p class="cr-small">${x.role === "owner" ? "Leader" : "Member"}</p></div>${x.role === "owner" ? "" : (CS.confirm === "rm:" + x.handle ? `<button class="cr-btn cr-btn-sm" data-variant="done" ${act("cs", "remove", c.id + "~" + x.handle)}>Tap to confirm</button>` : `<button class="cr-btn cr-btn-sm" data-variant="ghost" ${act("cs", "remove", c.id + "~" + x.handle)}>Remove</button>`)}</div>`).join("");
    if (m.members.length < 2) h += `<p class="cr-note">Just you so far. ${c.visibility === "invite" ? "Share your invite link or wait for requests." : "Anyone can join a public club from the Clubs tab."}</p>`;
  } else if (CS.tab === "requests") {
    h += pend ? m.requests.map(r => `<div class="cr-card cr-nrow" data-request="${esc(r.handle)}"><div style="min-width:0;flex:1;cursor:pointer" ${act("license", r.handle)}><p class="cr-card-title">${esc(r.handle)}</p><p class="cr-small">Wants to join · ${ago2(r.at)}</p></div><button class="cr-btn cr-btn-sm" ${act("cs", "approve", c.id + "~" + r.handle)}>Accept</button><button class="cr-btn cr-btn-sm" data-variant="ghost" ${act("cs", "reject", c.id + "~" + r.handle)}>Reject</button></div>`).join("")
      : `<p class="cr-note">${c.visibility === "invite" ? "No requests waiting. New ones also show up in the bell." : "This club is public, so people join straight away and there are no requests."}</p>`;
  } else if (CS.tab === "events") {
    h += `<div class="cr-card" data-coming-soon="1"><p class="cr-card-title">Club events</p><p class="cr-small">Coming soon. Hosting, starting, editing and cancelling events as the club arrives in the next update. Until then, Post a Meet on the Events tab still works.</p></div>`;
  } else {
    const f = CS.form || (CS.form = { name: c.name, style: c.style, where: c.location, rules: c.rules, desc: c.description, vis: c.visibility, listing: c.listing || "listed", nights: c.nights });
    const pills = (key, list) => `<div class="cr-pills">${list.map(([v, l]) => `<button class="cr-pill" aria-pressed="${f[key] === v}" ${act("cs", "fset", key + "~" + v)}>${l}</button>`).join("")}</div>`;
    h += `<div class="cr-card cr-form" data-editclub>
      ${csField("ce-name", "Club name", f.name, 'maxlength="60"')}
      <div class="cr-field"><label>Style of club</label>${pills("style", CLUB_STYLES)}</div>
      ${csField("ce-where", "Location", f.where)}
      <div class="cr-field"><label>Club rules</label><textarea id="ce-rules" rows="3">${esc(f.rules)}</textarea></div>
      <div class="cr-field"><label>Description <span id="ce-count" style="color:var(--muted)">${(f.desc || "").length}/150</span></label><textarea id="ce-desc" rows="3" maxlength="150">${esc(f.desc)}</textarea></div>
      <div class="cr-field"><label>Who can join</label>${pills("vis", [["public", "Public"], ["invite", "Invite only"]])}</div>
      ${f.vis === "invite" ? `<div class="cr-field"><label>Invite-only clubs</label>${pills("listing", [["listed", "Listed (name shows, details hidden)"], ["hidden", "Hidden (invite link only)"]])}</div>` : ""}
      <div class="cr-field"><label>Club nights</label>${pills("nights", CLUB_NIGHTS)}</div>
      ${CS.msg ? `<p class="cr-small" style="color:var(--lime)">${esc(CS.msg)}</p>` : ""}
      <button class="cr-btn" ${act("cs", "save", c.id)}>Save changes</button></div>`;
    if (c.visibility === "invite" && c.invite_token) h += `<div class="cr-card" data-invitelink><p class="cr-card-title">Invite link</p><p class="cr-small" style="word-break:break-all" id="ce-link">${esc(csLink(c.invite_token))}</p>
      <div class="cr-btnrow"><button class="cr-btn cr-btn-sm" ${act("cs", "copy", c.id)}>Copy link</button><button class="cr-btn cr-btn-sm" data-variant="ghost" ${act("cs", "regen", c.id)}>${CS.confirm === "regen:" + c.id ? "Tap to confirm new link" : "New link"}</button></div>
      <p class="cr-small">A new link stops the old one working.</p></div>`;
    h += `<div class="cr-card" data-danger><p class="cr-card-title">Delete club</p><p class="cr-small">Removes the club and its member list for good.</p><button class="cr-btn cr-btn-sm" data-variant="ghost" ${act("cs", "delete", c.id)} style="color:var(--off)">${CS.confirm === "del:" + c.id ? "Tap again to delete for good" : "Delete club"}</button></div>`;
  }
  return h;
}
function clubSub(d) {
  if (d.sub === "rclub") return clubPageHtml(d);
  if (d.sub === "manage") return manageHtml(d);
  return null;
}
// a club row in the bell: join requests carry Accept / Reject right there
function clubNoticeHtml(n) {
  const open = act("cs", "bellopen", n.club_id + "~" + n.type);
  if (n.type === "join_request") {
    const done = n.req_status !== "pending";
    return `<div class="cr-card cr-nrow" data-new="${!n.seen}" data-club-notice="join_request"><div style="min-width:0;flex:1;cursor:pointer" ${open}><p class="cr-card-title">${n.handle ? unName(n.handle) : "Someone"}</p><p class="cr-small">Wants to join ${esc(n.club_name)} · ${ago2(n.at)}</p></div>${done
      ? `<span class="cr-chip">${n.req_status === "active" ? "Accepted" : n.req_status === "rejected" ? "Rejected" : "Gone"}</span>`
      : `<button class="cr-btn cr-btn-sm" ${act("cs", "approve", n.club_id + "~" + n.handle)}>Accept</button><button class="cr-btn cr-btn-sm" data-variant="ghost" ${act("cs", "reject", n.club_id + "~" + n.handle)}>Reject</button>`}</div>`;
  }
  return `<div class="cr-card cr-nrow" data-new="${!n.seen}" data-club-notice="${n.type}" ${open} style="cursor:pointer"><div style="min-width:0;flex:1"><p class="cr-card-title">${esc(n.club_name)}</p><p class="cr-small">${n.type === "approved" ? "You're in. Welcome to the club." : "Your request to join was declined."} · ${ago2(n.at)}</p></div></div>`;
}
function clubsProfileHtml() {
  if (!CS.ok) return "";
  const mine = CS.list.filter(c => c.my_status === "active" || c.is_owner), n = csPending().length;
  if (!mine.length && !n) return "";
  return `<button class="cr-card cr-hostlink" id="clubs-row" ${act("go", "view-clubs")}><div><p class="cr-card-title">My clubs</p><p class="cr-small">${mine.length} club${mine.length === 1 ? "" : "s"}${n ? ` · <b style="color:var(--lime)">${n} request${n > 1 ? "s" : ""} waiting</b>` : ""}</p></div><span class="cr-chev">›</span></button>`;
}
// ---- actions ----
const csErr = e => /cooldown/.test(e.message) ? "You can ask again in a few days." : /not_available/.test(e.message) ? "That club is not available." : /not_leader/.test(e.message) ? "Only the club leader can do that." : /duplicate|unique/.test(e.message) ? "That club name is taken." : /description_too_long/.test(e.message) ? "Keep the description to 150 characters." : "Something went wrong. Try again.";
function csRead() { const f = CS.form; if (!f || !document.getElementById("ce-name")) return; f.name = gv("ce-name"); f.where = gv("ce-where"); f.rules = gv("ce-rules"); f.desc = gv("ce-desc").slice(0, 150); }   // gv is the shared input reader from beta.js
async function csDo(fn, okMsg) {
  if (CS.busy) return; CS.busy = true; CS.msg = "";
  try { const r = await fn(); if (okMsg) CS.msg = okMsg; CS.confirm = ""; await csSync(true); return r; }
  catch (e) { CS.confirm = ""; say(csErr(e)); await csSync(true); }
  finally { CS.busy = false; }
}
function csOpenManage(id, tab) { CS.manageId = id; CS.manage = null; CS.tab = tab || "members"; CS.form = null; CS.confirm = ""; CS.msg = ""; navStack.push(cur); show({ sub: "manage", arg: id, tab: "view-clubs" }); csLoadManage().then(() => { if (cur.sub === "manage") { CS.sig = csSig(); draw(); } }); }
function clubAct(g, g2) {
  const [id, x] = String(g2 || "").split("~");
  switch (g) {
    case "open": navStack.push(cur); show({ sub: "rclub", arg: id, tab: "view-clubs" }); return;
    case "manage": csOpenManage(id); return;
    case "mtab": csRead(); CS.tab = id; CS.confirm = ""; CS.msg = ""; draw(); return;
    case "join": csDo(async () => { const s = await rpc("request_join_club", { p_club: id }); CS.msg = s === "active" ? "You're in." : "Request sent. The leader has been told."; }); return;
    case "jointoken": csDo(async () => { const r = await rpc("request_join_club_by_token", { p_token: id }); CS.msg = r.status === "active" ? "You're in." : "Request sent. The leader has been told."; if (r.club_id) { CS.preview = null; cur = { sub: "rclub", arg: r.club_id, tab: "view-clubs" }; } }); return;
    case "cancel": csDo(() => rpc("cancel_join_request", { p_club: id }), "Request cancelled."); return;
    case "leave": if (CS.confirm !== "leave:" + id) { CS.confirm = "leave:" + id; draw(); return; } csDo(() => rpc("leave_club", { p_club: id }), "You left the club."); return;
    case "approve": case "reject": csDo(() => rpc("club_decide", { p_club: id, p_handle: x, p_approve: g === "approve" })); return;
    case "remove": if (CS.confirm !== "rm:" + x) { CS.confirm = "rm:" + x; draw(); return; } csDo(() => rpc("club_remove_member", { p_club: id, p_handle: x })); return;
    case "fset": { csRead(); CS.form[id] = x; CS.msg = ""; draw(); return; }
    case "save": csRead(); { const f = CS.form; if (!f.name.trim() || f.name.trim().length < 2) { CS.msg = "Give the club a name."; draw(); return; }
      csDo(() => rpc("update_club", { p_club: id, p_name: f.name.trim(), p_style: f.style, p_location: f.where.trim(), p_rules: f.rules || "", p_description: (f.desc || "").slice(0, 150), p_visibility: f.vis, p_nights: f.nights, p_listing: f.vis === "invite" ? f.listing : "listed" }).then(() => { CS.form = null; }), "Saved."); } return;
    case "regen": if (CS.confirm !== "regen:" + id) { CS.confirm = "regen:" + id; draw(); return; } csDo(() => rpc("club_regen_link", { p_club: id }), "New invite link made. The old one no longer works."); return;
    case "copy": { const t = CS.manage && CS.manage.club.invite_token; if (t && navigator.clipboard) navigator.clipboard.writeText(csLink(t)).then(() => say("Link copied"), () => say("Select the link and copy it")); else say("Select the link and copy it"); return; }
    case "delete": if (CS.confirm !== "del:" + id) { CS.confirm = "del:" + id; draw(); return; } csDo(async () => { await rpc("delete_club", { p_club: id }); CS.manage = null; CS.manageId = null; navStack = []; cur = { v: "view-clubs" }; }); return;
    case "bellopen": { const c = csClub(id); if (x === "join_request" && c && c.is_owner) csOpenManage(id, "requests"); else { navStack.push(cur); show({ sub: "rclub", arg: id, tab: "view-clubs" }); } return; }
  }
}
// invite link: ?club=TOKEN opens the club's join screen (masked, like a listed club)
async function csHandleLink() {
  const t = QS0.get("club"); if (!t || csHandleLink.done) return; csHandleLink.done = true;
  try { CS.preview = await rpc("club_by_token", { p_token: t }); navStack = []; show({ sub: "rclub", arg: "tok:" + t, tab: "view-clubs" }); }
  catch (e) { say("That invite link is not valid any more."); }
}

// ---- mock clubs (only with ?mock=1): one store every mock view reads, mirroring the server shapes. "me" is olly. ----
const MOCK_CLUBS = {
  seq: 100, notices: [], seen: {},
  clubs: [
    { id: "club-knt", name: "KNT", style: "cruises", location: "Brisbane", rules: "No egos. No circling the same block.", description: "Thursday night cruises out of the city.", visibility: "public", nights: "weekly", listing: "listed", invite_token: null, owner: "olly" },
    { id: "club-bayside", name: "Bayside Barra Boys", style: "open_garage", location: "Bayside", rules: "", description: "Open garage, all welcome.", visibility: "public", nights: "monthly", listing: "listed", invite_token: null, owner: "kai_gtr" },
    { id: "club-midnight", name: "Midnight Society", style: "meets", location: "Undisclosed", rules: "Invite only.", description: "Hidden until you are in.", visibility: "invite", nights: "weekly", listing: "listed", invite_token: "toklisted123", owner: "mia_s13" },
    { id: "club-ghost", name: "Ghost Division", style: "cruises", location: "Undisclosed", rules: "", description: "You never saw us.", visibility: "invite", nights: "whenever", listing: "hidden", invite_token: "tokhidden456", owner: "kai_gtr" }],
  members: [   // [club_id, handle, role, status]
    ["club-knt", "olly", "owner", "active"],
    ["club-knt", "jess_barra", "member", "active"],
    ["club-knt", "kai_gtr", "member", "pending"],
    ["club-bayside", "kai_gtr", "owner", "active"],
    ["club-midnight", "mia_s13", "owner", "active"]]
};
if (QS0.get("noclub") === "1") { MOCK_CLUBS.clubs[0].owner = "jess_barra"; MOCK_CLUBS.members = MOCK_CLUBS.members.filter(m => !(m[0] === "club-knt" && m[1] === "olly")); }   // test mode: me owns no club
// club items in the mock bell feed, derived live so the badge, bell and requests tab can never disagree (note 33)
function mockClubNotices(me) {
  const MC = MOCK_CLUBS, out = [];
  MC.clubs.filter(c => c.owner === me).forEach(c => MC.members.filter(m => m[0] === c.id && m[1] !== me).forEach(m =>
    out.push({ kind: "club", type: "join_request", club_id: c.id, club_name: c.name, handle: m[1], at: new Date(Date.now() - 3600000).toISOString(), seen: MC.seen["jr:" + c.id + ":" + m[1]] === true || m[3] !== "pending", req_status: m[3] })));   // a decided request reads as seen, like club_decide does server-side
  MC.notices.filter(n => n.user === me).forEach(n => { const c = MC.clubs.find(x => x.id === n.club_id); if (c) out.push({ kind: "club", type: n.kind, club_id: c.id, club_name: c.name, handle: null, at: n.at, seen: n.seen, req_status: null }); });
  return out;
}
function mockClubs(path, body) {
  if (path.indexOf("rpc/") !== 0) return null;
  const n = path.slice(4), me = "olly", ok = v => Promise.resolve(v), no = m => Promise.reject(new Error(m));
  const MC = MOCK_CLUBS, mine = c => c.owner === me, myRow = cid => MC.members.find(m => m[0] === cid && m[1] === me);
  const active = cid => MC.members.filter(m => m[0] === cid && m[3] === "active").length;
  const card = c => { const r = myRow(c.id), member = r && r[3] === "active", locked = c.visibility === "invite" && !member;
    return { id: c.id, name: c.name, style: c.style, visibility: c.visibility, members: active(c.id), my_status: r ? r[3] : "none", is_owner: mine(c), listing: c.listing, locked,
      location: locked ? "" : c.location, description: locked ? "" : c.description, rules: locked ? "" : c.rules, nights: locked ? "" : c.nights }; };
  if (n === "list_clubs") return ok(MC.clubs.filter(c => c.visibility === "public" || mine(c) || myRow(c.id) || (c.visibility === "invite" && c.listing === "listed")).map(card));
  if (n === "club_by_token") { const c = MC.clubs.find(x => x.invite_token === body.p_token && x.visibility === "invite"); if (!c) return no("not_available");
    const r = myRow(c.id); return ok({ id: c.id, name: c.name, style: c.style, visibility: c.visibility, members: active(c.id), my_status: r ? r[3] : "none", is_owner: mine(c) }); }
  if (n === "request_join_club" || n === "request_join_club_by_token") {
    const viaLink = n === "request_join_club_by_token";
    const c = viaLink ? MC.clubs.find(x => x.invite_token === body.p_token && x.visibility === "invite") : MC.clubs.find(x => x.id === body.p_club);
    if (!c) return no("not_available");
    if (c.visibility === "invite" && c.listing === "hidden" && !viaLink) return no("not_available");
    let r = myRow(c.id); if (r && r[3] !== "rejected") return ok(viaLink ? { club_id: c.id, status: r[3] } : r[3]);
    if (r) MC.members = MC.members.filter(m => m !== r);
    const st = c.visibility === "public" ? "active" : "pending";
    MC.members.push([c.id, me, "member", st]);
    return ok(viaLink ? { club_id: c.id, status: st } : st); }
  if (n === "cancel_join_request") { const r = myRow(body.p_club); if (r && r[3] === "pending") MC.members = MC.members.filter(m => m !== r); return ok(null); }
  if (n === "leave_club") { const r = myRow(body.p_club); if (r) MC.members = MC.members.filter(m => m !== r); return ok(null); }
  if (n === "club_decide") { const c = MC.clubs.find(x => x.id === body.p_club); if (!c || !mine(c)) return no("not_leader");
    const r = MC.members.find(m => m[0] === c.id && m[1] === body.p_handle && m[3] === "pending"); if (!r) return ok(null);
    r[3] = body.p_approve ? "active" : "rejected";
    MC.notices.push({ user: body.p_handle, kind: body.p_approve ? "approved" : "rejected", club_id: c.id, at: new Date().toISOString(), seen: false });
    return ok(null); }
  if (n === "club_remove_member") { const c = MC.clubs.find(x => x.id === body.p_club); if (!c || !mine(c)) return no("not_leader");
    MC.members = MC.members.filter(m => !(m[0] === c.id && m[1] === body.p_handle && m[2] !== "owner")); return ok(null); }
  if (n === "club_manage") { const c = MC.clubs.find(x => x.id === body.p_club); if (!c) return no("not_available"); if (!mine(c)) return no("not_leader");
    return ok({ club: { id: c.id, name: c.name, style: c.style, location: c.location, rules: c.rules, description: c.description, visibility: c.visibility, nights: c.nights, listing: c.listing, invite_token: c.visibility === "invite" ? c.invite_token : undefined },
      members: MC.members.filter(m => m[0] === c.id && m[3] === "active").map(m => ({ handle: m[1], role: m[2], since: "2026-12-01T00:00:00Z" })),
      requests: MC.members.filter(m => m[0] === c.id && m[3] === "pending").map(m => ({ handle: m[1], at: new Date(Date.now() - 3600000).toISOString() })) }); }
  if (n === "create_club") { const id = "club-" + (++MC.seq);
    MC.clubs.push({ id, name: String(body.p_name || "").trim(), style: body.p_style, location: body.p_location || "", rules: body.p_rules || "", description: body.p_description || "", visibility: body.p_visibility, nights: body.p_nights, listing: body.p_listing || "listed", invite_token: body.p_visibility === "invite" ? "tok" + MC.seq : null, owner: me });
    MC.members.push([id, me, "owner", "active"]); return ok(id); }
  if (n === "update_club") { const c = MC.clubs.find(x => x.id === body.p_club); if (!c || !mine(c)) return no("not_leader");
    const wasInvite = c.visibility === "invite";
    Object.assign(c, { name: String(body.p_name || "").trim(), style: body.p_style, location: body.p_location || "", rules: body.p_rules || "", description: body.p_description || "", visibility: body.p_visibility, nights: body.p_nights, listing: body.p_listing || "listed" });
    if (wasInvite && c.visibility === "public") MC.members.filter(m => m[0] === c.id && m[3] === "pending").forEach(m => { m[3] = "active"; MC.notices.push({ user: m[1], kind: "approved", club_id: c.id, at: new Date().toISOString(), seen: false }); });
    if (c.visibility === "invite" && !c.invite_token) c.invite_token = "tok" + (++MC.seq);
    return ok(null); }
  if (n === "delete_club") { const c = MC.clubs.find(x => x.id === body.p_club); if (!c || !mine(c)) return no("not_leader");
    MC.clubs = MC.clubs.filter(x => x !== c); MC.members = MC.members.filter(m => m[0] !== body.p_club); return ok(null); }
  if (n === "club_regen_link") { const c = MC.clubs.find(x => x.id === body.p_club); if (!c || !mine(c)) return no("not_leader"); c.invite_token = "tok" + (++MC.seq); return ok(null); }
  return null;
}


// ================= DEMO PORT: screens, state, flows =================
const $ = (s, r) => (r || document).querySelector(s);
const IC = {
  car: '<path d="M4 16l1.4-5.2A2 2 0 0 1 7.3 9.3h9.4a2 2 0 0 1 1.9 1.5L20 16v2.5h-2.4V17H6.4v1.5H4V16Z"/><circle cx="7.6" cy="13.4" r=".6"/><circle cx="16.4" cy="13.4" r=".6"/>',
  pin: '<path d="M12 21s-6-5.2-6-10a6 6 0 0 1 12 0c0 4.8-6 10-6 10Z"/><circle cx="12" cy="11" r="2"/>',
  cal: '<rect x="4" y="5.5" width="16" height="14.5" rx="2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
  ppl: '<circle cx="9" cy="9" r="2.8"/><path d="M4 19c.4-3 2.4-4.5 5-4.5s4.6 1.5 5 4.5M16 6.5a2.6 2.6 0 0 1 0 5M17.5 14.7c1.7.5 2.6 1.9 3 4.3"/>',
  mtn: '<path d="M3 19 9.5 7l4 7 2.5-4L21 19H3Z"/>',
  flag: '<path d="M5 21V4m0 1h12l-2.5 3.5L17 12H5"/>',
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 6H4a3 3 0 0 0 3 5M17 6h3a3 3 0 0 1-3 5"/>',
  scan: '<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="3.2"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  gift: '<rect x="4" y="10" width="16" height="10" rx="2"/><path d="M12 10v10M4 14h16M12 10c-4 0-5-2-4-4 .8-1.6 3-1 4 2 1-3 3.2-3.6 4-2 1 2 0 4-4 4z"/>',
  map: '<path d="M9 20l-6-3V4l6 3 6-3 6 3v13l-6-3-6 3z"/><path d="M9 7v13M15 4v13"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15L6 16ZM10 20.5h4"/>',
  lock: '<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/>',
  fuel: '<path d="M5 20V5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v15M4 20h11M14 9h2.5a1.5 1.5 0 0 1 1.5 1.5V16a1.5 1.5 0 0 0 3 0V9l-3-3M7 8h5"/>',
  deal: '<path d="M4 12.5 12.5 4H20v7.5L11.5 20 4 12.5ZM15.5 8.5h.01"/>',
  tag: '<path d="M4 8h16v8H4zM8 12h8"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.8-4.5 4.3 1.1 6L12 16.7 6.6 19.7l1.1-6L3.2 9.4l6.1-.8L12 3Z"/>'
};
const ic = (k, cls) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ${cls ? 'class="' + cls + '"' : 'style="width:13px;height:13px;vertical-align:-2px;"'}>${IC[k]}</svg>`;
const BELL = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">${IC.bell}</svg>`;

const COVER = "data:image/jpeg;base64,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";
const PLACE_NAMES = "Eagle Farm Racecourse, Brisbane|Port of Brisbane, Wynnum|Nudgee Beach, Brisbane|Archerfield Airport, Brisbane|South Bank Parklands, Brisbane|West End, Brisbane|Fortitude Valley, Brisbane|Story Bridge, Kangaroo Point|Mt Coot-tha Lookout, Brisbane|Mt Nebo Road, D'Aguilar Range|Lakeside Park, Kurwongbah|Redcliffe Parade, Redcliffe|Sandstone Point, Bribie Island|Cleveland Point, Redlands|Ipswich Motorsport Park, Willowbank|Mooloolaba Esplanade, Sunshine Coast|Caloundra, Sunshine Coast|Noosa Heads, Sunshine Coast|Surfers Paradise, Gold Coast|Broadbeach, Gold Coast|Burleigh Heads Beach, Gold Coast|Coolangatta, Gold Coast|Tamborine Mountain, Gold Coast hinterland|Abermain|Acacia Ridge|Adare|Advancetown|Albany Creek|Alberton|Albion|Alderley|Alexandra Headland|Alexandra Hills|Algester|Allan|Allandale|Allenview|Allora|Amamoor|Amamoor Creek|Amaroe|Amberley|Amity Point|Anduramba|Annerley|Anstead|Anthony|Arana Hills|Aratula|Archerfield|Armstrong Creek|Aroona|Arundel|Ascot|Ashgrove|Ashmore|Ashwell|Aspley|Atkinsons Dam|Auchenflower|Augustine Heights|Austinville|Badgen|Bahrs Scrub|Bald Hills|Bald Knob|Ballard|Balmoral|Balmoral Ridge|Banks Creek|Banksia Beach|Bannockburn|Banyo|Bar Twenty Ranch|Barambah|Bardon|Barellan Point|Barlil|Barney View|Barramulla|Basin Pocket|Battery Hill|Beachmere|Beaudesert|Beechmont|Beenleigh|Beerburrum|Beerwah|Belivah|Bella Creek|Bellara|Bellbird Park|Bellbowrie|Bellevue|Belli Park|Bellmere|Bells Creek|Bellthorpe|Belmont|Benarkin|Benarkin North|Benobble|Benowa|Berat|Berrinba|Bethania Junction|Biddaddaba|Biggera Waters|Bigriggan|Bilinga|Birkdale|Birnam|Birru|Birtinya|Black Duck Creek|Black Mountain|Blackbutt|Blackbutt North|Blackbutt South|Blacksoil|Blackstone|Blanchview|Blantyre|Blenheim|Bli Bli|Blue Mountain Heights|Bokarina|Bollier|Bongaree|Bonogin|Bony Mountain|Boodua|Booie|Booloumba|Boomerang|Boonah|Boondall|Boonenne|Booroobin|Bootawa|Booval|Borallon|Boreen|Boronia Heights|Bowen Hills|Boykambil|Boyland|Boystown Campus|Bracalba|Bracken Ridge|Braemore|Brassall|Bray Park|Breakfast Creek|Brendale|Bridgeman Downs|Bridges|Brighton|Brightview|Brisbane|Brisbane Airport|Brisbane central business district|Broadbeach|Broadbeach Waters|Bromelton|Bromfleet|Brookfield|Brookwater|Brooloo|Browns Plains|Bryden|Buaraba|Buaraba Creek|Buccan|Buddina|Buderim|Budgee|Bulimba|Bullcamp|Bulwer|Bunburra|Bundall|Bundamba|Bunjurgen|Bunya|Burbank|Burlaska|Burleigh Heads|Burleigh Waters|Burnett Creek|Burnside|Burpengary|Burpengary East|Cabanda|Cabarlah|Cabbage Tree Point|Caboolture|Caboolture South|Caboonbah|Caffey|Cainbable|Calamvale|Calico Creek|Caloundra|Caloundra West|Calvert|Cambooya|Cambroon|Camira|Camp Hill|Camp Mountain|Campbells Plains|Campbells Pocket|Canalpin|Canning Downs|Canning Downs South|Canningvale|Cannon Creek|Cannon Hill|Canungra|Capalaba|Cape Moreton|Carbrook|Carina|Carina Heights|Carindale|Carlton Downs|Carneys Creek|Carole Park|Carpendale|Carrara|Carseldine|Carters Ridge|Caryrie|Cashmere|Castaways Beach|Cawdor|Cedar Creek|Cedar Grove|Cedar Pocket|Cedar Vale|Cedarton|Centenary Heights|Chambers Flat|Chandler|Chapel Hill|Charlton|Charlwood|Chelmer|Chelmsford|Cherbourg|Chermside|Chermside West|Cherry Creek|Chevallum|Chinghee Creek|Christmas Creek|Churchable|Churchill|Chuwar|Clagiraba|Clarendon|Clayfield|Clear Island Waters|Clear Mountain|Cleveland|Cliffdale|Clifton|Clintonvale|Clontarf|Closeburn|Clumber|Coalbank|Coalfalls|Coes Creek|Coles Creek|Coleyville|Colinton|College Green|College View|Collingwood Park|Como|Conondale|Coochiemudlo Island|Coochin|Coochin Creek|Cooeeimbardi|Coolabine|Coolabunia|Coolana|Coolangatta|Cooloolabin|Coolum|Coolum Beach|Coombabah|Coomera|Coominya|Coopers Hill|Coopers Plains|Cooran|Cooroibah|Cooroy|Cooroy Mountain|Coorparoo|Cootharaba|Cooyar|Corinda|Cornubia|Cotswold|Cotswold Hills|Cotton Tree|Cottonvale|Coulson|Cowan Cowan|Cranley|Crawford|Cressbrook|Cressbrook Creek|Crestmead|Cribb Island|Croftby|Crohamhurst|Crossdale|Crowley Vale|Crows Nest|Cryna|Cunningham|Curramore|Currimundi|Currumbin|Currumbin Valley|Currumbin Waters|Cutella|Daandline|Dagun|Daisy Hill|Dakabin|Danderoo|Darling Heights|Darlington|Darra|Dayboro|Deagon|Deception Bay|Deebing Heights|Delaneys Creek|Delmore Park|Derrymore|Deuchar|Deverton|Diamond Valley|Dicky Beach|Diddillibah|Dinmore|Djuan|Doctors Creek|Donnybrook|Doolandella|Doomben|Doonan|Draper|Drayton|Drewvale|Dugandan|Dulbolla|Dulong|Dundas|Dunwich|Durack|Dutton Park|Du2019Aguilar|Eagle Farm|Eagle Heights|Eagleby|East Brisbane|East Cooyar|East Ipswich|East Nanango|East Toowoomba|Eastern Heights|Eatons Hill|Ebbw Vale|Ebenezer|Edens Landing|Eerwah Vale|Eight Mile Plains|Ekibin|Elaman Creek|Elanora|Elbow Valley|Elgin Vale|Elimbah|Ellen Grove|Ellinthorp|Elphinstone|Emu Vale|England Creek|Enoggera|Enoggera Reservoir|Ernest Junction|Esk|Eudlo|Eulama|Eumundi|Everton Hills|Everton Park|Fairfield|Fairneyview|Fassifern Valley|Federal|Fernvale|Ferny Glen|Ferny Grove|Ferny Hills|Ficks Crossing|Fifteen Mile|Fig Tree Pocket|Finnie|Fitzgibbon|Flagstone Creek|Flaxton|Flinders|Flinders View|Florida Gardens|Flying Fox|Fordsdale|Forest Glen|Forest Hill|Forest Lake|Forestdale|Forrest Lodge|Fortitude Valley|Freestone|Frenches Creek|Fulham Vale|Gailes|Gallangowan|Garrie Park|Gatton|Gaven|Gaythorne|Gebelum|Geebung|Geengee|Geham|Gheerulla|Gilberton|Gilla|Gilldora|Gilston|Gladfield|Glamorgan Vale|Glan Devon|Glanmire|Glass House Mountains|Glastonbury|Glen Cairn|Glen Esk|Glen Helen|Glen-Bar|Glenapp|Glenaven|Gleneagle|Glenfern|Glengae|Glenore Grove|Glenvale|Glenview|Godwin Beach|Gold Coast|Golden Beach|Goodger|Goodna|Googa Creek|Goolman|Goombungee|Goomburra|Gordon Park|Gowrie Junction|Gowrie Little Plain|Gowrie Mountain|Graceville|Grandchester|Grange|Grantham|Grayson|Greenbank|Greenhope|Greenmount|Greenslopes|Greenview|Gregors Creek|Griffin|Grovely|Guanaba|Gumdale|Gympie South|Haden|Haigslea|Hale Village|Hamilton|Hampstead|Hampton|Hardys Lookout|Harlaxton|Harlin|Harper Creek|Harrisons Pocket|Harristown|Harrisville|Hatton Vale|Hawthorne|Hazeldean|Headington Hill|Heathwood|Helensvale|Helidon|Hell Hole Creek|Hemmant|Hendra|Heritage Park|Hermitage|Herrdon|Herston|Heyington|Highfields|Highgate Hill|Highland Park|Highvale|Highworth|Hill End|Hillcrest|Hillside|Hillview|Hirstglen|Hodgleigh|Hodgson Vale|Holland Park|Holland Park West|Hollywell|Holmview|Hope Island|Hoya|Hunchy|Ilkley|Illinbah|Image Flat|Imbil|Inala|Indooroopilly|Ingleside|Ingoldsby|Innisplain|Inverramsay|Ipswich|Iredale|Ironbark|Ithaca|Ivory Creek|Jacobs Well|Jamboree Heights|Jeebropilly|Jimboomba|Jimna|Jincarry|Jindalee|Johnstown|Jollys Lookout|Jones Gully|Jones Hill|Josephville|Joyner|Junabee|Junction View|Kagaru|Kalbar|Kalinga|Kallangur|Kandanga|Kandanga Creek|Kandanga Upper|Kangaroo Point|Karalee|Karana Downs|Karawatha|Karrabin|Karragarra Island|Kawana Waters|Kearneys Spring|Kedron|Kelvin Grove|Kenilworth|Kenmore|Kenmore Hills|Kensington Grove|Kents Lagoon|Kents Pocket|Kentville|Keperra|Kerry|Kholo|Kiamba|Kidaman Creek|Kiels Mountain|Kilbirnie|Kilcoy|Killarney|Kin Kin|King Scrub|Kingaham|Kingaroy|Kings Beach|Kings Creek|Kings Home|Kingsholme|Kingsthorpe|Kingston|Kingswood|Kippa-Ring|Kital|Kleinton|Kobble|Kooralbyn|Kooralgin|Kooringal|Kounungai|Kudo|Kulangoor|Kulgun|Kuluin|Kunda Park|Kuraby|Kureelpa|Kurwongbah|Kybong|Labrador|Laceys Creek|Ladybrook|Lagoon Pocket|Laidley|Laidley Creek West|Laidley North|Laidley South|Lake Borumba|Lake Clarendon|Lake Macdonald|Lake Manchester|Lamb Island|Lamington|Landers Shoot|Landsborough|Lanefield|Langshaw|Larapinta|Laravale|Lark Hill|Lawnton|Lefthand Branch|Leichhardt|Leslie|Leslie Dam|Lilydale|Limestone Ridges|Lindesay House|Linville|Little Burleigh|Little Mountain|Loamside|Loch Lomond|Lockembie|Lockrose|Lockyer|Lockyer Waters|Logan Central|Logan City|Logan Reserve|Logan Village|Loganholme|Loganlea|Long Swamp|Lota|Lower Beechmont|Lower Cressbrook|Lower Mount Walker|Lower Tenthill|Lowood|Lukes Clearing|Luscombe|Lutwyche|Lynford|Lyons|Lyons Crossing|Lytton|Ma Ma Creek|Macgregor|Mackenzie|Maclean|Macleay Island|Madonna Downs|Maidenwell|Main Beach|Malabar|Maleny|Manapouri|Mango Hill|Manly|Manly West|Mansfield|Manumbar|Manumbar Mill|Manyung|Mapleton|Marburg|Marcoola|Marcus Beach|Margate|Maroochy River|Maroochydore|Maroon|Marsden|Marys Creek|Maryvale|Massie|Maudsland|McDowall|McGrath Crossing|Mcintosh Creek|Meadowbrook|Meeandah|Melawondi|Meldale|Melrose|Memerambi|Meridan Plains|Meridian Plains|Meringandan|Meringandan West|Mermaid Beach|Mermaid Waters|Merrimac|Merritts Creek|Merryvale|Miami|Middle Park|Middle Ridge|Milbong|Milford|Milora|Milton|Minden|Minyama|Mitchelton|Moffat Beach|Moffatdale|Moggill|Molendinar|Monkland|Mons|Montville|Moodlu|Moodys Valley|Moogerah|Mooloo|Mooloolaba|Mooloolah|Moombra|Moondarewa|Moondooner|Moorang|Moore|Moores Pocket|Moorina|Moorooka|Morayfield|Moreton Island|Morgan Park|Morningside|Morton Vale|Morwincha|Mothar Mountain|Mount Alford|Mount Barney|Mount Beppo|Mount Berryman|Mount Binga|Mount Byron|Mount Calliery|Mount Colliery|Mount Coolum|Mount Cotton|Mount Crosby|Mount Delaney|Mount Edwards|Mount Forbes|Mount French|Mount Gipps|Mount Glorious|Mount Gravatt|Mount Gravatt East|Mount Hallen|Mount Kent|Mount Kilcoy|Mount Kynoch|Mount Lofty|Mount Luke|Mount Marrow|Mount Marshall|Mount Mee|Mount Mellum|Mount Molar|Mount Mort|Mount Nathan|Mount Nebo|Mount Ommaney|Mount Pleasant|Mount Rascal|Mount Samson|Mount Sibley|Mount Stanley|Mount Sturt|Mount Sylvia|Mount Tabor|Mount Tarampa|Mount Walker|Mount Walker West|Mount Warren Park|Mount Whitestone|Mountain Camp|Mountain Creek|Moy Pocket|Mudgeeraba|Mudjimba|Muirlea|Mulgowie|Munbilla|Mundoolun|Muniganeen|Munruben|Murarrie|Murgon|Murphys Creek|Murra Murra|Murray Bridge|Murrays Bridge|Murrumba|Murrumba Downs|Mutdapilly|Myora|Myrtletown|Nahrunda|Nambour|Nanango|Nara|Narangba|Narangba Valley|Nashville|Nathan|Natural Bridge|Nerang|Neranwood|Neurum|Neuve|Nevilton|New Beith|New Chum|New Farm|Newmarket|Newport|Newstead|Newtown|Ninderry|Nindooinbah|Ningi|Nobby|Noosa Heads|Noosa North Shore|Noosaville|Norman Park|Normanby|North Arm|North Booval|North Branch|North Burleigh|North Ipswich|North Lakes|North Maclean|North Maleny|North Stradbroke Island|North Tamborine|North Tivoli|North Toowoomba|Northbrook|Northgate|Norwell|Nudgee|Nudgee Beach|Nukku|Numinbah Valley|Nundah|Nunkulla|Nurinda|O'Reilly|Oakington|Oaky Creek|Obi Obi|Obum Obum|Ocean View|Old Bribie|One Mile|Orange Grove|Ormeau|Ormeau Hills|Ormiston|Ottaba|Oxenford|Oxford Park|Oxley|Pacific Paradise|Pacific Pines|Paddington|Palen Creek|Pallara|Palm Beach|Palmtree|Palmview|Palmwoods|Paradise Island|Paradise Point|Paree|Park Ridge|Park Ridge South|Parkinson|Parklands|Parkwood|Parrearra|Patrick Estate|Peacebourne|Peachester|Peak Crossing|Pechey|Peel Island|Pelican Waters|Pengarry|Peregian Beach|Peregian Springs|Perrys Knob|Perseverance|Perwillowen|Petrie|Petrie Terrace|Pie Creek|Pierces Creek|Pilton|Pimpama|Pinbarren|Pine Mountain|Pinjarra Hills|Pinkenba|Placid Hills|Plainby|Plainland|Point Arkwright|Point Lookout|Point Talburpin|Pomona|Port of Brisbane|Postmans Ridge|Prenzlau|Preston|Priems Crossing|Priestdale|Priestdale Lagoons|Prince Henry Heights|Pullen Vale|Pullenvale|Purga|Raby Bay|Raceview|Radford|Raheen Stud|Ramsay|Rangeville|Ransome|Rathdowney|Ravensbourne|Red Hill|Redbank|Redbank Plains|Redcliffe|Redland Bay|Redwood|Reedy Creek|Reesville|Regency Downs|Regents Park|Richlands|Ridgewood|Rifle Range|Ringtail Creek|Ripley|Riverhills|Riverview|Roadvale|Robertson|Robina|Rochedale|Rochedale South|Rockbrae|Rocklea|Rockmount|Rocksberg|Rockside|Rockton|Rockville|Rodgers Creek|Ropeley|Ropeley East|Rosehill|Rosemount|Rosenthal Heights|Rosevale|Rosewood|Rothwell|Royston|Runaway Bay|Runcorn|Rush Creek|Russell Island|Ryeford|Sadliers Crossing|Saint Aubyn|Saint Lucia|Salisbury|Samford|Samford Valley|Samson Vale|Sanctuary Cove|Sandgate|Sandstone Point|Sandy Camp|Sandy Creek|Sandy Ridges|Santa Barbara|Sarabah|Scarborough|Scrub Creek|Seven Hills|Seventeen Mile Rocks|Shailer Park|Sheep Station Creek|Sheldon|Shelly Beach|Shepperd|Sherwood|Shirley|Shorncliffe|Silkstone|Silver Ridge|Silverdale|Silverwood|Sinnamon Park|Sippy Downs|Slacks Creek|Sladevale|Somerset Dam|South Bank|South Brisbane|South East Nanango|South Killarney|South Maclean|South Nanango|South Ripley|South Stradbroke|South Toowoomba|Southern Moreton Bay Islands|Southport|Southside|Spring Bluff|Spring Creek|Spring Hill|Spring Mountain|Springbrook|Springfield|Springfield Central|Springfield Lakes|Springwood|St Helena Island|St. Andrews Stud|Stafford|Stafford Heights|Stanmore|Stapylton|Steiglitz|Stockleigh|Stockyard|Stony Creek|Strathmore|Strathpine|Stretton|Summerholm|Sumner|Sunnybank|Sunnybank Hills|Sunrise Beach|Sunshine Beach|Sunshine Coast|Surfers Paradise|Swan Creek|Swanbank|Swanfels|Sylvia Vale|Taabinga|Tabooba|Taigum|Talegalla|Talgai|Talgai West|Tallai|Tallebudgera|Tallebudgera Valley|Tamborine|Tamborine Mountain|Tamrookum|Tanah Merah|Tanawha|Tandur|Tangalooma|Tannymorel|Tarampa|Tarampa Flat|Taringa|Taromeo|Tarong|Tarragindi|Taylor|Temaroo|Templin|Teneriffe|Tennyson|Tent Hill|Teviotville|Tewantin|Thagoona|The Bluff|The Dawn|The Falls|The Gap|The Glen|The Head|The Hermitage|The Highlands|The Junction|The Palms|Thorneside|Thornlands|Thornton|Thornville|Tilgonda|Tilleys Bridge|Tinbeerwah|Tingalpa|Tingoora|Tivoli|Toogoolawah|Toolburra|Toombul|Toorbul|Toowong|Toowoomba|Toowoomba city centre|Top Camp|Torrington|Toulkerrie|Towen Mountain|Townson|Traveston|Tregony|Tugun|Twin Waters|Tylerville|Underwood|Undullah|Upper Brookfield|Upper Caboollure|Upper Caboolture|Upper Coomera|Upper Currumbin|Upper Freestone|Upper Glastonbury|Upper Kedron|Upper Mount Gravatt|Upper Mudgeeraba|Upper Nerang|Upper Tallebudgera|Upper Tenthill|Upper Wheatvale|Upper Yarraman|Valdora|Vale View|Varsity Lakes|Veradilla|Veresdale|Veresdale Scrub|Vermont|Vernor|Verrierdale|Victoria Point|Villeneuve|Vinegar Hill|Virginia|Wacol|Waiweer|Wakerley|Wallaces Creek|Wallen Wallen|Walloon|Wamuran|Wamuran Basin|Wannawong|Wanora|Warana|Waraperta|Warner|Warrill View|Warumkarie|Warwick|Waterford|Waterford West|Wattle Camp|Watts|Wavell Heights|Wellcamp|Wellers Hill|Wellington Point|Welsby|West Burleigh|West End|West Ipswich|West Woombye|Westbrook|Westlake|Westmoor|Westvale|Wetalla|Weyba Downs|Wheatvale|Whichello|White Mountain|White Patch|Whiteside|Widgee|Wights Mountain|Wildash|Willawong|Willow Vale|Willowbank|Willowburn|Willowvale|Wills|Wilsons|Wilsons Plains|Wilsonton|Wilsonton Heights|Wilston|Windaroo|Windsor|Winwill|Winya|Wishart|Withcott|Witheren|Witta|Wivenhoe Hill|Wivenhoe Pocket|Wiyarra|Wolffdene|Womina|Woming|Wondai|Wongawallan|Wonglepong|Wongun|Woodbine|Woodend|Woodford|Woodhill|Woodlands|Woodridge|Woody Point|Woolloongabba|Woolmer|Woolooman|Wooloowin|Woolshed|Woombye|Woondum|Woongoolba|Woorim|Wooroolin|Wootha|Worongary|Wulkuraka|Wurtulla|Wutul|Wyalla|Wyampa|Wyaralong|Wynnum|Wynnum South|Wynnum West|Wyreema|Yalangur|Yamanto|Yandina|Yandina Creek|Yangan|Yangarella Stud|Yaralla|Yaroomba|Yarrabilba|Yarraman|Yatala|Yednia|Yeerongpilly|Yeronga|Yimbun|Yugar|Zillmere".split("|");

const CARS = {
  r32:{plate:'MIDN1TE',model:'Nissan Skyline GT-R R32',year:'1992',colour:'Gunmetal grey',owner:'Kai D.',club:'Crew X',power:'380 kW (claimed)',mods:['RB26 with twin high-flows','Coilovers, 18in wheels','Full exhaust, front-mount cooler']},
  falcon:{plate:'BARRA06',model:'Ford Falcon XR6 Turbo BF',year:'2007',colour:'Ego purple',owner:'Jesse R.',club:'Crew X',power:'320 kW on 98',mods:['Barra 4.0T, valve springs','Process West intercooler','Tuned in Barra Lab (demo)']},
  s13:{plate:'SLIDE13',model:'Nissan Silvia S13',year:'1993',colour:'White over black',owner:'Mia T.',club:'Apex Social',power:'240 kW',mods:['SR20DET, GTX turbo','Angle kit, hydro handbrake','Fresh paint, demo livery']},
  rx7:{plate:'R0TOR',model:'Mazda RX-7 FD',year:'1999',colour:'Sunburst yellow',owner:'Deon P.',club:'Rotor Club',power:'276 kW',mods:['13B semi-PP build','Single turbo conversion','RE Amemiya-style kit']},
  supra:{plate:'2JZGANG',model:'Toyota Supra A80',year:'1996',colour:'Super white',owner:'Sana K.',club:'Apex Social',power:'450 kW, E85',mods:['2JZ-GTE, Precision turbo','Built auto, 4k stall','Flex fuel, demo tune']},
  s14:{plate:'KAI-S14',model:'Nissan Silvia S14',year:'1996',colour:'Pearl white',owner:'Kai D.',club:'Crew X',power:'260 kW',mods:['SR20DET, big single','Coilovers, deep-dish 17s','Project car (demo)']},
  ute:{plate:'FGUTE',model:'Ford Falcon FG Ute',year:'2011',colour:'Dark grey',owner:'Kai D.',club:'Crew X',power:'270 kW',mods:['Supercharged, cat-back','Lowered, 19in wheels','Street build (demo)']}
};
const CLUBS = {
  crewx:{name:'Crew X',host:'Jesse R.',about:'Street meets every Friday. All builds welcome, no burnouts at the meet spot.',followers:46,alertsOn:31},
  apex:{name:'Apex Social',host:'Sana K.',about:'Sunday cars-and-coffee crowd. Family friendly, park up and chat.',followers:112,alertsOn:78},
  rotor:{name:'Rotor Club',host:'Deon P.',about:'Everything rotary. Monthly cruise and a yearly show-and-shine.',followers:27,alertsOn:19}
};
// v0.9.24: event dates read "Today" / "Tomorrow" when that is true in the user's local time, else the written date. One helper, used by the EV getter,
// so lists, featured cards, event page, map popup, club events and Home all follow it. Re-evaluated on every draw, plus a redraw at local midnight.
// Event discovery and history share the same Brisbane schedule. No yearly rollover.
const EVENT_DEFAULT_MS = 3*60*60*1000;
const EVENT_TZ = 'Australia/Brisbane';
const evDTFmt = new Intl.DateTimeFormat('en-CA', {timeZone:EVENT_TZ,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
const evDayFmt = new Intl.DateTimeFormat('en-AU', {timeZone:EVENT_TZ, weekday:'short',day:'numeric',month:'short',year:'numeric'});
const evTimeFmt = new Intl.DateTimeFormat('en-AU', {timeZone:EVENT_TZ, hour:'numeric',minute:'2-digit',hour12:true});
function evLocal(ms) {
  if (!Number.isFinite(ms)) return '';
  const p=Object.fromEntries(evDTFmt.formatToParts(ms).map(x=>[x.type,x.value]));
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}
function evLocalToMs(local) {
  if (!/^20[2-9]\d-\d\d-\d\dT\d\d:\d\d$/.test(local)) return NaN;
  const ms=Date.parse(local+':00+10:00');
  return Number.isFinite(ms) && evLocal(ms)===local ? ms : NaN;
}
function evDateLabel(start, end, relative=false, now=Date.now()) {
  if (!Number.isFinite(start)) return '';
  const day=evLocal(start).slice(0,10);
  const label=relative && day===evLocal(now).slice(0,10) ? 'Today' : relative && day===evLocal(now+86400000).slice(0,10) ? 'Tomorrow' : evDayFmt.format(start);
  return label+', '+evTimeFmt.format(start)+(Number.isFinite(end) ? ' to '+(day===evLocal(end).slice(0,10)?'':evDayFmt.format(end)+', ')+evTimeFmt.format(end) : '');
}
function evSchedule_(r) { return { start:evLocal(Date.parse(r.starts_at)), end:r.end_estimated ? '' : evLocal(Date.parse(r.ends_at)) }; }
function evState(e, now=Date.now()) {
  if (!e || !Number.isFinite(e.startMs) || !Number.isFinite(e.endMs) || e.endMs <= e.startMs) return 'needs-schedule';
  return now>=e.endMs ? 'ended' : now<e.startMs ? 'upcoming' : 'on-now';
}
function evDiscoverable(e, now=Date.now()) { const state=evState(e,now); return state==='upcoming'||state==='on-now'; }
const evActive = (now=Date.now()) => EV.filter(e=>evDiscoverable(e,now)).sort((a,b)=>a.startMs-b.startMs||a.id.localeCompare(b.id));
const evHistory = () => EV.filter(e=>evState(e)==='ended').sort((a,b)=>b.endMs-a.endMs||a.id.localeCompare(b.id));
let evClockTimer=0;
function evClockTick(redraw=false) {
  clearTimeout(evClockTimer);
  const now=Date.now();
  const nextMidnight=evLocalToMs(evLocal(now+86400000).slice(0,10)+'T00:00');
  let next=Number.isFinite(nextMidnight)?nextMidnight:now+3600000;
  for (const e of EV) if (evDiscoverable(e,now)) {
    if (e.startMs>now) next=Math.min(next,e.startMs);
    if (e.endMs>now) next=Math.min(next,e.endMs);
  }
  evClockTimer=setTimeout(()=>evClockTick(true),Math.max(1,next-now));
  if (redraw && (cur.v==='view-events'||cur.v==='view-home'||['event','club','rclub','license'].includes(cur.sub))) draw();
}
function evProfileHistory(matches) {
  const rows=evHistory().filter(matches);
  if (!rows.length) return '';
  return '<h2 class="cr-h2">Past events</h2>'+rows.map(e=>`<button class="cr-card cr-hostlink" ${act('sub','event',e.id)}><div><p class="cr-card-title">${esc(e.name)}</p><p class="cr-small">${esc(e.date)} · ${esc(e.place)}</p></div><span class="cr-chev">›</span></button>`).join('');
}
const evAtVenue = rows => {
  const venues = new Map();
  for (const e of rows) {
    if (!Number.isFinite(e.lat) || !Number.isFinite(e.lon) || !S.evTypes[e.kind]) continue;
    const key = `${e.lat},${e.lon}`;
    if (!venues.has(key)) venues.set(key, []);
    venues.get(key).push(e);
  }
  return venues;
};
const EVENT_MAP_TYPES = {Meets:['ppl','#45c8ff'],Drives:['mtn','#ffd54a'],Challenges:['trophy','#a855f7'],'Photo spots':['pin','#45c8ff'],Mixed:['ppl','#45c8ff']};
function evMapHtml(){
  return `<div class="cr-evmap-wrap"><div id="evmap" class="cr-evmap"></div><button class="cr-evfilter ${S.evfilterOpen?'on':''}" aria-expanded="${S.evfilterOpen}" aria-controls="ev-filter-list" ${act('evfilter')}>${ic('pin')} Filter</button><div class="cr-evlegend" id="ev-filter-list" ${S.evfilterOpen?'':'hidden'}>${Object.entries(EVENT_MAP_TYPES).filter(([k])=>k!=='Mixed').map(([k,[i,c]])=>`<button class="cr-evlegend-row" aria-pressed="${S.evTypes[k]}" ${act('evtype',k)}><span class="cr-pin cr-pin-sm" style="--ev-pin:${c}">${ic(i)}</span>${k}<span class="cr-evlegend-state">${S.evTypes[k]?'On':'Off'}</span></button>`).join('')}</div></div>`;
}
function evControlsSync(){
  const b=document.querySelector('.cr-evfilter'), l=document.getElementById('ev-filter-list'); if(!b||!l)return;
  b.classList.toggle('on',S.evfilterOpen); b.setAttribute('aria-expanded',S.evfilterOpen); l.hidden=!S.evfilterOpen;
  l.querySelectorAll('[data-act=evtype]').forEach(x=>{const on=S.evTypes[x.dataset.arg]; x.setAttribute('aria-pressed',on); x.querySelector('.cr-evlegend-state').textContent=on?'On':'Off';});
}
function evPinImage(kind,color){
  const c=document.createElement('canvas'); c.width=72;c.height=88; const g=c.getContext('2d');g.scale(2,2);
  const body=new Path2D('M18 42C15 36 2 26 2 18a16 16 0 1 1 32 0c0 8-13 18-16 24Z');
  g.lineWidth=1.5;g.strokeStyle='#07090b';g.fillStyle=color;g.fill(body);g.stroke(body);
  g.translate(8,7);g.scale(.83,.83);g.strokeStyle='#07090b';g.lineCap='round';g.lineJoin='round';g.lineWidth=2;
  if(kind==='Meets'){g.beginPath();g.arc(9,9,2.8,0,Math.PI*2);g.stroke();g.stroke(new Path2D('M4 19c.4-3 2.4-4.5 5-4.5s4.6 1.5 5 4.5M16 6.5a2.6 2.6 0 0 1 0 5M17.5 14.7c1.7.5 2.6 1.9 3 4.3'));}
  else if(kind==='Drives')g.stroke(new Path2D('M3 19 9.5 7l4 7 2.5-4L21 19H3Z'));
  else if(kind==='Challenges')g.stroke(new Path2D('M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM7 6H4a3 3 0 0 0 3 5M17 6h3a3 3 0 0 1-3 5'));
  else g.stroke(new Path2D('M4 6h16M4 12h16M4 18h16'));
  return g.getImageData(0,0,c.width,c.height);
}
function evVenueData(m){
  const rows=m._eventVenues=evAtVenue(evActive());
  return {type:'FeatureCollection',features:Array.from(rows,([key,events])=>({type:'Feature',properties:{key,count:events.length,kind:events.every(e=>e.kind===events[0].kind)?events[0].kind:'Mixed'},geometry:{type:'Point',coordinates:[events[0].lon,events[0].lat]}}))};
}
function evVenueRefresh(m){if(m._venuePopup?.isOpen() && cur.eventFocus && !evDiscoverable(evById(cur.eventFocus)))m._venuePopup.remove();m.getSource('cru-event-venues')?.setData(evVenueData(m));}
function evOpenVenue(m,key,focusId){
  const all=(m._eventVenues.get(key)||[]).filter(e=>evDiscoverable(e)); if(!all.length)return;
  m._venuePopup?.remove(); if(focusId)m.setFilter('cru-event-focus',['all',['!',['has','point_count']],['==',['get','key'],key]]);
  const p=m._venuePopup=new maplibregl.Popup({maxWidth:'280px',offset:[0,-38],focusAfterOpen:!focusId}).setLngLat([all[0].lon,all[0].lat]).setHTML(`<div class="cr-venue-events"><p class="cr-card-title">${esc(all[0].place)}</p>${all.map(e=>`<button class="cr-mini" type="button" ${e.id===focusId?'aria-current="true"':''} data-evview="${esc(e.id)}"><b>${esc(e.name)}</b><span>${esc(e.date)}</span>${e.club?`<span>${esc(e.club)}</span>`:''}</button>`).join('')}</div>`).addTo(m);
  p.on('close',()=>{ if(m!==evmap)return; if(m.getLayer('cru-event-focus'))m.setFilter('cru-event-focus',['==',['get','key'],'']); if(cur.eventFocus===focusId)delete cur.eventFocus; });
}
function evVenueLayer(m){
  if(m.getSource('cru-event-venues')) return [];
  const data=evVenueData(m), source='cru-event-venues', free=['!',['has','point_count']];
  m.addSource(source,{type:'geojson',data,cluster:true,clusterRadius:48,clusterMaxZoom:14});
  for(const [k,[,c]] of Object.entries(EVENT_MAP_TYPES).filter(([k])=>k!=='Photo spots'))m.addImage('cru-pin-'+k,evPinImage(k,c),{pixelRatio:2});
  m.addLayer({id:'cru-event-clusters',type:'circle',source,filter:['has','point_count'],paint:{'circle-radius':19,'circle-color':'#45c8ff','circle-stroke-color':'#0b1016','circle-stroke-width':2}});
  m.addLayer({id:'cru-event-focus',type:'circle',source,filter:['==',['get','key'],''],paint:{'circle-radius':13,'circle-color':'#f4fbff','circle-stroke-color':'#45c8ff','circle-stroke-width':4}});
  m.addLayer({id:source,type:'symbol',source,filter:free,layout:{'icon-image':['concat','cru-pin-',['get','kind']],'icon-anchor':'bottom','icon-allow-overlap':true,'icon-ignore-placement':true,'icon-size':['interpolate',['linear'],['zoom'],13,0.28,15,0.38,17,0.52]}});
  if(m.getStyle().glyphs){
    const label={'text-font':['Noto Sans Regular'],'text-size':12,'text-allow-overlap':true,'text-ignore-placement':true};
    m.addLayer({id:'cru-event-cluster-numbers',type:'symbol',source,filter:['has','point_count'],layout:{...label,'text-field':['to-string',['get','point_count']]},paint:{'text-color':'#07090b'}});
    m.addLayer({id:'cru-event-venue-numbers',type:'symbol',source,filter:['all',free,['>', ['coalesce',['get','count'],0],1]],layout:{...label,'text-field':['to-string',['get','count']],'text-offset':[.95,-2.45]},paint:{'text-color':'#07090b','text-halo-color':'#ffffff','text-halo-width':2}});
  }
  m.on('click','cru-event-clusters',async e=>{const f=e.features?.[0];if(!f)return;try{const zoom=await m.getSource(source).getClusterExpansionZoom(f.properties.cluster_id);if(m===evmap){m._venuePopup?.remove();m.easeTo({center:f.geometry.coordinates,zoom});}}catch(_){}});
  m.on('click',source,e=>{const f=e.features?.[0];if(f)evOpenVenue(m,f.properties.key);});
  return data.features.map(f=>f.geometry.coordinates);
}

const EV_MON = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
function evWhen(raw) { return raw; }   // superseded by evDateLabel on real timestamps; kept for legacy text fallback
const evMk = (a, sch) => { const e = {id:a[0],kind:a[1],label:a[2],name:a[3],rawDate:a[4],going:a[5],scene:a[6],icon:a[7],place:a[8],club:a[9],eta:a[10],blurb:a[11],xp:a[12],cover:a[0]==='home',lat:a[13],lon:a[14]};
  if (sch) { e.startMs = sch.start; e.endMs = sch.end; e.endEstimated = !!sch.estimated; e.hostHandle = sch.host || ''; e.clubId = sch.clubId || null; }
  Object.defineProperty(e, 'date', { get() { return Number.isFinite(this.startMs) ? evDateLabel(this.startMs, this.endMs, true) + (this.endEstimated ? ' (est. end)' : '') : this.rawDate; } });
  return e; };
const EV = [
 ['e1','Meets','Featured meet','Cars & Coffee Brisbane','Sat 5 Dec, 6:30 am',120,'garage','ppl','Turbo Dr, Coorparoo','Cars & Coffee Brisbane','12 min · 6.4 km','Final meet for 2026. Family friendly morning, supporting the Radio Lollipop charity.',250,-27.4923,153.0495],
 ['e2','Meets','Cars and coffee','Idle & Flow','Sat 5 Dec, 8:00 am to 10:00 am',80,'lot','ppl','The Hills of Rivermakers, Morningside','Rivermakers','16 min · 8.8 km','Last one for 2026. Mixed JDM, Euro, muscle and classics, coffee, free entry.',250,-27.4515,153.0884],
 ['e3','Drives','Meet and cruise','Altitude 02 Collab','Sat 5 Dec, from 9:00 am',200,'lot','mtn','Victoria Point, then Logan Hyperdome','Altitude collab','34 min · 31 km','Big multi-club JDM and stance collab. Pre-meet Victoria Point, main meet Logan Hyperdome, then cruise stops.',300,-27.5843,153.3004],
 ['e4','Meets','Car meet','Sunday Social @ The Grind House','Sun 6 Dec, 8:00 am to 12:00 pm',60,'garage','ppl',"2/1 Bryant's Rd, Loganholme",'The Grind House','26 min · 27 km','Standing weekly meet. Free, all vehicles welcome.',250,-27.6587,153.1710],
 ['e5','Meets','Cars and coffee','Superformance Cars and Coffee','Sun 6 Dec, 7:00 am to 9:00 am',70,'garage','ppl','539 Redland Bay Rd, Capalaba','Superformance','22 min · 17 km','Free morning meet with food and raffles.',250,-27.5216,153.1903],
 ['e6','Meets','Night meet','Night Shift Northside Xmas','Fri 11 Dec, 7:00 pm',150,'night','ppl','Caboolture Showgrounds','Night Shift','38 min · 44 km','Christmas night meet. DJ, low-car limbo, $10 at the door, no skids.',250,-27.0673,152.9474],
 ["e7", "Meets", "Cars and coffee", "Jimboomba Cars 'n Coffee", "Sun 13 Dec, 7:00 am", 0, "garage", "ppl", "Jimboomba Park, South St, Jimboomba QLD 4280", "Jimboomba Heritage Vehicle Club", "", "Free morning meet. Check the organiser for the exact area within Jimboomba Park.", 250, -27.83789295, 153.0285135],
 ['e8','Meets','Cars and coffee','All Classic Cars & Coffee','Sun 13 Dec, 7:00 am to 10:00 am',65,'garage','ppl','Lakeside, Victoria Point','All Classic','33 min · 30 km','Classics and coffee by the water.',250,-27.5856,153.2789],
 ['e9','Drives','Charity run','Christmas Toy Run','Sun 13 Dec, 7:00 am',90,'sunset','mtn',"Joe's Diner, Eagle Farm","Joe's Diner",'14 min · 9.2 km','Charity toy run. Bring a gift, cruise for a good cause.',300,-27.4293,153.0948],
 ['e10','Meets','Rooftop meet',"Cressida's Under The Bridge #5",'Sun 13 Dec, 6:00 pm',110,'night','ppl','McWhirter Car Park rooftop, Fortitude Valley',"Cressida's",'8 min · 2.6 km','Rooftop meet in the Valley, fifth time running.',250,-27.4574,153.0347],
 ["e11", "Meets", "Cars and coffee", "TT Diner Coffee and Cars", "Sat 19 Dec, 8:00 am to 10:00 am", 0, "garage", "ppl", "TT Diner, 569 Boundary Rd, Archerfield QLD 4108", "TT Diner", "", "Meet in the diner car park next to TradeTools.", 250, -27.5679336, 153.0195592],
 ["e12", "Meets", "Car meet", "Rocks Cafe Car Meet Christmas Special", "Sat 19 Dec, 8:00 am to 11:00 am", 0, "garage", "ppl", "Rocks Cafe, 1000 Dohles Rocks Rd, Griffin QLD 4503", "Northside Streeterz", "", "Christmas meet at Rocks Cafe Griffin.", 250, -27.2772652, 153.0412615],
 ['home','Meets','On tomorrow','Midweek Meetup','Tomorrow, 6:00 pm to 10:00 pm',12,'sunset','ppl','Nudgee Beach (demo)','Apex Social','18 min · 11 km','Casual weeknight meet by the water. Demo meet so the Upcoming filter has something to show.',150,-27.3538,153.0958]
].map(evMk);
const EV_SCHED = { e1:[6,30,null], e2:[8,0,10,0], e3:[9,0,null], e4:[8,0,12,0], e5:[7,0,9,0], e6:[19,0,null], e7:[7,0,null], e8:[7,0,10,0], e9:[7,0,null], e10:[18,0,null], e11:[8,0,10,0], e12:[8,0,11,0] };
const EV_DAY = { e1:5, e2:5, e3:5, e4:6, e5:6, e6:11, e7:13, e8:13, e9:13, e10:13, e11:19, e12:19 };
for (const e of EV) { const d = EV_DAY[e.id], t = EV_SCHED[e.id]; if (d && t) { e.startMs = Date.UTC(2026, 11, d, t[0] - 10, t[1]); e.endMs = t[2] == null ? e.startMs + EVENT_DEFAULT_MS : Date.UTC(2026, 11, d, t[2] - 10, t[3]); e.endEstimated = t[2] == null; } }
const evById = id => EV.find(e => e.id === id);
{ const h = evById('home'); if (h) { const n = Date.now(), day = evLocal(n + 86400000).slice(0, 10); h.startMs = evLocalToMs(day + 'T18:00'); h.endMs = evLocalToMs(day + 'T22:00'); } }
// Shared published catalog. Reuse existing sources, with no background polling.
const eventFeed = { state: 'loading', picks: [], lastRead: null, task: null, controller: null, generation: 0 };
function resetEventCatalog() {
  eventFeed.generation++; eventFeed.controller?.abort(); eventFeed.controller=null; eventFeed.state = 'loading'; eventFeed.picks = []; eventFeed.task = null; eventFeed.lastRead = null;
  for (let i = EV.length - 1; i >= 0; i--) if (EV[i].db) EV.splice(i, 1);
  evClockTick();
}
function cleanFeaturedIds(ids) { return Array.isArray(ids) ? [...new Set(ids.filter(id => typeof id === 'string'))].slice(0,5) : []; }
function refreshEventCatalog(force=false, afterInFlight=false) {
  if (!SESSION) return Promise.resolve();
  const gen=eventFeed.generation;
  if (eventFeed.task) return afterInFlight ? eventFeed.task.then(() => { if (eventFeed.generation === gen) return refreshEventCatalog(true); }) : eventFeed.task;
  if (!force && eventFeed.lastRead !== null && Date.now() - eventFeed.lastRead < 60000) return Promise.resolve();
  eventFeed.lastRead=Date.now();
  const controller=new AbortController(); eventFeed.controller=controller;
  const timer=setTimeout(() => controller.abort(), 8000);
  const signal=controller.signal;
  const readEvents=async () => {
    if (MOCK) return MOCK_XP.events.filter(r => r.published);
    try { return await api('POST', 'rpc/event_catalog_timed', {}, undefined, signal); }
    catch (err) { if (signal.aborted || eventFeed.generation !== gen) throw err; return api('GET', 'meet_events?select=*&published=eq.true&order=created_at', undefined, undefined, signal); }
  };
  const readPicks=async () => MOCK ? (MOCK_XP.featured ? [{ids:MOCK_XP.featured}] : []) : api('GET', 'featured_config?select=ids&id=eq.1', undefined, undefined, signal);
  const task=Promise.allSettled([readEvents(),readPicks()]).then(([catalog, config]) => {
    if (!SESSION || eventFeed.generation !== gen) return;
    if (config.status === 'fulfilled' && Array.isArray(config.value)) eventFeed.picks=cleanFeaturedIds(config.value[0]?.ids);
    if (catalog.status === 'fulfilled' && Array.isArray(catalog.value)) {
      const rows=catalog.value.filter(r => r?.published === true && typeof r.id === 'string');
      const events=rows.map(r => { const e=evMk([r.id,r.kind,r.label,r.name,r.raw_date,r.going,r.scene,r.icon,r.place,r.club,'',r.blurb,r.xp,r.lat,r.lon], {start:Date.parse(r.starts_at),end:Date.parse(r.ends_at),estimated:!!r.end_estimated,host:r.host_handle||'',clubId:r.event_club_id||null}); e.db=true; return e; });
      for (let i=EV.length-1;i>=0;i--) if (EV[i].db) EV.splice(i,1);
      EV.push(...events); eventFeed.state='ready';
    } else { eventFeed.state='failed'; }
    evClockTick();
    if (!cur.sub && (cur.v==='view-home'||cur.v==='view-events')) draw();
  }).finally(() => { clearTimeout(timer); if (eventFeed.task===task) { eventFeed.task=null; eventFeed.controller=null; } });
  eventFeed.task=task;
  return task;
}
async function loadDbEvents() {
  const gen=eventFeed.generation;
  await Promise.all([refreshEventCatalog(true,true), (async () => {
    try {
      const pr = MOCK ? (MOCK_XP.partners || []).filter(x => x.active) : await api('GET', 'partners?select=id,name,category,offer,descr,min_tier,url&active=eq.true&order=created_at.asc');
      if (gen === eventFeed.generation) PARTNERS.splice(0, PARTNERS.length, ...(pr || []));
    } catch (e) { /* no partner deals this time */ }
  })()]);
  if (gen === eventFeed.generation && (!cur.sub && ['view-home','view-events'].includes(cur.v) || cur.sub==='rewards')) draw();
}
function eventCatalogOnReturn() {
  if (profileReady && !document.hidden && !cur.sub && (cur.v==='view-events'||cur.v==='view-home')) {
    evClockTick(true);
    void refreshEventCatalog();
  }
}
document.addEventListener('visibilitychange', eventCatalogOnReturn);
window.addEventListener('pageshow', eventCatalogOnReturn);
// Popup placement: the marker coordinate is the pin TIP and the pin is 36px tall, so every anchor needs its own offset. A single radial number put side-anchored cards
// beside the pin's foot with the tail pointing at empty map. These aim the tail at the pin head/body for all 8 anchors.
const POP_OFFSET = { 'top': [0, 2], 'top-left': [0, 2], 'top-right': [0, 2], 'bottom': [0, -36], 'bottom-left': [0, -36], 'bottom-right': [0, -36], 'left': [16, -21], 'right': [-16, -21] };
const featuredEligible = (e, now=Date.now()) => !!e?.db && e.kind==='Meets' && typeof e.name==='string' && !!e.name.trim() && typeof e.place==='string' && !!e.place.trim() && evDiscoverable(e,now);
function featured(now=Date.now()) {
  if (eventFeed.state !== 'ready') return [];
  const eligible=new Map(evActive(now).filter(e => featuredEligible(e,now)).map(e => [e.id,e]));
  const rows=[];
  for (const id of eventFeed.picks) if (eligible.has(id)) { rows.push(eligible.get(id)); eligible.delete(id); }
  return rows.concat([...eligible.values()]).slice(0,3);
}
function eventListForTab(t) {
  const now=Date.now(), used=new Set(t==='Meets' ? featured(now).map(e=>e.id) : []);
  return evActive(now).filter(e => e.id!=='home' && e.kind===t && !used.has(e.id));
}
// Attendee tiers (Olly 9:51pm): strictly more than 100 = purple, strictly more than 500 = gold, wherever the event appears.
// Featured events keep their standing gold treatment (card) and normal type pin, so no tier on them. Counts are demo data; the +1 is the local Join.
const evCount = e => e.going + (S.joined[e.id] ? 1 : 0);
const evTier = e => featured().some(x=>x.id===e.id) ? '' : evCount(e) > 500 ? 'gold' : evCount(e) > 100 ? 'purple' : '';
const tc = e => evTier(e) ? ' t-' + evTier(e) : '';
const featuredContent = (e, compact) => `${evArt(e,'cr-feature-img')}<div class="cr-feature-body"><span class="cr-fstripes" aria-hidden="true"><i></i><i></i><i></i></span><span class="cr-tag cr-tag-hot">${esc(e.label)}</span><p class="cr-feature-title">${esc(e.name)}</p><p class="cr-small">${ic('pin')} ${esc(e.place)}</p><p class="cr-small">${ic('cal')} ${esc(e.date)}</p><p class="cr-small">${ic('ppl')} ${e.going + (S.joined[e.id] ? 1 : 0)} attending</p><div class="cr-featbtns" style="margin-top:${compact ? 6 : 10}px;">${compact ? joinBtn(e, true, true) : joinBtn(e)}<button class="cr-btn${compact ? ' cr-btn-sm' : ''}" data-variant="ghost" ${act('sub','event',e.id)}>View details</button></div></div>`;
const featuredCard = (e, compact) => `<div class="cr-feature cr-feature-big cr-feature-gold cr-car-card cr-spin-card${compact ? ' cr-car-compact' : ''}" ${act('sub','event',e.id)} style="cursor:pointer">${featuredContent(e, compact)}</div>`;
const slideCard = (i, compact, l) => { if (!l?.length) return ''; return `<div class="cr-slide"><div class="cr-car-cont" ${act('sub','event',l[(i + l.length) % l.length].id)} style="cursor:pointer">${featuredContent(l[(i + l.length) % l.length], compact)}</div></div>`; };
// ONE carousel component (v0.9.11.0, note 17): every strip on screen is a [data-car="<name>"] looked up by carSrc. A source gives its slide list and one
// slide builder; carInit does the drag, snap, dots and auto-advance for all of them. Featured meets and Home challenges are the two sources today.
// Other files add sources on window.CAR_SOURCES (no load-order dependency); featured is built in.
const carSrc = n => n === 'featured' ? { list: () => featured(), slide: slideCard, frameOpen: compact => `<div class="cr-feature cr-feature-big cr-feature-gold cr-car-card cr-car-frame cr-spin-card${compact ? ' cr-car-compact' : ''}">` } : (window.CAR_SOURCES || {})[n];
function carouselHtml(name, compact) {
  const src = carSrc(name);
  const list=src?.list() || [];
  if (!list.length) return ""; // an empty catalog must not block account boot
  const inner = `<div class="cr-spin"><div class="cr-track">${src.slide(-1, compact, list)}${src.slide(0, compact, list)}${src.slide(1, compact, list)}</div></div>`;
  return `<div class="cr-car" data-car="${name}" data-compact="${compact ? 1 : 0}">${src.frameOpen ? src.frameOpen(compact) + inner + '</div>' : inner}</div>`;
}
function featuredCarousel(compact) {
  const list=featured();
  if (list.length > 1) return carouselHtml('featured', compact);
  if (list.length === 1) return featuredCard(list[0], compact);
  const state=eventFeed.state;
  const heading=state==='ready' ? 'No upcoming meets listed yet' : state==='failed' ? 'Featured meets unavailable' : 'Loading featured meets';
  const action=state==='failed' ? `<button class="cr-btn cr-btn-sm" data-variant="ghost" ${act('featured-retry')}>Try again</button>` : '';
  return `<section class="cr-feature cr-feature-big cr-feature-gold cr-feature-state" data-feature-state="${state}" aria-label="Featured meets"><div class="cr-feature-body"><p class="cr-feature-title" role="status">${heading}</p><div class="cr-featbtns"><button class="cr-btn cr-btn-sm" data-variant="ghost" ${act('featured-map')}>Explore photo spots</button>${action}</div></div></section>`;
}
const clubIdByName = n => Object.keys(CLUBS).find(k => CLUBS[k].name === n);
const TIERS = [
 {name:'Rookie',at:0,perk:'Join meets, basic profile'},
 {name:'Street',at:2000,perk:'Your car shows on the map, custom plate tag'},
 {name:'Enthusiast',at:6000,perk:'Early meet alerts, profile badge'},
 {name:'Veteran',at:15000,perk:'Host a convoy, partner discounts unlock'},
 {name:'Legend',at:Infinity,perk:'Top 1% each month: best deals, free merch drops, featured car'}
];
const PARTNERS = [];   // v0.9.38.0: real partner perks added in Admin (table partners). Shown on the Rewards page.
const REWARDS = [
 ['r1',2,'Custom plate tag','Cosmetic','tag','Your own tag next to your plate on the map.'],
 ['r2',3,'Early meet alerts','Perk','bell','Hear about meets 30 minutes before everyone else.'],
 ['r3',4,'Detailer deal','15% off (placeholder)','deal','Fake partner: Gloss Lab Detailing. Real shops would pay to be listed here.'],
 ['r4',4,'Tyre shop deal','10% off (placeholder)','deal','Fake partner: Grip City Tyres.'],
 ['r5',4,'Fuel voucher','$10 (placeholder)','fuel','A fuel voucher paid for by a partner. Demo value only.'],
 ['r6',5,'Free merch pack','Stickers + tee (placeholder)','gift','Monthly Legend drop, shipped free.'],
 ['r7',5,'Retailer gift card','$50 (placeholder)','gift','Gift card for a partner retailer. Demo value only.'],
 ['r8',5,'Fuel voucher','$50 (placeholder)','fuel','Bigger monthly fuel voucher for the top 1%.'],
 ['r9',5,'Featured car','Cruise homepage','star','Your car is featured for the month.']
];
const VOUCHERS = [
 ['Cosmetics - cost Cruise nothing',[['Car skins','Map icon colours, flames, custom plate tag.'],['Profile frames and badges','Dress up your profile and tier card.'],['Early event access','See and join events before everyone else.'],['Map glow','Your car pinned on the map with a glow so you stand out.']]],
 ['Partner funded',[['Shop and detailer discounts','Partners pay to be listed here.'],['Free merch drops','Stickers, tees and small drops.'],['Meet food and drink vouchers','Redeem at the meet.']]],
 ['Capped - limited per person',[['Host membership month voucher','One month of Local or Crew Host. Capped so XP does not eat plan income.'],['Free ticket fee','No service fee on one event ticket.'],['Boosted listing','Your event boosted on the events page for a weekend.']]]
];
// ---- ACCOUNT STATE (notes 18-20): the ONE source every screen reads. host = host membership, runner = separate earned club-runner unlock.
// Neither implies the other; canRunClub() is the single gate (same rule as the server's can_run_club()). beta.js overwrites S.acct from my_account_state().
// Host plan tiers (PLANS above): the events-map listing needs Crew Host or above. Real accounts have no plan field yet (plans are demo), so it stays honestly locked for them.
const HOST_MAP_TIERS = ['middle','top','brand'];
const hostMapAllowed = () => HOST_MAP_TIERS.includes(S.acct.plan);
const canRunClub = () => !!(S.acct.host || S.acct.runner);
const CLUB_STYLES = [['open_garage','OPEN GARAGE'],['meets','Meets'],['cruises','Cruises'],['other','Other']];
const CLUB_NIGHTS = [['weekly','Weekly'],['monthly','Monthly'],['whenever','Whenever']];
const PLANS = [
 ['basic','Local Host','$3.99 / month',['Host convoys and events','Add to local events page']],
 ['middle','Crew Host','$7.99 / month',['Host convoys and events','Add to events page','Add to events map']],
 ['top','Pro Host','$19.99 / month',['Host convoys and events','Add to events page','Add to events map','Text message notification to your followers']],
 ['brand','Brand Host','Enquire for more',[]]
];
const PINS = [
 ['meet','Friday Night Lights','Fri 4 Dec, 7:00 pm to 11:00 pm · Eagle Farm, Brisbane'],
 ['meet','Cars & Coffee','Sun 6 Dec, 8:00 am to 11:00 am · Burleigh Heads'],
 ['meet','Rotor Rally','Sat 12 Dec, 6:30 pm to 10:30 pm · Ipswich Motorsport Park'],
 ['meet','Midweek Meetup','Tomorrow, 6:00 pm to 10:00 pm · Nudgee Beach'],
 ['spot','Mt Coot-tha Lookout','Photo spot · sunset over the city'],
 ['spot','Story Bridge','Photo spot · night lights on the river'],
 ['spot','Tamborine Skyline','Photo spot · mountain lookout, Gold Coast hinterland'],
 ['cliq','Crew X','Street meets every Friday, Brisbane northside'],
 ['cliq','Apex Social','Sunday coffee runs, Sunshine Coast'],
 ['cliq','Rotor Club','Everything rotary, Gold Coast']
];
const BUILD_ROWS = [['Suspension',[['Spring rate, front','springFront'],['Spring rate, rear','springRear']]],['Engine',[['Engine','engine']]],['Body kit',[['Front bar','barFront'],['Rear bar','barRear'],['Side skirts','skirts'],['Over fenders, front','fendersFront'],['Over fenders, rear','fendersRear']]],['Wheels',[['Size and offset','wheels']]],['ECU',[['ECU','ecu']]],['Power',[['Power','power']]]];
const BUILDS = {
 r32:{springFront:'10k',springRear:'8k',engine:'RB26, twin high-flows',barFront:'Nismo front bar',barRear:'Series 2 rear bar',skirts:'Nismo side skirts',fendersFront:'Stock guards',fendersRear:'Stock guards',wheels:'18x9.5 +22',ecu:'Haltech Elite 2500',power:'380 kW'},
 s14:{springFront:'12k',springRear:'10k',engine:'SR20DET, unopened',barFront:'Vertex front bar',barRear:'Vertex rear bar',skirts:'Vertex side skirts',fendersFront:'Over fenders +30mm',fendersRear:'Over fenders +50mm',wheels:'18x9.5 +22',ecu:'Haltech',power:'260 kW'},
 falcon:{springFront:'10k',springRear:'9k',engine:'Barra 4.0T, unopened bottom end',barFront:'Stock bar',barRear:'Stock bar',skirts:'Stock',fendersFront:'Stock guards',fendersRear:'Stock guards',wheels:'18x9.5 +22',ecu:'Haltech',power:'320 kW'}
};

const BETA_VERSION = '0.9.46.35';   // shipped sizes in the history I hold: 347,421 > 347,572 > 347,891 > 348,041 > 354,659 > 470,280 > 486,211 > this one
const S = { acct:{host:false, runner:false, plan:null}, hostMore:false, hostMap:false, clubForm:{style:'meets', vis:'public', listing:'listed', nights:'weekly', name:'', where:'', rules:'', desc:''}, clubMade:null, xp:0, joined:(()=>{try{return JSON.parse(localStorage.getItem('cruise-joined')||'{}')||{}}catch(e){return {}}})(), following:{crewx:true}, alerts:{crewx:true}, challenge:3, claimed:false, driving:'s14', status:'Open to cruise', zones:true, legend:false, rewards:{}, requested:{}, extra:[], builds:BUILDS, evtab:'Map', evfilterOpen:false, evTypes:{Meets:true, Drives:true, Challenges:true, 'Photo spots':true}, pinf:'All', host:'form', posted:0, scan:'idle', editBuild:null, adding:false, saved:{}, route:{}, cal:{}, badge:null, spots:{}, toast:'' };
const n0 = n => n.toLocaleString('en-AU');
function level() {
  if (S.legend) return {n:5,name:'Legend',pct:100,line:n0(S.xp)+' XP · top 1% this month (demo)',next:''};
  let i = 0; TIERS.slice(0,4).forEach((t,k) => { if (S.xp >= t.at) i = k; });
  const c = TIERS[i], x = TIERS[i+1];
  if (i === 3) return {n:4,name:c.name,pct:100,line:n0(S.xp)+' XP',next:'Rank in the monthly top 1% to reach Legend'};
  return {n:i+1,name:c.name,pct:Math.round((S.xp-c.at)/(x.at-c.at)*100),line:n0(S.xp)+' / '+n0(x.at)+' XP',next:n0(x.at-S.xp)+' XP to '+x.name};
}
let toastT;
function logEvt(kind, t) {   // v0.9.9.1 (Olly): every toast lives in the backend for error finding, shown or not
  try { if (typeof console !== "undefined") console.debug("[log]", kind, t); } catch (e) {}
  try { if (typeof SESSION !== "undefined" && SESSION && !MOCK && typeof rpc === "function") rpc("app_log", { p_kind: kind, p_message: String(t) }).catch(() => {}); } catch (e) {}
}
function say(t) { logEvt("show", t); S.toast = t; paintToast(); clearTimeout(toastT); toastT = setTimeout(() => { S.toast = ''; paintToast(); }, 2400); }
function sayOk(t) { logEvt("ok", t); }   // success confirmations: logged, never shown (Olly 3 Dec)
function paintToast() { let el = $('#toast'); if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'cr-toast'; el.setAttribute('role','status'); document.body.appendChild(el); } el.hidden = !S.toast; el.textContent = S.toast; }
function earn(n, why) { S.xp += n; say('+' + n + ' XP · ' + why); }
// every demo action earns through the server when it exists (rules, caps and totals live there); local demo mode keeps the old behaviour
function earnFor(rule, ref, n, why) { if (typeof earnXp === 'function') { earnXp(rule, ref, why); return; } earn(n, why); }
function weekKey() { const d = new Date(Date.now() + 10 * 3600000); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7)); return d.toISOString().slice(0, 10); }   // Monday (Brisbane) of this week

// v0.9.25.1 EVENT PHOTOS. One shared helper draws every event picture (list row, featured card, Home carousel, event page hero, map popup).
// Order: a host-uploaded photo (e.photo, the real path once events live in the database) > a placeholder from EV_PHOTOS > the drawn scene fallback.
// EV_PHOTOS are PLACEHOLDERS for the invite-only beta: each is the organiser's public flyer/photo, copied small (600px) to the repo root as evp-eN.jpg, source in `src`.
// REPLACE BEFORE PUBLIC LAUNCH (get the organiser's OK or a host upload). To swap one, change its evp-eN.jpg file or its entry here.
const EV_PHOTOS = {
  e2: { f: '14-evp-e2.jpg', src: 'https://carscene.au/events/idle-and-flow-cars-and-coffee-5-dec-2026' },
  e3: { f: '15-evp-e3.jpg', src: 'https://meets.midnightspec.com/event/Dfjii4ZoWAs' },
  e4: { f: '16-evp-e4.jpg', src: 'https://drivesome.com/events/sunday-social-the-grind-house' },
  e5: { f: '17-evp-e5.jpg', src: 'https://drivesome.com/events/superformance-cars-and-coffee' },
  e6: { f: '18-evp-e6.jpg', src: 'https://roaringshifts.com/public-meets/night-shift-northside-xmas-2026-mwoz13bycz5akr09arm' },
  e7: { f: '19-evp-e7.jpg', src: 'https://drivesome.com/events/jimboomba-cars-n-coffee' },
  e9: { f: '20-evp-e9.jpg', src: 'https://carscene.au/events/christmas-toy-run-at-joes-diner-eagle-farm-13-dec-2026' },
  e11: { f: '21-evp-e11.jpg', src: 'https://carscene.au/events/tt-diner-coffee-and-cars-19-dec-2026' },
  e12: { f: '22-evp-e12.jpg', src: 'https://drivesome.com/events/rocks-cafe-car-meet-christmas-special' }
};
// Cover files for the manually added QLD events, shipped in the app's own event-covers folder.
// Private invite-only beta: organiser listing images and listing-site share cards, sources logged per id.
const EV_DB_PHOTOS = {
  "cur_20261230_last_roll": "event-covers/cur_20261230_last_roll.jpg",
  "cur_20270102_coorparoo": "event-covers/cur_20270102_coorparoo.jpg",
  "cur_20270102_dannyboys": "event-covers/cur_20270102_dannyboys.jpg",
  "cur_20270103_nica": "event-covers/cur_20270103_nica.jpg",
  "cur_20270110_cafe_elle": "event-covers/cur_20270110_cafe_elle.jpg",
  "cur_20270110_jimboomba": "event-covers/cur_20270110_jimboomba.jpg",
  "cur_20270110_skidcontrol": "event-covers/cur_20270110_skidcontrol.jpg",
  "cur_20270110_victoria": "event-covers/cur_20270110_victoria.jpg",
  "cur_20270116_eagle_farm": "event-covers/cur_20270116_eagle_farm.jpg",
  "cur_20270116_ttdiner": "event-covers/cur_20270116_ttdiner.jpg",
  "cur_20270122_qr_drift": "event-covers/cur_20270122_qr_drift.jpg",
  "cur_20270123_roll_racing": "event-covers/cur_20270123_roll_racing.jpg",
  "cur_20270124_skidcontrol": "event-covers/cur_20270124_skidcontrol.jpg",
  "cur_20270130_nawtygirlz": "event-covers/cur_20270130_nawtygirlz.jpg",
  "cur_20270131_hsv": "event-covers/cur_20270131_hsv.jpg"
};
const evPhotoUrl = e => e.photo || EV_DB_PHOTOS[e.id] || (EV_PHOTOS[e.id] && EV_PHOTOS[e.id].f) || '';
function evArt(e, cls) {
  const u = evPhotoUrl(e);
  if (!u) return scene(e.scene, cls);
  const fb = scene(e.scene, cls).replace(/"/g, '&quot;');   // a photo that fails to load falls back to the drawn scene
  return `<img class="${cls} cr-evphoto" src="${u}" alt="" loading="lazy" decoding="async" data-fb="${fb}">`;
}
document.addEventListener('error', ev => { const t = ev.target; if (t && t.tagName === 'IMG' && t.classList.contains('cr-evphoto') && t.dataset.fb) { const d = document.createElement('div'); d.innerHTML = t.dataset.fb; t.replaceWith(...d.childNodes); } }, true);
function scene(kind, cls) {
  const sky = {night:['#1a1440','#07090d'],sunset:['#ff8a3d','#2a1240'],lot:['#10243a','#07090d'],garage:['#1d2a14','#07090d']}[kind];
  const id = 'sc-' + kind + Math.floor(Math.random() * 1e6);
  let g = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs><rect width="200" height="120" fill="url(#${id})"/>`;
  if (kind === 'sunset') g += '<circle cx="150" cy="62" r="20" fill="#ffd27a" opacity=".85"/><path d="M0 78 L40 56 L80 74 L120 50 L170 72 L200 60 V120 H0Z" fill="#150c24"/>';
  if (kind === 'night' || kind === 'lot') g += '<g fill="#0a0c12"><rect x="8" y="56" width="16" height="40"/><rect x="28" y="44" width="14" height="52"/><rect x="46" y="62" width="18" height="34"/><rect x="150" y="50" width="16" height="46"/><rect x="170" y="38" width="14" height="58"/><rect x="188" y="60" width="12" height="36"/></g><g stroke="#45c8ff" stroke-width="1.4" opacity=".8"><path d="M96 30v40M96 30h8"/><path d="M126 36v34M126 36h8"/></g>';
  g += '<rect y="92" width="200" height="28" fill="#06070a"/><path d="M0 106h200" stroke="#1d2a14" stroke-dasharray="10 8"/><g fill="#04050a" stroke="#45c8ff" stroke-width=".8" opacity=".95"><path d="M62 96 q2-12 14-14 l14-8 h26 l16 8 q14 2 16 14 Z"/><circle cx="82" cy="97" r="6"/><circle cx="122" cy="97" r="6"/></g><circle cx="63" cy="90" r="1.6" fill="#ff3b3b"/><circle cx="154" cy="90" r="1.6" fill="#fff6cf"/>';
  return `<svg class="${cls}" viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${g}</svg>`;
}
const xpBar = (p, tier) => `<div class="cr-xp${tier ? ' cr-xp-tier' : ''}"><div style="width:${p}%"></div></div>`;
const act = (a, ...r) => `data-act="${a}" data-arg="${r.join('|')}"`;
const joinBtn = (e, small, solid) => evState(e) === 'ended' ? '<span class="cr-chip">Ended</span>' : S.joined[e.id]
  ? `<button class="cr-btn${small ? ' cr-btn-sm' : ''}" data-variant="done" aria-pressed="true" ${act('leave', e.id)}>\u2713 You are in</button>`
  : `<button class="cr-btn${small ? ' cr-btn-sm' : ''}${tc(e)}"${small && !solid ? ' data-variant="ghost"' : ''} ${act('join', e.id)}>${small ? 'Join' : ic('flag') + ' Join event'}</button>`;
const title = t => `<h2 class="cr-title"><span class="cr-bars"><i></i><i></i><i></i></span>${t}</h2>`;
const sw = (a, arg, on, label, dis) => `<button role="switch" aria-checked="${on}" aria-label="${label}" class="cr-switch" ${dis ? 'disabled' : ''} ${act(a, arg)}></button>`;

function challengeCard(home) {
  const done = S.challenge >= 5;
  const tap = home ? act('evtab', 'Challenges') : '';   // Olly 7:01: on Home the card body opens Events > Challenges; the Check in / Claim button keeps its own action
  return `<div class="cr-card cr-challenge" ${tap}${tap ? ' style="cursor:pointer"' : ''}>
    <div class="cr-trophy">${ic('trophy','')}</div>
    <div style="flex:1;min-width:0;">
      <div class="cr-row-between"><p class="cr-card-title">Weekly challenge</p><span class="cr-reward cr-xptext">+750 XP</span></div>
      <p class="cr-small">Discover 5 new destinations</p>
      ${xpBar(Math.min(100, S.challenge / 5 * 100), true)}
      <div class="cr-row-between"><p class="cr-small">${Math.min(5, S.challenge)} / 5</p>
      ${!done ? `<button class="cr-btn cr-btn-sm" ${act('checkin')}>Check in at a spot</button>` : !S.claimed ? `<button class="cr-btn cr-btn-sm" ${act('claim')}>Claim +750 XP</button>` : '<span class="cr-chip">Claimed</span>'}</div>
    </div></div>`;
}
function levelCard() {   // notes 8+13: tap opens Achievements (was Rewards); the visibility chip is gone (controls live on Profile > Your visibility and the map mode picker)
  // v0.9.25 (Olly's reference): big italic tier name, Level pill top right, XP bottom left, what is next bottom right
  if (!personalRankReady()) return profileWait(PROG.failed ? 'Progress unavailable. Try again.' : 'Loading progress…', PROG.failed);
  const l = level();
  return `<div class="cr-card cr-tiercard" ${act('sub','achievements')} style="cursor:pointer">
    <div class="cr-row-between"><div><p class="cr-kicker">Tier ${l.n} of ${TIERS.length}</p><p class="cr-tiername">${l.name}</p></div>${l.lvl != null ? `<span class="cr-lvlpill cr-xptext">Level ${l.lvl}</span>` : ''}</div>
    ${xpBar(l.pct, true)}<div class="cr-row-between cr-small"><span class="cr-xptext">${n0(PROG.xp)} XP</span><span class="cr-tiernext">${l.next || 'Top tier'}</span></div></div>`;
}

function vHome() {
  const f = evById('home');
  const clubsN = Object.values(S.following).filter(Boolean).length;
  return `${title('Home')}   <!-- v0.9.25.4: the shared page title, same size and place as Events, Clubs, Profile and Admin (Olly 1:19) -->
  ${levelCard()}
  <div class="cr-quick">
    <button class="cr-quick-btn" ${act('go','view-minimap')}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${IC.map}</svg><span>Mini Map</span></button>
    <button class="cr-quick-btn" ${act('sub','scan')}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${IC.scan}</svg><span>Scan car</span></button>
    <button class="cr-quick-btn" ${act('go','view-events')}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${IC.cal}</svg><span>Events</span></button>   <!-- Olly 1:10: Host quick button becomes Events -->
    <button class="cr-quick-btn" ${act('sub','rewards')}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${IC.gift}</svg><span>Rewards</span></button>
  </div>
  ${featuredCarousel(true)}   <!-- Olly 1:20: same featured meets as the Events tab, one shared list -->
  ${challengeCard(true)}
  <h2 class="cr-h2 cr-nearhead"><span class="cr-bars"><i></i><i></i><i></i></span>Nearby right now</h2>
  <div id="nearby" class="cr-hscroll"></div>
  <div class="cr-stats">
    <button class="cr-stat cr-stat-ic" ${act('tab','view-events')}><svg class="cr-stat-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">${IC.car}</svg><b>${achStats().meets}</b><span>Meets</span></button>
    <button class="cr-stat cr-stat-ic" data-home-discoveries ${act('sub','achcat','road')}><svg class="cr-stat-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">${IC.pin}</svg><b>${achStats().discoveries}</b><span>Discoveries</span></button>
    <button class="cr-stat cr-stat-ic" ${act('tab','view-clubs')}><svg class="cr-stat-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">${IC.ppl}</svg><b>${clubsN}</b><span>Clubs</span></button>
  </div>`;
}
// the Events tab row: one definition (the HOST pill follows account state, note 19); beta/prog.js's vEvents uses it too
function evTabsHtml(t) {
  return `<div class="cr-subtabs cr-evtabstrip" role="tablist">${['Map','Meets','Drives','Challenges'].map(x => `<button role="tab" aria-selected="${t === x}" class="cr-subtab" ${act('evtab', x)}>${x}</button>`).join('')}${S.acct.host ? `<button class="cr-subtab cr-subtab-host" data-host-pill ${act('sub','host')}>Host</button>` : ''}</div>`;
}
function vEvents() {
  const t = S.evtab, f = evById('e1');
  const shown = eventListForTab(t);   // featured ones live in the carousel, not the list
  let h = `${title('Events')}${evTabsHtml(t)}`;
  if (t === 'Map') return h + evMapHtml();
  if (t === 'Meets') h += featuredCarousel();   // Olly 1:20: same featured list as Home
  if (t === 'Challenges') h += challengeCard(false);
  if (t === 'Challenges') h += [['Meet the Community','Attend 3 car meets','+500 XP',2,3],['Better Together','Join 2 convoys','+400 XP',1,2],['Picture Perfect','Visit 3 photo spots','+300 XP',3,3]].map(c => `<div class="cr-card"><div class="cr-row-between"><p class="cr-card-title">${c[0]}</p><span class="cr-reward cr-xptext">${c[2]}</span></div><p class="cr-small">${c[1]}</p>${xpBar(c[3] / c[4] * 100, true)}<p class="cr-small" style="text-align:right">${c[3]} / ${c[4]}</p></div>`).join('');
  if (t === 'Meets' || t === 'Drives') h += shown.map(e => `<div class="cr-evrow${tc(e)}" ${act('sub','event',e.id)}>${evArt(e,'cr-evrow-img')}<div class="cr-evrow-body"><span class="cr-evlabel">${ic(e.icon)} ${e.label}</span><p class="cr-evname">${e.name}</p><p class="cr-small">${e.date}</p><div class="cr-row-between"><p class="cr-small">${e.going + (S.joined[e.id] ? 1 : 0)} attending</p>${joinBtn(e, true)}</div></div></div>`).join('');
  return h + `<p class="cr-note">Real meets from public listings. Check the organiser's page before you go, details can change.</p>`;
}
// ---- events map (Events > Map sub-tab): real map with a pin per event ----
let evmap = null;
function evmapTeardown() { if (evmap) { const map=evmap; evmap=null; map.remove(); } }
function evmapInit() {
  const el = document.getElementById('evmap');
  if (!el) return;
  evmap = new maplibregl.Map({ container: el, style: STYLE_LIGHT, center: [153.03, -27.55], zoom: 9, pitch: 0, attributionControl: { compact: true } });
  evmap._cruView=cur;
  if (typeof zonesPaintOn === 'function') zonesPaintOn(evmap);   // v0.9.43.0: owner's zones shadow on the events map too
  evmap.on('styledata', () => applyTheme(evmap));
  evmap.on('load', () => {
    if (evmap.getLayer('poi_transit')) evmap.setFilter('poi_transit', ['match', ['get', 'class'], ['airport', 'rail'], true, false]);   // hide bus stops here too
    for (const id of ['poi_r1', 'poi_r7', 'poi_r20']) if (evmap.getLayer(id)) evmap.setFilter(id, ['all', evmap.getFilter(id) || true, ['!=', ['get', 'class'], 'bus']]);
    const pts = evVenueLayer(evmap);   // one pin per venue, clustered when zoomed out; tap opens that venue's event list
    const focus = cur.eventFocus && evById(cur.eventFocus);
    if (focus && evDiscoverable(focus)) { evmap.jumpTo({center:[focus.lon,focus.lat],zoom:16}); evOpenVenue(evmap, `${focus.lat},${focus.lon}`,focus.id); }
    else if (pts.length) {   // fitBounds takes two corners, not a point list
      const lons = pts.map(p => p[0]), lats = pts.map(p => p[1]);
      evmap.fitBounds([[Math.min(...lons), Math.min(...lats)], [Math.max(...lons), Math.max(...lats)]], { padding: 55, duration: 0 });
    }
    spotDraw(); spotFetch(true);
  });
  evmap.on('moveend', () => spotFetch());
  evmap.on('styledata', spotDraw);
  evmap.on('idle', spotDraw);
  evmap.on('click', 'cru-spot-pins', spotPinClick);
  {   // long-press anywhere that is not a pin, popup or control starts the add-a-spot card
    const elc = evmap.getContainer(); let lt = 0, lx = 0, ly = 0;
    const lcancel = () => { if (lt) { clearTimeout(lt); lt = 0; } };
    elc.addEventListener('touchstart', e => {
      lcancel();
      if (e.touches.length !== 1) return;
      if (e.target.closest && e.target.closest('.maplibregl-marker,.maplibregl-ctrl,.maplibregl-popup,#spotcard')) return;
      lx = e.touches[0].clientX; ly = e.touches[0].clientY;
      lt = setTimeout(() => { lt = 0; evLongPress(lx, ly); }, 500);
    }, { passive: true });
    elc.addEventListener('touchmove', e => {
      if (!lt) return;
      if (e.touches.length !== 1 || Math.hypot(e.touches[0].clientX - lx, e.touches[0].clientY - ly) > 8) lcancel();
    }, { passive: true });
    ['touchend', 'touchcancel'].forEach(n => elc.addEventListener(n, lcancel, { passive: true }));
  }
}
document.addEventListener('click', e => {
  const g = e.target.closest && e.target.closest('[data-evgo]');
  if (g) { const ev2 = evById(g.dataset.evgo); if (ev2 && ev2.lat != null) routeTo(ev2); return; }   // Get there: Mini Map with the destination set
  const b = e.target.closest && e.target.closest('[data-evview]');
  if (b) { navStack.push(cur); show({ sub: 'event', arg: b.dataset.evview, tab: 'view-events' }); }
});
function vClubs() {
  const real = typeof clubsRealHtml === 'function' ? clubsRealHtml() : null;
  if (real != null) {   // signed in: the server list is the only truth (note 33). The START A CLUB row transforms into your club's row (Olly 4 Dec), no separate MANAGE row.
    const host = canRunClub()
      ? `<button class="cr-card cr-hostlink" ${act('sub','host')}><div><p class="cr-card-title">Host an event</p><p class="cr-small">Club dashboard: post meets, text your members.</p></div><span class="cr-chev">›</span></button>`
      : '';
    return `${title('Clubs')}` + (clubStartRowHtml() || '') + real + host + `
  <p class="cr-note">Public clubs take you straight in. Invite-only clubs ask the leader first; some only open through an invite link.</p>`;
  }
  return `${title('Clubs')}` + Object.entries(CLUBS).map(([id, c]) => {
    const on = !!S.following[id];
    return `<div class="cr-card"><div class="cr-row-between"><button class="cr-link" ${act('sub','club',id)} style="font-size:15px;color:var(--inkhi);text-transform:uppercase">${c.name}</button><span class="cr-chip">Host: ${c.host}</span></div>
    <p class="cr-small" style="margin-top:6px">${c.about}</p>
    <p class="cr-small"><b>${c.followers + (on && id !== 'crewx' ? 1 : 0)}</b> followers · ${c.alertsOn + (S.alerts[id] && id !== 'crewx' ? 1 : 0)} get meet texts</p>
    <div class="cr-btnrow"><button class="cr-btn cr-btn-sm" data-variant="ghost" ${act('sub','club',id)}>Club page</button>${on ? `<button class="cr-btn cr-btn-sm" data-variant="done" ${act('follow',id)}>Following ✓</button>` : `<button class="cr-btn cr-btn-sm" ${act('follow',id)}>Follow</button>`}</div></div>`;
  }).join('') + (canRunClub()
    ? `<button class="cr-card cr-hostlink" ${act('sub','host')}><div><p class="cr-card-title">Host an event</p><p class="cr-small">Club dashboard: post meets, text your members.</p></div><span class="cr-chev">›</span></button>`
    : `<div class="cr-card cr-locked" data-locked="true"><p class="cr-card-title">Run a club?</p><p class="cr-small">Locked. Running a club unlocks with a host membership or a club-runner unlock.</p></div>`) + `
  <p class="cr-note">Following is free. A club is listed here because its host runs it.</p>`;
}
// ---- CRUISING LICENSE (note 16): the public view of a user. One renderer; the server (public_license) decides what is visible. ----
// v0.9.26.16: Add friend sits INSIDE the name card, bottom-right under the XP pill (Olly), as a small pill in the chip/lvlpill shape family. Same friends system (add_friend / remove_friend, state from my_friends), never on your own license.
function licFriendHtml(h) {
  if (!ME || !h || String(h).toLowerCase() === String(ME.handle || '').toLowerCase()) return '';
  const Ls = SOC.lists;
  if (!Ls) { if (SOC.licLoadedFor !== h) { SOC.licLoadedFor = h; loadSocial().then(() => { if (cur.sub === 'license' && cur.arg === h) draw(); }); } return ''; }
  const st = (Ls.mutual || []).some(r => r.handle === h) ? 'friends' : (Ls.fans || []).some(r => r.handle === h && r.dir === 'you_friended') ? 'friended' : 'none';
  const on = st === 'friends' || st === 'friended';
  return `<button class="cr-btn cr-btn-sm cr-licpill" id="lic-friend" data-state="${st}" ${on ? 'data-variant="done"' : ''} ${act('socact', on ? 'unfriend' : 'add', h)}>${on ? FR_LABEL[st] + ' \u2713' : FR_LABEL[st]}</button>`;
}
function licenseHtml(h) {
  const L = typeof LIC !== 'undefined' ? LIC[h] : null;
  if (!L || L === 'loading') return `${subHead('Back')}${title('Cruising License')}<p class="cr-note" data-lic-loading>Loading\u2026</p>`;
  if (!L.available) return `${subHead('Back')}${title('Cruising License')}<div class="cr-card" data-lic-na><p class="cr-card-title">Not available</p><p class="cr-small">This license is not available to you.</p></div>`;
  const st = L.state === 'self' ? { ...L.stats, discoveries:personalCount('discoveries'), streak:personalCount('streak_weeks') } : L.stats || {}, v = x => (x == null ? '<span class="cr-small">soon</span>' : Number(x).toLocaleString('en-AU'));
  const car = L.car ? `${L.car.year ? L.car.year + ' ' : ''}${esc(L.car.make || '')} ${esc(L.car.model || '')}` : 'No car yet';
  return `${subHead('Back')}${title('Cruising License')}
  <div class="cr-card" data-license="${esc(L.handle)}"><div class="cr-row-between"><div><p class="cr-kicker">${esc(L.tier.name)} · Tier ${L.tier.level}</p><p class="cr-card-title">${esc(L.handle)}</p></div><span class="cr-chip cr-xptext">${n0(L.tier.xp)} XP</span></div><div class="cr-row-between"><p class="cr-small">Cruising with <b style="color:var(--inkhi)">${car.trim()}</b></p>${licFriendHtml(L.handle)}</div></div>
  <div class="cr-stats cr-stats-4"><div class="cr-stat"><b>${v(st.meets)}</b><span>Meets</span></div><div class="cr-stat"><b>${v(st.discoveries)}</b><span>Discoveries</span></div><div class="cr-stat"><b>${v(st.convoys)}</b><span>Cruises</span></div><div class="cr-stat"><b>${v(st.streak)}</b><span>Streak</span></div></div>
  <h2 class="cr-h2">Clubs</h2>${(L.clubs || []).length ? L.clubs.map(c => `<div class="cr-card"><p class="cr-card-title">${esc(c.name)}</p></div>`).join('') : '<p class="cr-note">No clubs yet.</p>'}
  <h2 class="cr-h2">Best achievements</h2>${(L.achievements || []).length ? `<div class="cr-pills">${L.achievements.map(a => `<span class="cr-chip cr-chip-hot">${esc(a.name)}</span>`).join('')}</div>` : '<p class="cr-note">None unlocked yet.</p>'}
  ${evProfileHistory(e => e.hostHandle === L.handle)}
  <h2 class="cr-h2">Garage</h2>${(L.garage || []).length ? L.garage.map(c => `<div class="cr-card"><div class="cr-row-between"><p class="cr-card-title">${c.year ? c.year + ' ' : ''}${esc(c.make || '')} ${esc(c.model || '')}</p>${c.favourite ? '<span class="cr-chip cr-chip-hot">Favourite</span>' : ''}</div></div>`).join('') : '<p class="cr-note">Nothing in the garage yet.</p>'}
  <p class="cr-note">Public view only. No live location, plates or private notes.</p>`;
}
function demoGarageHtml() {
  const mine = ['s14','ute','r32'], scs = ['night','garage','lot'];
  return `<h2 class="cr-h2">Garage</h2>
  <div class="cr-row-between"><p class="cr-small">${mine.length + S.extra.length} vehicles (demo)</p><div class="cr-btnrow" style="margin:0"><button class="cr-btn cr-btn-sm" data-variant="ghost" ${act('addcar')}>${S.adding ? 'Cancel' : 'Add car'}</button><button class="cr-btn cr-btn-sm" data-variant="ghost" ${act('sub','scan')}>${ic('scan')} Scan</button></div></div>
  ${S.adding ? `<div class="cr-card cr-form"><div class="cr-field"><label>Make and model</label><input id="addmodel" placeholder="Toyota Chaser JZX100"></div><div class="cr-field"><label>Plate</label><input id="addplate" placeholder="DEMO123"></div><button class="cr-btn" ${act('savecar')}>Add to garage</button></div>` : ''}
  ${mine.map((id, i) => { const c = CARS[id]; return `<div class="cr-evrow">${scene(scs[i],'cr-evrow-img')}<div class="cr-evrow-body"><span class="cr-evlabel">${c.plate}</span><button class="cr-evname cr-link" style="color:var(--inkhi);font-size:14px" ${act('sub','car',id)}>${c.model}</button><p class="cr-small">${c.year} · ${c.power}</p><div class="cr-row-between"><button class="cr-link" ${act('sub','car',id)}>Profile</button>${S.driving === id ? '<span class="cr-chip">Driving</span>' : `<button class="cr-btn cr-btn-sm" data-variant="ghost" ${act('drive',id)}>Drive this</button>`}</div></div></div>`; }).join('')}
  ${S.extra.map(c => `<div class="cr-evrow">${scene('lot','cr-evrow-img')}<div class="cr-evrow-body"><span class="cr-evlabel">${c.plate}</span><p class="cr-evname">${c.model}</p><p class="cr-small">Just added (demo)</p></div></div>`).join('')}
  <p class="cr-note">Pick the car you are driving before you go live. Each car gets its own mods list and history.</p>`;
}
// ---- ACHIEVEMENTS: one source for the numbers (Profile tiles, Home tiles, this page) and one table for the levels ----
// Numbers are the app's own state today (demo content until the real backend records meets, spots and convoys).
const ACH_GROUPS = [
  { key:'meets', label:'Meets', cat:'events' },
  { key:'discoveries', label:'Discoveries', cat:'road' },
  { key:'cruises', label:'Cruises', cat:'group' }
];
const NEARBY_DISC = [];
const DISC = { ok: false, tried: 0, d: null, car: null, geoMsg: '' };   // road discovery state (filled by prog.js from my_discovery)
// Missing values (including during a server/client version mismatch) are not zero activity.
function personalRankReady() { return !!(PROG.ok && PROG.rank && SESSION && PROG.uid === SESSION.uid && Number.isFinite(PROG.xp)); }
function personalCount(key) {
  const v = PROG.stats?.[key];
  return profileReady && personalRankReady() && PROG.at && Number.isSafeInteger(v) && v >= 0 ? v : null;
}
const countText = v => v === null ? '–' : n0(v);
function achStats() { return {meets:countText(personalCount('meets')), discoveries:countText(personalCount('discoveries')), cruises:countText(personalCount('cruises_joined'))}; }
function profileWait(text, retry=false) { return `<div class="cr-card"><p class="cr-small" role="status">${text}</p>${retry ? '<button class="cr-btn cr-btn-sm" data-act="retryprogress">Retry</button>' : ''}</div>`; }
function vAchievements() { return subHead('Back') + title('Achievements'); } // replaced by the server-driven renderer at startup
function vProfile() {
  if (!profileReady || !ME) return title('Profile') + profileWait('Loading your account…');
  progRefresh();
  const l = level(), streak = personalCount('streak_weeks');
  const A = achStats();
  return `${title('Profile')}
  ${personalRankReady() && PROG.at ? `<div class="cr-card" data-profile-rank><div class="cr-row-between"><div><p class="cr-kicker">Tier ${l.n} of ${TIERS.length}</p><p class="cr-card-title">${esc(l.name)}</p></div><span style="display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px">${streak === null ? '' : `<span class="cr-chip${streak ? ' cr-chip-hot' : ''}">${streak ? `${n0(streak)}-week streak` : 'No active streak'}</span>`}<span class="cr-chip">${esc(ME.handle)}</span></span></div>${xpBar(l.pct, true)}<p class="cr-small cr-xptext">${l.line}</p></div>` : profileWait(PROG.failed ? 'Progress unavailable. Try again.' : 'Loading progress…', PROG.failed)}
  <div class="cr-stats">${ACH_GROUPS.map(g => `<button class="cr-stat" data-ach="${g.key}" ${act('sub','achcat',g.cat)}><b>${A[g.key]}</b><span>${g.label}</span></button>`).join('')}</div>
  <button class="cr-card cr-hostlink" data-zones-row ${act('sub','zones')}><div><p class="cr-card-title">Privacy zones</p><p class="cr-small">${(typeof MY_ZONES !== 'undefined' && MY_ZONES && MY_ZONES.length) ? MY_ZONES.length + (MY_ZONES.length === 1 ? ' zone' : ' zones') + ' · hidden inside' : 'Hide your car in places that are yours'}</p></div><span class="cr-chev">›</span></button>
  <div class="cr-card"><p class="cr-card-title">Your visibility</p><div class="cr-pills">${['Open to cruise','Friends only','Ghost mode'].map(v => `<button class="cr-pill" aria-pressed="${S.status === v}" ${act('status',v)}>${v}</button>`).join('')}</div><div class="cr-toggle" style="margin-top:10px"><div><div class="cr-toggle-label">Convoy sees me in zones</div><div class="cr-toggle-hint">On: your convoy still sees you inside a privacy zone.</div></div>${sw('zoneconv','',(typeof ZONE_CONV === 'undefined' || ZONE_CONV),'Convoy sees me in zones')}</div></div>
  <button class="cr-card cr-hostlink" data-garage-row ${act('sub','garage')}><div><p class="cr-card-title">Garage</p><p class="cr-small">Your cars, photos and the one you are driving</p></div><span class="cr-chev">›</span></button>
  <button class="cr-card cr-hostlink" data-license-row ${act('license', ME.handle)}><div><p class="cr-card-title">Cruising License</p><p class="cr-small">How everyone else sees you</p></div><span class="cr-chev">›</span></button>
  <button class="cr-card cr-hostlink" ${act('sub','rewards')}><div><p class="cr-card-title">Tiers and rewards</p><p class="cr-small">${personalRankReady() && PROG.at ? esc(l.name) + ' · ' : ''}see what each tier unlocks</p></div><span class="cr-chev">›</span></button>
  ${typeof friendsLinkHtml === 'function' ? friendsLinkHtml() : ''}
  ${typeof clubsProfileHtml === 'function' ? clubsProfileHtml() : ''}
  ${typeof boardsLinkHtml === 'function' ? boardsLinkHtml() : ''}
  <button class="cr-card cr-hostlink" ${act('sub','settings')}><div><p class="cr-card-title">Settings</p><p class="cr-small">About · Map Data &amp; Licences</p></div><span class="cr-chev">›</span></button>
  <button class="cr-card cr-hostlink" ${act('sub','plans')}><div><p class="cr-card-title">Host account</p><p class="cr-small">${S.acct.host ? 'Host access enabled' : 'View host plans'}</p></div><span class="cr-chev">›</span></button>
  ${typeof accountHtml === 'function' ? accountHtml() : ''}
  <p class="cr-note">XP rewards exploring and showing up, never speed or dangerous driving.</p>
  <p class="cr-ver">CRUISE BETA v${BETA_VERSION}</p>`;
}

// Build sheets type into the form sheet too (same live-redraw wipe as the car form). Demo fallback: inline editing.
function openBuildSheet(id) {
  if (typeof formSheet !== 'function') { S.editBuild = id || null; draw(); return; }
  const sh = S.builds[id] || {}, fields = [];
  BUILD_ROWS.forEach(grp => grp[1].forEach(r => fields.push({ key: r[1], label: r[0], value: sh[r[1]] })));
  formSheet({
    title: 'Build sheet',
    fields,
    submitLabel: 'Save build sheet',
    onSave: async v => { S.builds[id] = v; say('Build sheet saved (demo)'); return true; },
  });
}
function buildCard(id, canEdit) {
  const sh = S.builds[id] || {};
  const filled = BUILD_ROWS.some(g => g[1].some(r => (sh[r[1]] || '').trim()));
  if (S.editBuild === id) return `<div class="cr-card"><div class="cr-row-between"><p class="cr-build-title">BUILD SHEET</p><span class="cr-chip">Template</span></div><p class="cr-small">Fill what you know, skip what you don't. Empty lines stay hidden.</p>${BUILD_ROWS.map(g => `<p class="cr-build-cat">${g[0]}</p>${g[1].map(r => `<div class="cr-field" style="margin-bottom:6px"><label>${r[0]}</label><input data-bs="${r[1]}" value="${(sh[r[1]] || '').replace(/"/g,'&quot;')}"></div>`).join('')}`).join('')}<div class="cr-btnrow"><button class="cr-btn" ${act('savebuild',id)}>Save build sheet</button><button class="cr-btn" data-variant="ghost" ${act('editbuild','')}>Cancel</button></div></div>`;
  return `<div class="cr-card"><div class="cr-row-between"><p class="cr-build-title">BUILD SHEET</p>${canEdit ? `<button class="cr-btn cr-btn-sm" data-variant="ghost" ${act('editbuild',id)}>${filled ? 'Edit' : 'Fill it out'}</button>` : ''}</div>${filled ? BUILD_ROWS.map(g => { const rows = g[1].filter(r => (sh[r[1]] || '').trim()); return rows.length ? `<p class="cr-build-cat">${g[0]}</p>${rows.map(r => `<p class="cr-build-line"><span>${r[0]}</span><b>${sh[r[1]]}</b></p>`).join('')}` : ''; }).join('') : `<p class="cr-small">No build sheet yet.${canEdit ? ' Tap Fill it out and the template walks you through the common fields.' : ''}</p>`}</div>`;
}
function subHead(back) { return `<button class="cr-back" ${act('back')}>‹ ${back}</button>`; }
function vSub(d) {
  const a = d.arg;
  if (d.sub === 'zones') return vZones();   // v0.9.43.0
  if (typeof betaSub === 'function') { const bx = betaSub(d); if (bx != null) return bx; }   // real garage car + photo pages
  if (d.sub === 'event') {
    const e = evById(a); if (!e) return subHead('Back') + '<p class="cr-note">Event no longer available.</p>'; const cid = clubIdByName(e.club);
    return `${subHead('Back')}${evDetail2(e)}`;
  }
  if (d.sub === 'club') {
    const c = CLUBS[a], on = !!S.following[a], al = !!S.alerts[a];
    const evs = evActive().filter(e => e.club === c.name);
    return `${subHead('Back to clubs')}<div class="cr-hero">${scene('lot','cr-hero-img')}<div class="cr-hero-text"><p class="cr-hero-plate">${c.name.toUpperCase()}</p><p class="cr-small">Hosted by ${c.host} · ${c.followers + (on && a !== 'crewx' ? 1 : 0)} followers</p><p class="cr-small">${c.about}</p></div></div>
    ${on ? `<button class="cr-btn" data-variant="done" ${act('follow',a)}>Following ✓ (tap to unfollow)</button>` : `<button class="cr-btn" ${act('follow',a)}>Follow ${c.name}</button>`}
    <div class="cr-card"><div class="cr-toggle"><div><div class="cr-toggle-label">Text me meet alerts</div><div class="cr-toggle-hint">${al ? 'On for 04•• ••• 321 (demo number). Reply STOP anytime.' : on ? 'Off. Cruise texts you when this club posts a meet.' : 'Follow the club first to turn this on.'}</div></div>${sw('alert',a,al,'Text me meet alerts',!on)}</div><p class="cr-note" style="margin-top:8px">One toggle per club. Turning it on is your consent under Australian spam rules, and Cruise records it. Demo: no real texts are sent.</p></div>
    <h2 class="cr-h2">Club events</h2>${evs.length ? evs.map(e => `<div class="cr-card${tc(e)}" ${act('sub','event',e.id)} style="cursor:pointer"><div class="cr-row-between"><p class="cr-card-title">${e.name}</p>${joinBtn(e, true)}</div><p class="cr-small"><b>${e.date}</b> · ${e.place}</p><p class="cr-small">${e.going + (S.joined[e.id] ? 1 : 0)} going</p></div>`).join('') : '<p class="cr-note">No events posted yet.</p>'}`;
  }
  if (d.sub === 'car') {
    const c = CARS[a], cid = clubIdByName(c.club), mineCar = c.owner === 'Kai D.';
    return `${subHead('Back')}<div class="cr-hero">${scene('night','cr-hero-img')}<div class="cr-hero-text"><p class="cr-hero-plate">${c.plate}</p><p class="cr-hero-model">${c.model}</p><p class="cr-small">Owner: ${c.owner} · ${c.club}</p></div></div>
    <div class="cr-btnrow"><button class="cr-btn cr-btn-sm" ${S.saved[a] ? 'data-variant="done"' : ''} ${act('save',a)}>${S.saved[a] ? 'Saved' : 'Save build'}</button>${!mineCar ? (S.requested[a] ? '<button class="cr-btn cr-btn-sm" data-variant="done" disabled>Request sent</button>' : `<button class="cr-btn cr-btn-sm" data-variant="ghost" ${act('req',a)}>Cruise together</button>`) : ''}</div>
    <div class="cr-card"><table class="cr-specs"><tbody><tr><td>Year</td><td>${c.year}</td></tr><tr><td>Colour</td><td>${c.colour}</td></tr><tr><td>Power</td><td>${c.power}</td></tr>${c.mods.map((m, i) => `<tr><td>${i ? '' : 'Mods'}</td><td>${m}</td></tr>`).join('')}</tbody></table></div>
    ${buildCard(a, mineCar)}${cid ? `<button class="cr-btn" data-variant="ghost" ${act('sub','club',cid)}>See ${c.club}</button>` : ''}`;
  }
  if (d.sub === 'scan') {
    const c = CARS.r32;
    return `${subHead('Back')}${title('Scan a car')}<div class="cr-viewfinder"><span class="cr-vf-corner tl"></span><span class="cr-vf-corner tr"></span><span class="cr-vf-corner bl"></span><span class="cr-vf-corner br"></span>${S.scan === 'scanning' ? '<span class="cr-scanline"></span>' : ''}<svg width="150" height="70" viewBox="0 0 150 70" fill="none" stroke="${S.scan === 'found' ? '#45c8ff' : '#2c3a4a'}" stroke-width="2"><path d="M8 52 L22 30 L52 18 L102 18 L128 32 L142 52"/><circle cx="36" cy="54" r="11"/><circle cx="116" cy="54" r="11"/><path d="M8 52 H25 M47 54 H105 M127 54 H142"/></svg><span class="cr-vf-hint">${S.scan === 'scanning' ? 'Scanning (demo)' : S.scan === 'found' ? 'Match found' : 'Point camera at a car'}</span></div>
    ${S.scan === 'idle' ? `<button class="cr-btn" ${act('scan')}>Scan car</button>` : S.scan === 'scanning' ? '<button class="cr-btn" data-variant="done" disabled>Reading make and model...</button>' : `<button class="cr-result" ${act('sub','car','r32')} style="text-align:left;font-family:inherit"><b>${c.model}</b> · plate ${c.plate}<br>Listed on Cruise by ${c.owner} (${c.club}). Tap to see its build sheet.</button><button class="cr-btn" ${act('sub','car','r32')}>Open build sheet</button><button class="cr-btn" data-variant="ghost" ${act('scan','reset')}>Scan again</button>`}
    <p class="cr-note">The real app reads the make and model from a photo and opens the owner's profile if the car is listed. This demo always finds the same fake car.</p>`;
  }
  if (d.sub === 'garage') return `${subHead('Back')}${typeof garageHtml === 'function' ? garageHtml() : demoGarageHtml()}`;
  if (d.sub === 'license') return licenseHtml(d.arg);
  if (d.sub === 'startclub') {
    const f = S.clubForm;
    if (!canRunClub()) return `${subHead('Back')}${title('Start a club')}<div class="cr-card cr-locked" data-locked="true"><p class="cr-small">Locked. Needs a host membership or a club-runner unlock.</p></div>`;
    const pills = (key, list) => `<div class="cr-pills">${list.map(([v, l]) => `<button class="cr-pill" aria-pressed="${f[key] === v}" ${act('clubset', key, v)}>${l}</button>`).join('')}</div>`;
    return `${subHead('Back')}${title('Start a club')}<div class="cr-card cr-form" data-clubform>
    <div class="cr-field"><label>Location</label><input id="cl-where" autocomplete="off" value="${esc(f.where)}" placeholder="Suburb or city"></div>
    <div class="cr-field"><label>Style of club</label>${pills('style', CLUB_STYLES)}</div>
    <div class="cr-field"><label>Club name</label><input id="cl-name" maxlength="60" value="${esc(f.name)}"></div>
    <div class="cr-field"><label>Photos</label><button class="cr-btn cr-btn-sm" data-variant="ghost" disabled style="align-self:flex-start">Add photos · coming soon</button></div>
    <div class="cr-field"><label>Club rules</label><textarea id="cl-rules" rows="3">${esc(f.rules)}</textarea></div>
    <div class="cr-field"><label>Description <span id="cl-count" style="color:var(--muted)">${(f.desc || '').length}/150</span></label><textarea id="cl-desc" rows="3" maxlength="150">${esc(f.desc)}</textarea></div>
    <div class="cr-field"><label>Who can join</label>${pills('vis', [['public','Public'],['invite','Invite only']])}</div>
    ${f.vis === 'invite' ? `<div class="cr-field"><label>Invite-only club</label>${pills('listing', [['listed','Listed · name shows, details hidden'],['hidden','Hidden · invite link only']])}</div>` : ''}
    <div class="cr-field"><label>Club nights</label>${pills('nights', CLUB_NIGHTS)}</div>
    ${S.clubErr ? `<p class="cr-small" style="color:var(--off)">${esc(S.clubErr)}</p>` : ''}
    <button class="cr-btn" ${act('clubsubmit')}>Create club</button></div>`;
  }
  if (d.sub === 'plans') return `${subHead('Host dashboard')}${title('Host plans')}<p class="cr-note">Demo plans. Prices are placeholders, not final. Nothing here bills anyone.</p>${PLANS.map((p, i) => `<div class="cr-card cr-plan${p[0] === 'top' ? ' cr-plan-top' : ''}"><div class="cr-row-between"><p class="cr-card-title">${p[1]}</p><span class="cr-chip">${p[2]}</span></div>${p[0] === 'top' ? '<span class="cr-plan-tag">Most popular</span>' : ''}<ul class="cr-plan-feats">${p[3].map(f => `<li>${f}</li>`).join('')}</ul><button class="cr-btn cr-btn-sm" data-variant="ghost" style="align-self:flex-start" ${act('say', p[0] === 'brand' ? 'Brand enquiries are demo only' : 'Plan change is demo only')}>${p[0] === 'brand' ? 'Enquire (demo)' : 'Choose (demo)'}</button><span class="cr-plan-num">0${i + 1}</span></div>`).join('')}`;
  if (d.sub === 'host') {
    const c = CLUBS.crewx;
    const sms = () => `${c.name.toUpperCase()}: ${S.hostForm.name}, ${S.hostForm.when}, ${S.hostForm.where}. Details in the Cruise app. Reply STOP to opt out.`;
    const f = S.hostForm;
    return `${subHead('Back')}${title('Clubs')}   <!-- note 22: this dashboard is the club dashboard -->
    <div class="cr-card"><div class="cr-row-between"><p class="cr-card-title">${S.acct.host ? c.name + ' host plan' : 'No host plan'}</p><span style="display:flex;gap:6px;align-items:center"><span class="cr-chip">${S.acct.host ? 'Active (demo)' : 'None'}</span><button class="cr-gold-pill" data-upgrade ${act('sub','plans')}>UPGRADE</button></span></div>${S.acct.host ? '<p class="cr-small"><b>$10/month</b> subscription, includes 200 texts (placeholder price)</p>' : '<p class="cr-small">A host plan is one way to unlock running a club.</p>'}<p class="cr-small">Anyone joins meets free; hosting needs this plan or a club-runner unlock.</p></div>
    ${(typeof clubStartRowHtml === 'function' && clubStartRowHtml()) || (canRunClub() ? `<button class="cr-card cr-hostlink" data-startclub ${act('sub','startclub')}><div><p class="cr-card-title">START A CLUB</p><p class="cr-small">${S.clubMade ? 'Created: ' + S.clubMade : 'Set up your club in one form.'}</p></div><span class="cr-chev">›</span></button>` : `<div class="cr-card cr-locked" data-startclub data-locked="true"><p class="cr-card-title">START A CLUB</p><p class="cr-small">Locked. Needs a host membership or a club-runner unlock.</p></div>`)}
    <div class="cr-stats"><div class="cr-stat"><b>${c.followers}</b><span>Followers</span></div><div class="cr-stat"><b>${c.alertsOn}</b><span>Alerts on</span></div><div class="cr-stat"><b>${124 + S.posted * c.alertsOn}</b><span>Texts / mo</span></div></div>
    <h2 class="cr-h2">Post a meet</h2>
    ${!canRunClub() ? `<div class="cr-card cr-locked" data-postmeet-locked data-locked="true"><p class="cr-card-title">Post a Meet is locked</p><p class="cr-small">Unlocks as soon as your account can run a club.</p></div>` : S.host === 'form' ? `<div class="cr-card cr-form"><div class="cr-field"><label>Meet name</label><input id="hn" value="${f.name}"></div><div class="cr-field"><label>Date and time</label><input id="hw" value="${f.when}"></div><div class="cr-field"><label>Place</label><input id="hp" list="places" autocomplete="off" value="${f.where}"><datalist id="places">${PLACE_NAMES.map(n => `<option value="${n.replace(/"/g,'')}">`).join('')}</datalist><p class="cr-small">Queensland suburb and car-spot names from OpenStreetMap. Exact street addresses and the map pin picker come with the full version.</p></div><div class="cr-btnrow" style="margin:0"><button class="cr-pill" data-more-bubble aria-pressed="${S.hostMore}" ${act('hostmore')}>${S.hostMore ? 'Less' : 'More'} details</button><button class="cr-pill" data-mappreview aria-pressed="${S.hostMap && hostMapAllowed()}" ${act('hostmap')}>${hostMapAllowed() ? 'Preview on event map' : 'Preview on event map · locked'}</button></div>
    ${S.hostMore ? `<div class="cr-field"><label>What to bring</label><textarea id="hb" rows="2">${esc(f.bring)}</textarea></div><div class="cr-field"><label>Entry info</label><textarea id="he" rows="2">${esc(f.entry)}</textarea></div><div class="cr-field"><label>Meet rules</label><textarea id="hr" rows="2">${esc(f.rules)}</textarea></div><div class="cr-field"><label>Photos</label><button class="cr-btn cr-btn-sm" data-variant="ghost" disabled style="align-self:flex-start">Add photos · coming soon</button></div>` : ''}
    ${S.hostMap ? (hostMapAllowed() ? `<div class="cr-card" data-mapprev><p class="cr-kicker">How it shows on the events map</p><div class="cr-mapprev"><span class="cr-pin cr-pin-meets">${ic('ppl')}</span><div class="cr-mapprev-card"><p class="cr-card-title">${esc(f.name)}</p><p class="cr-small">${esc(f.when)}</p><p class="cr-small">${esc(f.where)}</p></div></div><p class="cr-small">Preview only. The real pin lands where the place is on the map.</p></div>` : `<div class="cr-card cr-locked" data-mapprev-locked data-locked="true"><p class="cr-card-title">Map preview is locked</p><p class="cr-small">Listing on the events map needs Crew Host or above${S.acct.plan ? '' : ' (host plans are still demo, so this stays locked on real accounts for now)'}.</p></div>`) : ''}
    <button class="cr-btn" ${act('hostpreview')}>Preview meet text</button></div>` : `<div class="cr-sms"><div class="cr-sms-from">Text from ${c.name} via Cruise</div>${sms()}</div><p class="cr-note">Goes to the ${c.alertsOn} followers with alerts on, about A$0.93 to A$2.48 at 3c to 8c each. The other ${c.followers - c.alertsOn} followers see it in the app only.</p>${S.host === 'preview' ? `<button class="cr-btn" ${act('hostpost')}>Post meet and send texts (demo)</button><button class="cr-btn" data-variant="ghost" ${act('hostedit')}>Edit meet</button>` : `<div class="cr-result">Meet posted and ${c.alertsOn} texts "sent". Not really, this is a demo: nothing left this page.</div><button class="cr-btn" data-variant="ghost" ${act('hostedit')}>Post another</button>`}`}`;
  }
  if (d.sub === 'rewards') {
    if (!profileReady || !personalRankReady() || !PROG.at) { if (profileReady) progRefresh(); return subHead('Back') + title('Rewards') + profileWait(PROG.failed ? 'Progress unavailable. Try again.' : 'Loading progress…', PROG.failed); }
    const l = level();
    return `${subHead('Back')}${title('Rewards')}
    <div class="cr-card"><div class="cr-row-between"><div><p class="cr-kicker">Tier ${l.n} of ${TIERS.length}</p><p class="cr-card-title">${l.name}</p></div><span class="cr-chip cr-xptext">${n0(PROG.xp)} XP</span></div>${xpBar(l.pct, true)}<div class="cr-row-between cr-small"><span class="cr-xptext">${l.line}</span><span class="${/XP/.test(l.next) ? 'cr-xptext' : ''}">${l.next || 'Top tier'}</span></div></div>
    ${typeof xpLogHtml === 'function' ? xpLogHtml() : ''}
    <h2 class="cr-h2">Tier ladder</h2><div class="cr-ladder">${TIERS.map((t, i) => { const st = i + 1 < l.n ? 'done' : i + 1 === l.n ? 'now' : 'locked'; return `<div class="cr-rung" data-state="${st}"><span class="cr-rung-n">${i + 1}</span><div style="flex:1"><p class="cr-rung-name">${t.name} <em class="${t.at === Infinity || t.at === 0 ? '' : 'cr-xptext'}">${t.at === Infinity ? 'Top 1% each month' : t.at === 0 ? 'Start' : n0(t.at) + ' XP'}</em></p><p class="cr-small">${t.perk}</p></div><span class="cr-rung-flag">${st === 'done' ? '✓' : st === 'now' ? 'You' : 'Locked'}</span></div>`; }).join('')}</div>
    ${PARTNERS.length ? `<h2 class="cr-h2">Partner deals</h2><p class="cr-note">Real offers from local businesses. Show your Cruise tier to the shop.</p>${PARTNERS.map(x => { const open = l.n >= x.min_tier; return `<div class="cr-card cr-reward-card" data-locked="${!open}"><div class="cr-row-between"><div style="flex:1;min-width:0"><p class="cr-card-title">${esc(x.name)}</p><p class="cr-reward" style="font-size:11px">${esc(x.offer)}</p></div><span class="cr-chip">${esc(TIERS[x.min_tier - 1].name)}</span></div>${x.descr ? `<p class="cr-small">${esc(x.descr)}</p>` : ""}${!open ? `<p class="cr-small" style="color:var(--muted)">Locked. Reach ${esc(TIERS[x.min_tier - 1].name)} to unlock.</p>` : x.url ? `<a class="cr-btn cr-btn-sm" data-variant="ghost" style="align-self:flex-start" href="${esc(x.url)}" target="_blank" rel="noopener">Visit</a>` : '<span class="cr-chip" style="align-self:flex-start">Unlocked</span>'}</div>`; }).join("")}` : ""}
    <h2 class="cr-h2">Rewards</h2><p class="cr-note">All rewards and values here are demo placeholders. Real deals would come from partner shops that pay to be listed.</p>
    ${REWARDS.map(r => { const open = l.n >= r[1], code = S.rewards[r[0]]; return `<div class="cr-card cr-reward-card" data-locked="${!open}"><div class="cr-row-between"><span class="cr-trophy" style="width:38px;height:38px">${ic(r[4],'')}</span><div style="flex:1;min-width:0;padding-left:8px"><p class="cr-card-title">${r[2]}</p><p class="cr-reward" style="font-size:11px">${r[3]}</p></div><span class="cr-chip">${TIERS[r[1] - 1].name}</span></div><p class="cr-small">${r[5]}</p>${!open ? `<p class="cr-small" style="color:var(--muted)">Locked. Reach ${TIERS[r[1] - 1].name} to unlock.</p>` : !code && r[1] >= 4 ? `<button class="cr-btn cr-btn-sm" style="align-self:flex-start" ${act('claimr',r[0])}>Claim (demo)</button>` : !code ? '<span class="cr-chip" style="align-self:flex-start">Unlocked</span>' : `<div class="cr-result" style="font-size:12px">Claimed. Demo code <b>${code}</b>. Nothing real is issued.</div>`}</div>`; }).join('')}
    <h2 class="cr-h2">Spend XP on vouchers</h2><p class="cr-note">Earn XP, trade it for vouchers, including host memberships. Costs and values are demo placeholders.</p>
    ${VOUCHERS.map(g => `<p class="cr-kicker" style="margin-top:6px">${g[0]}</p>${g[1].map(it => `<div class="cr-card"><div class="cr-row-between"><p class="cr-card-title">${it[0]}</p><span class="cr-chip">TBC XP</span></div><p class="cr-small">${it[1]}</p></div>`).join('')}`).join('')}
    <p class="cr-note">Legend goes to the top 1% of XP earned each month, so it resets monthly. XP rewards exploring and showing up, never speed.</p>`;
  }
  if (d.sub === 'achievements') return vAchievements();
  if (d.sub === 'achcat') return vAchievements(d.arg || 'all');
  if (d.sub === 'settings') return `${subHead('Back')}${title('Settings')}<h2 class="cr-h2">Appearance</h2><div class="cr-card" data-theme-card><p class="cr-card-title">Theme</p><p class="cr-small">Dark is the default. Your choice is saved on this device.</p><div class="cr-theme-row">${[['dark','Dark'],['light','Light']].map(([v, l]) => `<button class="cr-pill" aria-pressed="${curTheme() === v}" ${act('theme', v)}>${l}</button>`).join('')}</div></div><div class="cr-card"><p class="cr-card-title">Language</p><p class="cr-small">Saved on this device.</p><div class="cr-theme-row">${LANGS.map(([v, l]) => `<button class="cr-pill" data-notr aria-pressed="${LANG === v}" ${act('lang', v)}>${l}</button>`).join('')}</div></div><h2 class="cr-h2">About</h2><div class="cr-card"><p class="cr-card-title">Cruise (test build)</p><p class="cr-small">Map, your location and Nearby right now are live. Events, clubs, XP, rewards, host plans and scanning are demo content. No real accounts, payments or texts.</p></div>
  <h2 class="cr-h2">Map Data &amp; Licences</h2><div class="cr-card" style="gap:8px"><p class="cr-small">Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer" style="color:var(--lime)">OpenStreetMap contributors</a>, used under the Open Database Licence (ODbL 1.0).</p><p class="cr-small">Map tiles and styles: OpenFreeMap / OpenMapTiles. Rendering: MapLibre GL JS.</p><p class="cr-small">Fixed speed and red-light camera sites: Queensland Government (<a href="https://www.qld.gov.au/transport/safety/fines/speed/location" target="_blank" rel="noreferrer" style="color:var(--lime)">qld.gov.au</a>), positioned on OpenStreetMap roads. Not all cameras are shown and cameras can move without notice. Always drive to the speed limit.</p><p class="cr-small">Cruise's own data (accounts, cars, garages, XP, meets, privacy zones) is collected and stored independently of OpenStreetMap data.</p><p class="cr-small">Fonts: Orbitron and Inter (SIL Open Font Licence 1.1).</p></div>`;
  return '';
}
S.hostForm = {name:'Friday Night Lights Vol. 9', when:'Sat 19 Dec, 7:00 pm', where:'Eagle Farm, Brisbane', bring:'', entry:'', rules:''};

// ---- navigation + draw ----
let cur = {v:'view-home'}, navStack = [];
const VIEWS = {'view-home':vHome,'view-events':vEvents,'view-clubs':vClubs,'view-profile':vProfile,'view-admin':() => (typeof adminScreenHtml === 'function' && adminScreenHtml()) || '<p class="cr-note">Not available.</p>'};
function paintNearby() {
  const el = $('#nearby'); if (!el) return;
  el.innerHTML = '';
  if (!nearbyRows) { el.innerHTML = ''; return; }
  if (!nearbyRows.length) { el.innerHTML = '<div class="cr-card" style="min-width:100%;"><p class="cr-note" style="text-align:center;">No eligible events, cruisers or photo spots to show right now.</p></div>'; return; }
  for (const r of nearbyRows) {
    const d = document.createElement('div'); d.className = 'cr-mini';
    d.innerHTML = '<span class="cr-mini-dot"></span><b></b><span></span><em></em>';
    d.querySelector('b').textContent = r.name || r.ref || r.kind;
    d.querySelector('span:not(.cr-mini-dot)').textContent = r.kind;
    d.querySelector('em').textContent = fmtDist(r.distance_m);
    el.appendChild(d);
  }
}
// ---- route to an event on the mini map (OSRM demo server, no key) ----
let DEST = null, destMarker = null;
let routeCoords = null, routeDur = 0, routeDist = 0;
let offRouteSince = 0, lastReroute = 0, routingBusy = false;
function segMetres(ax, ay, bx, by, lat) { const kx = Math.cos(lat * Math.PI / 180) * 111320; return Math.hypot((bx - ax) * kx, (by - ay) * 110540); }
// nearest distance to the route line + how far along it we are, in metres
function routeSnap(lat, lon) {
  let best = { d: Infinity, travelled: 0 }, acc = 0;
  for (let i = 0; i < routeCoords.length - 1; i++) {
    const [ax, ay] = routeCoords[i], [bx, by] = routeCoords[i + 1];
    const kx = Math.cos(lat * Math.PI / 180) * 111320, ky = 110540;
    const px = (lon - ax) * kx, py = (lat - ay) * ky;
    const qx = (bx - ax) * kx, qy = (by - ay) * ky;
    const segLen = Math.hypot(qx, qy);
    const t = segLen ? Math.max(0, Math.min(1, (px * qx + py * qy) / (segLen * segLen))) : 0;
    const d = Math.hypot(px - t * qx, py - t * qy);
    if (d < best.d) best = { d, travelled: acc + t * segLen, i, slon: ax + t * (bx - ax), slat: ay + t * (by - ay) };
    acc += segLen;
  }
  return best;
}
// v0.9.1: hand off to the Waze app. window.open(_blank) in an installed home-screen app only opens an in-app web sheet; a top-level
// navigation to the waze:// scheme opens the app. If the page never loses focus/visibility, Waze is not there: fall back to the web link.
function goUrl(u) { location.href = u; }
function wazeOpen(lat, lon) {
  const q = lat + ',' + lon, web = 'https://waze.com/ul?ll=' + q + '&navigate=yes';
  let left = false; const mark = () => { left = true; };
  const evs = [['pagehide', window], ['blur', window], ['visibilitychange', document]];
  evs.forEach(([n, t]) => t.addEventListener(n, mark, { once: true }));
  setTimeout(() => { evs.forEach(([n, t]) => t.removeEventListener(n, mark)); if (!left && !document.hidden) goUrl(web); }, 1600);
  goUrl('waze://?ll=' + q + '&navigate=yes');
}
function routeCardText(txt) { const el = document.getElementById('routecard'); const s = el && el.querySelector('.cr-small'); if (s) s.textContent = txt; }
// ---- turn-by-turn (build 9) ----
// OSRM returns steps (steps=true): each step's maneuver is the instruction to perform at that step's START, so the along-route position of
// step i is the sum of the previous steps' distances (scaled to the drawn geometry length). The next instruction is the first one still ahead.
let routeSteps = [], ARRIVED = false, ROUTE_TITLE = '', routeGeomLen = 0;
function geomLen(c) { let s = 0; for (let i = 0; i < c.length - 1; i++) s += segMetres(c[i][0], c[i][1], c[i + 1][0], c[i + 1][1], c[i][1]); return s; }
function buildSteps(rt) {
  const st = (rt.legs && rt.legs[0] && rt.legs[0].steps) || [];
  const sum = st.reduce((a, s) => a + s.distance, 0), k = sum ? geomLen(rt.geometry.coordinates) / sum : 1;
  let at = 0; const out = [];
  st.forEach((s, i) => {
    const t = s.maneuver.type;
    if (!(t === 'exit roundabout' || t === 'exit rotary')) out.push({ at: at * k, type: t, mod: s.maneuver.modifier || '', exit: s.maneuver.exit, name: s.name || '' });
    at += s.distance;
  });
  return out;
}
const DIRW = { 'left': 'left', 'right': 'right', 'slight left': 'slight left', 'slight right': 'slight right', 'sharp left': 'sharp left', 'sharp right': 'sharp right' };
function instrText(s) {
  const on = s.name ? ' onto ' + s.name : '', m = DIRW[s.mod];
  switch (s.type) {
    case 'depart': return { a: '\u2191', t: 'Start' + (s.name ? ' on ' + s.name : '') };
    case 'arrive': return { a: '\u25cf', t: 'Arrive at ' + ((DEST && DEST.name) || 'your destination') };
    case 'roundabout': case 'rotary': return { a: '\u27f3', t: s.exit ? 'At the roundabout take exit ' + s.exit + on : 'Enter the roundabout' + on };
    case 'turn': case 'end of road': {
      const pre = s.type === 'end of road' ? 'At the end of the road turn ' : (m && m.indexOf('slight') === 0 ? 'Bear ' : 'Turn ');
      if (s.mod === 'uturn') return { a: '\u21a9', t: 'Make a U-turn' + on };
      if (!m) return { a: '\u2191', t: 'Continue' + on };
      return { a: /left/.test(m) ? (/slight/.test(m) ? '\u2196' : '\u2190') : (/slight/.test(m) ? '\u2197' : '\u2192'), t: pre + (m.indexOf('slight') === 0 ? m.replace('slight ', '') : m) + on };
    }
    case 'fork': return { a: /left/.test(s.mod) ? '\u2196' : '\u2197', t: 'Keep ' + (/left/.test(s.mod) ? 'left' : 'right') + on };
    case 'merge': return { a: '\u2191', t: 'Merge' + on };
    case 'on ramp': case 'off ramp': return { a: /left/.test(s.mod) ? '\u2196' : '\u2197', t: 'Take the ramp' + on };
    default: return { a: m ? (/left/.test(m) ? '\u2190' : '\u2192') : '\u2191', t: m ? 'Turn ' + m + on : 'Continue' + on };
  }
}
// index of the next maneuver still ahead of the driver (never the depart step), plus the distance to it
function nextStep(travelled) {
  for (let i = 1; i < routeSteps.length; i++) if (routeSteps[i].at - travelled > 8) return { i, s: routeSteps[i], d: routeSteps[i].at - travelled };
  return null;
}
function fmtTurn(m) { return m < 1000 ? (m < 100 ? Math.max(10, Math.round(m / 10) * 10) : Math.round(m / 50) * 50) + ' m' : (m / 1000).toFixed(1) + ' km'; }
function routeCardTitle(txt) { const el = document.getElementById('routecard'); const s = el && el.querySelector('.cr-card-title'); if (s) s.textContent = txt; }
// v0.9.15.0 directions HUD: big arrow tile, big distance, one short line, and arrival / time left / distance left in the same bar.
function shortInstr(s) {
  const nm = s.name ? ' onto ' + s.name : '', m = DIRW[s.mod] || '', cap = x => x.charAt(0).toUpperCase() + x.slice(1);
  switch (s.type) {
    case 'arrive': return 'Arrive' + ((DEST && DEST.name) ? ' \u00b7 ' + DEST.name : '');
    case 'roundabout': case 'rotary': return (s.exit ? 'Exit ' + s.exit : 'Roundabout') + nm;
    case 'depart': return 'Start' + (s.name ? ' on ' + s.name : '');
    case 'fork': return 'Keep ' + (/left/.test(s.mod) ? 'left' : 'right') + nm;
    case 'merge': return 'Merge' + nm;
    case 'on ramp': case 'off ramp': return 'Ramp' + nm;
    default: return s.mod === 'uturn' ? 'U-turn' + nm : m ? cap(m) + nm : 'Continue' + nm;
  }
}
function turnParts(m) { const t = fmtTurn(m).split(' '); return { n: t[0], u: t[1] }; }
function hudHtml(arrow, dist, line, remainS, remainM) {
  const arr = new Date(Date.now() + remainS * 1000).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).replace(' ', '\u202f').toLowerCase();
  const min = Math.round(remainS / 60), km = remainM / 1000;
  const left = min < 60 ? min + ' min' : Math.floor(min / 60) + ' h ' + String(min % 60).padStart(2, '0') + ' min';
  return `<div class="cr-hud-top"><div class="cr-hud-arrow" aria-hidden="true">${arrow}</div><div class="cr-hud-main"><div class="cr-hud-dist"><b>${dist.n}</b><span>${dist.u}</span></div><div class="cr-hud-ins">${esc(line)}</div></div></div>` +
    `<div class="cr-hud-eta"><span class="cr-hud-arr">${arr}</span><span>${left}</span><span>${km < 10 ? km.toFixed(1) : Math.round(km)} km</span></div>`;
}
function hudSet(html) {
  const el = document.getElementById('routecard'); if (!el) return;
  let h = el.querySelector('.cr-hud');
  if (!h) { h = document.createElement('div'); h.className = 'cr-hud'; el.insertBefore(h, el.firstChild); }
  el.classList.add('hud'); if (h.innerHTML !== html) h.innerHTML = html;
}
function hudOff() { const el = document.getElementById('routecard'); if (!el) return; el.classList.remove('hud'); const h = el.querySelector('.cr-hud'); if (h) h.remove(); }
function routeCardPaint(snap) {
  if (ARRIVED) return;
  const remainM = Math.max(0, routeDist - snap.travelled), remainS = routeDist ? routeDur * (remainM / routeDist) : 0;
  const eta = fmtEta(remainS, remainM) + ' to go';
  if (navOn() && routeSteps.length) {
    const n = nextStep(snap.travelled);
    if (n) {
      const ins = instrText(n.s);
      const far = n.d > 500 && n.s.type !== 'arrive';   // a long straight: say so, and what comes after
      hudSet(hudHtml(far ? '\u2191' : ins.a, turnParts(n.d), far ? 'Straight, then ' + shortInstr(n.s).toLowerCase() : shortInstr(n.s), remainS, remainM));
      return;
    }
  }
  hudOff();
  routeCardTitle(ROUTE_TITLE); routeCardText(eta);
}
function updateRouteCard(lat, lon) {
  if (!DEST || !routeCoords) return;
  routeCardPaint(routeSnap(lat, lon));
}
function arrive() {
  if (ARRIVED) return;
  ARRIVED = true;
  hudOff(); routeCardTitle('You have arrived'); routeCardText(DEST ? DEST.name : '');
  say('Arrived');
  setTimeout(() => { if (ARRIVED) clearRoute(); }, 4000);   // route done: card clears, tilt goes flat, cruise carries on
}
// called from render() on every fix while a destination is set: countdown + auto re-route
function routeTick(lat, lon) {
  if (!DEST || !routeCoords || ARRIVED) return;
  const snap = routeSnap(lat, lon);
  // trim the driven part: the line starts at his snapped position, so it disappears behind him
  if (snap.i != null && map.getSource('route')) {
    const trimmed = [[snap.slon, snap.slat]].concat(routeCoords.slice(snap.i + 1));
    if (trimmed.length > 1) map.getSource('route').setData({ type: 'Feature', geometry: { type: 'LineString', coordinates: trimmed } });
  }
  // arrival (only while navigating): near the pin, OR at the end of the road with the pin close by (an off-road pin ends the route short)
  if (navOn()) {
    const end = routeCoords[routeCoords.length - 1], remainM0 = Math.max(0, routeGeomLen - snap.travelled);   // measured on the drawn line, not OSRM's own distance figure
    if (hav(lat, lon, DEST.lat, DEST.lon) < 40 || (remainM0 < 30 && hav(end[1], end[0], DEST.lat, DEST.lon) < 200)) { arrive(); return; }
  }
  routeCardPaint(snap);
  const now = Date.now();
  if (snap.d > 40) {
    if (!offRouteSince) offRouteSince = now;
    if (now - offRouteSince > 3000 && now - lastReroute > 10000 && !routingBusy) {
      routingBusy = true; lastReroute = now; offRouteSince = 0;
      hudOff(); routeCardTitle(navOn() ? 'Re-routing\u2026' : ROUTE_TITLE); routeCardText('Finding a new road\u2026');
      fetchRoute(lat, lon).then(() => updateRouteCard(lat, lon)).catch(() => {}).finally(() => { routingBusy = false; });
    }
  } else offRouteSince = 0;
}
// v0.9.10.0: the routing backend decides which preferences are honourable. The osrm-demo supports
// none (live-checked: exclude=* returns HTTP 400); the slice-2 Cruise routing server honours all
// three and routeParams() then sends them - every route request, including reroutes, flows through here.
// v0.9.14.0 ROUTING ENGINE ADAPTER. ROUTE_ENGINE.gh = base URL of the Cruise GraphHopper server (must be https once the app is on GitHub Pages;
// empty = public OSRM demo, which cannot honour any preference). Every route request, including reroutes, goes through fetchRoute.
const ROUTE_ENGINE = { gh: 'https://45-77-49-131.sslip.io' };
const GH_MANEUVER = { '-98': ['turn', 'uturn'], '-8': ['turn', 'uturn'], '-7': ['turn', 'slight left'], '-3': ['turn', 'sharp left'], '-2': ['turn', 'left'], '-1': ['turn', 'slight left'], '0': ['new name', 'straight'], '1': ['turn', 'slight right'], '2': ['turn', 'right'], '3': ['turn', 'sharp right'], '5': ['new name', 'straight'], '6': ['roundabout', ''], '7': ['turn', 'slight right'] };
// Each preference becomes a real routing rule (GraphHopper custom model); toll is the OSM toll tag, road_class the OSM highway class.
function ghCustomModel(P) {
  const pri = [];
  if (P.avoid_tolls) pri.push({ if: 'toll != NO', multiply_by: '0' });                                   // tollways, bridges, tunnels are not allowed at all
  if (P.main_roads) pri.push({ if: 'road_class == RESIDENTIAL || road_class == LIVING_STREET || road_class == SERVICE', multiply_by: '0.4' });
  // v0.9.15.0: avoid_bumps no longer guesses from road class (Olly 4 Dec: that is what Main roads is for). It runs on real bump data: see bumpAvoid.
  return pri.length ? { priority: pri } : null;
}
function ghToOsrm(p) {
  const co = p.points.coordinates, ins = p.instructions || [];
  const steps = ins.map((i, n) => {
    const m = i.sign === 4 ? ['arrive', ''] : n === 0 ? ['depart', ''] : (GH_MANEUVER[String(i.sign)] || ['new name', 'straight']);
    const loc = co[i.interval[0]] || co[0];
    return { distance: i.distance, duration: i.time / 1000, name: i.street_name || '', maneuver: { type: m[0], modifier: m[1], exit: i.exit_number, location: loc } };
  });
  return { geometry: { type: 'LineString', coordinates: co }, duration: p.time / 1000, distance: p.distance, legs: [{ steps }] };
}
async function ghRoute(oLat, oLon) {
  const P = typeof getRoutePrefs === 'function' ? getRoutePrefs() : {};
  const go = async cm => {
    const body = { points: [[oLon, oLat], [DEST.lon, DEST.lat]], profile: 'car', points_encoded: false, instructions: true, locale: 'en' };
    if (cm) { body.custom_model = cm; body['ch.disable'] = true; }
    const r = await fetch(ROUTE_ENGINE.gh.replace(/\/$/, '') + '/route', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    return r.ok && j.paths && j.paths[0] ? ghToOsrm(j.paths[0]) : null;
  };
  const cm = ghCustomModel(P);
  let rt = await go(cm); ROUTE_NOTE = '';
  if (rt && P.avoid_bumps && typeof SESSION !== 'undefined' && SESSION) { try { rt = await bumpAvoid(rt, cm, go); } catch (e) {} }   // v0.9.15.0
  if (!rt && cm) { rt = await go(null); if (rt) ROUTE_NOTE = 'No route fits your route preferences, showing the fastest instead.'; }
  return rt;
}
let ROUTE_NOTE = '';
async function fetchRoute(oLat, oLon) {
  let rt = null;
  if (ROUTE_ENGINE.gh) { try { rt = await ghRoute(oLat, oLon); } catch (e) {} }
  if (!rt) {   // public OSRM: honours no preference, so when a preference is on the UI says so
    const r = await fetch(`https://router.project-osrm.org/route/v1/driving/${oLon},${oLat};${DEST.lon},${DEST.lat}?overview=full&geometries=geojson&steps=true`);
    const j = await r.json(); rt = j.routes && j.routes[0];
    if (rt && ROUTE_ENGINE.gh) ROUTE_NOTE = 'Cruise routing is unreachable, route preferences were not applied.';
  }
  if (!rt) throw new Error('no route');
  routeCoords = rt.geometry.coordinates; routeDur = rt.duration; routeDist = rt.distance; routeSteps = buildSteps(rt); routeGeomLen = geomLen(rt.geometry.coordinates);
  const geo = { type: 'Feature', geometry: rt.geometry };
  if (map.getSource('route')) map.getSource('route').setData(geo);
  else { map.addSource('route', { type: 'geojson', data: geo }); map.addLayer({ id: 'route', type: 'line', source: 'route', paint: { 'line-color': '#45c8ff', 'line-width': 5, 'line-opacity': .9 } }); }
  if (ROUTE_NOTE && typeof say === 'function') say(ROUTE_NOTE);
  return rt;
}
function fmtEta(sec, m) { const min = Math.round(sec / 60), km = m / 1000; return (min < 60 ? min + ' min' : Math.floor(min / 60) + ' h ' + String(min % 60).padStart(2, '0') + ' min') + ' \u00b7 ' + (km < 10 ? km.toFixed(1) : Math.round(km)) + ' km'; }
// Start Cruise button only makes sense while a route is up and the cruise is off (Olly 6:12)
function navOn() { return !!DEST && typeof CRUISE !== 'undefined' && CRUISE.active; }
// v0.9.1: ONE place decides what the card and the top bar look like. Navigating (route + cruising) = directions only, no button row,
// top bubbles hidden, a small X to end the route. Previewing (route, not cruising) = Start Cruise / Waze / Clear. Every render path ends here.
function routeCardSync() {
  let nav = false; try { nav = navOn(); } catch (e) { try { barSync(); } catch (e2) {} return; }   // called at load (auto-pick) before the route state exists: nothing to sync yet
  const el = document.getElementById('routecard'), wrap = document.getElementById('map-wrap');
  if (wrap) wrap.classList.toggle('navmode', nav);
  syncDriveMapStyle();
  if (el) {
    el.querySelectorAll('.cr-rc-btns,.cr-rc-x,.cr-rc-cog').forEach(n => n.remove());
    if (DEST) {
      if (nav) el.insertAdjacentHTML('beforeend', '<button class="cr-cogbtn cr-rc-cog" data-act="routeprefs" aria-label="Route preferences" title="Route preferences"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z"/><path d="M19.4 13.5a7.9 7.9 0 0 0 0-3l2-1.5-2-3.4-2.3 1a8 8 0 0 0-2.6-1.5L14 2.5h-4l-.5 2.6a8 8 0 0 0-2.6 1.5l-2.3-1-2 3.4 2 1.5a7.9 7.9 0 0 0 0 3l-2 1.5 2 3.4 2.3-1a8 8 0 0 0 2.6 1.5l.5 2.6h4l.5-2.6a8 8 0 0 0 2.6-1.5l2.3 1 2-3.4-2-1.5z"/></svg></button><button class="cr-rc-x" data-act="routeclear" aria-label="End route" title="End route">\u00d7</button>');
      else el.insertAdjacentHTML('beforeend', '<div class="cr-rc-btns"><button class="cr-btn cr-btn-sm" data-act="routestart" id="routestart-btn">Start Cruise</button><button class="cr-btn cr-btn-sm" data-variant="ghost" data-act="routewaze">Waze</button><button class="cr-btn cr-btn-sm" data-variant="ghost" data-act="routeclear">Clear</button></div>');
    }
  }
  barSync();
}
function rchWatch(el) { try { new ResizeObserver(() => { const w = document.getElementById('map-wrap'); if (w) w.style.setProperty('--rch', el.hidden || !el.offsetHeight ? '0px' : (el.offsetHeight + 12) + 'px'); }).observe(el); } catch (e) {} }
function routeCard() {
  let el = document.getElementById('routecard');
  if (!el) { el = document.createElement('div'); el.id = 'routecard'; el.hidden = true; document.getElementById('map-wrap').appendChild(el); rchWatch(el); }
  return el;
}
function clearRoute() {
  if (typeof cruiseRouteClear === 'function') cruiseRouteClear();   // v0.9.9.3: leader ending a route ends it for the convoy too
  DEST = null; routeCoords = null; routeSteps = []; ARRIVED = false; offRouteSince = 0;
  if (!driving()) { camPitch = 0; map.easeTo({ pitch: 0, duration: 500 }); }
  if (typeof setUserFree === "function") setUserFree(false);   // back to follow when the route goes away
  if (map.getLayer('route')) map.removeLayer('route');
  if (map.getSource('route')) map.removeSource('route');
  if (destMarker) { destMarker.remove(); destMarker = null; }
  routeCard().hidden = true;
  clearPick(); S.convoy = null; routeCardSync();
}
function waitRouteStyle() {
  return new Promise((resolve, reject) => {
    const finish = err => { clearTimeout(timer); map.off('styledata', check); map.off('load', check); err ? reject(err) : resolve(); };
    const check = () => { if (map.getLayer('highway_minor') || map.isStyleLoaded()) finish(); };
    const timer = setTimeout(() => finish(new Error('Map style not ready')), 6000);
    map.on('styledata', check); map.on('load', check); check();
  });
}
async function routeTo(e, lead, title) {
  clearPick(true);
  if (typeof CONVOY_ROUTE !== 'undefined') CONVOY_ROUTE = !!title;   // v0.9.9.3: only a convoy-adopted route may be ended by the leader's clear
  DEST = { lat: e.lat, lon: e.lon, name: e.name };
  S.convoy = lead ? e.name : null;
  if (typeof setUserFree === "function") setUserFree(false);
  go('view-minimap');
  const el = routeCard(); el.hidden = false;
  ROUTE_TITLE = title || ((lead ? 'Leading a convoy to ' : 'Route to ') + e.name); ARRIVED = false;
  const card = txt => { el.classList.remove('hud'); el.innerHTML = `<div class="cr-rc-text"><p class="cr-card-title">${esc(ROUTE_TITLE)}</p><p class="cr-small">${txt}</p></div>`; routeCardSync(); };
  card('Getting route\u2026');
  if (lead && typeof cruiseRouteShare === 'function') cruiseRouteShare();   // v0.9.9.3: publish at once, the convoy must not depend on my road fetch
  const o = lastPos ? { lat: lastPos.lat, lon: lastPos.lon } : { lat: map.getCenter().lat, lon: map.getCenter().lng };
  lastReroute = Date.now(); offRouteSince = 0;
  try {
    if (!map.getLayer('highway_minor') && !map.isStyleLoaded()) await waitRouteStyle();
    const rt = await fetchRoute(o.lat, o.lon);
    if (destMarker) destMarker.remove();
    destMarker = new maplibregl.Marker({ color: '#45c8ff' }).setLngLat([DEST.lon, DEST.lat]).addTo(map);
    if (navOn()) { setUserFree(false); if (hasFix) snapToDriver(meSm.lat, meSm.lon, camBearing); }   // already cruising: this IS navigation, the follow camera takes over (no overview)
    else map.fitBounds([[Math.min(o.lon, DEST.lon), Math.min(o.lat, DEST.lat)], [Math.max(o.lon, DEST.lon), Math.max(o.lat, DEST.lat)]], { padding: 70, duration: 800 });
    card(`${fmtEta(rt.duration, rt.distance)} by road \u00b7 from ${lastPos ? 'your location' : 'map centre'}${lead ? ' \u00b7 shared with your convoy' : ''}`);
    say((lead ? 'Convoy route to ' : 'Route to ') + e.name + ' \u00b7 ' + fmtEta(rt.duration, rt.distance));
  } catch (err) {
    card('Could not get a road route right now. Try Waze instead.');
  }
}
// ================= MINI MAP: JOIN / SEARCH / PARK, long-press pin, real-location open (items 5, 6, 9) =================
const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// a finger or mouse on the map: camera chases pause so the drag is never aborted (MapLibre resets handlers on every jumpTo)
let GESTURE = false;
(function () {
  const gc = map.getCanvasContainer();
  gc.addEventListener('touchstart', () => { GESTURE = true; }, { passive: true });
  gc.addEventListener('mousedown', () => { GESTURE = true; }, { passive: true });
  const rel = e => { GESTURE = !!(e.touches && e.touches.length); };
  window.addEventListener('touchend', rel, { passive: true });
  window.addEventListener('touchcancel', rel, { passive: true });
  window.addEventListener('mouseup', () => { GESTURE = false; }, { passive: true });
})();
let PICK = null, pickMarker = null, FOLLOW_H = null, SEARCH_RES = [];
function barSync() {   // PARK is live only while there is something to end; the car circle only while a car is picked
  const cruising = typeof CRUISE !== 'undefined' && CRUISE.active;
  const pk = document.getElementById('carpark'), ch = document.getElementById('carchange');
  if (pk) pk.disabled = !(cruising || DEST || PICK);
  if (ch) ch.hidden = false;   // v0.9.38.0: the car circle is always there (reference): garage when parked, change vehicle while cruising
}
function hideMiniCards() { for (const id of ['searchcard', 'followlist', 'rprefmenu']) { const el = document.getElementById(id); if (el) el.hidden = true; } }
function searchToggle() {
  const c = document.getElementById('searchcard'), open = c.hidden;
  hideMiniCards();
  if (open) { c.hidden = false; setTimeout(() => document.getElementById('searchq').focus(), 50); }
}
async function geocode(q) {   // free OpenStreetMap Nominatim; one request per submit (its policy forbids type-ahead)
  const c = map.getCenter(), d = 1.5;
  const url = 'https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&q=' + encodeURIComponent(q) + `&viewbox=${c.lng - d},${c.lat + d},${c.lng + d},${c.lat - d}`;
  const r = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!r.ok) throw new Error('geocoder ' + r.status);
  return (await r.json()).map(x => { const parts = String(x.display_name).split(', '); return { lat: +x.lat, lon: +x.lon, name: parts[0], sub: parts.slice(1, 4).join(', ') }; });
}
document.getElementById('searchform').addEventListener('submit', async ev => {
  ev.preventDefault();
  const q = document.getElementById('searchq').value.trim(), out = document.getElementById('searchres');
  if (!q) return;
  document.getElementById('searchq').blur();
  out.innerHTML = '<p class="cr-small">Searching\u2026</p>';
  try {
    SEARCH_RES = await geocode(q);
    out.innerHTML = SEARCH_RES.length ? SEARCH_RES.map((r, i) => `<button class="cr-sres" data-act="searchpick" data-arg="${i}">${esc(r.name)}<small>${esc(r.sub)}</small></button>`).join('') : '<p class="cr-small">Nothing found. Try a suburb or street name.</p>';
  } catch (e) { out.innerHTML = '<p class="cr-small">Search is unavailable right now. Try again in a moment.</p>'; }
});
// one shared "destination picked" step feeds SEARCH results and long-press pins
function destPicked(d) {
  hideMiniCards();
  if (DEST) clearRoute();
  clearPick(true);
  PICK = d;
  pickMarker = new maplibregl.Marker({ color: '#45c8ff' }).setLngLat([d.lon, d.lat]).addTo(map);
  setUserFree(true);   // park the camera on the pin; the arrow button brings it back
  map.easeTo({ center: [d.lon, d.lat], zoom: Math.max(map.getZoom(), 15), duration: 500 });
  paintPick();
  barSync();
}
function paintPick() {
  const el = document.getElementById('destpick');
  document.getElementById('map-wrap').classList.toggle('pinning', !!PICK);
  if (!PICK) { el.hidden = true; el.innerHTML = ''; return; }
  const ok = level().n >= 4;
  el.hidden = false;
  el.innerHTML = `<div class="cr-row-between"><div style="min-width:0"><p class="cr-card-title">${esc(PICK.name)}</p><p class="cr-small">${esc(PICK.sub || '')}</p></div><div class="cr-dest-actions"><button class="cr-cogbtn" data-act="routeprefs" aria-label="Route preferences"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z"/><path d="M19.4 13.5a7.9 7.9 0 0 0 0-3l2-1.5-2-3.4-2.3 1a8 8 0 0 0-2.6-1.5L14 2.5h-4l-.5 2.6a8 8 0 0 0-2.6 1.5l-2.3-1-2 3.4 2 1.5a7.9 7.9 0 0 0 0 3l-2 1.5 2 3.4 2.3-1a8 8 0 0 0 2.6 1.5l.5 2.6h4l.5-2.6a8 8 0 0 0 2.6-1.5l2.3 1 2-3.4-2-1.5z"/></svg></button><button class="cr-btn cr-btn-sm" data-variant="ghost" data-act="pickclear">Clear</button></div></div>
  <div class="cr-row2"><button class="cr-btn cr-lead${ok ? '' : ' locked'}" data-act="leadroute" aria-disabled="${!ok}">LEAD ROUTE</button><button class="cr-btn" data-act="privroute">PRIVATE ROUTE</button></div>${ok ? '' : '<p class="cr-lockhint">Lead routes (a convoy others can join) unlock at Veteran tier. Private routes are open to everyone.</p>'}`;
}
// v0.9.10.0 ROUTE PREFS: cog on the destination card opens the three toggles (Olly's spec).
// They persist to the account and re-route on change; the coming-soon tag is honest until the
// Cruise routing server (slice 2) honours them - the osrm-demo backend supports none.
const RPREF_ICONS = {
  avoid_tolls: '<svg viewBox="0 0 40 30"><path d="M9 4v3M16 4v3M24 4v3M31 4v3M5 10h30M9 10v16M31 10v16M14 26V15h12v11M20 15v11"/></svg>',
  avoid_bumps: '<svg viewBox="0 0 40 30"><path d="M3 24h6c3 0 4-11 11-11s8 11 11 11h6"/><path d="M13 24h14" opacity=".5"/></svg>',
  main_roads: '<svg viewBox="0 0 40 30"><path d="M8 27 15 3M32 27 25 3M20 6v4M20 14v4M20 22v4"/></svg>' };
const RPREF_ROWS = [
  { k: 'avoid_tolls', label: 'Avoid tolls', hint: 'Toll roads, bridges and tunnels' },
  { k: 'avoid_bumps', label: 'Avoid speed bumps', hint: 'Dodges known bumps from OpenStreetMap and drivers. On also lets you report bumps' },
  { k: 'main_roads', label: 'Main roads preferred', hint: 'Prefer highways and arterials over back streets' }];
function routePrefMenu() {
  let el = document.getElementById('rprefmenu');
  if (!el) { el = document.createElement('div'); el.id = 'rprefmenu'; el.hidden = true; document.getElementById('map-wrap').appendChild(el); }
  if (!el.hidden) { el.hidden = true; return; }
  hideMiniCards();
  const P = typeof getRoutePrefs === 'function' ? getRoutePrefs() : {};
  el.innerHTML = '<div class="rp-grab"></div><div class="rp-head"><svg viewBox="0 0 34 20" fill="#45c8ff"><path d="M8 0h5L5 20H0zM19 0h5l-8 20h-5zM30 0h4l-8 20h-4z"/></svg><p class="rp-title">Route preferences</p></div>' + RPREF_ROWS.map(r =>
    `<button class="cr-rpref" data-act="routepref" data-arg="${r.k}" role="switch" aria-checked="${!!P[r.k]}" aria-pressed="${!!P[r.k]}"><span class="rp-ic">${RPREF_ICONS[r.k] || ''}</span><span class="rp-tx"><b>${r.label}</b><small>${r.hint}</small></span>${ROUTE_ENGINE.gh ? '<span class="rp-sw"></span>' : '<span class="cr-chip">coming soon</span>'}</button>`).join('') +
    '<p class="rp-note"><svg viewBox="0 0 44 22"><path d="M17 3h10v16l-5-4-5 4z"/></svg><span>Saved to your account \u00b7 applies to private and lead routes' + (ROUTE_ENGINE.gh ? '' : ' \u00b7 honoured once the Cruise routing server is switched on') + '</span></p>' +
    '<div class="rp-btns"><button class="rp-ok" data-act="routeprefok">OK</button></div>';   // note 7: explicit done/close
  el.hidden = false;
}
async function routePrefToggle(k) {
  const P = typeof getRoutePrefs === 'function' ? getRoutePrefs() : {};
  if (typeof setRoutePref === 'function') await setRoutePref(k, !P[k]);
  const el = document.getElementById('rprefmenu'); if (el) { el.hidden = true; }
  routePrefMenu();   // reopen in the new state
  if (typeof bumpSync === 'function') { bumpSync(); bumpFetch(true); }
  if (DEST) {   // preferences must affect the actual route incl. recalculation, not just the UI
    const convoy = typeof CONVOY_ROUTE !== 'undefined' && CONVOY_ROUTE;
    routeTo(DEST, !!S.convoy, convoy ? ROUTE_TITLE : undefined);
  }
}
function clearPick(keepBar) {
  PICK = null;
  if (pickMarker) { pickMarker.remove(); pickMarker = null; }
  const el = document.getElementById('destpick'); if (el) { el.hidden = true; el.innerHTML = ''; }
  const mw = document.getElementById('map-wrap'); if (mw) mw.classList.remove('pinning');
  if (!keepBar) barSync();
}
function pickRoute(lead) {
  if (!PICK) return;
  if (lead && level().n < 4) { say('Lead routes unlock at Veteran tier'); return; }
  const d = PICK; clearPick(true);
  routeTo(d, lead);
}
// long-press on the map drops a pin (item 9): a 500ms touch timer, cancelled by moving > 8px, a second finger, or lift
(function () {
  const el = map.getContainer(); let t = 0, sx = 0, sy = 0;
  const cancel = () => { if (t) { clearTimeout(t); t = 0; } };
  el.addEventListener('touchstart', e => {
    cancel();
    if (e.touches.length !== 1) return;
    if (e.target.closest && e.target.closest('.cr-mapbtn,.cr-mini-topbar,.cr-mini-card,#destpick,#routecard,#carpick,#rprefmenu,.maplibregl-marker,.maplibregl-ctrl,.maplibregl-popup')) return;
    sx = e.touches[0].clientX; sy = e.touches[0].clientY;
    t = setTimeout(() => { t = 0; longPress(sx, sy); }, 500);
  }, { passive: true });
  el.addEventListener('touchmove', e => {
    if (!t) return;
    if (e.touches.length !== 1 || Math.hypot(e.touches[0].clientX - sx, e.touches[0].clientY - sy) > 8) cancel();
  }, { passive: true });
  ['touchend', 'touchcancel'].forEach(n => el.addEventListener(n, cancel, { passive: true }));
})();
async function longPress(x, y) {
  const r = map.getContainer().getBoundingClientRect(), ll = map.unproject([x - r.left, y - r.top]);
  if (navigator.vibrate) try { navigator.vibrate(15); } catch (e) {}
  const d = { lat: ll.lat, lon: ll.lng, name: 'Dropped pin', sub: ll.lat.toFixed(5) + ', ' + ll.lng.toFixed(5) };
  destPicked(d);
  try {   // best-effort street name for the pin
    const j = await (await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=18&lat=${d.lat}&lon=${d.lon}`)).json();
    if (PICK === d && j && j.display_name) { const p = String(j.display_name).split(', '); d.name = p[0]; d.sub = p.slice(1, 4).join(', '); paintPick(); }
  } catch (e) {}
}
// JOIN: menu of the closest live cruisers; picking one makes the camera follow their dot
const hav = (a, b, c, d) => { const R = 6371000, r = Math.PI / 180, x = (c - a) * r, y = (d - b) * r * Math.cos((a + c) / 2 * r); return Math.hypot(x, y) * R; };
function joinMenu() {
  const fl = document.getElementById('followlist'), open = fl.hidden;
  hideMiniCards();
  if (!open) return;
  const cruising = typeof CRUISE !== 'undefined' && CRUISE.active;
  const ref = lastPos || { lat: map.getCenter().lat, lon: map.getCenter().lng };
  const list = (typeof LIVE !== 'undefined' ? LIVE : []).map(c => Object.assign({ m: hav(ref.lat, ref.lon, c.lat, c.lon) }, c))
    .filter(c => !(c.cruise_size > 1) || c.cruise_leader)   // v0.9.9.4: members of a cruise never list; its leader does, with the count (Olly 3 Dec)
    .sort((a, b) => a.m - b.m).slice(0, 5);
  const sigBtn = cruising ? '<button class="cr-sres cr-sigbtn" data-act="msignal"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="2"/><path d="M8.5 15.5a5 5 0 0 1 0-7M15.5 8.5a5 5 0 0 1 0 7M5.6 18.4a9.5 9.5 0 0 1 0-12.8M18.4 5.6a9.5 9.5 0 0 1 0 12.8"/></svg><span>Signal<small>Ping cruisers within 3 km to join you</small></span></button>' : '';   // v0.9.9.4: signal, front-end feel only for now
  fl.innerHTML = (!cruising ? '<p class="cr-small" style="margin:6px">Pick your car and start cruising to see who is live near you.</p>'
    : !list.length ? '<p class="cr-small" style="margin:6px">Nobody else is cruising near you right now.</p>'
    : list.map(c => `<button class="cr-sres" data-act="mjoinpick" data-arg="${esc(c.handle)}">${esc(c.handle)}<small>${esc(c.car || 'Car not shown')} \u00b7 ${fmtDist(c.m)} away${c.cruise_size > 1 ? ' \u00b7 cruise of ' + c.cruise_size : ''}</small></button>`).join('')) + sigBtn;
  fl.hidden = false;
}
function chaseFollowed(lat, lon) {
  if (GESTURE) return;
  const p = map.project([lon, lat]), c = map.unproject([p.x, p.y - map.getContainer().clientHeight * DOT_ANCHOR]);
  map.jumpTo({ center: [c.lng, c.lat] });
}
// v0.9.9 CRUISING LIST: a Forza-style convoy HUD, upper-left under the "Cruising:" indicator.
// beta.js polls the shared session (migration K) and crewSet is the one writer of CREW, so every
// participant sees the same list, count and leader. More than 2 people = 35% opacity (Olly v0.9.1).
const CREW = new Map();   // handle -> { car, leader }
let SESS_ME_LEADER = false;
function crewEl() {
  let el = document.getElementById('crewlist');
  if (!el) { el = document.createElement('div'); el.id = 'crewlist'; el.hidden = true; document.getElementById('map-wrap').appendChild(el); }
  return el;
}
function crewSet(sess) {
  try {
    const next = new Map(); let meLead = false;
    if (sess && sess.members) sess.members.forEach(m => { if (m.me) meLead = !!m.leader; else next.set(m.handle, { car: m.car, leader: !!m.leader }); });
    let same = meLead === SESS_ME_LEADER && next.size === CREW.size;   // v0.9.9.1: repaint only when the session actually changed (was: full list rebuild every 5s poll)
    if (same) next.forEach((m, h) => { const o = CREW.get(h); if (!o || o.car !== m.car || o.leader !== m.leader) same = false; });
    if (same) return;
    CREW.clear(); SESS_ME_LEADER = meLead; next.forEach((m, h) => CREW.set(h, m));
    crewPaint();
  } catch (e) {}
}
function crewPaint() {
  const el = crewEl(), cruising = typeof CRUISE !== 'undefined' && CRUISE.active;
  if (!cruising || !CREW.size) { el.hidden = true; el.innerHTML = ''; return; }
  const mem = [{ h: null, me: true, leader: SESS_ME_LEADER }];
  CREW.forEach((m, h) => mem.push({ h, me: false, leader: !!m.leader }));
  mem.sort((a, b) => (b.leader ? 1 : 0) - (a.leader ? 1 : 0));   // leader first
  const rows = mem.map(m => {   // v0.9.9.4: pill per member in the "Following:" style, growing as people join (Olly 3 Dec)
    const crown = m.leader ? '<span class="cr-crew-crown">\u265B</span>' : '';
    const cls = 'cr-crew-pill' + (m.leader ? ' lead' : '');
    const inner = `${crown}<b>${m.me ? 'You' : esc(m.h)}</b>`;
    return m.me ? `<div class="${cls}">${inner}</div>` : `<button class="${cls}" data-act="mcrewcard" data-arg="${esc(m.h)}">${inner}</button>`;
  }).join('');
  el.innerHTML = rows;
  el.classList.toggle('faded', mem.length > 2);
  el.hidden = false;
}
function crewSync(list) {   // nearby refresh: keep member car labels fresh; membership itself is session-driven
  try {
    let ch = false;
    const live = new Map((list || []).map(c => [c.handle, c]));
    CREW.forEach((m, h) => { if (live.has(h) && live.get(h).car !== m.car) { m.car = live.get(h).car; ch = true; } });
    if (ch) crewPaint();
  } catch (e) {}
}
function crewClear() { try { CREW.clear(); SESS_ME_LEADER = false; crewPaint(); } catch (e) {} }
async function joinPick(h) {
  hideMiniCards();
  const s = dotSm.get(h);
  if (!s) { say(h + ' is not live any more'); return; }
  const ok = typeof cruiseJoin === 'function' ? await cruiseJoin(h) : true;
  if (!ok) return;
  FOLLOW_H = h; setUserFree(true);
  // note 14: no "Following:" banner - the pill keeps showing "Cruising: <car>"; the crew pills carry the convoy

  chaseFollowed(s.lat, s.lon);
}
// v0.9.9.4 SIGNAL (Olly's spec): sender pings open cruisers within 3 km; recipients get 5 seconds to accept.
// Front-end feel only in this build: the send is a no-op hook in beta.js; the mock fires a demo incoming signal back.
let SIG_T = 0;
function hideSignalCard() { clearTimeout(SIG_T); SIG_T = 0; const el = document.getElementById('signalcard'); if (el) el.hidden = true; }
function showSignalCard(sig) {
  hideSignalCard();
  let el = document.getElementById('signalcard');
  if (!el) { el = document.createElement('div'); el.id = 'signalcard'; el.hidden = true; document.getElementById('map-wrap').appendChild(el); }
  el.innerHTML = `<div class="cr-sig-film"></div><div class="cr-sig-body"><p class="cr-card-title">Join cruise?</p><p class="cr-small">${esc(sig.from)} signalled \u00b7 you have 5 seconds</p><div class="cr-ububbles"><button class="cr-btn cr-btn-sm" data-act="sigaccept" data-arg="${esc(sig.from)}">Accept</button><button class="cr-btn cr-btn-sm" data-variant="ghost" data-act="sigdecline">Decline</button></div></div>`;
  el.hidden = false;
  const film = el.querySelector('.cr-sig-film');
  film.style.transition = 'none'; film.style.width = '100%';
  requestAnimationFrame(() => requestAnimationFrame(() => { film.style.transition = 'width 5s linear'; film.style.width = '0'; }));   // the whole card is the load bar: film wipes off over the 5s, then it dismisses itself
  SIG_T = setTimeout(hideSignalCard, 5000);
}
function sendSignal() {
  hideMiniCards();
  say('Signal sent \u00b7 cruisers within 3 km have 5 seconds to join');
  if (typeof signalSend === 'function') signalSend();
}
function endFollow(silent) {

  if (!FOLLOW_H) return;
  FOLLOW_H = null;
  if (typeof CRUISE !== 'undefined' && CRUISE.car) carstateName.textContent = 'Cruising: ' + CRUISE.car;
}
map.on('dragstart', e => { if (e.originalEvent) endFollow(); });
map.on('zoomstart', e => { if (e.originalEvent) endFollow(); });
document.getElementById('recenter').addEventListener('click', () => endFollow());
// opening the Mini Map centres on the user, not a hard-coded spot (item 5). One read, nothing uploaded, nothing shared.
let locDone = false;
async function miniLocate() {
  if (locDone || !('geolocation' in navigator)) return;
  if (typeof CRUISE !== 'undefined' && CRUISE.active) return;
  locDone = true;
  try { if (navigator.permissions && navigator.permissions.query) { const st = await navigator.permissions.query({ name: 'geolocation' }); if (st.state === 'denied') return; } } catch (e) {}
  navigator.geolocation.getCurrentPosition(p => {
    if (CRUISE.active || hasFix) return;
    const la = p.coords.latitude, lo = p.coords.longitude;
    meSm.lat = meSm.tLat = la; meSm.lon = meSm.tLon = lo; meMarker.setLngLat([lo, la]);
    lastPos = { lat: la, lon: lo };
    if (typeof zsMePaint === 'function') zsMePaint();   // v0.9.44.0
    map.jumpTo({ center: [lo, la], zoom: 15 });
  }, () => {}, { enableHighAccuracy: false, maximumAge: 60000, timeout: 12000 });
}

// featured carousel: a flat three-slide strip. The finger drags it (Instagram style), release snaps to the next or previous
// card, 5s auto-advance, 8s hold after a touch. Slides are rebuilt around the new index after every move.
let carTimers = [];
function carTeardown() { carTimers.forEach(clearInterval); carTimers = []; }
function carInit(root) { if (root) root.querySelectorAll('[data-car]').forEach(carInitOne); }
function carInitOne(car) {
  const src = carSrc(car.dataset.car);
  if (!src) return;
  const list = src.list();
  if (list.length < 2) return;
  const compact = car.dataset.compact === '1';
  const view = car.querySelector('.cr-spin'), track = car.querySelector('.cr-track');
  const dots = car.nextElementSibling ? car.nextElementSibling.querySelectorAll('.cr-car-dot') : [];
  let idx = 0, hold = 0, busy = false, sx = null, sy = 0, dx = 0, dragging = false, sup = false, t0 = 0, pid = null;
  const paint = () => dots.forEach((d, i) => d.classList.toggle('on', i === idx));
  const setX = (px, anim) => { track.style.transition = anim ? 'transform .28s cubic-bezier(.2,.8,.25,1)' : 'none'; track.style.transform = `translateX(calc(-100% + ${px}px))`; };
  const rebuild = () => { track.innerHTML = src.slide(idx - 1, compact, list) + src.slide(idx, compact, list) + src.slide(idx + 1, compact, list); setX(0, false); };
  const slide = dir => {   // dir +1 = next card (strip moves left)
    if (busy || !car.isConnected) return;
    busy = true;
    setX(-dir * view.offsetWidth, true);
    setTimeout(() => { idx = (idx + dir + list.length) % list.length; rebuild(); paint(); busy = false; }, 300);
  };
  car.carSlide = slide;
  view.addEventListener('pointerdown', e => { if (busy) return; sx = e.clientX; sy = e.clientY; dx = 0; dragging = false; t0 = Date.now(); pid = e.pointerId; hold = Date.now() + 8000; }, { passive: true });
  view.addEventListener('pointermove', e => {
    if (sx == null) return;
    const mx = e.clientX - sx, my = e.clientY - sy;
    if (!dragging) {
      if (Math.abs(mx) < 8 || Math.abs(mx) < Math.abs(my)) return;
      dragging = true;
      try { view.setPointerCapture(pid); } catch (er) {}
    }
    dx = mx; setX(dx, false);
  }, { passive: true });
  const end = e => {
    if (sx == null) return;
    const wasDrag = dragging, w = view.offsetWidth, v = dx / Math.max(1, Date.now() - t0);
    sx = null; dragging = false;
    if (wasDrag) {
      sup = true; setTimeout(() => { sup = false; }, 400);
      if (Math.abs(dx) > w * 0.25 || Math.abs(v) > 0.45) slide(dx < 0 ? 1 : -1);
      else setX(0, true);   // not far enough: spring back
    }
    dx = 0;
  };
  view.addEventListener('pointerup', end, { passive: true });
  view.addEventListener('pointercancel', () => { if (dragging) setX(0, true); sx = null; dragging = false; dx = 0; }, { passive: true });
  view.addEventListener('click', e => { if (sup) { e.preventDefault(); e.stopPropagation(); } }, true);   // a drag must not also open the card
  carTimers.push(setInterval(() => { if (Date.now() < hold || busy || !car.isConnected) return; slide(1); }, 5000));
}
function adminTabSync() {   // the Admin tab exists only for admin accounts (server decides via is_admin; the client just shows or hides it)
  const on = typeof IS_ADMIN !== 'undefined' && IS_ADMIN, t = document.getElementById('admintab');
  if (t) t.hidden = !on;
  document.querySelector('.cr-tabbar').classList.toggle('six', on);
  if (!on && cur && cur.v === 'view-admin') cur = { v: 'view-home' };   // lost admin (or signed out) while on the tab: back to Home
}
const hostRead = val => { const f = S.hostForm; if (!document.getElementById('hn')) return; f.name = val('hn'); f.when = val('hw'); f.where = val('hp'); if (document.getElementById('hb')) { f.bring = val('hb'); f.entry = val('he'); f.rules = val('hr'); } };
const clubRead = val => { const f = S.clubForm; if (document.getElementById('cl-name')) { f.name = val('cl-name'); f.where = val('cl-where'); f.rules = val('cl-rules'); f.desc = val('cl-desc').slice(0, 150); } };

// v0.9.38.0: header per Olly's reference. No notification bell. The settings cog shows on the Map screen only (the garage pill takes its place elsewhere).
function syncTopbar() {
  const onMap = !!(cur && cur.v === 'view-minimap' && !cur.sub), c = document.getElementById('cogbtn'), g = document.getElementById('garagebtn');
  if (c) c.hidden = !onMap;
  if (g) g.hidden = onMap;
}
{ const _draw0 = draw; draw = function () { const r = _draw0.apply(this, arguments); try { syncTopbar(); } catch (e) {} return r; }; }
const go_back = () => { const t = navStack.pop() || {v:'view-home'}; show(t); };
function draw() {
  adminTabSync();
  const l = level();
  const tabView = cur.sub ? cur.tab : cur.v;
  document.querySelectorAll('.cr-tab').forEach(b => b.classList.toggle('active', b.dataset.view === tabView));
  document.querySelectorAll('.cr-screen').forEach(v => v.classList.toggle('active', v.id === (cur.sub ? 'view-sub' : cur.v)));
  if (typeof discmapTeardown === 'function') discmapTeardown();   // rebuilding innerHTML would orphan the WebGL context
  if (cur.sub) { if(evmap) evmapTeardown(); $('#view-sub').innerHTML = vSub(cur); if (cur.sub === 'achievements' && typeof discmapInit === 'function') discmapInit(); }
  else if (VIEWS[cur.v]) {
    const vel = $(`#${cur.v}`), vh = VIEWS[cur.v](), vk = vh.replace(/sc-[a-z]+\d+/g, 'sc');   // scene ids are random: ignore them when comparing
    if (cur.v==='view-events' && S.evtab==='Map' && evmap?._cruView===cur) { evVenueRefresh(evmap); }
    else if ((cur.v === 'view-home' || (cur.v === 'view-events' && S.evtab !== 'Map')) && vel.dataset.hk === vk && vel.childElementCount) {
      /* v0.9.25.3: nothing on this screen changed, so leave it alone: the carousel, the gold lights and the photos keep running instead of restarting on every background draw */
    } else {
      if (evmap) evmapTeardown();            // innerHTML rebuild would orphan the WebGL context
      carTeardown();
      vel.innerHTML = vh; vel.dataset.hk = vk;
      if (cur.v === 'view-events' && S.evtab === 'Map') evmapInit();
      if (cur.v === 'view-home') paintNearby();
      carInit(vel);
    }
  }
  document.body.classList.toggle('onmap', cur.v === 'view-minimap' && !cur.sub);
  chromeSync();
  document.body.classList.toggle('home-lock', cur.v === 'view-home' && !cur.sub);
  if (window.paintCoverCrops) paintCoverCrops();   // v0.9.8.3: position non-destructive covers after every render
  if (cur.v === 'view-minimap' && !cur.sub) { mapWake(); miniLocate(); }
  if (typeof bumpSync === 'function') bumpSync();
  considerStartupHome();
  syncXpNotice();
}
// v0.9.26.12: the Mini Map sits in a hidden screen while you are on another tab. Coming back it has to redraw into a fresh surface; on iPhone that surface can come back empty
// for a second or more. Resize + repaint straight away (not after a 60ms timer), keep repainting through the first second, and recover if the phone dropped the WebGL surface.
function mapWake() {
  const poke = () => { try { map.resize(); map.triggerRepaint(); } catch (e) {} };
  poke(); requestAnimationFrame(poke);
  [60, 200, 450, 900].forEach(t => setTimeout(() => { if (cur.v === 'view-minimap' && !cur.sub) poke(); }, t));
}
(function () { try {
  const cv = map.getCanvas();
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); });   // lets the browser hand the surface back instead of leaving it dead
  cv.addEventListener('webglcontextrestored', () => { try { map.resize(); map.triggerRepaint(); } catch (e) {} });
} catch (e) {} })();
function show(d, keepScroll) { cur = d; draw(); if (!keepScroll) { window.scrollTo(0, 0); const m = document.querySelector('.cr-main'); if (m) m.scrollTop = 0; } }   // v0.9.26.13: the screens scroll inside .cr-main, which window.scrollTo never reset
function go(v) { navStack = []; if (v==='view-minimap' && typeof renderCars === 'function') { CARS_FULL = false; renderCars(); }   // v0.9.46.32: entering the Mini Map always starts from the one-card state
  if(v==='view-events') S.evtab='Map'; show({v}); if(profileReady && (v==='view-home'||v==='view-events')) void refreshEventCatalog(); if (profileReady && xpNoticeSafe()) void readXpNotices(); }


// ---- scan camera (rear camera viewfinder; recognition stays demo) ----
let camStream = null;
async function openCam() {
  const el = document.getElementById('cam');
  el.hidden = false;
  el.innerHTML = `<video id="cam-v" autoplay playsinline muted></video><p class="cr-cam-msg" id="cam-msg"></p><div class="cr-cam-bar"><button class="cr-btn cr-btn-sm" data-variant="ghost" data-act="camcancel">Cancel</button><button class="cr-btn" id="cam-shot" data-act="camshot">Scan</button></div>`;
  try {
    camStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
    document.getElementById('cam-v').srcObject = camStream;
  } catch (e) {
    document.getElementById('cam-msg').textContent = 'Camera is blocked or unavailable. Allow camera access for this site in your browser settings, then try again.';
  }
}
function closeCam() {
  if (camStream) { camStream.getTracks().forEach(t => t.stop()); camStream = null; }
  const el = document.getElementById('cam'); el.hidden = true; el.innerHTML = '';
}

// ---- no page pinch/double-tap zoom; the mini map handles its own gestures ----
const inMap = t => !!(t && t.closest && t.closest('#map, #evmap, .maplibregl-popup'));
document.addEventListener('gesturestart', e => { if (!inMap(e.target)) e.preventDefault(); }, { passive: false });
document.addEventListener('gesturechange', e => { if (!inMap(e.target)) e.preventDefault(); }, { passive: false });

document.addEventListener('click', ev => {
  const t = ev.target.closest('[data-act]'); if (!t || t.disabled) return;
  const a = t.dataset.act, parts = (t.dataset.arg || '').split('|'), g = parts[0], g2 = parts[1];
  const val = id => { const el = document.getElementById(id); return el ? el.value : ''; };
  switch (a) {
    case 'go': case 'tab': go(g); return;
    case 'sub': if (typeof ucCloseAll === 'function') ucCloseAll(); navStack.push(cur); show({sub:g, arg:g2, tab: cur.sub ? cur.tab : cur.v}); return;
    case 'back': show(navStack.pop() || {v:'view-home'}); return;
    case 'join': { const e = evById(g); S.joined[g] = true; try { localStorage.setItem('cruise-joined', JSON.stringify(S.joined)); } catch (er) {} earnFor('join_event', 'ev:' + g, e.xp, 'joined ' + e.name); ev.stopPropagation(); break; }
    case 'leave': { delete S.joined[g]; try { localStorage.setItem('cruise-joined', JSON.stringify(S.joined)); } catch (er) {} ev.stopPropagation(); break; }
    case 'featured-map': S.evTypes['Photo spots']=true; go('view-events'); return;
    case 'featured-retry': void refreshEventCatalog(true); return;
    case 'evtab': S.evtab = g; if (cur.v !== 'view-events') { cur = {v:'view-events'}; } if (profileReady && g==='Meets') void refreshEventCatalog(); break;
    case 'evfilter': S.evfilterOpen = !S.evfilterOpen; evControlsSync(); return;
    case 'evtype': if (!Object.hasOwn(S.evTypes,g)) return; S.evTypes[g] = !S.evTypes[g]; evControlsSync();
      if (g === 'Photo spots') { spotDraw(); if (S.evTypes[g]) spotFetch(true); else evmap?._photoPopup?.remove(); }
      else if (evmap) { evmap._venuePopup?.remove(); evVenueRefresh(evmap); }
      return;
    case 'evfocus': { const e=evById(g); if (!evDiscoverable(e)||!Number.isFinite(e.lat)||!Number.isFinite(e.lon)) return; if(!S.evTypes[e.kind]) S.evTypes[e.kind]=true; S.evtab='Map'; S.evfilterOpen=false; navStack.push(cur); show({v:'view-events',eventFocus:e.id}); return; }
    case 'pinf': S.pinf = g; break;
    case 'checkin': { say('Checking location...'); S.challenge++; const n = S.challenge; setTimeout(() => { say('Spot checked in (demo) · ' + Math.min(5, n) + '/5'); draw(); }, 900); break; }
    case 'claim': S.claimed = true; earnFor('weekly_challenge', 'wk:' + weekKey(), 750, 'weekly challenge done'); break;
    case 'follow': if (S.following[g]) { S.following[g] = false; S.alerts[g] = false; say('Unfollowed ' + CLUBS[g].name); } else { S.following[g] = true; say('Following ' + CLUBS[g].name + ' (demo)'); } break;
    case 'alert': S.alerts[g] = !S.alerts[g]; say(S.alerts[g] ? 'Meet texts on (demo, nothing is sent)' : 'Meet texts off'); break;
    case 'zones': S.zones = !S.zones; break;
    case 'zoneconv': ZONE_CONV = !ZONE_CONV; rpc("set_zone_convoy", { p_on: ZONE_CONV }).catch(e => { ZONE_CONV = !ZONE_CONV; say(e.message); draw(); }); break;
    case 'zoneadd': zoneSetupOpen(null); return;
    case 'zoneedit': { const z = (MY_ZONES || []).find(x => x.id === g); if (z) zoneSetupOpen(z); return; } break;
    case 'zonedel': zoneDel(g); return;
    case 'zsmode': zsSetMode(g); return;
    case 'zsundo': if (zsDots.length) { zsDots.pop(); zsPaintDraft(); } return;
    case 'zsclear': zsDots = []; zsCenter = null; zsPaintDraft(); return;
    case 'zssave': zoneSave(); return;
    case 'zscancel': zoneSetupClose(); return;
    case 'theme': setTheme(g); break;
    case 'lang': setLang(g); break;
    case 'status': S.status = g; if (typeof setShare === 'function') setShare(g); say(g === 'Ghost mode' ? 'Ghost mode: you are hidden' : 'Visibility: ' + g); break;
    case 'drive': S.driving = g; say('Now driving the ' + CARS[g].model + ' (demo)'); break;
    case 'addcar': if (typeof openCarForm === 'function') { openCarForm(null); return; } S.adding = !S.adding; break;
    case 'editcar': if (typeof openCarForm === 'function') { openCarForm(g); return; } break;
    case 'savecar': { const m = val('addmodel').trim(); if (!m) return; S.extra.push({plate:(val('addplate') || 'NEW-CAR').toUpperCase(), model:m}); S.adding = false; earn(100, 'car added to garage'); break; }   // demo only; the beta garage uses the form sheet
    case 'reloadcars': carsEl2.innerHTML = '<p class="cr-note" style="text-align:center;margin:8px 0">Loading\u2026</p>'; loadCars().then(renderCars); return;
      case 'pickcar': if (typeof startCruise === 'function') startCruise(+g); return;
    case 'favcar': if (typeof setFavourite === 'function') setFavourite(g); return;
    case 'opensettings': if (typeof ucCloseAll === 'function') ucCloseAll(); navStack.push(cur); show({sub:'settings', tab:'view-profile'}); return;
    case 'garage': if (typeof ucCloseAll === 'function') ucCloseAll(); navStack.push(cur); show({sub:'garage', tab:'view-profile'}); return;   // the header Garage button opens the standalone Garage page (note 16)
    case 'boardpick': if (typeof openBoard === 'function') openBoard(+g); return;
    case 'bumpreport': bumpReport(); return;
    case 'bumpundo': bumpUndo(); return;
    case 'adminact': if (typeof adminDo === 'function') adminDo(g, g2); return;
    case 'admingroup': if (typeof toggleAdminGroup === 'function') toggleAdminGroup(g); return;
    case 'addcarmap': if (typeof openCarForm === 'function') { openCarForm(null); return; } break;
    case 'delcar': if (typeof removeCar === 'function') removeCar(+g); break;
    case 'logout': if (typeof forceLogout === 'function') forceLogout(''); break;
    case 'delme': if (typeof deleteAccount === 'function') deleteAccount(); break;
    case 'retryprogress': t.disabled=true; loadProgression(false); return;
    case 'retryphotos': photoLoadState='loading'; draw(); loadPhotos().then(()=>{ if(['garage','mycar','photos'].includes(cur.sub)) draw(); }); return;
    case 'retryboards': t.disabled=true; refreshBoards(true); return;
    case 'badge': S.badge = S.badge === g ? null : g; break;
    case 'save': S.saved[g] = !S.saved[g]; say(S.saved[g] ? CARS[g].plate + ' saved to favourites (demo)' : 'Removed from favourites'); break;
    case 'req': S.requested[g] = true; say('Cruise request sent to ' + CARS[g].owner + ' (demo)'); break;
    case 'routemap': { const e = evById(g); if (e && e.lat != null) routeTo(e); else say('No map location for this one yet.'); break; }
    case 'waze': { const e = evById(g); if (e && e.lat != null) wazeOpen(e.lat, e.lon); else say('No map location for this one yet.'); break; }
    case 'routeclear': clearRoute(); break;
    case 'routewaze': if (DEST) wazeOpen(DEST.lat, DEST.lon); break;
    case 'routestart': {
      if (typeof MY_CARS !== 'undefined' && MY_CARS.length === 1) { pickCar(MY_CARS[0]); }
      else { go('view-minimap'); const cp = document.getElementById('carpick'); if (cp) cp.hidden = false; if (typeof renderCars === 'function') renderCars(); say('Pick your car to start the cruise'); }
      break;
    }
    case 'privacycut': privSetCut(g); return;
    case 'cal': S.cal[g] = true; say('Added to calendar (demo)'); break;
    case 'editbuild': if (g && typeof openBuildSheet === 'function') { openBuildSheet(g); return; } S.editBuild = g || null; break;
    case 'savebuild': { const o = {}; document.querySelectorAll('[data-bs]').forEach(i => o[i.dataset.bs] = i.value); S.builds[g] = o; S.editBuild = null; say('Build sheet saved (demo)'); break; }
    case 'scan': if (g === 'reset') { S.scan = 'idle'; break; } openCam(); break;
    case 'camcancel': closeCam(); break;
    case 'camshot': closeCam(); S.scan = 'scanning'; draw(); setTimeout(() => { S.scan = 'found'; if (cur.sub === 'scan') draw(); }, 1600); return;
    case 'hostmore': hostRead(val); S.hostMore = !S.hostMore; break;
    case 'hostmap': hostRead(val); S.hostMap = !S.hostMap; break;
    case 'hostpreview': hostRead(val); S.hostForm.name = S.hostForm.name || 'Untitled meet'; S.host = 'preview'; break;
    case 'hostpost': S.host = 'sent'; S.posted++; earnFor('meet_posted', 'post:' + S.posted, 100, 'meet posted'); break;
    case 'clubset': clubRead(val); S.clubForm[g] = g2; break;
    case 'clubsubmit': { clubRead(val); const f = S.clubForm; S.clubErr = '';
      if (!canRunClub()) { S.clubErr = 'This account cannot run a club yet.'; break; }
      if (!f.name.trim() || f.name.trim().length < 2) { S.clubErr = 'Give the club a name.'; break; }
      if (!f.where.trim()) { S.clubErr = 'Add a location.'; break; }
      const done = () => { S.clubMade = f.name.trim(); S.clubForm = {style:'meets', vis:'public', listing:'listed', nights:'weekly', name:'', where:'', rules:'', desc:''}; if (typeof csSync === 'function') csSync(true); go_back(); };
      const fail = m => { S.clubErr = m; draw(); };
      if (typeof clubSubmitHook === 'function') { clubSubmitHook(f).then(done, e => fail(e && e.message || 'Could not create the club')); return; }
      done(); return; }
    case 'license': if (typeof ucCloseAll === 'function') ucCloseAll(); if (typeof licenseLoad === 'function') licenseLoad(g); navStack.push(cur); show({sub:'license', arg:g, tab: cur.sub ? cur.tab : cur.v}); return;
    case 'hostedit': S.host = 'form'; break;
    case 'claimr': S.rewards[g] = 'DEMO-' + g.toUpperCase() + '-' + ((S.xp % 9000) + 1000); say(REWARDS.find(r => r[0] === g)[2] + ' claimed (demo)'); break;
    case 'say': say(g); return;
    case 'bell': if (typeof go_notifs === 'function') go_notifs(); else say('No new alerts (demo)'); return;
    case 'ucclose': if (typeof ucCloseAll === 'function') ucCloseAll(); return;
    case 'ucfriend': if (typeof ucFriend === 'function') ucFriend(); return;
    case 'socact': if (typeof socAct === 'function' && ['add','unfollow','unfriend','remove'].includes(g)) socAct(g, g2); return;
    case 'cs': if (typeof clubAct === 'function') clubAct(g, g2); return;
    case 'soctab': SOC.tab = g; break;
    case 'pvopen': if (typeof pvOpen === 'function') pvOpen(g, +g2); return;
    case 'pvclose': pvClose(); return;
    case 'pvcover': pvCover(); return;
    case 'pvdel': pvDelete(); return;
    case 'adminrefresh': if (typeof refreshAdmin === 'function') refreshAdmin(); return;
    case 'adminuser': if (typeof openAdminUser === 'function') openAdminUser(g); return;
    case 'adminback': if (typeof closeAdminUser === 'function') closeAdminUser(); return;
    case 'mjoin': joinMenu(); return;
    case 'mjoinpick': joinPick(g); return;
    case 'msignal': sendSignal(); return;
    case 'routeprefs': routePrefMenu(); return;
    case 'routepref': routePrefToggle(g); return;
    case 'routeprefok': { const el = document.getElementById('rprefmenu'); if (el) el.hidden = true; return; }   // note 7
    case 'sigaccept': { hideSignalCard(); joinPick(g); return; }
    case 'sigdecline': hideSignalCard(); return;
    case 'mcrewcard': if (typeof openUserCard === 'function') openUserCard(g); return;
    case 'uckick': if (typeof cruiseRemove === 'function' && typeof SOC !== 'undefined' && SOC.handle) cruiseRemove(SOC.handle); return;
    case 'msearch': searchToggle(); return;
    case 'searchpick': { const r = SEARCH_RES[+g]; if (r) destPicked(r); return; }
    case 'pickclear': clearPick(); return;
    case 'privroute': pickRoute(false); return;
    case 'leadroute': pickRoute(true); return;
    case 'spotadd': {
      if (!EVPICK) return;
      const d0 = EVPICK, el = document.getElementById('spotcard');
      if (!el) return;
      SPOT_FORM_FILES = [];
      el.hidden = false;
      el.innerHTML = `<p class="cr-card-title cr-spot-h">Put it on the map</p><p class="cr-small">Know a spot worth the drive? Mark it and every cruiser can roll up for the shot. <span class="cr-chip cr-xpchip">+25 XP when it's approved</span></p>
        <p class="cr-small cr-spot-addr">Pinning: ${esc(d0.name)}${d0.sub ? ', ' + esc(d0.sub) : ''}</p>
        <div class="cr-field"><label for="spotform-name">Name</label><input id="spotform-name" maxlength="60" placeholder="Mt Coot-tha Lookout"></div>
        <div class="cr-field"><label>Category</label><div class="cr-pills" id="spotform-cats">${SPOT_CATS.map((c, i) => `<button class="cr-pill" data-act="spotcat" data-arg="${c}" aria-pressed="${SPOT_FORM_CAT === c || (i === 0 && !SPOT_CATS.includes(SPOT_FORM_CAT))}">${c}</button>`).join('')}</div></div>
        <div class="cr-field"><label for="spotform-notes">Notes (optional)</label><input id="spotform-notes" maxlength="140" placeholder="Best at sunset"></div>
        <label class="cr-upload">Show it at its best - up to 3 photos<input id="spotform-photos" type="file" accept="image/*" multiple></label><div class="cr-spotph" id="spotform-prev"></div>
        <p class="cr-small">Photos you took, shown with your name. Public places only: lookouts, carparks, walls, water. Never private property.</p>
        <div class="cr-row2"><button class="cr-btn" data-act="spotsubmit">Send for review</button><button class="cr-btn" data-variant="ghost" data-act="spotformcancel">Cancel</button></div>`;
      return;
    }
    case 'spotcat': {
      SPOT_FORM_CAT = g;
      const row = document.getElementById('spotform-cats');
      if (row) row.querySelectorAll('.cr-pill').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.arg === g)));
      return;
    }
    case 'spotformcancel': paintSpotCard(); return;
    case 'spotcardclear': spotCardClear(); return;
    case 'spotsubmit': {
      if (!EVPICK) return;
      const d = EVPICK, nm = gv('spotform-name'), nt = gv('spotform-notes');
      (async () => {
        try {
          const ad = d.name && d.name !== 'Dropped pin' ? (d.sub ? d.name + ', ' + d.sub : d.name) : '';
          const r = await rpc('submit_spot', { p_name: nm, p_category: SPOT_FORM_CAT, p_notes: nt, p_lat: +d.lat.toFixed(6), p_lon: +d.lon.toFixed(6), p_address: ad });
          const sid = r && r.spot_id, files = SPOT_FORM_FILES;
          SPOT_FORM_FILES = []; SPOT_FORM_CAT = 'lookout';
          if (files.length && sid != null) await uploadSpotPhotos(sid, files, true);
          say(files.length ? 'Spot and photos sent for review.' : 'Spot sent for review.');
          spotCardClear();
        } catch (e) {
          const m = String(e && e.message || '');
          say(/bad_name/.test(m) ? 'Give it a name, 2 to 60 characters.' : /too_many/.test(m) ? 'Five spots are already waiting for review.' : /already/.test(m) ? 'That spot is already on the map.' : /not_signed_in/.test(m) ? 'Sign in to add a spot.' : 'Could not save that spot. Try again.');
        }
      })();
      return;
    }
    default: return;
  }
  draw();
});
// v0.9.14.1 NAV TABS (dead-tab bug): the tab bar is resolved by GEOMETRY, not by whatever element iOS reports under the finger.
// iOS home-screen apps can hit-test a stale layout (or eat the first tap to stop a scroller), so a click never reaches the button until a tap
// elsewhere forces a relayout. One document-level pointer listener maps a tap that lands inside the bar's rectangle to the tab in that column,
// then go() runs. The later click is swallowed (NAV_AT) so a tab never fires twice; keyboard clicks (no pointer) still work.
let NAV_AT = 0, navDown = null;
const NAV_OVERLAYS = '#auth, #cam, #pview, #csheet, #cropview, #zone-setup';
const navOverlayOpen = () => [...document.querySelectorAll(NAV_OVERLAYS)].some(o => o.getClientRects().length);
const navTabAt = (x, y) => {
  const bar = document.querySelector('.cr-tabbar'); if (!bar) return null;
  const r = bar.getBoundingClientRect();
  if (!r.width || x < r.left || x > r.right || y < r.top || y > r.bottom) return null;
  if (navOverlayOpen()) return null;   // a full-screen layer is open: it owns the tap
  let best = null, bd = 1e9;
  document.querySelectorAll('.cr-tab').forEach(t => { if (t.hidden) return; const q = t.getBoundingClientRect(); if (!q.width) return; const d = x < q.left ? q.left - x : x > q.right ? x - q.right : 0; if (d < bd) { bd = d; best = t; } });
  return best && bd < 6 ? best : null;
};
document.addEventListener('pointerdown', e => { navDown = (e.isPrimary !== false && (e.button || 0) === 0) ? { x: e.clientX, y: e.clientY, t: Date.now(), id: e.pointerId } : null; }, { capture: true, passive: true });
document.addEventListener('pointercancel', () => { navDown = null; }, { capture: true, passive: true });
document.addEventListener('pointerup', e => {
  const d = navDown; navDown = null;
  if (!d || d.id !== e.pointerId || Date.now() - d.t > 700 || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 12) return;
  const tab = navTabAt(d.x, d.y); if (!tab) return;
  NAV_AT = Date.now(); go(tab.dataset.view);
}, { capture: true, passive: true });
document.querySelectorAll('.cr-tab').forEach(b => b.addEventListener('click', ev => { ev.stopImmediatePropagation(); if (navOverlayOpen() || Date.now() - NAV_AT < 800) return; go(b.dataset.view); }, true));
// ================= SPEED BUMPS (v0.9.15.0, migration T) =================
// Olly 4 Dec: drivers with "Avoid speed bumps" ON can report a bump with ONE tap while cruising; it is saved to the map database (bump_spots),
// shown as a pin to everyone with the option on, and the router dodges confirmed bumps. Server rules (3 people confirm, rate limits, undo) live in SQL.
// v0.9.42.0: the state line moved above draw() - the first draw reaches bumpFetch before this section ran and read BUMP_PTS undefined (startup throw since v0.9.15.0).
var BUMP_TRAIL = [], BUMP_ON = false, BUMP_LAST = 0, BUMP_UNDO_ID = null, bumpToastT = 0, bumpFetchT = 0, bumpKey = "", BUMP_PTS = { type: "FeatureCollection", features: [] };
draw();
function bumpOn() { const P = typeof getRoutePrefs === "function" ? getRoutePrefs() : {}; return !!(P && P.avoid_bumps && typeof SESSION !== "undefined" && SESSION); }
function bumpTrail(lat, lon, h) { BUMP_TRAIL.push({ t: Date.now(), lat, lon, h: h == null ? null : h }); while (BUMP_TRAIL.length > 40 || (BUMP_TRAIL.length > 1 && Date.now() - BUMP_TRAIL[0].t > 20000)) BUMP_TRAIL.shift(); }
// the bump is behind you by the time you tap: use where the car was two seconds ago
function bumpPosNow() {
  const n = BUMP_TRAIL.length; if (!n || Date.now() - BUMP_TRAIL[n - 1].t > 20000) return null;
  const cut = Date.now() - 2000; let pick = BUMP_TRAIL[0];
  for (const e of BUMP_TRAIL) if (e.t <= cut) pick = e;
  return pick;
}
function bumpSync() {
  const b = document.getElementById("bumpbtn"); if (!b) return;
  const show = bumpOn() && CRUISE.active && !!lastPos;
  if (b.hidden === show) b.hidden = !show;
  if (!show) { const t = document.getElementById("bumptoast"); if (t && !t.hidden) t.hidden = true; }
  if (bumpOn() !== BUMP_ON) { BUMP_ON = bumpOn(); bumpFetch(true); }
}
setInterval(bumpSync, 2000);
async function bumpReport() {
  if (!bumpOn()) return;
  if (Date.now() - BUMP_LAST < 10000) { say("One at a time, give it a few seconds."); return; }
  const p = bumpPosNow(); if (!p) { say("Waiting for a GPS fix."); return; }
  BUMP_LAST = Date.now(); try { navigator.vibrate && navigator.vibrate(18); } catch (e) {}
  try {
    const r = await rpc("report_bump", { p_lat: +p.lat.toFixed(6), p_lon: +p.lon.toFixed(6), p_heading: p.h == null ? null : Math.round(p.h) });
    BUMP_UNDO_ID = r && r.spot_id != null ? r.spot_id : null;
    const t = document.getElementById("bumptoast"); if (t) { t.firstElementChild.textContent = r && r.status === "confirmed" ? "Bump added" : "Bump reported"; t.hidden = false; clearTimeout(bumpToastT); bumpToastT = setTimeout(() => { t.hidden = true; BUMP_UNDO_ID = null; }, 6000); }
    bumpFetch(true);
  } catch (e) {
    BUMP_LAST = 0; const m = String(e && e.message || "");
    say(/too_fast/.test(m) ? "One at a time, give it a few seconds." : /daily_limit/.test(m) ? "Daily bump limit reached." : /too_far/.test(m) ? "Can't place that bump from here." : /bumps_off/.test(m) ? "Turn on Avoid speed bumps first." : "Couldn't save that bump. Try again.");
  }
}
async function bumpUndo() {
  const id = BUMP_UNDO_ID, t = document.getElementById("bumptoast"); if (t) t.hidden = true; clearTimeout(bumpToastT);
  if (id == null) return; BUMP_UNDO_ID = null;
  try { await rpc("undo_bump_report", { p_spot_id: id }); BUMP_LAST = 0; bumpFetch(true); } catch (e) { say("Couldn't undo that."); }
}
// pins: one GeoJSON layer (thousands of OSM bumps, never DOM markers). Only drawn for people with the option on, at street zoom.
function bumpDraw() {
  try {
    if (!map.isStyleLoaded()) return;
    if (!map.getSource("bumps")) map.addSource("bumps", { type: "geojson", data: BUMP_PTS }); else if (map.__bpd !== BUMP_PTS) map.getSource("bumps").setData(BUMP_PTS);
    map.__bpd = BUMP_PTS;
    if (!map.getLayer("bumps-pts")) map.addLayer({ id: "bumps-pts", type: "circle", source: "bumps", minzoom: 13, paint: { "circle-radius": ["interpolate", ["linear"], ["zoom"], 13, 3, 17, 6], "circle-color": "#45c8ff", "circle-stroke-color": "#07090b", "circle-stroke-width": 1.5, "circle-opacity": 0.95 } });
  } catch (e) {}
}
async function bumpFetch(now) {
  clearTimeout(bumpFetchT);
  const run = async () => {
    if (!bumpOn()) { if (BUMP_PTS.features.length) { BUMP_PTS = { type: "FeatureCollection", features: [] }; bumpKey = ""; bumpDraw(); } return; }
    if (map.getZoom() < 13) return;
    const b = map.getBounds(), q = [b.getWest(), b.getSouth(), b.getEast(), b.getNorth()].map(v => +v.toFixed(3)), key = q.join(",");
    if (key === bumpKey && !now) return;
    try {
      const r = await rpc("bumps_in_bbox", { p_west: q[0] - 0.003, p_south: q[1] - 0.003, p_east: q[2] + 0.003, p_north: q[3] + 0.003 });
      bumpKey = key; BUMP_PTS = { type: "FeatureCollection", features: (r || []).map(x => ({ type: "Feature", geometry: { type: "Point", coordinates: [x.lon, x.lat] }, properties: { id: x.id } })) }; bumpDraw();
    } catch (e) {}
  };
  if (now === true) return run();
  bumpFetchT = setTimeout(run, 600);
}
map.on("moveend", () => bumpFetch());
map.on("styledata", bumpDraw);
// routing: the fastest route first, then ask the server which confirmed bumps sit within 25 m of it. Each one becomes a small no-go-ish area in the next request
// (a 0.05 priority, so a bump is still crossed when there is no other way). Up to three re-routes, and a detour that costs more than 35% + 2 min is not worth it.
async function bumpsNear(coords) {
  const step = Math.max(1, Math.ceil(coords.length / 1400)), line = [];
  for (let i = 0; i < coords.length; i += step) line.push([+coords[i][0].toFixed(6), +coords[i][1].toFixed(6)]);
  const last = coords[coords.length - 1]; if (coords.length % step !== 1 || line.length < 2) line.push([+last[0].toFixed(6), +last[1].toFixed(6)]);
  const r = await rpc("bumps_near_route", { p_line: line });
  return Array.isArray(r) ? r : [];
}
function ghBumpModel(base, bumps) {
  const feats = bumps.map(b => {
    const r = 14, dl = r / 111320, dn = r / (111320 * Math.cos(b.lat * Math.PI / 180)), ring = [];
    for (let a = 0; a < 8; a++) ring.push([b.lon + dn * Math.cos(a * Math.PI / 4), b.lat + dl * Math.sin(a * Math.PI / 4)]);
    ring.push(ring[0]);
    return { type: "Feature", id: "b" + b.id, geometry: { type: "Polygon", coordinates: [ring] }, properties: {} };
  });
  return { priority: ((base && base.priority) || []).concat([{ if: bumps.map(b => "in_b" + b.id).join(" || "), multiply_by: "0.05" }]), areas: { type: "FeatureCollection", features: feats } };
}
async function bumpAvoid(first, base, go) {
  const cap = first.duration * 1.35 + 120;
  let cur = first, best = first, bestN = null, areas = [];
  for (let i = 0; i < 4; i++) {
    const near = await bumpsNear(cur.geometry.coordinates);
    if (cur === first || cur.duration <= cap) { if (bestN === null || near.length < bestN || (near.length === bestN && cur.duration < best.duration)) { best = cur; bestN = near.length; } }
    if (!near.length || i === 3) break;
    const have = new Set(areas.map(a => a.id)), fresh = near.filter(b => !have.has(b.id)); if (!fresh.length) break;
    areas = areas.concat(fresh); if (areas.length > 150) break;
    const nx = await go(ghBumpModel(base, areas)); if (!nx) break; cur = nx;
  }
  if (bestN > 0) ROUTE_NOTE = bestN + " known speed bump" + (bestN > 1 ? "s" : "") + " on this route, no clean way around.";
  return best;
}
// mock backend (?mock=1): a few bumps near the default spot, same rules in miniature
const MOCK_BUMPS = [{ id: 1, lat: -27.6805, lon: 153.0405, status: "confirmed", source: "osm", confirm_count: 1, deny_count: 0, first_seen: new Date().toISOString(), locked: true }, { id: 2, lat: -27.6830, lon: 153.0420, status: "pending", source: "user", confirm_count: 1, deny_count: 0, first_seen: new Date().toISOString(), locked: false }];
window.MOCK_BUMPS = MOCK_BUMPS;
function mockBumps(n, b) {
  const ok = v => Promise.resolve(v), no = m => Promise.reject(new Error(m)), M = MOCK_BUMPS;
  const d = (a, c, e, f) => Math.hypot((a - e) * 111320, (c - f) * 111320 * Math.cos(a * Math.PI / 180));
  if (n === "report_bump") {
    if (!MOCK_RPREFS.avoid_bumps) return no("bumps_off");
    if (window.__bumpfail) return no(window.__bumpfail);
    let s = M.find(x => d(x.lat, x.lon, b.p_lat, b.p_lon) < 25);
    if (s) { s.confirm_count++; if (!s.locked && s.confirm_count >= 3) s.status = "confirmed"; } else { s = { id: M.length + 1, lat: b.p_lat, lon: b.p_lon, status: "pending", source: "user", confirm_count: 1, deny_count: 0, first_seen: new Date().toISOString(), locked: false, mine: true }; M.push(s); }
    window.__lastBump = { lat: b.p_lat, lon: b.p_lon, h: b.p_heading };
    return ok({ spot_id: s.id, status: s.status, confirms: s.confirm_count });
  }
  if (n === "undo_bump_report") { const i = M.findIndex(x => x.id === b.p_spot_id && x.mine); if (i >= 0) M.splice(i, 1); return ok({ undone: i >= 0 }); }
  if (n === "bumps_in_bbox") return ok(M.filter(x => x.status === "confirmed" && x.lon >= b.p_west && x.lon <= b.p_east && x.lat >= b.p_south && x.lat <= b.p_north).map(x => ({ id: x.id, lat: x.lat, lon: x.lon, source: x.source })));
  if (n === "bumps_near_route") { window.__nearCalls = (window.__nearCalls || 0) + 1; return ok(M.filter(x => x.status === "confirmed" && b.p_line.some(q => d(x.lat, x.lon, q[1], q[0]) < 25)).map(x => ({ id: x.id, lat: x.lat, lon: x.lon }))); }
  if (n === "admin_bump_counts") return ok({ pending: M.filter(x => x.status === "pending").length, confirmed: M.filter(x => x.status === "confirmed").length, rejected: M.filter(x => x.status === "rejected").length, osm: M.filter(x => x.source === "osm").length, votes_24h: 3 });
  if (n === "admin_bumps") return ok(M.filter(x => b.p_status === "all" || x.status === b.p_status).map(x => Object.assign({}, x)));
  if (n === "admin_bump_set") { const x = M.find(y => y.id === b.p_id); if (x) { x.status = b.p_status; x.locked = true; } return ok(null); }
  if (n === "admin_bump_delete") { const i = M.findIndex(y => y.id === b.p_id); if (i >= 0) M.splice(i, 1); return ok(null); }
  return null;
}

// ================= MAP THEME: "Navy Slate" (Olly picked mock-up B, 9:20pm) =================
// OpenFreeMap dark base, recoloured at runtime. White street names with a dark halo (bigger on main roads), muted green parks,
// blue water, soft grey side streets, one pale main-road colour. Footpaths, rail dashes, one-way arrows and building fills are hidden.
// Re-applies on every style load (guarded by the mk_park layer). Attribution control is left untouched.
const THEMES = {
  dark:  { bld: '#18253a', bldl: '#2b4163', hn: '#c4d4e6', bg: '#0e1623', water: '#133f66', park: '#193D32', land: '#121c2b', minor: '#2f3a4b', major: '#7a8da6', casing: '#0a111c', halo: '#0a111c', text: '#ffffff' },
  light: { bld: '#d6dee8', bldl: '#9aa9bc', hn: '#3a4c61', bg: '#eef2f6', water: '#a8d2ef', park: '#cde8c6', land: '#f3f5f7', minor: '#ffffff', major: '#fbfcfd', casing: '#b3bfcc', halo: '#ffffff', text: '#1b2733' }
};
// v0.9.14.0: one shared theme switch. Theme lives on <html data-theme>, persisted in localStorage 'cruise-theme' (dark is the default).
function curTheme() { return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; }
function applyTheme(m) {
  try {
    const key = curTheme();
    if (!m.getSource('openmaptiles') || !m.getLayer('highway_minor')) return;
    if (m.__ap === key && m.getLayer('mk_park')) { if (m === map) syncDriveMapStyle(); return; }
    m.__ap = key;
    const v = THEMES[key], P = (i, p, x) => { try { m.setPaintProperty(i, p, x); } catch (e) {} }, L = (i, p, x) => { try { m.setLayoutProperty(i, p, x); } catch (e) {} };
    P('background', 'background-color', v.bg); P('water', 'fill-color', v.water); P('waterway', 'line-color', v.water);
    P('landuse_residential', 'fill-color', v.land); P('building', 'fill-color', v.bld); P('building', 'fill-outline-color', v.bldl); P('building', 'fill-opacity', ['interpolate', ['linear'], ['zoom'], 15, 0, 16.3, 1]);   // v0.9.38.0: footprints back on at street level
    ['highway_path', 'railway_transit', 'railway_transit_dashline', 'railway_minor', 'railway_minor_dashline', 'railway', 'railway_dashline', 'road_oneway', 'road_oneway_opposite'].forEach(i => L(i, 'visibility', 'none'));
    P('highway_minor', 'line-color', v.minor); P('highway_minor', 'line-opacity', 1);
    ['highway_major_casing', 'highway_motorway_casing'].forEach(i => P(i, 'line-color', v.casing));
    ['highway_major_inner', 'highway_major_subtle', 'highway_motorway_inner', 'highway_motorway_subtle'].forEach(i => P(i, 'line-color', v.major));
    ['highway_name_other', 'highway_name_motorway'].forEach((i, n) => {
      P(i, 'text-color', v.text); P(i, 'text-halo-color', v.halo); P(i, 'text-halo-width', 2.2); P(i, 'text-halo-blur', 0.3);
      L(i, 'text-size', n ? ['interpolate', ['linear'], ['zoom'], 12, 12, 17, 17] : ['interpolate', ['linear'], ['zoom'], 12, 11, 17, 15]);
      L(i, 'text-transform', 'none');
    });
    ['water_name', 'place_suburb', 'place_other', 'place_village', 'place_town', 'place_city'].forEach(i => { P(i, 'text-color', v.text); P(i, 'text-halo-color', v.halo); P(i, 'text-halo-width', 2); });
    const park = { 'fill-color': v.park, 'fill-opacity': 1 };
    if (m.getLayer('mk_park')) {   // re-theme: the added layers exist already, only recolour
      ['mk_park', 'mk_grass', 'mk_gpark'].forEach(i => P(i, 'fill-color', v.park)); P('mk_water', 'fill-color', v.water);
      P('mk_hn', 'text-color', v.hn); P('mk_hn', 'text-halo-color', v.halo);
      P('mk_wood', 'fill-pattern', 'mk-trees-' + key); P('mk_minor_case', 'line-color', v.casing);
      if (m === map) syncDriveMapStyle();
      return;
    }
    m.addLayer({ id: 'mk_park', type: 'fill', source: 'openmaptiles', 'source-layer': 'park', paint: park }, 'highway_path');
    m.addLayer({ id: 'mk_grass', type: 'fill', source: 'openmaptiles', 'source-layer': 'landcover', filter: ['in', 'class', 'grass', 'wood'], paint: park }, 'highway_path');
    m.addLayer({ id: 'mk_gpark', type: 'fill', source: 'openmaptiles', 'source-layer': 'landuse', filter: ['in', 'class', 'park', 'cemetery', 'pitch', 'recreation_ground', 'playground', 'garden'], paint: park }, 'highway_path');
    // v0.9.1 ROOT FIX (Moreton Bay painted green): park/landcover polygons include sea, so water is drawn again on top of them.
    const wl = m.getStyle().layers.find(l => l.id === 'water');
    m.addLayer({ id: 'mk_water', type: 'fill', source: 'openmaptiles', 'source-layer': 'water', filter: wl && wl.filter, paint: { 'fill-color': v.water, 'fill-opacity': 1 } }, 'highway_path');

    // v0.9.38.0: tree texture. A small canopy pattern drawn once per theme (own drawing, no image files) over the 'wood' polygons.
    const treeImg = k => { const S = 96, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d');
      let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      const pal = k === 'dark' ? [['#173f29', '#1a452d', '#1e4d33'], ['#18432b', '#1c4930', '#215338']] : [['#bcdcb4', '#c5e3be', '#d0e9c9'], ['#c0dfb8', '#c9e5c2', '#d4ebcd']];
      for (let n = 0; n < 26; n++) { const cx = rnd() * S, cy = rnd() * S, r = 4 + rnd() * 4.5, q = pal[n % 2];
        [[cx, cy], [cx - S, cy], [cx + S, cy], [cx, cy - S], [cx, cy + S]].forEach(pt => { x.fillStyle = q[0]; x.beginPath(); x.arc(pt[0] + 1.5, pt[1] + 2, r, 0, 7); x.fill(); x.fillStyle = q[1]; x.beginPath(); x.arc(pt[0], pt[1], r, 0, 7); x.fill(); x.fillStyle = q[2]; x.beginPath(); x.arc(pt[0] - r * .25, pt[1] - r * .3, r * .5, 0, 7); x.fill(); }); }
      return x.getImageData(0, 0, S, S); };
    ['dark', 'light'].forEach(k => { if (!m.hasImage('mk-trees-' + k)) m.addImage('mk-trees-' + k, treeImg(k), { pixelRatio: 4 }); });
    m.addLayer({ id: 'mk_wood', type: 'fill', source: 'openmaptiles', 'source-layer': 'landcover', filter: ['==', ['get', 'class'], 'wood'], minzoom: 13.5,
      paint: { 'fill-pattern': 'mk-trees-' + key, 'fill-opacity': ['interpolate', ['linear'], ['zoom'], 13.5, 0, 15, 0.6] } }, 'highway_path');
    const hm = m.getStyle().layers.find(l => l.id === 'highway_minor');
    if (hm) m.addLayer({ id: 'mk_minor_case', type: 'line', source: 'openmaptiles', 'source-layer': 'transportation', filter: hm.filter, layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: { 'line-color': v.casing, 'line-opacity': ['interpolate', ['linear'], ['zoom'], 14.5, 0, 16, 0.9], 'line-width': ['interpolate', ['exponential', 1.55], ['zoom'], 13, 2.6, 20, 26] } }, 'highway_minor');
    // v0.9.19.0: house numbers (OpenStreetMap addr:housenumber, the 'housenumber' layer already in the tiles) on all three maps, street level only
    m.addLayer({ id: 'mk_hn', type: 'symbol', source: 'openmaptiles', 'source-layer': 'housenumber', minzoom: 16.5,
      layout: { 'text-field': ['get', 'housenumber'], 'text-font': ['Noto Sans Regular'], 'text-size': ['interpolate', ['linear'], ['zoom'], 16.5, 10, 19, 16], 'text-padding': 2, 'text-max-width': 4 },
      paint: { 'text-color': v.hn, 'text-halo-color': v.halo, 'text-halo-width': 1.6, 'text-opacity': ['interpolate', ['linear'], ['zoom'], 16.5, 0, 17.2, 1] } });
    if (m === map) { prepareDriveStyle(m); syncDriveMapStyle(); }
  } catch (e) {}
}
function setTheme(t, persist) {
  t = t === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', t);
  if (persist !== false) { try { localStorage.setItem('cruise-theme', t); } catch (e) {} }
  const mc = document.querySelector('meta[name=theme-color]'); if (mc) mc.setAttribute('content', t === 'light' ? '#f2f6fa' : '#07090b');
  [typeof map !== 'undefined' && map, typeof evmap !== 'undefined' && evmap, typeof discmap !== 'undefined' && discmap].forEach(m => { if (m) applyTheme(m); });
}
// Drive-specific paint/layout over the shared OpenFreeMap data, exclusively on Mini Map.
const DRIVE_STREET = {
  // Four clearly different road tiers: residential, arterial, primary, motorway.
  dark: { local:'#46566e', arterial:'#6d87a6', primary:'#93b3d6', motorway:'#cfe2f4', casing:'#0d1626', suburb:'#f3f8ff', landmark:'#94dfef', halo:'#101921' },
  light: { local:'#c9d4e1', arterial:'#7b93ae', primary:'#5c7ea3', motorway:'#2f5c85', casing:'#b3bfcc', suburb:'#1c3147', landmark:'#174f65', halo:'#f8fbfe' }
};
// Street labels sit slightly smaller while following, so the road network reads before the text.
const DRIVE_NAME_SCALE = 0.88;
function scaleTextSize(expr, k) {
  if (typeof expr === 'number') return Math.round(expr * k * 10) / 10;
  if (Array.isArray(expr) && (expr[0] === 'interpolate' || expr[0] === 'step')) {
    const out = expr.slice(), start = expr[0] === 'interpolate' ? 3 : 2;
    for (let i = start; i < out.length; i += 2) if (typeof out[i] === 'number') out[i] = Math.round(out[i] * k * 10) / 10;
    return out;
  }
  return expr;
}
const DRIVE_ROAD_SIZES = {
  highway_minor: [0.6, 1.2, 3.2], mk_minor_case: [0.7, 1.35, 3.4],
  highway_major_casing: [2.0, 4.0, 8.6], highway_major_inner: [1.4, 3.0, 6.6],
  highway_major_subtle: [1.4, 3.0, 6.6],
  highway_motorway_casing: [3.0, 5.8, 11.5], highway_motorway_inner: [2.1, 4.2, 8.6],
  highway_motorway_subtle: [2.1, 4.2, 8.6]
};
const DRIVE_SUBURBS = 'cru-drive-suburbs', DRIVE_LANDMARKS = 'cru-drive-landmarks';
function addDriveLabels(m) {
  const base = m.getLayer('place_suburb');
  if (!base || m.getLayer(DRIVE_SUBURBS)) return;
  const fonts = m.getLayoutProperty('place_suburb', 'text-font') || ['Noto Sans Regular'];
  const name = ['coalesce', ['get','name:en'], ['get','name_en'], ['get','name']];
  m.addLayer({ id:DRIVE_SUBURBS, type:'symbol', source:'openmaptiles', 'source-layer':'place', minzoom:12.5,
    filter:['all', ['has','name'], ['==',['get','class'],'suburb']],
    layout:{ visibility:'none', 'text-font':fonts, 'text-field':name, 'text-size':['interpolate',['linear'],['zoom'],12.5,11,16,14], 'text-max-width':13, 'text-padding':6, 'text-letter-spacing':0.075, 'text-transform':'uppercase' },
    paint:{ 'text-color':'#f3f8ff', 'text-halo-color':'#101921', 'text-halo-width':2 } });
  const prominent = ['stadium','airport','aerodrome','museum','university','monument','zoo','aquarium','theatre','town_hall','castle','observation_tower','convention_centre'];
  m.addLayer({ id:DRIVE_LANDMARKS, type:'symbol', source:'openmaptiles', 'source-layer':'poi', minzoom:14.2,
    filter:['all', ['has','name'], ['<=',['coalesce',['get','rank'],99],6], ['any',
      ['in',['get','class'],['literal',prominent]], ['in',['get','subclass'],['literal',prominent]], ['==',['get','subclass'],'hospital']]],
    layout:{ visibility:'none', 'text-font':fonts, 'text-field':name, 'text-size':['interpolate',['linear'],['zoom'],13.4,10.5,16,13], 'text-max-width':15, 'text-padding':6 },
    paint:{ 'text-color':'#94dfef', 'text-halo-color':'#101921', 'text-halo-width':1.8 } });
}
function prepareDriveStyle(m) {
  if (m !== map) return;
  m._driveInk = '';
  m._driveRoadWidths = Object.fromEntries(Object.keys(DRIVE_ROAD_SIZES).filter(id=>m.getLayer(id)).map(id=>[id,m.getPaintProperty(id,'line-width')]));
  m._driveRoadNames = m.getFilter('highway_name_other');
  m._driveNameSizes = ['highway_name_other','highway_name_motorway'].filter(id => m.getLayer(id)).map(id => [id, m.getLayoutProperty(id,'text-size')]);
  addDriveLabels(m);
}
function syncDriveMapStyle() {
  const m = map;
  if (!m.getLayer('mk_hn') || !m._driveRoadWidths) return;
  const on = drivingFollow(), theme = curTheme(), stamp = theme + on;
  // Label size is kept in step even when a theme re-apply has just rewritten it.
  for (const [id, size] of (m._driveNameSizes || [])) {
    if (!m.getLayer(id) || size === undefined) continue;
    const want = on ? ['interpolate', ['linear'], ['zoom'], 12, id === 'highway_name_motorway' ? 10.5 : 9.7, 17, id === 'highway_name_motorway' ? 15 : 13.2] : size;
    if (JSON.stringify(m.getLayoutProperty(id, 'text-size')) !== JSON.stringify(want)) m.setLayoutProperty(id, 'text-size', want);
  }
  if (m._driveInk === stamp) return;
  m._driveInk = stamp;
  const t = DRIVE_STREET[theme], v = THEMES[theme];
  const paint = (id,prop,value)=>{ if (m.getLayer(id)) m.setPaintProperty(id,prop,value); };
  const show = (id,visible)=>{ if (m.getLayer(id)) { const x = visible ? 'visible' : 'none'; if (m.getLayoutProperty(id,'visibility') !== x) m.setLayoutProperty(id,'visibility',x); } };
  for (const [id, widths] of Object.entries(DRIVE_ROAD_SIZES)) {
    if (!m.getLayer(id)) continue;
    const base = m._driveRoadWidths[id];
    if (base !== undefined) paint(id,'line-width',on ? ['interpolate',['linear'],['zoom'],12,widths[0],15,widths[1],18,widths[2]] : base);
    const local = id === 'highway_minor', casing = id.includes('cas'), motorway = id.includes('motorway');
    const ink = casing ? t.casing : local ? t.local : motorway ? t.motorway : ['match',['get','class'],['primary','trunk'],t.primary,t.arterial];
    paint(id,'line-color',on ? ink : casing ? v.casing : local ? v.minor : v.major);
  }
  if (m._driveRoadNames && m.getLayer('highway_name_other')) m.setFilter('highway_name_other',on ? ['all',m._driveRoadNames,['in',['get','class'],['literal',['trunk','primary','secondary','tertiary','minor']]]] : m._driveRoadNames);
  show('building', !on); show('mk_hn', !on);
  show(DRIVE_SUBURBS, on); show(DRIVE_LANDMARKS, on);
  paint(DRIVE_SUBURBS,'text-color',t.suburb); paint(DRIVE_LANDMARKS,'text-color',t.landmark);
  paint(DRIVE_SUBURBS,'text-halo-color',t.halo); paint(DRIVE_LANDMARKS,'text-halo-color',t.halo);
  syncSuburbLabels();
}
map.on('styledata', () => applyTheme(map));
if (map.isStyleLoaded()) applyTheme(map);


// v0.9.26.4 border lights (Olly 3:25, phone video): v0.9.26.3 built each tail from stacked dash segments, and on a real
// phone they read as short bright bars chasing each other with visible cut-offs before the next light. Root fix, not a patch:
// the whole border is now ONE smooth continuous gradient - two bright peaks exactly opposite each other, travelling clockwise,
// one lap 7s, and the dimmest stretch (floor 0.34) still visibly connects the two peaks, through the corners and while the card
// content slides. Built as a single conic-gradient ring element per layer (sharp 3px ring + soft blurred halo) masked to the
// border band: no segments, no steps, no tail ends. Peaks sit antipodal from the card centre, which on a rectangle is exactly
// half a lap apart. One shared rAF clock sets one CSS angle per card (window.__lapHold freezes it for tests). Reduced motion
// parks the peaks opposite each other. Thin stationary border, colours (gold/ice-blue/purple) and which cards animate unchanged.
(function () {
  const D = 7000, RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SEL = '.cr-feature-gold, .cr-tiercard, .cr-challenge[data-special]';
  const tint = c => c.classList.contains('cr-feature-gold') ? '232,181,58' : c.classList.contains('cr-tiercard') ? '69,200,255' : '168,85,247';
  const FLOOR = 0.16;   // dimmest the border ever gets: the two peaks always stay visibly connected
  const NS = 'http://www.w3.org/2000/svg', N = 96;
  // The gradient is laid out along the real border PERIMETER, not around the card centre (a plain conic on a wide card squeezes the
  // top and bottom edges into a few degrees, which made short bright bars). Stop angles come from sampling the true rounded-rect
  // path once per size; each frame only recolours the stops from perimeter distance to the nearest of the two peaks.
  function layout(card, lap) {
    const w = card.clientWidth, h = card.clientHeight; if (!w || !h) return false;
    const key = w + 'x' + h; if (lap._k === key) return true; lap._k = key;
    const r = parseFloat(getComputedStyle(card).borderTopLeftRadius) || 18, R = Math.max(1, r - 1.75), x0 = 1.75, y0 = 1.75, x1 = w - 1.75, y1 = h - 1.75;
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', 'M' + w / 2 + ' ' + y0 + 'H' + (x1 - R) + 'A' + R + ' ' + R + ' 0 0 1 ' + x1 + ' ' + (y0 + R) + 'V' + (y1 - R) + 'A' + R + ' ' + R + ' 0 0 1 ' + (x1 - R) + ' ' + y1 + 'H' + (x0 + R) + 'A' + R + ' ' + R + ' 0 0 1 ' + x0 + ' ' + (y1 - R) + 'V' + (y0 + R) + 'A' + R + ' ' + R + ' 0 0 1 ' + (x0 + R) + ' ' + y0 + 'H' + w / 2);
    const P = p.getTotalLength(), ang = [], S = [];
    for (let i = 0; i < N; i++) {
      const s = P * i / N, pt = p.getPointAtLength(s);
      let a = Math.atan2(pt.x - w / 2, -(pt.y - h / 2)) * 180 / Math.PI; if (a < 0) a += 360;
      if (i === 0) a = 0; if (ang.length && a < ang[ang.length - 1]) a = ang[ang.length - 1];
      ang.push(a); S.push(s);
    }
    lap._P = P; lap._ang = ang; lap._S = S; return true;
  }
  function paint(lap, u) {
    const P = lap._P, ang = lap._ang, S = lap._S, rgb = lap._rgb, pk = u * P, out = [];
    for (let i = 0; i < N; i++) {
      let d = Math.abs(((S[i] - pk) % (P / 2) + P / 2) % (P / 2)); d = Math.min(d, P / 2 - d);   // distance to nearest peak, 0..P/4
      const a = FLOOR + (1 - FLOOR) * Math.pow(Math.cos(d / (P / 4) * Math.PI / 2), 5);
      out.push('rgba(' + rgb + ',' + a.toFixed(3) + ') ' + ang[i].toFixed(2) + 'deg');
    }
    out.push(out[0].replace(/ [0-9.]+deg$/, ' 360deg'));
    lap.style.setProperty('--crgrad', 'conic-gradient(from 0deg at 50% 50%,' + out.join(',') + ')');
  }
  const st = document.createElement('style');
  st.textContent = '.cr-lap{border-radius:inherit}'
    + '.cr-lap>div{position:absolute;inset:0;border-radius:inherit;pointer-events:none}'
    + '.cr-lap .cr-b{border:1.2px solid rgba(var(--crgb),.22);box-sizing:border-box}'
    + '.cr-lap .cr-r,.cr-lap .cr-h{background:var(--crgrad);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:exclude;padding:3px}'
    + '.cr-lap .cr-h{padding:8px;filter:blur(3.5px);opacity:.5}'
    + '#view-home :is(.cr-tiercard,.cr-challenge) .cr-lap .cr-r{background:rgba(var(--crgb),.95)!important}#view-home :is(.cr-tiercard,.cr-challenge) .cr-lap .cr-h{background:rgba(var(--crgb),.8)!important;opacity:.7}#view-home :is(.cr-tiercard,.cr-challenge) .cr-lap .cr-b{border-color:rgba(var(--crgb),.5)}'
    // v0.9.45.1 (Olly 12 Dec, screenshot): the card's own static border sat under the glow ring in a different shade,
    // reading as two borders. Once the lap exists, the ring + same-colour under-border carry the edge, so the card's own border goes transparent.
    + '.cr-feature-gold:has(>.cr-lap),.cr-tiercard:has(>.cr-lap),.cr-challenge[data-special]:has(>.cr-lap){border-color:transparent}.cr-lap .cr-h{display:none}.cr-lap{filter:drop-shadow(0 0 4px rgba(var(--crgb),.45))}.cr-lap .cr-b{border:0}';
  document.head.appendChild(st);
  const live = new Set(), cardOf = new WeakMap();
  let U = 0;
  function build(card) {
    if (card.classList.contains('cr-challenge-sk')) return;
    let lap = card.querySelector(':scope > .cr-lap');
    if (!lap) {
      const rgb = tint(card); lap = document.createElement('div');
      lap.className = 'cr-lap'; lap.setAttribute('aria-hidden', 'true'); lap._rgb = rgb; lap._card = card;
      lap.style.cssText = '--crgb:' + rgb;
      lap.innerHTML = '<div class="cr-b"></div><div class="cr-h"></div><div class="cr-r"></div>';
      card.appendChild(lap); live.add(lap);
    }
    if (layout(card, lap)) paint(lap, U);
  }
  const t0 = performance.now();
  function tick(now) {
    U = window.__lapHold != null ? window.__lapHold : ((now - t0) % D) / D;
    live.forEach(lap => { if (!lap.isConnected) { live.delete(lap); return; } if (lap._ang && !(lap._card.closest('#view-home') && !lap._card.classList.contains('cr-feature-gold'))) paint(lap, U); });   // v0.9.26.14: Home tier and challenge cards hold a solid glow, no travelling light; the featured meet keeps its light
    requestAnimationFrame(tick);
  }
  if (RM) setTimeout(() => live.forEach(l => l._ang && paint(l, 0)), 800); else requestAnimationFrame(tick);
  const ro = window.ResizeObserver ? new ResizeObserver(es => es.forEach(e => build(e.target))) : null;
  const seen = new WeakSet();
  const sync = () => document.querySelectorAll(SEL).forEach(c => { if (ro && !seen.has(c)) { seen.add(c); ro.observe(c); } build(c); });
  new MutationObserver(sync).observe(document.body, { childList: true, subtree: true }); sync();
})();

const I18N_RAW = "Loading|加载中|Cargando\nStill opening Cruise. Check your connection if this keeps happening.|仍在打开 Cruise。如果一直这样，请检查网络连接。|Cruise todavía se está abriendo. Revisa tu conexión si el problema continúa.\nReload Cruise|重新加载 Cruise|Recargar Cruise\nLoading photos…|正在加载照片…|Cargando fotos…\nPhotos unavailable.|暂时无法加载照片。|Fotos no disponibles.\nLoading recent XP…|正在加载近期经验…|Cargando XP reciente…\nRecent XP unavailable.|暂时无法加载近期经验。|XP reciente no disponible.\nLoading leaderboards…|正在加载排行榜…|Cargando clasificaciones…\nLeaderboards unavailable.|暂时无法加载排行榜。|Clasificaciones no disponibles.\nXP earned|已获得经验值|XP ganada\nChallenge complete|挑战完成|Desafío completado\nAchievement unlocked|成就已解锁|Logro desbloqueado\nLevel progress|等级进度|Progreso del nivel\nXP awards|笔经验值奖励|premios de XP\nNo upcoming meets listed yet|暂无已发布的近期聚会|Aún no hay encuentros próximos publicados\nFeatured meets unavailable|暂时无法加载精选聚会|Encuentros destacados no disponibles\nLoading featured meets|正在加载精选聚会|Cargando encuentros destacados\nExplore photo spots|探索拍照地点|Explorar lugares para fotos\nView host plans|查看主持方案|Ver planes para anfitriones\nHost access enabled|主持权限已开启|Acceso de anfitrión habilitado\nNo active streak|暂无连续记录|Sin racha activa\nProgress unavailable. Try again.|无法加载进度，请重试。|Progreso no disponible. Inténtalo de nuevo.\nLoading progress…|正在加载进度…|Cargando el progreso…\nLoading your account…|正在加载你的账号…|Cargando tu cuenta…\nCruises|巡游|Rodadas\nYear|年份|Año\nColour|颜色|Color\nPlate|车牌|Matrícula\nOwner|车主|Propietario\nNo photos yet.|暂无照片。|Aún no hay fotos.\nToday|今天|Hoy\nYour overview • meets, challenges and what's nearby.|你的概览 • 聚会、挑战和附近内容。|Tu resumen • encuentros, desafíos y lo que hay cerca.\nView details|查看详情|Ver detalles\nTomorrow|明天|Mañana\nCompleted|已完成|Completado\n${n} / month|${n} / 月|${n} / mes\n${n}/month|${n}/月|${n}/mes\n+{n} XP|+{n} 经验|+{n} XP\n+{n} XP for joining|加入奖励 +{n} 经验|+{n} XP por unirte\n+{n} going|+{n} 人参加|+{n} asistirán\n. Your location is only shared while you are cruising and is deleted when you stop.|。你的位置仅在巡游时共享,停止后会被删除。|. Tu ubicación solo se comparte mientras ruedas y se borra al parar.\nA fuel voucher paid for by a partner. Demo value only.|由合作伙伴出资的燃油券。仅为演示价值。|Un vale de combustible pagado por un socio. Solo valor de demostración.\nA secret. Keep cruising.|这是个秘密。继续巡游吧。|Un secreto. Sigue rodando.\nAbout|关于|Acerca de\nAbout · Map Data & Licences|关于 · 地图数据与许可|Acerca de · Datos del mapa y licencias\nAccept|接受|Aceptar\nAccepted|已接受|Aceptado\nAccount|账户|Cuenta\nAccumulate {n} group cruising kilometres|累计 {n} 公里群体巡游里程|Acumula {n} kilómetros de rodadas en grupo\nAchievement progress|成就进度|Progreso de logros\nAchievements|成就|Logros\nActive (demo)|已激活(演示)|Activo (demo)\nAdd car|添加车辆|Añadir coche\nAdd friend|添加好友|Añadir amigo\nAdd photos · coming soon|添加照片 · 即将推出|Añadir fotos · próximamente\nAdd to calendar|添加到日历|Añadir al calendario\nAdd to events map|添加到活动地图|Añadir al mapa de eventos\nAdd to events page|添加到活动页面|Añadir a la página de eventos\nAdd to local events page|添加到本地活动页面|Añadir a eventos locales\nAdd your first vehicle|添加你的第一辆车|Añade tu primer vehículo\nAdmin|管理|Admin\nAdmirers|仰慕者|Admiradores\nAdmires you|仰慕你|Te admira\nAdmires you · {n}m ago|仰慕你 · {n} 分钟前|Te admira · hace {n} min\nAlerts on|提醒已开启|Alertas activadas\nAll|全部|Todo\nAll XP · resets Monday {n}am (Brisbane time)|全部经验 · 周一 {n} 点重置(布里斯班时间)|Todo el XP · se reinicia el lunes a las {n} (hora de Brisbane)\nAll achievements|所有成就|Todos los logros\nAll cars|所有车辆|Todos los coches\nAll rewards and values here are demo placeholders. Real deals would come from partner shops that pay to be listed.|这里的所有奖励和价值都只是演示占位。真实优惠将来自付费入驻的合作商店。|Todas las recompensas y valores son marcadores de demostración. Las ofertas reales vendrían de tiendas asociadas que pagan por aparecer.\nAll time|历史总榜|Histórico\nAnyone joins meets free; hosting needs this plan or a club-runner unlock.|任何人都可免费参加聚会;主办需要此方案或俱乐部管理者解锁。|Cualquiera puede unirse a quedadas gratis; organizar requiere este plan o desbloqueo de gestor de club.\nAppearance|外观|Apariencia\nAttend a car meet|参加一次车聚|Asiste a una quedada de coches\nAttend five meets|参加五次聚会|Asiste a cinco quedadas\nAttend three car meets|参加三次车聚|Asiste a tres quedadas de coches\nAttend your first meet|参加你的第一次聚会|Asiste a tu primera quedada\nBUMP|减速带|BADÉN\nBack to following you|回到跟随你|Volver a seguirte\nBehind the Wheel|握紧方向盘|Al Volante\nBehind the Wheel: Complete a normal cruising session|握紧方向盘:完成一次普通巡游|Al Volante: Completa una sesión de rodada normal\nBetter Together|携手更佳|Mejor Juntos\nBetter Together: Participate in a cruise|携手更佳:参加一次巡游|Mejor Juntos: Participa en una rodada\nBigger monthly fuel voucher for the top {n}%.|前 {n}% 可获得更大额的月度燃油券。|Vale de combustible mensual mayor para el {n}% superior.\nBoosted listing|置顶推广|Anuncio destacado\nBrand Host|品牌主办|Anfitrión de marca\nBump reported|已上报减速带|Badén reportado\nCapped - limited per person|有上限 · 每人限量|Limitado por persona\nCar meet|车聚|Quedada de coches\nCar skins|车辆皮肤|Skins de coche\nCars and coffee|车与咖啡|Coches y café\nChallenges|挑战|Desafíos\nChallenges complete themselves as you cruise. Nothing to tap, nothing to claim.|挑战会在你巡游时自动完成,无需点击或领取。|Los desafíos se completan solos mientras ruedas. Nada que pulsar ni reclamar.\nChange vehicle|更换车辆|Cambiar vehículo\nCharity run|慈善巡游|Rodada benéfica\nCharity toy run. Bring a gift, cruise for a good cause.|慈善玩具巡游。带上礼物,为善而游。|Rodada solidaria de juguetes. Trae un regalo y ruedas por una buena causa.\nChoose (demo)|选择(演示)|Elegir (demo)\nClick your car to start|点击你的车开始|Toca tu coche para empezar\nClub dashboard: post meets, text your members.|俱乐部面板:发布聚会、给成员发短信。|Panel del club: publica quedadas y envía mensajes a tus miembros.\nClub name|俱乐部名称|Nombre del club\nClub nights|俱乐部之夜|Noches de club\nClub page|俱乐部页面|Página del club\nClub rules|俱乐部规则|Reglas del club\nClubs|俱乐部|Clubes\nComing soon|即将推出|Próximamente\nComing soon. Clubs achievements unlock here once that feature ships.|即将推出。俱乐部功能上线后,相关成就将在此解锁。|Próximamente. Los logros de clubes se desbloquearán aquí cuando llegue esa función.\nComing soon. Road discovery achievements unlock here once that feature ships.|即将推出。道路探索功能上线后,相关成就将在此解锁。|Próximamente. Los logros de descubrimiento de carreteras se desbloquearán aquí cuando llegue esa función.\nCommunity|社区|Comunidad\nComplete a normal cruising session|完成一次普通巡游|Completa una sesión de rodada normal\nComplete a vehicle's first cruise|完成一辆车的首次巡游|Completa la primera rodada de un vehículo\nComplete your first cruise|完成你的首次巡游|Completa tu primera rodada\nComplete your first vehicle profile|完成你的第一个车辆资料|Completa el perfil de tu primer vehículo\nComplete {n} lead routes|完成 {n} 条领队路线|Completa {n} rutas como líder\nConvoys|车队|Convoyes\nCosmetic|外观|Cosmético\nCosmetics - cost Cruise nothing|外观类 · 不花 Cruise 一分钱|Cosméticos: no cuestan nada a Cruise\nCreate club|创建俱乐部|Crear club\nCrew Host|车队主办|Anfitrión de crew\nCrew X host plan|Crew X 主办方案|Plan de anfitrión Crew X\nCrew X · ${n}/month, includes {n} texts (placeholder)|Crew X · ${n}/月,含 {n} 条短信(占位)|Crew X · ${n}/mes, incluye {n} SMS (marcador)\nCruise (test build)|Cruise(测试版)|Cruise (versión de prueba)\nCruise homepage|Cruise 主页|Página de inicio de Cruise\nCruise in two different vehicles|驾驶两辆不同的车巡游|Rueda en dos vehículos distintos\nCruise on {n} separate weekends|在 {n} 个不同的周末巡游|Rueda en {n} fines de semana distintos\nCruise with a new participant|与新参与者一起巡游|Rueda con un participante nuevo\nCruise with the same person five times|与同一个人巡游五次|Rueda cinco veces con la misma persona\nCruise {n} km|巡游 {n} 公里|Rueda {n} km\nCruise {n} km in one vehicle|用一辆车巡游 {n} 公里|Rueda {n} km en un vehículo\nCruise's own data (accounts, cars, garages, XP, meets, privacy zones) is collected and stored independently of OpenStreetMap data.|Cruise 自己的数据(账户、车辆、车库、经验、聚会、隐私区域)独立于 OpenStreetMap 数据收集和存储。|Los datos propios de Cruise (cuentas, coches, garajes, XP, quedadas, zonas de privacidad) se recopilan y almacenan independientemente de los datos de OpenStreetMap.\nCruises|巡游|Rodadas\nCruising License|巡游执照|Licencia de rodada\nCruising: Test car|巡游中:测试车|Rodando: coche de prueba\nCustom plate tag|自定义车牌标签|Etiqueta de matrícula personalizada\nDaily challenge|每日挑战|Desafío diario\nDaily challenges|每日挑战|Desafíos diarios\nDark|深色|Oscuro\nDark is the default. Your choice is saved on this device.|默认为深色。你的选择会保存在此设备上。|Oscuro es el predeterminado. Tu elección se guarda en este dispositivo.\nData from|数据来自|Datos de\nDate and time|日期和时间|Fecha y hora\nDay One|第一天|Día Uno\nDelete my account|删除我的账户|Eliminar mi cuenta\nDescription|描述|Descripción\nDetailer deal|美容店优惠|Oferta de detailing\nDetails are hidden until the leader accepts you.|领队接受你之前,详情不可见。|Los detalles se ocultan hasta que el líder te acepte.\nDiscovered|已发现|Descubierto\nDiscoveries|发现|Descubrimientos\nDone|完成|Hecho\nDress up your profile and tier card.|装扮你的资料和等级卡。|Personaliza tu perfil y tu tarjeta de nivel.\nDrives|驾驶|Trayectos\nDriving|驾驶|Conducción\nEarly event access|提前获取活动资格|Acceso anticipado a eventos\nEarly meet alerts|聚会提前提醒|Alertas anticipadas de quedadas\nEarly meet alerts, profile badge|聚会提前提醒、资料徽章|Alertas anticipadas de quedadas, insignia de perfil\nEarn XP, trade it for vouchers, including host memberships. Costs and values are demo placeholders.|赚取经验,兑换优惠券,包括主办会员。费用和价值均为演示占位。|Gana XP y cámbialo por vales, incluidas membresías de anfitrión. Costes y valores son marcadores de demostración.\nEdit|编辑|Editar\nEligible km|有效公里数|Km válidos\nElite|精英|Élite\nElite badge, first dibs on new features|精英徽章、新功能优先体验|Insignia Élite, prioridad en nuevas funciones\nEnquire (demo)|咨询(演示)|Consultar (demo)\nEnquire for more|了解更多|Consultar más\nEnthusiast|爱好者|Entusiasta\nEntry info|入场信息|Información de entrada\nEvents|活动|Eventos\nFake partner: Gloss Lab Detailing. Real shops would pay to be listed here.|虚构合作方:Gloss Lab Detailing。真实商店需付费才能在此展示。|Socio ficticio: Gloss Lab Detailing. Las tiendas reales pagarían por aparecer aquí.\nFake partner: Grip City Tyres.|虚构合作方:Grip City Tyres。|Socio ficticio: Grip City Tyres.\nFamiliar Faces|熟悉的面孔|Caras Conocidas\nFavourite car|最爱的车|Coche favorito\nFeatured car|精选车辆|Coche destacado\nFeatured meet|精选聚会|Quedada destacada\nFilter|筛选|Filtrar\nFirst Appearance|首次亮相|Primera Aparición\nFirst Host|首次主办|Primer Anfitrión\nFollow back|回关|Seguir también\nFollowers|粉丝|Seguidores\nFollowing|关注中|Siguiendo\nFonts: Orbitron and Inter (SIL Open Font Licence {n}).|字体:Orbitron 和 Inter(SIL 开放字体许可 {n})。|Fuentes: Orbitron e Inter (Licencia SIL Open Font {n}).\nFree merch drops|免费周边发放|Regalos de merchandising gratis\nFree merch pack|免费周边礼包|Pack de merchandising gratis\nFree ticket fee|免票务费|Sin comisión de entrada\nFriends|好友|Amigos\nFriends only|仅好友|Solo amigos\nFuel voucher|燃油券|Vale de combustible\nGARAGE|车库|GARAJE\nGarage|车库|Garaje\nGarage Built|车库自制|Hecho en Garaje\nGarage Time|车库时光|Hora de Garaje\nGarage and vehicles|车库与车辆|Garaje y vehículos\nGetting Acquainted|相识|Conociéndonos\nGhost mode|隐身模式|Modo fantasma\nGift card for a partner retailer. Demo value only.|合作零售商礼品卡。仅为演示价值。|Tarjeta regalo de un comercio asociado. Solo valor de demostración.\nGreen|绿色|Verde\nGroup cruising|群体巡游|Rodada en grupo\nHeading up / north up|朝向向上 / 正北向上|Rumbo arriba / norte arriba\nHear about meets {n} minutes before everyone else.|比其他人提前 {n} 分钟得知聚会消息。|Entérate de las quedadas {n} minutos antes que nadie.\nHome|主页|Inicio\nHost|主办|Anfitrión\nHost a convoy, partner discounts unlock|主办车队,解锁合作商优惠|Organiza un convoy y desbloquea descuentos de socios\nHost account|主办账户|Cuenta de anfitrión\nHost an event|主办活动|Organizar un evento\nHost convoys and events|主办车队和活动|Organiza convoyes y eventos\nHost membership month voucher|主办会员月度券|Vale de un mes de membresía de anfitrión\nHost plans|主办方案|Planes de anfitrión\nHost your first verified meet|主办你的首次认证聚会|Organiza tu primera quedada verificada\nHow everyone else sees you|其他人如何看到你|Cómo te ven los demás\nIdle & Flow|怠速与流畅|Ralentí y Fluidez\nIgnition|点火|Encendido\nInvite only|仅限邀请|Solo por invitación\nJOIN|加入|UNIRSE\nJoin|加入|Unirse\nJoin event|参加活动|Unirse al evento\nJoin meets, basic profile|参加聚会、基础资料|Únete a quedadas, perfil básico\nJoin your first cruise|参加你的首次巡游|Únete a tu primera rodada\nLead the Way|引领前行|Abre el Camino\nLead your first cruise|带领你的首次巡游|Lidera tu primera rodada\nLeaderboards|排行榜|Clasificaciones\nLeadership|领导力|Liderazgo\nLegend|传奇|Leyenda\nLegend goes to the top {n}% of XP earned each month, so it resets monthly. XP rewards exploring and showing up, never speed.|传奇属于每月经验前 {n}% 的玩家,因此每月重置。经验奖励探索和参与,绝不奖励速度。|Leyenda es para el {n}% con más XP cada mes, así que se reinicia mensualmente. El XP premia explorar y participar, nunca la velocidad.\nLess details|收起详情|Menos detalles\nLight|浅色|Claro\nLoading…|加载中…|Cargando…\nLocal Host|本地主办|Anfitrión local\nLocation|位置|Ubicación\nLocked|未解锁|Bloqueado\nLocked. Reach Enthusiast to unlock.|未解锁。达到「爱好者」后解锁。|Bloqueado. Llega a Entusiasta para desbloquear.\nLocked. Reach Legend to unlock.|未解锁。达到「传奇」后解锁。|Bloqueado. Llega a Leyenda para desbloquear.\nLocked. Reach Street to unlock.|未解锁。达到「街头」后解锁。|Bloqueado. Llega a Calle para desbloquear.\nLocked. Reach Veteran to unlock.|未解锁。达到「老手」后解锁。|Bloqueado. Llega a Veterano para desbloquear.\nLog out|退出登录|Cerrar sesión\nMANAGE|管理|GESTIONAR\nMaiden Voyage|首航|Viaje Inaugural\nMake an Appearance|露个面|Hazte Presente\nMake an Appearance: Attend a car meet|露个面:参加一次车聚|Hazte Presente: Asiste a una quedada de coches\nMake favourite|设为最爱|Marcar como favorito\nMaking an Appearance|常常露面|Dejándote Ver\nManage|管理|Gestionar\nMap|地图|Mapa\nMap Data & Licences|地图数据与许可|Datos del mapa y licencias\nMap data ©|地图数据 ©|Datos del mapa ©\nMap glow|地图光晕|Resplandor en el mapa\nMap icon colours, flames, custom plate tag.|地图图标颜色、火焰、自定义车牌标签。|Colores de icono en el mapa, llamas, etiqueta de matrícula personalizada.\nMap marker|地图标记|Marcador del mapa\nMap tiles and styles: OpenFreeMap / OpenMapTiles. Rendering: MapLibre GL JS.|地图瓦片与样式:OpenFreeMap / OpenMapTiles。渲染:MapLibre GL JS。|Teselas y estilos del mapa: OpenFreeMap / OpenMapTiles. Renderizado: MapLibre GL JS.\nMap, your location and Nearby right now are live. Events, clubs, XP, rewards, host plans and scanning are demo content. No real accounts, payments or texts.|地图、你的位置和「附近」是实时的。活动、俱乐部、经验、奖励、主办方案和扫描均为演示内容。没有真实账户、付款或短信。|El mapa, tu ubicación y «Cerca ahora» son en vivo. Eventos, clubes, XP, recompensas, planes de anfitrión y escaneo son contenido de demostración. Sin cuentas, pagos ni SMS reales.\nMeet Someone New|结识新朋友|Conoce a Alguien Nuevo\nMeet and cruise|聚会并巡游|Quedada y rodada\nMeet food and drink vouchers|聚会餐饮券|Vales de comida y bebida para quedadas\nMeet name|聚会名称|Nombre de la quedada\nMeet rules|聚会规则|Reglas de la quedada\nMeets|聚会|Quedadas\nMilestone achievement|里程碑成就|Logro de hito\nMini Map|迷你地图|Minimapa\nMonthly|每月|Mensual\nMonthly Legend drop, shipped free.|每月传奇礼包,免费寄送。|Regalo mensual de Leyenda, envío gratis.\nMonthly challenge|每月挑战|Desafío mensual\nMonthly challenges|每月挑战|Desafíos mensuales\nMonthly top {n}%: best deals, free merch drops, featured car|每月前 {n}%:最佳优惠、免费周边、精选车辆|Top {n}% mensual: mejores ofertas, merchandising gratis, coche destacado\nMore details|更多详情|Más detalles\nMost popular|最受欢迎|Más popular\nMy clubs|我的俱乐部|Mis clubes\nNearby right now|附近的车友|Cerca ahora\nNew ({n}h)|新({n} 小时)|Nuevo ({n} h)\nNew ones at midnight (Brisbane time).|午夜(布里斯班时间)更新。|Nuevos a medianoche (hora de Brisbane).\nNo plate|无车牌|Sin matrícula\nNo service fee on one event ticket.|一张活动票免服务费。|Sin comisión de servicio en una entrada de evento.\nNothing yet. Join an event, post a meet or find a spot to earn XP.|暂无内容。参加活动、发布聚会或发现地点来赚取经验。|Nada todavía. Únete a un evento, publica una quedada o encuentra un lugar para ganar XP.\nNotifications|通知|Notificaciones\nNotifications, {n} new|通知,{n} 条新消息|Notificaciones, {n} nuevas\nOn|开|Activado\nOn. You are hidden at Home and Garage.|已开启。你在家和车库时处于隐藏状态。|Activado. Estás oculto en Casa y Garaje.\nOne month of Local or Crew Host. Capped so XP does not eat plan income.|一个月的本地或车队主办会员。设有上限,以免经验侵蚀方案收入。|Un mes de Anfitrión Local o Crew. Con límite para que el XP no se coma los ingresos del plan.\nOpen garage, all welcome.|开放车库,欢迎所有人。|Garaje abierto, todos bienvenidos.\nOpen to cruise|可以巡游|Disponible para rodar\nOpen your garage|打开你的车库|Abre tu garaje\nOPEN GARAGE|开放车库|GARAJE ABIERTO\nOther|其他|Otro\nPARK|停车|PARQUE\nPart of the Scene|圈内一员|Parte de la Escena\nPart of the Scene: Attend three car meets|圈内一员:参加三次车聚|Parte de la Escena: Asiste a tres quedadas de coches\nParticipate in a cruise|参加一次巡游|Participa en una rodada\nParticipate in a five-car cruise|参加一次五车巡游|Participa en una rodada de cinco coches\nParticipate in five group cruises|参加五次群体巡游|Participa en cinco rodadas en grupo\nParticipate in the original beta|参加最初的内测|Participa en la beta original\nParticipate in two separate cruises|参加两次不同的巡游|Participa en dos rodadas distintas\nPartner funded|合作方赞助|Financiado por socios\nPartners pay to be listed here.|合作方付费才能在此展示。|Los socios pagan por aparecer aquí.\nPerk|福利|Ventaja\nPhotos|照片|Fotos\nPing cruisers within {n} km to join you|通知 {n} 公里内的车友加入你|Avisa a los cruisers a menos de {n} km para que se unan\nPlace|地点|Lugar\nPoint camera at a car|将相机对准一辆车|Apunta la cámara a un coche\nPost a meet|发布聚会|Publicar una quedada\nPreview meet text|预览聚会短信|Vista previa del mensaje de la quedada\nPreview on event map|在活动地图上预览|Vista previa en el mapa de eventos\nPrivacy zones|隐私区域|Zonas de privacidad\nPro Host|专业主办|Anfitrión Pro\nProfile|资料|Perfil\nProfile frames and badges|资料边框和徽章|Marcos e insignias de perfil\nPublic|公开|Público\nPublic clubs take you straight in. Invite-only clubs ask the leader first; some only open through an invite link.|公开俱乐部可直接加入。仅限邀请的俱乐部需先询问领队;部分只能通过邀请链接加入。|Los clubes públicos te dejan entrar directamente. Los de invitación preguntan antes al líder; algunos solo se abren con un enlace de invitación.\nQueensland|昆士兰|Queensland\nQueensland suburb and car-spot names from OpenStreetMap. Exact street addresses and the map pin picker come with the full version.|昆士兰的郊区和车友聚点名称来自 OpenStreetMap。精确街道地址和地图选点将在完整版提供。|Nombres de barrios y puntos de coches de Queensland desde OpenStreetMap. Las direcciones exactas y el selector de chinchetas llegan con la versión completa.\nReach one year of membership|成为会员满一年|Cumple un año de membresía\nReal meets from public listings. Check the organiser's page before you go, details can change.|真实聚会来自公开列表。出发前请查看主办方页面,详情可能变更。|Quedadas reales de listados públicos. Revisa la página del organizador antes de ir, los detalles pueden cambiar.\nRecent XP|近期经验|XP reciente\nRedeem at the meet.|在聚会现场兑换。|Canjéalo en la quedada.\nRegions|地区|Regiones\nReject|拒绝|Rechazar\nRemaining|剩余|Restante\nRemove|移除|Quitar\nReport a speed bump|上报减速带|Reportar un badén\nReport a speed bump here|在此上报减速带|Reportar un badén aquí\nRequest to join|申请加入|Solicitar unirse\nResets Monday midnight (Brisbane time).|周一午夜重置(布里斯班时间)。|Se reinicia el lunes a medianoche (hora de Brisbane).\nResets on the {n}st (Brisbane time).|每月 {n} 日重置(布里斯班时间)。|Se reinicia el día {n} (hora de Brisbane).\nRetailer gift card|零售商礼品卡|Tarjeta regalo de comercio\nRewards|奖励|Recompensas\nRide mode|驾驶模式|Modo de conducción\nRoad discovery|道路探索|Descubrir carreteras\nRoads turn green as you drive them, automatically, with no mode to switch on. Only you can see your progress.|你驶过的道路会自动变绿,无需开启任何模式。只有你能看到自己的进度。|Las carreteras se ponen verdes al recorrerlas, automáticamente, sin activar ningún modo. Solo tú ves tu progreso.\nRolling Deep|深度巡游|Rodando a Fondo\nRolling Together|一起巡游|Rodando Juntos\nRolling Together: Participate in five group cruises|一起巡游:参加五次群体巡游|Rodando Juntos: Participa en cinco rodadas en grupo\nRooftop meet|天台聚会|Quedada en azotea\nRookie|新手|Novato\nRookie · see what each tier unlocks|新手 · 查看各等级解锁内容|Novato · mira qué desbloquea cada nivel\nRoute in Mini Map|在迷你地图中导航|Ruta en Minimapa\nRun In|磨合|Rodaje\nSEARCH|搜索|BUSCAR\nScan|扫描|Escanear\nScan a car|扫描车辆|Escanear un coche\nScan car|扫描车辆|Escanear coche\nSearch|搜索|Buscar\nSearch an address or place|搜索地址或地点|Busca una dirección o lugar\nSecret|秘密|Secreto\nSee and join events before everyone else.|比其他人更早查看并参加活动。|Ve y únete a eventos antes que nadie.\nSettings|设置|Ajustes\nShop and detailer discounts|商店和美容店折扣|Descuentos en tiendas y detailing\nSide by Side|并肩而行|Lado a Lado\nSignal|信号|Señal\nSigned in as|登录身份|Sesión iniciada como\nSpend XP on vouchers|用经验兑换优惠券|Gasta XP en vales\nStart|开始|Iniciar\nStart a club|创建俱乐部|Crear un club\nStart cruising with Nissan S{n} Barra|用 Nissan S{n} Barra 开始巡游|Empieza a rodar con el Nissan S{n} Barra\nStickers + tee (placeholder)|贴纸 + T 恤(占位)|Pegatinas + camiseta (marcador)\nStickers, tees and small drops.|贴纸、T 恤和小礼品。|Pegatinas, camisetas y pequeños regalos.\nStreet|街头|Calle\nStyle of club|俱乐部风格|Estilo del club\nSuburb or city|郊区或城市|Barrio o ciudad\nTBC XP|待定经验|XP por confirmar\nText message notification to your followers|向你的粉丝发送短信通知|Notificación por SMS a tus seguidores\nTexts / mo|短信 / 月|SMS / mes\nThat car is not in your garage any more.|那辆车已不在你的车库了。|Ese coche ya no está en tu garaje.\nThat club is not available.|该俱乐部不可用。|Ese club no está disponible.\nThe Beginning|开端|El Comienzo\nThe Weekend Crew|周末车队|La Crew del Finde\nThe Weekend Crew: Participate in two separate cruises|周末车队:参加两次不同的巡游|La Crew del Finde: Participa en dos rodadas distintas\nThe real app reads the make and model from a photo and opens the owner's profile if the car is listed. This demo always finds the same fake car.|正式版应用会从照片识别品牌和型号,若该车已登记则打开车主资料。此演示始终找到同一辆虚构的车。|La app real lee la marca y modelo desde una foto y abre el perfil del dueño si el coche está registrado. Esta demo siempre encuentra el mismo coche ficticio.\nTheme|主题|Tema\nThey follow you. Follow back to make it mutual.|对方关注了你。回关即可互相关注。|Te siguen. Síguelos de vuelta para que sea mutuo.\nThis week|本周|Esta semana\nThis week · All time|本周 · 历史|Esta semana · Histórico\nTier ladder|等级阶梯|Escalera de niveles\nTier {n} of {n}|第 {n} / {n} 级|Nivel {n} de {n}\nTiers and rewards|等级与奖励|Niveles y recompensas\nToggle attribution|切换版权信息|Mostrar/ocultar atribución\nTop {n}% each month|每月前 {n}%|Top {n}% cada mes\nTrusted Leader|可信领队|Líder de Confianza\nTyre shop deal|轮胎店优惠|Oferta de tienda de neumáticos\nUNDO|撤销|DESHACER\nUPGRADE|升级|MEJORAR\nUnlocked|已解锁|Desbloqueado\nVeteran|老手|Veterano\nWaze|Waze|Waze\nWeekend Warrior|周末战士|Guerrero del Finde\nWeekly|每周|Semanal\nWeekly challenge|每周挑战|Desafío semanal\nWeekly challenges|每周挑战|Desafíos semanales\nWhat to bring|需要携带|Qué traer\nWhenever|随时|Cuando sea\nWho can join|谁可以加入|Quién puede unirse\nXP rewards exploring and showing up, never speed or dangerous driving.|经验奖励探索和参与,绝不奖励速度或危险驾驶。|El XP premia explorar y participar, nunca la velocidad ni la conducción peligrosa.\nYou|你|Tú\nYour car is featured for the month.|你的车本月被精选展示。|Tu coche es destacado durante el mes.\nYour car pinned on the map with a glow so you stand out.|你的车在地图上带光晕标记,让你脱颖而出。|Tu coche fijado en el mapa con resplandor para destacar.\nYour car shows on the map, custom plate tag|你的车显示在地图上,自定义车牌标签|Tu coche aparece en el mapa, etiqueta de matrícula personalizada\nYour cars, photos and the one you are driving|你的车辆、照片和当前驾驶的车|Tus coches, fotos y el que estás conduciendo\nYour club · members, requests and settings from its page.|你的俱乐部 · 成员、申请和设置请在其页面查看。|Tu club · miembros, solicitudes y ajustes desde su página.\nYour event boosted on the events page for a weekend.|你的活动在活动页面置顶一个周末。|Tu evento destacado en la página de eventos durante un fin de semana.\nYour own tag next to your plate on the map.|在地图上你车牌旁显示你自己的标签。|Tu propia etiqueta junto a tu matrícula en el mapa.\nYour visibility|你的可见性|Tu visibilidad\nis discovered,|已被发现,|descubierto,\nis still to drive. Only main roads, highways and meaningful connectors count, not every side street.|尚待驾驶。只计算主干道、高速公路和重要连接路,不含每条小街。|aún por recorrer. Solo cuentan carreteras principales, autopistas y conexiones relevantes, no cada calle secundaria.\ncommon|普通|común\nuncommon|少见|poco común\nrare|稀有|raro\nepic|史诗|épico\nlegendary|传说|legendario\ngrey|灰色|gris\ncity|城市|ciudad\nsuburb|郊区|barrio\nstate|州|estado\nmeet|聚会|quedada\nspot|地点|lugar\nuser|用户|usuario\nmember · Meets|成员 · 聚会|miembro · Quedadas\nmember · OPEN GARAGE|成员 · 开放车库|miembro · GARAJE ABIERTO\nmembers · Cruises|成员 · 巡游|miembros · Rodadas\n{n} / {n} Completed|已完成 {n} / {n}|{n} / {n} completados\n{n} / {n} Completed · {n} XP|已完成 {n} / {n} · {n} 经验|{n} / {n} completados · {n} XP\n{n} / {n} km|{n} / {n} 公里|{n} / {n} km\n{n} Achievements|{n} 项成就|{n} logros\n{n} XP|{n} 经验|{n} XP\n{n} XP to Street|距「街头」还需 {n} 经验|{n} XP para Calle\n{n} XP · level {n}|{n} 经验 · {n} 级|{n} XP · nivel {n}\n{n} attending|{n} 人参加|{n} asistentes\n{n} cars|{n} 辆车|{n} coches\n{n} club ·|{n} 个俱乐部 ·|{n} club ·\n{n} friends · {n} following · {n} admirers|{n} 好友 · {n} 关注 · {n} 仰慕者|{n} amigos · {n} siguiendo · {n} admiradores\n{n} request waiting|{n} 个申请待处理|{n} solicitud en espera\n{n}-week streak|连续 {n} 周|racha de {n} semanas\n‹ Achievements|‹ 成就|‹ Logros\n‹ Back|‹ 返回|‹ Atrás\n‹ Host dashboard|‹ 主办面板|‹ Panel de anfitrión\nBack|返回|Atrás\nWants to join KNT · {n}h ago|想加入 KNT · {n} 小时前|Quiere unirse a KNT · hace {n} h\nHosted by|主办方|Organiza\nCressida's Under The Bridge #{n}|Cressida's Under The Bridge #{n}|Cressida's Under The Bridge #{n}\nMap completion|地图完成度|Mapa completado\nLanguage|语言|Idioma\nSaved on this device.|保存在此设备上。|Se guarda en este dispositivo.\nNight meet|夜间聚会|Quedada nocturna\nSuburb or city|郊区或城市|Barrio o ciudad\nDemo plans. Prices are placeholders, not final. Nothing here bills anyone.|演示方案。价格仅为占位,非最终价格。这里不会向任何人收费。|Planes de demostración. Los precios son marcadores, no definitivos. Aquí no se cobra a nadie.\n{n}% off (placeholder)|{n}% 折扣(占位)|{n}% de descuento (marcador)\n${n} (placeholder)|${n}(占位)|${n} (marcador)\nsubscription, includes {n} texts (placeholder price)|订阅,含 {n} 条短信(占位价格)|suscripción, incluye {n} SMS (precio de marcador)\nMap, your location and Nearby right now are live. Events, clubs, XP, rewards, host and scan are demo content. No real accounts, payments or texts.|地图、你的位置和「附近」是实时的。活动、俱乐部、经验、奖励、主办和扫描均为演示内容。没有真实账户、付款或短信。|El mapa, tu ubicación y «Cerca ahora» son en vivo. Eventos, clubes, XP, recompensas, anfitrión y escaneo son contenido de demostración. Sin cuentas, pagos ni SMS reales.\nCruise homepage|Cruise 主页|Página de inicio de Cruise\nOpen {n}|打开 {n}|Abrir {n}\nYour cars|你的车辆|Tus coches\nCould not load your cars.|\u65e0\u6cd5\u52a0\u8f7d\u4f60\u7684\u8f66\u8f86\u3002|No se pudieron cargar tus coches.\nRetry|\u91cd\u8bd5|Reintentar\nPhoto spots|\u62cd\u7167\u70b9|Puntos para fotos\nCruise here|\u5f00\u5230\u8fd9\u91cc|Conducir aqu\u00ed\nAdded by|\u6dfb\u52a0\u8005|A\u00f1adido por\nAdd photo spot|\u6dfb\u52a0\u62cd\u7167\u70b9|A\u00f1adir punto de fotos\nAdd a photo spot|\u6dfb\u52a0\u62cd\u7167\u70b9|A\u00f1ade un punto de fotos\nPublic places only: lookouts, carparks, walls, water. Never private property.|\u4ec5\u9650\u516c\u5171\u573a\u6240\uff1a\u89c2\u666f\u53f0\u3001\u505c\u8f66\u573a\u3001\u5899\u7ed8\u3001\u6c34\u8fb9\u3002\u7edd\u4e0d\u5305\u62ec\u79c1\u4eba\u9886\u5730\u3002|Solo lugares p\u00fablicos: miradores, aparcamientos, murales, junto al agua. Nunca propiedad privada.\nName|\u540d\u79f0|Nombre\nCategory|\u7c7b\u522b|Categor\u00eda\nNotes (optional)|\u5907\u6ce8\uff08\u53ef\u9009\uff09|Notas (opcional)\nSend for review|\u63d0\u4ea4\u5ba1\u6838|Enviar para revisi\u00f3n\nCancel|\u53d6\u6d88|Cancelar\nSpot sent for review.|\u62cd\u7167\u70b9\u5df2\u63d0\u4ea4\u5ba1\u6838\u3002|Punto enviado para revisi\u00f3n.\nGive it a name, 2 to 60 characters.|\u8bf7\u586b\u5199\u540d\u79f0\uff0c2 \u5230 60 \u4e2a\u5b57\u7b26\u3002|Ponle un nombre, de 2 a 60 caracteres.\nFive spots are already waiting for review.|\u5df2\u6709 5 \u4e2a\u62cd\u7167\u70b9\u5728\u7b49\u5f85\u5ba1\u6838\u3002|Ya hay cinco puntos esperando revisi\u00f3n.\nThat spot is already on the map.|\u8be5\u5730\u70b9\u5df2\u5728\u5730\u56fe\u4e0a\u3002|Ese punto ya est\u00e1 en el mapa.\nSign in to add a spot.|\u767b\u5f55\u540e\u624d\u80fd\u6dfb\u52a0\u5730\u70b9\u3002|Inicia sesi\u00f3n para a\u00f1adir un punto.\nCould not save that spot. Try again.|\u65e0\u6cd5\u4fdd\u5b58\u8be5\u5730\u70b9\uff0c\u8bf7\u91cd\u8bd5\u3002|No se pudo guardar el punto. Int\u00e9ntalo de nuevo.\nApprove & edit map spots|\u5ba1\u6838\u5e76\u7f16\u8f91\u5730\u56fe\u5730\u70b9|Aprueba y edita puntos del mapa\nWaiting|\u7b49\u5f85\u4e2d|En espera\nLive|\u5df2\u4e0a\u7ebf|En vivo\nNo spots waiting.|\u6ca1\u6709\u5f85\u5ba1\u6838\u7684\u5730\u70b9\u3002|No hay puntos en espera.\nNothing live yet.|\u6682\u65e0\u4e0a\u7ebf\u5730\u70b9\u3002|Nada en vivo todav\u00eda.\nApprove|\u6279\u51c6|Aprobar\nDelete|\u5220\u9664|Eliminar\nSave|\u4fdd\u5b58|Guardar\ncurated|\u7cbe\u9009|seleccionado\nEdit spot|\u7f16\u8f91\u5730\u70b9|Editar punto\nNew spots wait here until you approve them. Approved spots show on the events map for everyone signed in.|\u65b0\u5730\u70b9\u5728\u6b64\u7b49\u5f85\u4f60\u6279\u51c6\u3002\u6279\u51c6\u540e\uff0c\u6240\u6709\u767b\u5f55\u7528\u6237\u90fd\u80fd\u5728\u6d3b\u52a8\u5730\u56fe\u4e0a\u770b\u5230\u3002|Los puntos nuevos esperan aqu\u00ed tu aprobaci\u00f3n. Los aprobados aparecen en el mapa de eventos para todos.\nApproved. It is on the map.|\u5df2\u6279\u51c6\uff0c\u5df2\u663e\u793a\u5728\u5730\u56fe\u4e0a\u3002|Aprobado. Ya est\u00e1 en el mapa.\nRejected.|\u5df2\u62d2\u7edd\u3002|Rechazado.\nSaved.|\u5df2\u4fdd\u5b58\u3002|Guardado.\nA spot needs a name (2+ characters).|\u5730\u70b9\u9700\u8981\u540d\u79f0\uff08\u81f3\u5c11 2 \u4e2a\u5b57\u7b26\uff09\u3002|El punto necesita un nombre (2+ caracteres).\nDelete this spot?|\u5220\u9664\u6b64\u5730\u70b9\uff1f|\u00bfEliminar este punto?\nlookout|\u89c2\u666f\u53f0|mirador\ncarpark|\u505c\u8f66\u573a|aparcamiento\ntunnel|\u96a7\u9053|t\u00fanel\nmural|\u58c1\u753b|mural\nindustrial|\u5de5\u4e1a\u533a|industrial\nwaterfront|\u6d77\u6ee8|paseo mar\u00edtimo\nother|\u5176\u4ed6|otro\nPut it on the map|\u628a\u5b83\u6807\u5728\u5730\u56fe\u4e0a|M\u00e1rcalo en el mapa\nKnow a spot worth the drive? Mark it and every cruiser can roll up for the shot.|\u77e5\u9053\u503c\u5f97\u4e00\u5f00\u7684\u5730\u65b9\u5417\uff1f\u6807\u51fa\u6765\uff0c\u8f66\u53cb\u4eec\u90fd\u80fd\u6765\u6253\u5361\u3002|\u00bfConoces un lugar que valga el viaje? M\u00e1rcalo y todos podr\u00e1n ir a la foto.\n+25 XP when it's approved|\u6279\u51c6\u540e +25 XP|+25 XP al aprobarse\nPinning:|\u9009\u70b9\uff1a|Pin:\nAdd a photo|\u6dfb\u52a0\u7167\u7247|A\u00f1adir foto\nShow it at its best - up to 3 photos|\u5c55\u793a\u5b83\u6700\u597d\u7684\u4e00\u9762\uff0c\u6700\u591a 3 \u5f20|Ens\u00e9\u00f1alo en su mejor momento - hasta 3 fotos\nPhotos you took, shown with your name.|\u4f60\u62cd\u7684\u7167\u7247\u4f1a\u7f72\u540d\u5c55\u793a\u3002|Fotos tuyas, mostradas con tu nombre.\nPhoto sent for review.|\u7167\u7247\u5df2\u63d0\u4ea4\u5ba1\u6838\u3002|Foto enviada para revisi\u00f3n.\nSpot and photos sent for review.|\u5730\u70b9\u548c\u7167\u7247\u5df2\u63d0\u4ea4\u5ba1\u6838\u3002|Punto y fotos enviados para revisi\u00f3n.\nFive photos are already waiting for review.|\u5df2\u6709 5 \u5f20\u7167\u7247\u7b49\u5f85\u5ba1\u6838\u3002|Ya hay cinco fotos esperando revisi\u00f3n.\nThat spot has enough photos for now.|\u8be5\u5730\u70b9\u7684\u7167\u7247\u6682\u65f6\u591f\u4e86\u3002|Ese punto ya tiene suficientes fotos.\nThat spot is not available.|\u8be5\u5730\u70b9\u4e0d\u53ef\u7528\u3002|Ese punto no est\u00e1 disponible.\nSign in to add photos.|\u767b\u5f55\u540e\u624d\u80fd\u6dfb\u52a0\u7167\u7247\u3002|Inicia sesi\u00f3n para a\u00f1adir fotos.\nIn review|\u5ba1\u6838\u4e2d|En revisi\u00f3n\nNo address yet|\u6682\u65e0\u5730\u5740|Sin direcci\u00f3n a\u00fan\nPhoto approved.|\u7167\u7247\u5df2\u6279\u51c6\u3002|Foto aprobada.\nPhoto rejected.|\u7167\u7247\u5df2\u62d2\u7edd\u3002|Foto rechazada.\nPhoto deleted.|\u7167\u7247\u5df2\u5220\u9664\u3002|Foto eliminada.\nDelete this photo?|\u5220\u9664\u6b64\u7167\u7247\uff1f|\u00bfEliminar esta foto?\nAddress|\u5730\u5740|Direcci\u00f3n\nPhoto approved. It is public now.|\u7167\u7247\u5df2\u6279\u51c6\u5e76\u516c\u5f00\u3002|Foto aprobada. Ya es p\u00fablica.\nCould not publish the photo files. Try again.|\u65e0\u6cd5\u53d1\u5e03\u7167\u7247\u6587\u4ef6\uff0c\u8bf7\u91cd\u8bd5\u3002|No se pudieron publicar las fotos. Int\u00e9ntalo de nuevo.\nReload the page, the photo list changed.|\u7167\u7247\u5217\u8868\u5df2\u53d8\u5316\uff0c\u8bf7\u5237\u65b0\u9875\u9762\u3002|Recarga la p\u00e1gina, la lista de fotos cambi\u00f3.\nHide your car in places that are yours|\u628a\u8f66\u85cf\u5728\u5c5e\u4e8e\u4f60\u7684\u5730\u65b9|Oculta tu coche en lugares tuyos\nWhile your car is inside a zone it is hidden from everyone. Only you ever see your zones.|\u5f53\u4f60\u7684\u8f66\u4f4d\u4e8e\u533a\u57df\u5185\u65f6\uff0c\u6240\u6709\u4eba\u90fd\u770b\u4e0d\u5230\u5b83\u3002\u53ea\u6709\u4f60\u80fd\u770b\u5230\u4f60\u7684\u533a\u57df\u3002|Mientras tu coche est\u00e9 dentro de una zona, nadie puede verlo. Solo t\u00fa ves tus zonas.\nAdd a privacy zone|\u6dfb\u52a0\u9690\u79c1\u533a\u57df|A\u00f1adir zona de privacidad\nNew privacy zone|\u65b0\u5efa\u9690\u79c1\u533a\u57df|Nueva zona de privacidad\nEdit privacy zone|\u7f16\u8f91\u9690\u79c1\u533a\u57df|Editar zona de privacidad\nCircle|\u5706\u5f62|C\u00edrculo\nArea|\u533a\u57df|\u00c1rea\nTap the map to place the zone centre.|\u70b9\u51fb\u5730\u56fe\u653e\u7f6e\u533a\u57df\u4e2d\u5fc3\u3002|Toca el mapa para colocar el centro de la zona.\nTap to drop dots. They connect into an area.|\u70b9\u51fb\u653e\u7f6e\u70b9\uff0c\u5b83\u4eec\u4f1a\u8fde\u63a5\u6210\u533a\u57df\u3002|Toca para soltar puntos; se conectan en un \u00e1rea.\nZone name (optional)|\u533a\u57df\u540d\u79f0\uff08\u53ef\u9009\uff09|Nombre de la zona (opcional)\nSave zone|\u4fdd\u5b58\u533a\u57df|Guardar zona\nDrop at least 3 dots.|\u81f3\u5c11\u653e\u7f6e 3 \u4e2a\u70b9\u3002|Suelta al menos 3 puntos.\nZone saved. You are hidden inside it.|\u533a\u57df\u5df2\u4fdd\u5b58\u3002\u4f60\u5728\u5176\u4e2d\u5904\u4e8e\u9690\u85cf\u72b6\u6001\u3002|Zona guardada. Est\u00e1s oculto dentro.\nZone deleted.|\u533a\u57df\u5df2\u5220\u9664\u3002|Zona eliminada.\nTap delete again to remove this zone.|\u518d\u6b21\u70b9\u51fb\u5220\u9664\u4ee5\u79fb\u9664\u6b64\u533a\u57df\u3002|Toca eliminar de nuevo para quitar esta zona.\nConvoy sees me in zones|\u8f66\u961f\u5728\u533a\u57df\u5185\u4ecd\u80fd\u770b\u5230\u6211|Mi convoy me ve en las zonas\nOn: your convoy still sees you inside a privacy zone.|\u5f00\u542f\uff1a\u8f66\u961f\u6210\u5458\u5728\u9690\u79c1\u533a\u57df\u5185\u4ecd\u80fd\u770b\u5230\u4f60\u3002|Activado: tu convoy a\u00fan te ve dentro de una zona de privacidad.\nHidden - privacy zone|\u5df2\u9690\u85cf - \u9690\u79c1\u533a\u57df|Oculto - zona de privacidad\nClear|\u6e05\u9664|Borrar";
// ---- v0.9.20.0 LANGUAGE (English / 中文 / Español) ----
// One shared translator. Screens keep their English source text; every piece of text that lands in the page (screens, sheets,
// toasts, map popups, placeholders, tooltips) goes through tr() at one choke point (a MutationObserver), so a new screen is
// translated the moment it renders and only needs a line in I18N_RAW. English is the fallback for anything not in the table.
const LANGS = [['en', 'English'], ['zh', '中文'], ['es', 'Español']];
let LANG = 'en';
try { const sv = localStorage.getItem('cruise-lang'); LANG = sv && LANGS.some(l => l[0] === sv) ? sv : (/^zh/i.test(navigator.language || '') ? 'zh' : /^es/i.test(navigator.language || '') ? 'es' : 'en'); } catch (e) {}
const I18N = { zh: new Map(), es: new Map() };
(function () { I18N_RAW.split('\n').forEach(ln => { const p = ln.split('|'); if (p.length < 3) return; const k = p[0].trim(); if (!k) return; I18N.zh.set(k, p[1].trim()); I18N.es.set(k, p[2].trim()); }); })();
const I18N_NUM = /\d[\d,]*(?:\.\d+)?/g;
const WD = { zh: { Mon: '周一', Tue: '周二', Wed: '周三', Thu: '周四', Fri: '周五', Sat: '周六', Sun: '周日' }, es: { Mon: 'lun', Tue: 'mar', Wed: 'mié', Thu: 'jue', Fri: 'vie', Sat: 'sáb', Sun: 'dom' } };
const MO = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], MOES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const WDX = '(Mon|Tue|Wed|Thu|Fri|Sat|Sun)', MOX = '(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)';
function i18nDate(t) {   // "Sun 13 Dec, 6:00 pm", "13 Dec 2026", "Dec 2026": weekday and month words only, never free text
  let o = t;
  o = o.replace(new RegExp('\\b' + WDX + ',? (\\d{1,2}) ' + MOX + '\\b(,? (\\d{4}))?', 'g'), (m, w, d, mo, x, y) => LANG === 'zh' ? (y ? y + '年' : '') + (MO.indexOf(mo) + 1) + '月' + d + '日 ' + WD.zh[w] : WD.es[w] + ' ' + d + ' ' + MOES[MO.indexOf(mo)] + (y ? ' ' + y : ''));
  o = o.replace(new RegExp('\\b(\\d{1,2}) ' + MOX + ' (\\d{4})\\b', 'g'), (m, d, mo, y) => LANG === 'zh' ? y + '年' + (MO.indexOf(mo) + 1) + '月' + d + '日' : d + ' ' + MOES[MO.indexOf(mo)] + ' ' + y);
  o = o.replace(new RegExp('\\b' + MOX + ' (\\d{4})\\b', 'g'), (m, mo, y) => LANG === 'zh' ? y + '年' + (MO.indexOf(mo) + 1) + '月' : MOES[MO.indexOf(mo)] + ' ' + y);
  o = o.replace(/(\d[\d.,]*) ?(km|m) away\b/g, (m, v, u) => LANG === 'zh' ? '距你 ' + v + ' ' + u : 'a ' + v + ' ' + u + ' de ti');
  o = o.replace(/, from (?=\d)/g, LANG === 'zh' ? ',从 ' : ', desde ');
  o = o.replace(/(\d{1,2}:\d{2} ?(?:am|pm)?) to (?=\d)/gi, (m, x) => x + (LANG === 'zh' ? ' 至 ' : ' a '));
  o = o.replace(/\b(\d{1,2}:\d{2}) ?(am|pm)\b/gi, (m, tm, ap) => LANG === 'zh' ? (/^a/i.test(ap) ? '上午' : '下午') + tm : tm + ' ' + (/^a/i.test(ap) ? 'a. m.' : 'p. m.'));
  return o;
}
function tr(s) {
  if (LANG === 'en' || !s) return s;
  const m = I18N[LANG]; if (!m) return s;
  const lead = s.match(/^\s*/)[0], trail = s.match(/\s*$/)[0], t = s.trim(); if (!t) return s;
  let r = m.get(t);
  if (r == null) {
    const nums = t.match(I18N_NUM);
    if (nums) { const k = t.replace(I18N_NUM, '{n}'); const v = m.get(k); if (v != null) { let i = 0; r = v.replace(/\{n\}/g, () => nums[i++] != null ? nums[i - 1] : ''); } }
  }
  if (r == null) { const hb = t.match(/^Hosted by (.+?) ?·$/); if (hb) return lead + (LANG === 'zh' ? '主办方 ' : 'Organiza ') + hb[1] + ' ·' + trail; }
  if (r == null) { const d = i18nDate(t); return d === t ? s : lead + d + trail; }
  return lead + i18nDate(r) + trail;
}
const I18N_ORIG = new WeakMap(), I18N_ATTR = ['placeholder', 'title', 'aria-label', 'alt'];
let i18nBusy = false, i18nObs = null;
const i18nSkip = n => { const e = n.nodeType === 1 ? n : n.parentElement; return !e || /^(SCRIPT|STYLE|TEXTAREA|INPUT|CANVAS)$/.test(e.tagName) || !!e.closest('[data-notr],.maplibregl-canvas-container,[contenteditable="true"]'); };
function i18nText(n) {
  if (i18nSkip(n)) return;
  const rec = I18N_ORIG.get(n); let en;
  if (rec && n.data === rec.out) en = rec.en; else en = n.data;
  const out = LANG === 'en' ? en : tr(en);
  I18N_ORIG.set(n, { en, out }); if (n.data !== out) n.data = out;
}
function i18nAttrs(e) {
  if (e.closest && e.closest('[data-notr],.maplibregl-canvas-container')) return;
  for (const a of I18N_ATTR) {
    if (!e.hasAttribute(a)) continue;
    let st = I18N_ORIG.get(e); if (!st) { st = {}; I18N_ORIG.set(e, st); }
    const cur = e.getAttribute(a), rec = st[a]; const en = rec && cur === rec.out ? rec.en : cur, out = LANG === 'en' ? en : tr(en);
    st[a] = { en, out }; if (cur !== out) e.setAttribute(a, out);
  }
}
function i18nWalk(root) {
  if (!root) return;
  if (root.nodeType === 3) { i18nText(root); return; }
  if (root.nodeType !== 1) return;
  i18nAttrs(root);
  const w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  let n; while ((n = w.nextNode())) { if (n.nodeType === 3) i18nText(n); else i18nAttrs(n); }
}
function i18nApplyAll() { i18nBusy = true; try { i18nWalk(document.body); document.documentElement.lang = LANG; } finally { i18nBusy = false; if (i18nObs) i18nObs.takeRecords(); } }
function setLang(l) {
  if (!LANGS.some(x => x[0] === l)) return;
  LANG = l; try { localStorage.setItem('cruise-lang', l); } catch (e) {}
  document.documentElement.lang = l; i18nApplyAll();
}
i18nObs = new MutationObserver(recs => {
  if (i18nBusy) return; i18nBusy = true;
  try { for (const r of recs) { if (r.type === 'childList') r.addedNodes.forEach(i18nWalk); else if (r.type === 'characterData') i18nText(r.target); else if (r.type === 'attributes') i18nAttrs(r.target); } }
  finally { i18nBusy = false; i18nObs.takeRecords(); }
});
i18nObs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: I18N_ATTR });
{ const _al = window.alert.bind(window), _cf = window.confirm.bind(window); window.alert = m => _al(tr(String(m))); window.confirm = m => _cf(tr(String(m))); }
document.documentElement.lang = LANG;
if (LANG !== 'en') i18nApplyAll();


CruiseLauncher.mounted(BETA_VERSION, () => !bootRevealPending && !document.hidden &&
  !CRUISE.active && !DRIVE && !(DEST && !ARRIVED) &&
  !document.querySelector('dialog[open]') &&
  !document.activeElement?.matches('input, textarea, select, [contenteditable="true"]'));
boot(); evClockTick();
