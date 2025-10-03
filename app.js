
document.addEventListener('DOMContentLoaded', function () {
  console.log('JavaScript is running');
  
  // Simple functionality for testing
  const computeBtn = document.getElementById('computeBtn');
  const pdfBtn = document.getElementById('pdfBtn');
  const contentDiv = document.getElementById('content');

  computeBtn.addEventListener('click', function () {
    contentDiv.innerHTML = 'Tax Computation Button Clicked!';
    console.log('Compute Tax Button clicked');
  });

  pdfBtn.addEventListener('click', function () {
    contentDiv.innerHTML = 'PDF Download Button Clicked!';
    console.log('Download PDF Button clicked');
  });
});
