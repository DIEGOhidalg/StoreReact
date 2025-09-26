document.lastScrollPosition = 0;
document.lastCentered = 0;
document.onWayto = null;

document.addEventListener('scroll', () => {
  const direction =
    window.pageYOffset - document.lastScrollPosition > 0 ? 'down' : 'up';
  const sections = [...document.querySelectorAll('section')];


  if (document.onWayto === null) {
    const desIndex =
      direction === 'up'
        ? document.lastCentered - 1
        : document.lastCentered + 1;

    if (desIndex >= 0 && desIndex < sections.length) {
      document.onWayto = desIndex;
      window.scroll(0, sections[desIndex].offsetTop);
    }
  }

  sections.forEach((section, index) => {
    if (window.pageYOffset === section.offsetTop) {
      document.lastCentered = index;

      if (document.onWayto === index) {
        document.onWayto = null; 
      }

      section.className = 'active';
    } else {
      section.className = '';
    }
  });

  document.lastScrollPosition = window.pageYOffset;
});
