  const tabs = document.querySelectorAll('.faq-tabs button');
  const contents = document.querySelectorAll('.faq-content');
const firstTab = document.querySelector('.faq-tabs button');
if (!document.querySelector('.tab_active') && firstTab) {
  firstTab.classList.add('tab_active');
  document.getElementById(firstTab.dataset.target).classList.add('active');
}


  tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    if (tab.classList.contains('tab_active')) return;

    // Удаляем классы и возвращаем обычный .tab
    tabs.forEach(btn => {
      btn.classList.remove('tab_active');
      btn.classList.add('tab');
    });

    // Убираем .tab и ставим .tab_active
    tab.classList.remove('tab');
    tab.classList.add('tab_active');

    // Переключение контента
    const targetId = tab.dataset.target;
    const currentContent = document.querySelector('.faq-content.active');
    const newContent = document.getElementById(targetId);

    currentContent.classList.add('fade-out');
    setTimeout(() => {
      currentContent.classList.remove('active', 'fade-out');
      newContent.classList.add('active', 'fade-in');
      setTimeout(() => {
        newContent.classList.remove('fade-in');
      }, 300);
    }, 300);
  });
});
