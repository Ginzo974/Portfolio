try { var t = localStorage.getItem('ql-theme'); if (t) document.documentElement.dataset.theme = t; } catch (e) {}
if (document.documentElement.dataset.theme === 'light') document.querySelector('meta[name="theme-color"]').content = '#f4f6ff';
