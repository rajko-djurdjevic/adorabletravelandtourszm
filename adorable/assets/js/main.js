document.addEventListener('DOMContentLoaded', () => {
  const currencySwitch = document.getElementById('currencySwitch');
  const priceElementsUSD = document.querySelectorAll('.price.usd');
  const priceElementsZMW = document.querySelectorAll('.price.zmw');

  function updatePrices() {
    const selected = currencySwitch.value;
    if (selected === 'USD') {
      priceElementsUSD.forEach(el => el.style.display = 'block');
      priceElementsZMW.forEach(el => el.style.display = 'none');
    } else {
      priceElementsUSD.forEach(el => el.style.display = 'none');
      priceElementsZMW.forEach(el => el.style.display = 'block');
    }
  }

  updatePrices();
  currencySwitch.addEventListener('change', updatePrices);

  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.8s';
  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 100);
});