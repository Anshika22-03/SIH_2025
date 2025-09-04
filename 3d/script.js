window.onload = () => {
  const scene = document.getElementById('scene');
  const walker = document.getElementById('walker');
  const standing = document.getElementById('standing');
  const options = document.getElementById('options');
  const onlineBtn = document.getElementById('onlineBtn');
  const offlineBtn = document.getElementById('offlineBtn');
  const severityOptions = document.getElementById('severityOptions');
  const mildBtn = document.getElementById('mildBtn');
  const severeBtn = document.getElementById('severeBtn');
  const finalGif = document.getElementById('finalGif');
  const nextBtn = document.getElementById('nextBtn');

  let currentStep = 'road'; // track the current background step

  // Initial states
  standing.classList.add('hidden');
  options.classList.add('hidden');
  severityOptions.classList.add('hidden');
  nextBtn.classList.add('hidden');

  // Step 1: Walker moves
  setTimeout(() => {
    walker.style.left = '50%';
  }, 500);

  // Step 2: div.jpg → show backward.png and Offline/Online buttons
  setTimeout(() => {
    scene.style.backgroundImage = "url('div.png')";
    walker.classList.add('hidden');
    standing.classList.remove('hidden');
    options.classList.remove('hidden');
    currentStep = 'div';
  }, 5000);

  // Online → rural.avif
  onlineBtn.addEventListener('click', () => {
    scene.style.backgroundImage = "url('rural.png')";
    standing.classList.add('hidden');
    finalGif.style.display = 'block';
    nextBtn.classList.remove('hidden');
    options.classList.remove('hidden');
    currentStep = 'rural';
  });

  // Offline → asha.jpg
  offlineBtn.addEventListener('click', () => {
    scene.style.backgroundImage = "url('asha.png')";
    standing.classList.add('hidden');
    nextBtn.classList.remove('hidden');
    options.classList.remove('hidden');
    currentStep = 'asha';
  });

  // Next button click
  nextBtn.addEventListener('click', () => {
    if (currentStep === 'rural' || currentStep === 'asha') {
      scene.style.backgroundImage = "url('ai.png')";
      nextBtn.classList.add('hidden');
      finalGif.style.display = 'none';
      options.classList.add('hidden');
      severityOptions.classList.remove('hidden');
      currentStep = 'ai';
    } else if (currentStep === 'mild') {
      scene.style.backgroundImage = "url('aangan.png')";
      nextBtn.classList.remove('hidden');
      severityOptions.classList.remove('hidden'); // keep Mild/Severe
      currentStep = 'aangan';
    } else if (currentStep === 'aangan') {
      scene.style.backgroundImage = "url('vc.png')";
      nextBtn.classList.add('hidden');
      severityOptions.classList.add('hidden');
      currentStep = 'vc';
    }
  });

  // Mild → mild.jpg
  mildBtn.addEventListener('click', () => {
    scene.style.backgroundImage = "url('mild.png')";
    nextBtn.classList.remove('hidden');
    options.classList.add('hidden');
    currentStep = 'mild';
  });

  // Severe → aangan.avif
  severeBtn.addEventListener('click', () => {
    scene.style.backgroundImage = "url('aangan.png')";
    nextBtn.classList.remove('hidden');
    severityOptions.classList.remove('hidden');
    options.classList.add('hidden');
    currentStep = 'aangan';
  });
};
