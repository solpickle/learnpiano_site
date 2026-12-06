const SVG = "http://www.w3.org/2000/svg";
let diagramInstance = 0;
function nextDiagramId(prefix) { diagramInstance += 1; return `${prefix}-${diagramInstance}`; }
export function createFingerNumberingDiagram(doc = globalThis.document) {
  const figure = doc.createElement("figure"); figure.className = "technique-diagram finger-numbering-diagram";
  const svg = doc.createElementNS(SVG, "svg"); svg.setAttribute("viewBox", "0 0 360 222"); svg.setAttribute("role", "img");
  const titleId = nextDiagramId("finger-hands-title"); const descriptionId = nextDiagramId("finger-hands-description");
  svg.setAttribute("aria-labelledby", `${titleId} ${descriptionId}`); svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
  svg.append(svgEl(doc,"title",{id:titleId},"Finger numbers for both hands"), svgEl(doc,"desc",{id:descriptionId},"Two simplified palm-side hands. The thumbs face inward toward one another. Both thumbs are finger 1; the index fingers are 2, middle fingers 3, ring fingers 4 and little fingers 5."));
  drawHand(svg, doc, "left", "translate(0 18)");
  drawHand(svg, doc, "right", "translate(360 18) scale(-1 1)");
  svg.append(svgEl(doc,"text",{class:"hand-diagram-label",x:75,y:207,"text-anchor":"middle"},"Left hand"), svgEl(doc,"text",{class:"hand-diagram-label",x:285,y:207,"text-anchor":"middle"},"Right hand"));
  figure.append(svg);
  const key = doc.createElement("figcaption"); key.textContent = "1 Thumb · 2 Index · 3 Middle · 4 Ring · 5 Little. Both hands use the same numbering."; figure.append(key);
  return figure;
}
function drawHand(svg, doc, hand, transform) {
  const group = doc.createElementNS(SVG,"g"); group.setAttribute("transform",transform); group.setAttribute("class",`hand-silhouette hand-${hand}`);
  group.append(svgEl(doc,"path",{class:"hand-palm",d:"M 40 83 C 31 91 34 118 42 143 L 47 169 L 111 169 L 116 142 C 124 119 128 96 117 82 L 101 93 L 83 89 L 64 91 Z"}));
  for (const [x,y,w,h] of [[31,48,23,66],[54,22,24,83],[78,5,24,100],[102,29,23,79]]) group.append(svgEl(doc,"rect",{class:"hand-finger",x,y,width:w,height:h,rx:11}));
  group.append(svgEl(doc,"path",{class:"hand-thumb",d:"M 105 105 L 127 76 Q 136 65 144 73 Q 151 80 144 90 L 122 122 Q 115 131 106 126 Z"}));
  const markers = [{x:136,y:85,n:1},{x:113,y:50,n:2},{x:90,y:35,n:3},{x:66,y:52,n:4},{x:42,y:73,n:5}];
  for (const marker of markers) {
    group.append(svgEl(doc,"circle",{class:`hand-number-disc ${marker.n===1?"is-thumb":""}`,cx:marker.x,cy:marker.y,r:11}));
    const counterMirror = hand === "right" ? { transform: `translate(${marker.x * 2} 0) scale(-1 1)` } : {};
    group.append(svgEl(doc,"text",{class:"hand-number-text",x:marker.x,y:marker.y+6,"text-anchor":"middle",...counterMirror},marker.n));
  }
  svg.append(group);
}
export function createPostureDiagram(doc = globalThis.document) {
  const figure=doc.createElement("figure"); figure.className="technique-diagram posture-diagram";
  const titleId = nextDiagramId("posture-title"); const descriptionId = nextDiagramId("posture-description");
  const svg=doc.createElementNS(SVG,"svg"); svg.setAttribute("viewBox","0 0 360 180"); svg.setAttribute("role","img"); svg.setAttribute("aria-labelledby",`${titleId} ${descriptionId}`); svg.setAttribute("preserveAspectRatio","xMidYMid meet");
  svg.append(svgEl(doc,"title",{id:titleId},"A comfortable side view at the keyboard"),svgEl(doc,"desc",{id:descriptionId},"A seated player on a stable chair, with a relaxed shoulder and forearm extending comfortably toward the keys near key height. The bent legs end in feet resting on a stable floor or support."));
  svg.append(svgEl(doc,"rect",{class:"posture-keyboard",x:205,y:80,width:140,height:20,rx:2}),svgEl(doc,"line",{class:"posture-key",x1:230,y1:81,x2:230,y2:99}),svgEl(doc,"line",{class:"posture-key",x1:254,y1:81,x2:254,y2:99}),svgEl(doc,"line",{class:"posture-key",x1:278,y1:81,x2:278,y2:99}),svgEl(doc,"line",{class:"posture-key",x1:302,y1:81,x2:302,y2:99}),svgEl(doc,"line",{class:"posture-keyboard",x1:216,y1:101,x2:216,y2:119}),svgEl(doc,"line",{class:"posture-keyboard",x1:334,y1:101,x2:334,y2:119}));
  svg.append(svgEl(doc,"line",{class:"posture-chair",x1:91,y1:104,x2:138,y2:104}),svgEl(doc,"line",{class:"posture-chair",x1:99,y1:104,x2:99,y2:146}),svgEl(doc,"line",{class:"posture-chair",x1:132,y1:104,x2:132,y2:146}),svgEl(doc,"line",{class:"posture-chair",x1:83,y1:64,x2:83,y2:103}));
  svg.append(svgEl(doc,"circle",{class:"posture-person",cx:119,cy:37,r:16}),svgEl(doc,"path",{class:"posture-person",d:"M 113 54 Q 104 72 108 99 L 146 103 L 156 91 L 145 80 L 133 62 Z"}),svgEl(doc,"path",{class:"posture-limbs-back",d:"M 128 100 L 151 111 L 151 137 Q 151 144 146 144 L 135 144"}),svgEl(doc,"path",{class:"posture-limbs",d:"M 109 70 Q 128 76 154 82 L 206 86 M 127 100 L 169 109 L 169 138 Q 169 145 161 145 L 143 145"}));
  svg.append(svgEl(doc,"line",{class:"posture-guide",x1:142,y1:80,x2:204,y2:80}),svgEl(doc,"line",{class:"posture-guide",x1:167,y1:153,x2:204,y2:153}),svgEl(doc,"line",{class:"posture-floor",x1:85,y1:148,x2:205,y2:148}));
  svg.append(svgEl(doc,"text",{class:"posture-label",x:10,y:29},"Shoulders easy"),svgEl(doc,"text",{class:"posture-label",x:207,y:72},"Forearms near key height"),svgEl(doc,"text",{class:"posture-label",x:207,y:159},"Feet supported"));
  figure.append(svg); const caption=doc.createElement("figcaption"); caption.textContent="A flexible starting point, not a fixed measurement. Adjust the seat and stand to suit your body."; figure.append(caption); return figure;
}
function svgEl(doc,name,attributes,text){const el=doc.createElementNS(SVG,name);for(const[k,v]of Object.entries(attributes))el.setAttribute(k,String(v));if(text!==undefined)el.textContent=text;return el;}
