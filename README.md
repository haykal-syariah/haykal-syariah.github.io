# haykal-syariah.github.io

<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Emoticon Patah Hati (HTML & CSS)</title>
<style>
  body {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    margin: 0;
    background-color: #f0f4f8;
  }

  .emoticon-wrapper {
    position: relative;
    width: 240px;
    height: 260px;
    display: flex;
    justify-content: center;
  }

  /* Kepala Emoticon */
  .face {
    position: relative;
    width: 200px;
    height: 200px;
    border-radius: 50%;
    background: radial-gradient(circle at 35% 25%, #fff078 0%, #ffd026 55%, #f59e0b 100%);
    box-shadow: 0 15px 30px rgba(245, 158, 11, 0.25), inset 0 -10px 20px rgba(217, 119, 6, 0.3);
  }

  /* Kilau di Dahi */
  .face::before {
    content: '';
    position: absolute;
    top: 12px;
    left: 35px;
    width: 130px;
    height: 60px;
    border-radius: 50%;
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.65) 0%, rgba(255, 255, 255, 0) 100%);
  }

  /* Alis Sedih */
  .eyebrow {
    position: absolute;
    top: 48px;
    width: 44px;
    height: 10px;
    border-top: 6px solid #6b3410;
    border-radius: 50%;
  }
  .eyebrow.left {
    left: 36px;
    transform: rotate(-18deg);
  }
  .eyebrow.right {
    right: 36px;
    transform: rotate(18deg);
  }

  /* Mata */
  .eye {
    position: absolute;
    top: 66px;
    width: 42px;
    height: 44px;
    background: #fff;
    border-radius: 50%;
    overflow: hidden;
    box-shadow: inset 0 4px 6px rgba(0, 0, 0, 0.15);
  }
  .eye.left { left: 38px; }
  .eye.right { right: 38px; }

  /* Kelopak Mata Sedih */
  .eye::before {
    content: '';
    position: absolute;
    top: -12px;
    left: -5px;
    width: 52px;
    height: 24px;
    background: #f5b014;
    border-bottom: 3px solid #6b3410;
    z-index: 2;
  }
  .eye.left::before { transform: rotate(-14deg); }
  .eye.right::before { transform: rotate(14deg); }

  /* Pupil */
  .pupil {
    position: absolute;
    top: 14px;
    left: 9px;
    width: 24px;
    height: 24px;
    background: #451a03;
    border-radius: 50%;
  }
  .pupil::after {
    content: '';
    position: absolute;
    top: 4px;
    left: 4px;
    width: 8px;
    height: 8px;
    background: #fff;
    border-radius: 50%;
  }

  /* Air Mata */
  .tear {
    position: absolute;
    top: 104px;
    width: 24px;
    height: 12px;
    background: rgba(186, 230, 253, 0.9);
    border-radius: 50%;
    box-shadow: 0 2px 4px rgba(56, 189, 248, 0.4);
    z-index: 3;
  }
  .tear.left {
    left: 34px;
    transform: rotate(-15deg);
  }
  .tear.right {
    right: 34px;
    transform: rotate(15deg);
  }

  /* Pipi Merona */
  .cheek {
    position: absolute;
    top: 112px;
    width: 34px;
    height: 18px;
    background: radial-gradient(circle, rgba(249, 115, 22, 0.45) 0%, rgba(249, 115, 22, 0) 70%);
    border-radius: 50%;
  }
  .cheek.left { left: 22px; }
  .cheek.right { right: 22px; }

  /* Mulut Cemberut */
  .mouth {
    position: absolute;
    top: 124px;
    left: 50%;
    transform: translateX(-50%);
    width: 44px;
    height: 22px;
    border-top: 6px solid #6b3410;
    border-radius: 50% 50% 0 0;
  }

  /* Hati Terbelah (Menggunakan SVG di dalam container CSS agar retakan presisi) */
  .heart-container {
    position: absolute;
    bottom: 5px;
    width: 145px;
    height: 125px;
    z-index: 4;
    filter: drop-shadow(0 8px 12px rgba(153, 27, 27, 0.3));
  }

  .heart-left {
    transform-origin: bottom right;
    transform: rotate(-4deg) translateX(-2px);
    animation: breakLeft 2s infinite alternate ease-in-out;
  }

  .heart-right {
    transform-origin: bottom left;
    transform: rotate(4deg) translateX(2px);
    animation: breakRight 2s infinite alternate ease-in-out;
  }

  /* Tangan Kuning Memegang Hati */
  .hand {
    position: absolute;
    bottom: 34px;
    width: 36px;
    height: 46px;
    background: radial-gradient(circle at 30% 30%, #fde047, #eab308);
    border-radius: 18px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2), inset -3px -3px 6px rgba(161, 98, 7, 0.4);
    z-index: 5;
  }
  .hand.left {
    left: 36px;
    transform: rotate(-15deg);
  }
  .hand.right {
    right: 36px;
    transform: rotate(15deg);
  }

  /* Detail Jari */
  .hand::before, .hand::after {
    content: '';
    position: absolute;
    width: 24px;
    height: 11px;
    background: inherit;
    border-radius: 10px;
    box-shadow: 0 2px 3px rgba(161, 98, 7, 0.4);
  }
  .hand.left::before { top: 12px; left: 14px; }
  .hand.left::after { top: 24px; left: 14px; }

  .hand.right::before { top: 12px; right: 14px; }
  .hand.right::after { top: 24px; right: 14px; }

  /* Animasi Halus Hati Terbelah */
  @keyframes breakLeft {
    0% { transform: rotate(-2deg) translateX(0); }
    100% { transform: rotate(-6deg) translateX(-3px); }
  }
  @keyframes breakRight {
    0% { transform: rotate(2deg) translateX(0); }
    100% { transform: rotate(6deg) translateX(3px); }
  }
</style>
</head>
<body>

<div class="emoticon-wrapper">
  <!-- Wajah -->
  <div class="face">
    <div class="eyebrow left"></div>
    <div class="eyebrow right"></div>
    
    <div class="eye left"><div class="pupil"></div></div>
    <div class="eye right"><div class="pupil"></div></div>
    
    <div class="tear left"></div>
    <div class="tear right"></div>
    
    <div class="cheek left"></div>
    <div class="cheek right"></div>
    
    <div class="mouth"></div>
  </div>

  <!-- Hati Terbelah -->
  <div class="heart-container">
    <svg viewBox="0 0 200 180" width="100%" height="100%">
      <defs>
        <radialGradient id="heartGrad" cx="35%" cy="25%" r="70%">
          <stop offset="0%" stop-color="#ff6b6b" />
          <stop offset="50%" stop-color="#ef4444" />
          <stop offset="100%" stop-color="#991b1b" />
        </radialGradient>
      </defs>
      <!-- Belahan Kiri -->
      <path class="heart-left" fill="url(#heartGrad)" d="M98,42 C85,15 45,10 25,35 C5,60 15,100 96,165 L86,120 L102,95 L84,70 Z" />
      <!-- Belahan Kanan -->
      <path class="heart-right" fill="url(#heartGrad)" d="M104,42 C117,15 157,10 177,35 C197,60 187,100 104,165 L94,120 L110,95 L92,70 Z" />
    </svg>
  </div>

  <!-- Tangan -->
  <div class="hand left"></div>
  <div class="hand right"></div>
</div>

</body>
</html>
