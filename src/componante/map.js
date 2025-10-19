import { Deck } from "@deck.gl/core";
import { ScatterplotLayer } from "@deck.gl/layers";

const INITIAL_VIEW_STATE = {
  latitude: 7.3697,
  longitude: 12.3547,
  zoom: 15,
};

const deckInstance = new Deck({
  initialViewState: INITIAL_VIEW_STATE,
  controller: true,
  layers: [
    new ScatterplotLayer({
      data: [{ position: [-122.45, 37.8], color: [255, 0, 0], radius: 100 }],
      getPosition: (d) => d.position,
      getFillColor: (d) => d.color,
      getRadius: (d) => d.radius,
    }),
  ],
});
deckInstance.setProps({ width: "100%", height: "100%" });
deckInstance.redraw();
export default deckInstance;
