import { getBirdAnimationProfile } from './birdAnimation';

/**
 * Bespoke, anatomically distinct Canvas renderers for each of the 8 real bird species.
 * Every bird has its own authentic body silhouette, plumage pattern, beak geometry,
 * tail structure, and animated flapping wing—never a recoloured generic clone.
 */

function drawKingfisher(ctx, anim) {
  const w = anim.wingAngle;
  const tail = anim.tailWave;

  // Short cobalt-blue tail
  ctx.fillStyle = '#0B5387';
  ctx.beginPath();
  ctx.moveTo(-14, 1);
  ctx.lineTo(-27, -2 + tail * 0.4);
  ctx.lineTo(-25, 6 + tail * 0.4);
  ctx.lineTo(-14, 6);
  ctx.closePath();
  ctx.fill();

  // Compact teardrop body — rufous orange belly
  ctx.fillStyle = '#E96D24';
  ctx.beginPath();
  ctx.ellipse(-1, 2, 16.5, 12.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Cobalt & electric turquoise back
  ctx.fillStyle = '#0C76AF';
  ctx.beginPath();
  ctx.ellipse(-2, -3.5, 16, 9, -0.06, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#24BBD7';
  ctx.beginPath();
  ctx.ellipse(-3, -4.5, 11.5, 4.5, -0.06, 0, Math.PI * 2);
  ctx.fill();

  // Crisp white neck patch
  ctx.fillStyle = '#FFFBF5';
  ctx.beginPath();
  ctx.ellipse(7.5, 1, 4.5, 4, 0.2, 0, Math.PI * 2);
  ctx.fill();

  // Cobalt crown & orange cheek
  ctx.fillStyle = '#0A699E';
  ctx.beginPath();
  ctx.arc(11, -5.5, 8.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#E96D24';
  ctx.beginPath();
  ctx.ellipse(10.5, -2.5, 5, 3.3, 0, 0, Math.PI * 2);
  ctx.fill();

  // Animated turquoise-blue wing
  ctx.save();
  ctx.translate(-3, -2);
  ctx.rotate(w * 0.95);
  ctx.fillStyle = '#085A8C';
  ctx.strokeStyle = '#33C6E2';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(-2, -2, 13.5, 6.2, -0.22, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Signature long straight black dagger beak
  ctx.fillStyle = '#1B242B';
  ctx.beginPath();
  ctx.moveTo(18, -7.2);
  ctx.lineTo(39, -4.2);
  ctx.lineTo(18, -1.6);
  ctx.closePath();
  ctx.fill();

  // Eye
  ctx.fillStyle = '#101518';
  ctx.beginPath();
  ctx.arc(14.5, -6.5, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(15.3, -7.3, 0.85, 0, Math.PI * 2);
  ctx.fill();

  // Coral-red tucked feet
  ctx.strokeStyle = '#D94E28';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 14);
  ctx.lineTo(2, 17);
  ctx.stroke();
}

function drawPeacock(ctx, anim) {
  const w = anim.wingAngle;
  const tail = anim.tailWave;

  // Flowing emerald peacock train rippling behind
  ctx.save();
  ctx.fillStyle = '#1D8C58';
  ctx.beginPath();
  ctx.moveTo(-10, 2);
  ctx.quadraticCurveTo(-28, -2 + tail * 0.5, -48, 3 + tail);
  ctx.quadraticCurveTo(-30, 12 + tail * 0.6, -10, 9);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#28AF6F';
  ctx.beginPath();
  ctx.moveTo(-10, 0);
  ctx.quadraticCurveTo(-26, -7 + tail * 0.4, -44, -4 + tail * 0.9);
  ctx.quadraticCurveTo(-26, 4 + tail * 0.4, -10, 6);
  ctx.closePath();
  ctx.fill();

  // Glowing golden-blue eyespots (ocelli) along the train
  const spots = [
    [-39, -1 + tail * 0.85],
    [-32, 6 + tail * 0.65],
    [-23, 2 + tail * 0.4],
  ];
  for (const [sx, sy] of spots) {
    ctx.fillStyle = '#E6B83A';
    ctx.beginPath();
    ctx.ellipse(sx, sy, 4.2, 2.7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#145EA8';
    ctx.beginPath();
    ctx.ellipse(sx + 0.4, sy, 2.3, 1.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Iridescent royal-blue body
  ctx.fillStyle = '#13549D';
  ctx.beginPath();
  ctx.ellipse(-1, 3, 15, 10.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Arched royal-blue neck & head
  ctx.fillStyle = '#114EA0';
  ctx.beginPath();
  ctx.moveTo(8, 2);
  ctx.quadraticCurveTo(15, -4, 17, -14);
  ctx.arc(17, -14, 6.2, 0, Math.PI * 2);
  ctx.fill();

  // Delicate 3-plume golden-teal crest
  ctx.strokeStyle = '#164A8A';
  ctx.lineWidth = 1.3;
  const plumes = [
    [14, -19, 10, -27],
    [16.5, -20, 16, -29],
    [19, -19, 21, -27],
  ];
  for (const [x1, y1, x2, y2] of plumes) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.fillStyle = '#23B89E';
    ctx.beginPath();
    ctx.arc(x2, y2, 1.9, 0, Math.PI * 2);
    ctx.fill();
  }

  // Animated bronze-scalloped wing
  ctx.save();
  ctx.translate(-3, 0);
  ctx.rotate(w * 0.9);
  ctx.fillStyle = '#B88D4E';
  ctx.strokeStyle = '#5D4422';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(-1, -1, 14.5, 7, -0.18, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // White eye patch & eye
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.ellipse(18.5, -14.2, 3.2, 2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#101820';
  ctx.beginPath();
  ctx.arc(19, -14.2, 1.5, 0, Math.PI * 2);
  ctx.fill();

  // Horn-grey beak
  ctx.fillStyle = '#BAC4CC';
  ctx.beginPath();
  ctx.moveTo(22.5, -15.5);
  ctx.lineTo(31, -13);
  ctx.lineTo(22.5, -11);
  ctx.closePath();
  ctx.fill();
}

function drawParrot(ctx, anim) {
  const w = anim.wingAngle;
  const tail = anim.tailWave;

  // Long tapered green-blue parakeet tail
  ctx.fillStyle = '#2A9A58';
  ctx.beginPath();
  ctx.moveTo(-13, 4);
  ctx.lineTo(-42, 12 + tail);
  ctx.lineTo(-39, 16 + tail);
  ctx.lineTo(-11, 9);
  ctx.closePath();
  ctx.fill();

  // Emerald-green parrot body
  ctx.fillStyle = '#39B44A';
  ctx.beginPath();
  ctx.ellipse(-1, 2, 17, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#7CE05A';
  ctx.beginPath();
  ctx.ellipse(1, 5.5, 12, 6.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Rounded bright-green parrot head
  ctx.fillStyle = '#45C353';
  ctx.beginPath();
  ctx.arc(13, -6, 10, 0, Math.PI * 2);
  ctx.fill();

  // Rose-ringed parakeet collar (rose + black ring)
  ctx.strokeStyle = '#18201B';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(11.5, -3.5, 8.5, 0.35, 1.85);
  ctx.stroke();
  ctx.strokeStyle = '#EA5B7B';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(11.5, -5.5, 8.5, 0.35, 1.85);
  ctx.stroke();

  // Animated swept lime-emerald wing
  ctx.save();
  ctx.translate(-3, -1);
  ctx.rotate(w * 1.0);
  ctx.fillStyle = '#208A3A';
  ctx.strokeStyle = '#9CE869';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(-2, -1, 14.5, 7, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Signature curved crimson hooked parrot beak
  ctx.fillStyle = '#DA2B25';
  ctx.beginPath();
  ctx.moveTo(21, -10.5);
  ctx.quadraticCurveTo(32, -10.5, 29.5, -1);
  ctx.quadraticCurveTo(26, -4.5, 20.5, -4);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#221E1F';
  ctx.beginPath();
  ctx.arc(23.5, -3.2, 3.2, 0, Math.PI);
  ctx.fill();

  // Yellow-ringed bright eye
  ctx.fillStyle = '#FDE68A';
  ctx.beginPath();
  ctx.arc(16, -7.8, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#121814';
  ctx.beginPath();
  ctx.arc(16.4, -7.8, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(17, -8.4, 0.65, 0, Math.PI * 2);
  ctx.fill();
}

function drawHummingbird(ctx, anim) {
  const w = anim.wingAngle;
  const tail = anim.tailWave;

  // Ultra-fast translucent back wing blur
  ctx.save();
  ctx.translate(-2, -3);
  ctx.rotate(-0.55 - w * 1.35);
  ctx.fillStyle = 'rgba(46, 175, 155, 0.38)';
  ctx.beginPath();
  ctx.ellipse(-5, -10, 15, 5.5, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Forked dark teal tail
  ctx.fillStyle = '#113A42';
  ctx.beginPath();
  ctx.moveTo(-11, 2);
  ctx.lineTo(-27, 9 + tail);
  ctx.lineTo(-20, 4 + tail * 0.5);
  ctx.lineTo(-26, 15 + tail);
  ctx.lineTo(-9, 6);
  ctx.closePath();
  ctx.fill();

  // Petite shimmering emerald body
  ctx.fillStyle = '#1E9E65';
  ctx.beginPath();
  ctx.ellipse(0, 1, 13.5, 8.5, -0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#E8F5F0';
  ctx.beginPath();
  ctx.ellipse(0, 4.5, 10, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Emerald head + glowing ruby-crimson gorget throat
  ctx.fillStyle = '#1AA869';
  ctx.beginPath();
  ctx.arc(12, -5.5, 7.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#DE1E4A';
  ctx.beginPath();
  ctx.ellipse(12.5, -0.5, 6.2, 3.8, -0.1, 0, Math.PI * 2);
  ctx.fill();

  // Ultra-fast humming front wing (translucent motion-blur arc)
  ctx.save();
  ctx.translate(-1, -2);
  ctx.rotate(-0.35 + w * 1.4);
  ctx.fillStyle = 'rgba(24, 134, 120, 0.72)';
  ctx.strokeStyle = '#7CEAD6';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.ellipse(-3, -11, 16, 5.2, -0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Needle-like slender black bill
  ctx.strokeStyle = '#1A2024';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(19, -6.2);
  ctx.lineTo(39, -5.5);
  ctx.stroke();

  // Eye & white post-ocular dot
  ctx.fillStyle = '#101518';
  ctx.beginPath();
  ctx.arc(14.5, -6.8, 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(15.1, -7.3, 0.75, 0, Math.PI * 2);
  ctx.fill();
}

function drawEagle(ctx, anim) {
  const w = anim.wingAngle;
  const tail = anim.tailWave;

  // Rear broad soaring wing
  ctx.save();
  ctx.translate(0, -4);
  ctx.rotate(-0.22 - w * 0.7);
  ctx.fillStyle = '#4B301B';
  ctx.beginPath();
  ctx.ellipse(-6, -12, 18, 8.5, -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Broad fan-shaped brown eagle tail
  ctx.fillStyle = '#4B321E';
  ctx.beginPath();
  ctx.moveTo(-14, 1);
  ctx.lineTo(-34, -4 + tail);
  ctx.lineTo(-32, 9 + tail);
  ctx.lineTo(-14, 8);
  ctx.closePath();
  ctx.fill();

  // Large muscular brown eagle body
  ctx.fillStyle = '#533721';
  ctx.beginPath();
  ctx.ellipse(0, 3, 19.5, 13, 0, 0, Math.PI * 2);
  ctx.fill();

  // Golden-hackled head & nape (Golden Eagle!)
  ctx.fillStyle = '#7C5328';
  ctx.beginPath();
  ctx.arc(15, -5.5, 9.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#CCA042';
  ctx.beginPath();
  ctx.ellipse(11, -10.5, 6.8, 3.8, -0.3, 0, Math.PI * 2);
  ctx.fill();

  // Broad front wing with splayed primary feathers
  ctx.save();
  ctx.translate(-2, -1);
  ctx.rotate(w * 0.9);
  ctx.fillStyle = '#6D4829';
  ctx.strokeStyle = '#382314';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(-2, -4, 19.5, 9.5, -0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Primary wingtip fingers
  ctx.strokeStyle = '#4A311D';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-16, -9);
  ctx.lineTo(-24, -14);
  ctx.moveTo(-12, -12);
  ctx.lineTo(-19, -18);
  ctx.stroke();
  ctx.restore();

  // Yellow cere & fierce hooked raptorial beak
  ctx.fillStyle = '#EBB934';
  ctx.beginPath();
  ctx.rect(22.5, -8.8, 5, 5.2);
  ctx.fill();
  ctx.fillStyle = '#2B3034';
  ctx.beginPath();
  ctx.moveTo(26.5, -8.8);
  ctx.quadraticCurveTo(35.5, -8.5, 33, -0.5);
  ctx.quadraticCurveTo(30, -3.8, 26.5, -3.5);
  ctx.closePath();
  ctx.fill();

  // Fierce brow & amber eagle eye
  ctx.fillStyle = '#F2C14E';
  ctx.beginPath();
  ctx.arc(18.5, -6.8, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#14110F';
  ctx.beginPath();
  ctx.arc(19, -6.8, 1.3, 0, Math.PI * 2);
  ctx.fill();

  // Yellow talons
  ctx.strokeStyle = '#E4B538';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-1, 15);
  ctx.lineTo(-3, 19);
  ctx.moveTo(4, 15);
  ctx.lineTo(3, 19);
  ctx.stroke();
}

function drawOwl(ctx, anim) {
  const w = anim.wingAngle;
  const tail = anim.tailWave;

  // Short rounded barred tail
  ctx.fillStyle = '#7A563A';
  ctx.beginPath();
  ctx.moveTo(-14, 3);
  ctx.lineTo(-28, 2 + tail);
  ctx.lineTo(-26, 10 + tail);
  ctx.lineTo(-14, 10);
  ctx.closePath();
  ctx.fill();

  // Plump rounded owl body
  ctx.fillStyle = '#B58D63';
  ctx.beginPath();
  ctx.ellipse(-2, 4, 18.5, 14.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#EADAC2';
  ctx.beginPath();
  ctx.ellipse(2, 7.5, 12.5, 9.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Broad rounded silent-flight wing with pale spots
  ctx.save();
  ctx.translate(-5, 1);
  ctx.rotate(w * 0.85);
  ctx.fillStyle = '#8B6242';
  ctx.strokeStyle = '#583C26';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(-2, -1, 16, 8.8, -0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#EBDCC6';
  ctx.beginPath();
  ctx.arc(-6, -2, 2, 0, Math.PI * 2);
  ctx.arc(1, -4, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Large iconic round owl head
  ctx.fillStyle = '#996D49';
  ctx.beginPath();
  ctx.arc(13, -6, 13.5, 0, Math.PI * 2);
  ctx.fill();

  // Prominent pale facial disc
  ctx.fillStyle = '#EFE2CE';
  ctx.strokeStyle = '#6E4B32';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(15.5, -5.5, 10.5, 9.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Huge expressive dark owl eyes
  ctx.fillStyle = '#18120E';
  ctx.beginPath();
  ctx.arc(12.2, -6.5, 3.8, 0, Math.PI * 2);
  ctx.arc(21.2, -6.5, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(13.2, -7.6, 1.2, 0, Math.PI * 2);
  ctx.arc(22.1, -7.6, 1.1, 0, Math.PI * 2);
  ctx.fill();

  // Small tucked golden beak
  ctx.fillStyle = '#E4B33D';
  ctx.beginPath();
  ctx.moveTo(16, -4);
  ctx.lineTo(18.5, 1.2);
  ctx.lineTo(20, -4);
  ctx.closePath();
  ctx.fill();
}

function drawJunglefowl(ctx, anim) {
  const w = anim.wingAngle;
  const tail = anim.tailWave;

  // Arched glossy purplish-black sickle tail feathers
  ctx.fillStyle = '#19182D';
  ctx.beginPath();
  ctx.moveTo(-12, 1);
  ctx.quadraticCurveTo(-24, -14 + tail, -35, -3 + tail);
  ctx.quadraticCurveTo(-24, -4 + tail * 0.5, -12, 6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#2C2850';
  ctx.beginPath();
  ctx.moveTo(-12, 4);
  ctx.quadraticCurveTo(-24, -4 + tail, -33, 8 + tail);
  ctx.quadraticCurveTo(-22, 5 + tail * 0.5, -11, 9);
  ctx.closePath();
  ctx.fill();

  // Fiery orange-red junglefowl body & golden hackles
  ctx.fillStyle = '#D9531E';
  ctx.beginPath();
  ctx.ellipse(-1, 3, 17, 12.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#F29C24';
  ctx.beginPath();
  ctx.ellipse(5, -1, 11, 8.5, -0.25, 0, Math.PI * 2);
  ctx.fill();

  // Dark glossy barred wing
  ctx.save();
  ctx.translate(-3, 0);
  ctx.rotate(w * 0.95);
  ctx.fillStyle = '#25202E';
  ctx.strokeStyle = '#DE832E';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(-2, -1, 14, 7.2, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Upright golden neck & bare crimson face
  ctx.fillStyle = '#EE8F22';
  ctx.beginPath();
  ctx.arc(14, -7.5, 8.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#D42626';
  ctx.beginPath();
  ctx.arc(16.5, -7.5, 5.6, 0, Math.PI * 2);
  ctx.fill();

  // Iconic scalloped crimson comb with bright YELLOW central patch!
  ctx.fillStyle = '#DC2626';
  ctx.beginPath();
  ctx.moveTo(10, -13);
  ctx.quadraticCurveTo(10, -21, 15, -17.5);
  ctx.quadraticCurveTo(18, -22.5, 21.5, -16);
  ctx.quadraticCurveTo(25, -18, 22.5, -11.5);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#FCD34D';
  ctx.beginPath();
  ctx.ellipse(16.5, -15, 3.6, 2.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Red wattle under chin
  ctx.fillStyle = '#DC2626';
  ctx.beginPath();
  ctx.ellipse(19, -1, 2.6, 3.6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Curved horn beak
  ctx.fillStyle = '#DBA956';
  ctx.beginPath();
  ctx.moveTo(21.5, -9);
  ctx.lineTo(31, -6.5);
  ctx.lineTo(21.5, -4.5);
  ctx.closePath();
  ctx.fill();

  // Eye
  ctx.fillStyle = '#FDE047';
  ctx.beginPath();
  ctx.arc(17.5, -8.5, 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#141210';
  ctx.beginPath();
  ctx.arc(18, -8.5, 1.2, 0, Math.PI * 2);
  ctx.fill();
}

function drawBlueMagpie(ctx, anim) {
  const w = anim.wingAngle;
  const tail = anim.tailWave;

  // Dramatic extra-long cerulean-blue tail with crisp WHITE tips!
  ctx.fillStyle = '#1676C8';
  ctx.beginPath();
  ctx.moveTo(-12, 2);
  ctx.lineTo(-47, 11 + tail);
  ctx.lineTo(-44, 16 + tail);
  ctx.lineTo(-10, 8);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(-47, 11 + tail);
  ctx.lineTo(-37, 8.5 + tail * 0.8);
  ctx.lineTo(-35, 13.5 + tail * 0.8);
  ctx.lineTo(-44, 16 + tail);
  ctx.closePath();
  ctx.fill();

  // Vibrant cerulean-blue body
  ctx.fillStyle = '#1D8ADB';
  ctx.beginPath();
  ctx.ellipse(-1, 2, 16.5, 11.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4EADF2';
  ctx.beginPath();
  ctx.ellipse(1, 5.5, 12, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Rich chestnut-brown hooded head
  ctx.fillStyle = '#7D3220';
  ctx.beginPath();
  ctx.arc(14, -6, 9.2, 0, Math.PI * 2);
  ctx.fill();

  // Animated chestnut-brown wing
  ctx.save();
  ctx.translate(-2, -1);
  ctx.rotate(w * 0.95);
  ctx.fillStyle = '#8C3B26';
  ctx.strokeStyle = '#B85D42';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(-2, -1, 14.5, 6.8, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Signature coral-red stout beak
  ctx.fillStyle = '#E94B3C';
  ctx.beginPath();
  ctx.moveTo(21.5, -8.8);
  ctx.lineTo(35.5, -5.8);
  ctx.lineTo(21.5, -2.5);
  ctx.closePath();
  ctx.fill();

  // Coral-red eye-ring & eye
  ctx.fillStyle = '#E94B3C';
  ctx.beginPath();
  ctx.arc(17.2, -7.2, 3.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#161311';
  ctx.beginPath();
  ctx.arc(17.2, -7.2, 2.0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(17.9, -7.8, 0.7, 0, Math.PI * 2);
  ctx.fill();

  // Signature coral-red trailing legs
  ctx.strokeStyle = '#E94B3C';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-2, 12);
  ctx.lineTo(-9, 20);
  ctx.moveTo(3, 12);
  ctx.lineTo(-3, 20);
  ctx.stroke();
}

const RENDERERS = {
  kingfisher: drawKingfisher,
  peacock: drawPeacock,
  parrot: drawParrot,
  hummingbird: drawHummingbird,
  eagle: drawEagle,
  owl: drawOwl,
  junglefowl: drawJunglefowl,
  'blue-magpie': drawBlueMagpie,
};

/**
 * Render the chosen bird species at (x, y) with smooth pitch rotation and species-authentic wing animation.
 */
export function renderBirdSpecies(ctx, bird, birdId, anim, scale = 1) {
  const drawFn = RENDERERS[birdId] || drawKingfisher;
  ctx.save();
  ctx.translate(bird.x, bird.y);
  ctx.rotate(bird.rotation || 0);
  if (scale !== 1) ctx.scale(scale, scale);
  drawFn(ctx, anim);
  ctx.restore();
}

export function getBirdParticleColors(birdId) {
  return getBirdAnimationProfile(birdId).particleColors;
}
