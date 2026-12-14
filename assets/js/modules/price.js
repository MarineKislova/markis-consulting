export async function initPrices() {
  try {
    // Укажи путь относительно корня сайта (или текущей HTML-страницы)
    const response = await fetch('/js/data/price.json');
    
    if (!response.ok) {
      throw new Error(`Ошибка загрузки прайса: ${response.status}`);
    }

    const prices = await response.json();

    for (const [id, price] of Object.entries(prices)) {
      // Ищем все элементы с таким id на странице (даже если их несколько)
      const elements = document.querySelectorAll(`[id="${id}"]`);
      
      elements.forEach((el) => {
        el.textContent = price;
      });
    }
  } catch (error) {
    console.error('Не удалось обновить цены:', error);
  }
}