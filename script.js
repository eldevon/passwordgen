
document.addEventListener('DOMContentLoaded', () => {
  const lengthSlider = document.getElementById('length');
  const lengthValue = document.getElementById('length-value');
  const upper = document.getElementById('upper');
  const lower = document.getElementById('lower');
  const number = document.getElementById('number');
  const special = document.getElementById('special');
  const generateBtn = document.getElementById('generate');
  const passwordInput = document.getElementById('password');
  const copyBtn = document.getElementById('copy');
  const strengthIndicator = document.getElementById('strength-indicator');
  const errorDiv = document.getElementById('error');

  // Password strength calculation
  lengthSlider.addEventListener('input', () => {
    lengthValue.textContent = lengthSlider.value;
    updateStrength();
  });

  [upper, lower, number, special].forEach(cbox => {
    cbox.addEventListener('change', updateStrength);
  });

  function updateStrength() {
    const len = parseInt(lengthSlider.value);
    const classes = [upper, lower, number, special].filter(cbox => cbox.checked).length;

    let strength = 'Weak';
    if (len >= 12 && classes >= 3) strength = 'Strong';
    else if (len >= 8 && classes >= 2) strength = 'Medium';

    strengthIndicator.textContent = strength;
    //Password styles setup
    strengthIndicator.style.color =
      strength === 'Strong' ? '#27ae60' :
      strength === 'Medium' ? '#f39c12' : '#e74c3c';
  }

  async function generatePassword() {
    errorDiv.style.display = 'none';
    passwordInput.value = '';

    const params = new URLSearchParams({
      length: lengthSlider.value,
      useUpperCase: upper.checked,
      useLowerCase: lower.checked,
      useNumber: number.checked,
      useSpecialChar: special.checked
    });

    try {
      const response = await fetch(`/api/generate.php?${params}`);
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Bad Request');
      }
      const password = await response.text();
      passwordInput.value = password;
    } catch (err) {
      errorDiv.textContent = err.message;
      errorDiv.style.display = 'block';
    }
  }

  copyBtn.addEventListener('click', () => {
    if (!passwordInput.value) return;
    navigator.clipboard.writeText(passwordInput.value).then(() => {
      const originalText = copyBtn.textContent;
      copyBtn.textContent = 'Copied!';
      setTimeout(() => copyBtn.textContent = originalText, 1500);
    });
  });

  generateBtn.addEventListener('click', generatePassword);

  // Initial strength calc
  updateStrength();
});



