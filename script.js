function toggleAccordion(header) {
    const item = header.parentElement;
    const allItems = document.querySelectorAll('.accordion-item');

    allItems.forEach(i => {
      i.classList.remove('active');
      i.querySelector('.arrow').innerHTML = '▼';
    });

    item.classList.add('active');
    item.querySelector('.arrow').innerHTML = '▲';
  }