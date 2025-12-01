const minecraftColors = {
    '0': '#000000', '1': '#0000AA', '2': '#00AA00', '3': '#00AAAA',
    '4': '#AA0000', '5': '#AA00AA', '6': '#FFAA00', '7': '#AAAAAA',
    '8': '#555555', '9': '#5555FF', 'a': '#55FF55', 'b': '#55FFFF',
    'c': '#FF5555', 'd': '#FF55FF', 'e': '#FFFF55', 'f': '#FFFFFF'
  };
  
  const colorPresets = {
  'red-blue': ['#FF0000', '#0000FF'],
  'blue-red': ['#0000FF', '#FF0000'],
  'red-green': ['#FF0000', '#00FF00'],
  'green-red': ['#00FF00', '#FF0000'],
  'red-yellow': ['#FF0000', '#FFFF00'],
  'yellow-red': ['#FFFF00', '#FF0000'],
  'blue-yellow': ['#0000FF', '#FFFF00'],
  'yellow-blue': ['#FFFF00', '#0000FF'],
  'purple-green': ['#800080', '#00FF00'],
  'green-purple': ['#00FF00', '#800080'],
  'orange-blue': ['#FFA500', '#0000FF'],
  'blue-orange': ['#0000FF', '#FFA500'],
  'cyan-magenta': ['#00FFFF', '#FF00FF'],
  'magenta-cyan': ['#FF00FF', '#00FFFF'],
  'lime-purple': ['#32CD32', '#800080'],
  'purple-lime': ['#800080', '#32CD32'],
  'pink-blue': ['#FF69B4', '#0000FF'],
  'blue-pink': ['#0000FF', '#FF69B4'],
  'turquoise-coral': ['#40E0D0', '#FF7F50'],
  'coral-turquoise': ['#FF7F50', '#40E0D0'],
  'indigo-yellow': ['#4B0082', '#FFFF00'],
  'yellow-indigo': ['#FFFF00', '#4B0082'],
  'maroon-aqua': ['#800000', '#00FFFF'],
  'aqua-maroon': ['#00FFFF', '#800000'],
  'violet-orange': ['#8A2BE2', '#FFA500'],
  'orange-violet': ['#FFA500', '#8A2BE2'],
  'crimson-teal': ['#DC143C', '#008080'],
  'teal-crimson': ['#008080', '#DC143C'],
  'brown-skyblue': ['#A52A2A', '#87CEEB'],
  'skyblue-brown': ['#87CEEB', '#A52A2A'],
  'black-white': ['#000000', '#FFFFFF'],
  'white-black': ['#FFFFFF', '#000000'],
  'navy-gold': ['#000080', '#FFD700'],
  'gold-navy': ['#FFD700', '#000080'],
  'olive-fuchsia': ['#808000', '#FF00FF'],
  'fuchsia-olive': ['#FF00FF', '#808000'],
  'silver-charcoal': ['#C0C0C0', '#36454F'],
  'charcoal-silver': ['#36454F', '#C0C0C0'],
  'peach-mint': ['#FFDAB9', '#98FF98'],
  'mint-peach': ['#98FF98', '#FFDAB9'],
  'lavender-rose': ['#E6E6FA', '#FF007F'],
  'rose-lavender': ['#FF007F', '#E6E6FA'],
  //more colors
}
;
  
  let customColorPickers = [];
  let startColor = '#000000';
  let endColor = '#FFFFFF';
  
  function initialSetup() {
    document.getElementById('textInput').value = ''; // Clear default text
    updateColorInputs();
    createPresetGrid();
    generateCode();
  }
  
  function formatPresetName(name) {
    const [color1, color2] = name.split('-');
    return `${color1} to ${color2}`;
  }
  
  function createPresetGrid() {
    const grid = document.getElementById('presetGrid');
    const searchInput = document.getElementById('presetSearch');
    
    function renderPresets(filter = '') {
      grid.innerHTML = '';
      
      Object.entries(colorPresets)
        .filter(([name]) => name.toLowerCase().includes(filter.toLowerCase()))
        .forEach(([name, colors]) => {
          const presetItem = document.createElement('div');
          presetItem.className = 'preset-item';
          
          const nameDiv = document.createElement('div');
          nameDiv.className = 'preset-name';
          
          const [firstPart, secondPart] = name.split('-');
          const [firstColor, secondColor] = colors;
          
          nameDiv.innerHTML = `
            <span style="color: ${firstColor}">${firstPart}</span> 
            to 
            <span style="color: ${secondColor}">${secondPart}</span>
          `;
          
          presetItem.appendChild(nameDiv);
          
          presetItem.onclick = () => {
            document.getElementById('colorCount').value = 2;
            updateColorInputs();
            
            setTimeout(() => {
              const colorInputs = document.querySelectorAll('.gradient-color');
              colorInputs[0].value = firstColor;
              colorInputs[1].value = secondColor;
              generateCode();
            }, 50);
          };
          
          grid.appendChild(presetItem);
        });
    }
    
    renderPresets();
    
    searchInput.addEventListener('input', (e) => {
      renderPresets(e.target.value);
    });
  }
  
  function generateCode() {
    const colorInputs = document.querySelectorAll('.gradient-color');
    const colors = Array.from(colorInputs).map(input => input.value);
    generateGradientWithColors(colors);
  }
  
  function updateGradient() {
    generateCode();
  }
  
  document.querySelector('.color-presets-toggle').addEventListener('click', function() {
    const content = document.querySelector('.color-presets-content');
    if (content.style.display === 'none' || !content.style.display) {
      content.style.display = 'block';
      this.querySelector('span').textContent = 'Preset Colors ▲';
    } else {
      content.style.display = 'none';
      this.querySelector('span').textContent = 'Preset Colors ▼';
    }
  });
  
  function updateColorInputs() {
    const count = parseInt(document.getElementById('colorCount').value);
    const container = document.getElementById('colorInputsContainer');
    container.innerHTML = '';
    
    for (let i = 0; i < count; i++) {
      const div = document.createElement('div');
      div.className = 'color-control';
      div.innerHTML = `
        <label>Color ${i + 1}:</label>
        <input type="color" class="gradient-color" data-index="${i}" 
               value="${i === 0 ? '#000000' : i === count - 1 ? '#FFFFFF' : '#' + Math.floor(Math.random()*16777215).toString(16)}" 
               onchange="updateGradient()">
      `;
      container.appendChild(div);
    }
    updateGradient();
  }
  
  function generateGradientWithColors(colors) {
    const text = document.getElementById('textInput').value;
    const density = parseInt(document.getElementById('densityInput').value);
    
    const colorSteps = interpolateColors(colors, Math.max(density, text.length));
    let htmlResult = '';
    let colorPreview = '';
    let minecraftResult = '';
    const stepSize = Math.max(1, Math.floor(text.length / density));
    
    for (let i = 0; i < text.length; i++) {
      const colorIndex = Math.min(Math.floor(i / stepSize), colorSteps.length - 1);
      const color = colorSteps[colorIndex];
      
      if (i % stepSize === 0 || i === 0) {
        htmlResult += color + text[i];
      } else {
        htmlResult += text[i];
      }
      
      colorPreview += `<span style="color: ${color}">${text[i]}</span>`;
      const mcColor = getClosestMinecraftColor(color);
      minecraftResult += `§${mcColor}${text[i]}`;
    }
    
    document.getElementById('htmlPreview').textContent = htmlResult;
    document.getElementById('preview').innerHTML = colorPreview;
    document.getElementById('minecraftPreview').innerHTML = minecraftResult;
  }
  
  function interpolateColors(colors, steps) {
    const result = [];
    const stepSize = 1 / (steps - 1);
    
    for (let i = 0; i < steps; i++) {
      const t = i * stepSize;
      const index = t * (colors.length - 1);
      const start = Math.floor(index);
      const end = Math.min(start + 1, colors.length - 1);
      const ratio = index - start;
      
      const startColor = hexToRgb(colors[start]);
      const endColor = hexToRgb(colors[end]);
      
      const r = Math.round(startColor.r + (endColor.r - startColor.r) * ratio);
      const g = Math.round(startColor.g + (endColor.g - startColor.g) * ratio);
      const b = Math.round(startColor.b + (endColor.b - startColor.b) * ratio);
      
      result.push(rgbToHex(r, g, b));
    }
    
    return result;
  }
  
  function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null;
  }
  
  function rgbToHex(r, g, b) {
    return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
  }
  
  function getClosestMinecraftColor(targetColor) {
    const target = hexToRgb(targetColor);
    let minDistance = Infinity;
    let closestCode = '7';
    
    Object.entries(minecraftColors).forEach(([code, color]) => {
      const current = hexToRgb(color);
      const distance = Math.sqrt(
        Math.pow(current.r - target.r, 2) +
        Math.pow(current.g - target.g, 2) +
        Math.pow(current.b - target.b, 2)
      );
      
      if (distance < minDistance) {
        minDistance = distance;
        closestCode = code;
      }
    });
    
    return closestCode;
  }
  
  function copyToClipboard() {
    const preview = document.getElementById('preview');
    const text = preview.textContent;
    navigator.clipboard.writeText(text).then(() => {
      alert('Copied color code to clipboard!');
    });
  }
  
  function copyMinecraftFormat() {
    const preview = document.getElementById('minecraftPreview');
    const text = preview.textContent;
    navigator.clipboard.writeText(text).then(() => {
      alert('Copied Minecraft format to clipboard!');
    });
  }
  
  // Add new copy function for HTML format
  function copyHTMLFormat() {
    const preview = document.getElementById('htmlPreview');
    const text = preview.textContent;
    navigator.clipboard.writeText(text).then(() => {
      alert('Copied HTML color code to clipboard!');
    });
  }
  
  // Initialize
  document.addEventListener('DOMContentLoaded', function() {
    initialSetup();
    updateColorInputs();
    createPresetGrid();
    generateCode();
  });