"use strict";

document.addEventListener('DOMContentLoaded', function () {
  var passwordModal = document.getElementById('passwordModal');
  var welcomeScreen = document.getElementById('welcomeScreen');
  var mainContent = document.getElementById('mainContent');
  var passwordInput = document.getElementById('passwordInput');
  var submitPassword = document.getElementById('submitPassword');
  submitPassword.addEventListener('click', function () {
    if (passwordInput.value.toLowerCase() === 'stinkie') {
      passwordModal.style.opacity = '0';
      setTimeout(function () {
        passwordModal.style.display = 'none';
        welcomeScreen.style.display = 'flex';
        setTimeout(function () {
          welcomeScreen.style.opacity = '0';
          setTimeout(function () {
            welcomeScreen.style.display = 'none';
            mainContent.style.display = 'block';
          }, 800);
        }, 2500);
      }, 500);
    } else {
      passwordInput.value = '';
      passwordInput.placeholder = 'Try again, my love...';
      passwordInput.style.borderColor = '#ff4d4d';
      setTimeout(function () {
        passwordInput.style.borderColor = '#ffb7c5';
        passwordInput.placeholder = 'hmmm...';
      }, 1500);
    }
  });
  passwordInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
      submitPassword.click();
    }
  });
  var tabs = document.querySelectorAll('.tab');
  var tabContents = document.querySelectorAll('.tab-content');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var targetTab = this.getAttribute('data-tab');
      tabs.forEach(function (t) {
        return t.classList.remove('active');
      });
      this.classList.add('active');
      tabContents.forEach(function (content) {
        content.classList.remove('active');
        if (content.id === targetTab) content.classList.add('active');
      });
    });
  });
  var loveLetter = document.getElementById('Letter');
  loveLetter.addEventListener('click', function () {
    this.classList.toggle('expanded');
  });

  function addFloatingElements() {
    for (var i = 0; i < 15; i++) {
      var heart = document.createElement('div');
      heart.classList.add('heart');
      heart.innerHTML = '❤️';
      heart.style.left = Math.random() * 100 + '%';
      heart.style.top = Math.random() * 100 + '%';
      heart.style.animationDelay = Math.random() * 5 + 's';
      document.body.appendChild(heart);
    }

    for (var _i = 0; _i < 5; _i++) {
      var teddy = document.createElement('div');
      teddy.classList.add('teddy-bear');
      teddy.innerHTML = '🧸';
      teddy.style.left = Math.random() * 100 + '%';
      teddy.style.top = Math.random() * 100 + '%';
      teddy.style.animationDelay = Math.random() * 5 + 's';
      document.body.appendChild(teddy);
    }
  }

  addFloatingElements();
});
//# sourceMappingURL=script.dev.js.map
