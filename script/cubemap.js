import { Viewer } from '@photo-sphere-viewer/core';

const viewer = new Viewer({
  container: document.getElementById('viewer'),
  panorama: 'assets/panorama.png',
  defaultYaw: 1.03,
  defaultPitch: 0,
  navbar: false,
  mousewheel: false,
  touchmoveTwoFingers: true,
  minFov: 80,
  maxFov: 80,
});

function irPunto(yaw, pitch) {
  viewer.animate({
    yaw: yaw,
    pitch: pitch,
    speed: '30rpm',
  });
}

window.irPunto = irPunto;
window.viewer = viewer;

//console.log(viewer.getPosition());