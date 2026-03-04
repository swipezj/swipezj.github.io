(function () {
  function setMessage(node, text, isError) {
    node.textContent = text;
    node.classList.remove("success", "error");
    node.classList.add(isError ? "error" : "success");
  }

  const meterForm = document.getElementById("meterForm");
  const meterMsg = document.getElementById("formMessage");

  if (meterForm && meterMsg) {
    meterForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const account = String(meterForm.account.value || "").trim();
      const serial = String(meterForm.serial.value || "").trim();

      if (!/^\d{6,20}$/.test(account)) {
        setMessage(meterMsg, "Укажите корректный лицевой счет (6-20 цифр).", true);
        return;
      }

      if (serial.length < 4) {
        setMessage(meterMsg, "Укажите корректный серийный номер счетчика.", true);
        return;
      }

      setMessage(meterMsg, "Запрос принят. Результат проверки появится после подключения базы данных.", false);
      meterForm.reset();
    });
  }

  const contactForm = document.getElementById("contactForm");
  const contactMsg = document.getElementById("contactMessage");

  if (contactForm && contactMsg) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const name = String(contactForm.name.value || "").trim();
      const phone = String(contactForm.phone.value || "").trim();

      if (name.length < 2) {
        setMessage(contactMsg, "Введите имя (минимум 2 символа).", true);
        return;
      }

      if (!/^[+\d()\-\s]{8,20}$/.test(phone)) {
        setMessage(contactMsg, "Введите корректный телефон.", true);
        return;
      }

      setMessage(contactMsg, "Заявка отправлена. Мы свяжемся с вами в рабочее время.", false);
      contactForm.reset();
    });
  }
})();
