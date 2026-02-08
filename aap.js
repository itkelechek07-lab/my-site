
    function send() {
      const name = document.getElementById("name").value;
      const message = document.getElementById("message").value;
    
      if (name === "" || message === "") {
        alert("Заполните все поля");
      } else {
        alert("Спасибо, " + name + "! Сообщение отправлено.");
      }
    }

    