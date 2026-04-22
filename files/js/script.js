// 简单交互脚本：导航切换、表单处理、年份
document.addEventListener('DOMContentLoaded', function () {
  // 年份
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 移动导航开关
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      const expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      // 切换可见性（使用 aria-hidden 可配合 CSS）
      if (mainNav.style.display === 'block') {
        mainNav.style.display = '';
      } else {
        mainNav.style.display = 'block';
      }
    });
  }

  // 联系表单（本地模拟发送）
  const form = document.getElementById('contact-form');
  const notice = document.getElementById('contact-notice');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      if (!name || !email || !message) {
        notice.textContent = '请完整填写所有字段。';
        return;
      }
      // 模拟提交：可以替换为实际后端或第三方表单服务（Formspree、Netlify Forms 等）
      notice.textContent = '正在发送…';
      setTimeout(() => {
        notice.textContent = '已发送（模拟）。感谢你的留言！我会尽快联系你。';
        form.reset();
      }, 800);
    });
  }
});