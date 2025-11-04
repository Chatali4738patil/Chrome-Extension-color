const btn = document.querySelector('.changeColorBtn');
const colorGrid = document.querySelector('.colorGrid');
const colorValue = document.querySelector('.colorValue');

btn.addEventListener('click', async () => {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    // ✅ Use await directly (no callback)
    const injectionResults = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: pickColor, // correct key (not "function")
    });

    console.log('Injection results:', injectionResults);

    if (!injectionResults || !Array.isArray(injectionResults)) {
      throw new Error('Injection did not return an array.');
    }

    const data = injectionResults[0];
    if (data && data.result) {
      const color = data.result.sRGBHex;
      colorGrid.style.backgroundColor = color;
      colorValue.textContent = color;

      await navigator.clipboard.writeText(color);
      console.log(`Copied color: ${color}`);
    } else {
      console.warn('No color result returned from script.');
    }
  } catch (err) {
    console.error('Error:', err);
  }
});

async function pickColor() {
  try {
    const eyeDropper = new EyeDropper();
    return await eyeDropper.open();
  } catch (err) {
    console.error('EyeDropper failed:', err);
  }
}
