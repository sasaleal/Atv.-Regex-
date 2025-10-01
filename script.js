document.addEventListener('DOMContentLoaded', () => {
    console.log('script.js carregado');
  
    const form = document.getElementById('enderecoForm');
    const cepInput = document.getElementById('cep');
    const logradouroInput = document.getElementById('logradouro');
    const numeroInput = document.getElementById('numero');
    const ufInput = document.getElementById('uf');
  
    cepInput.addEventListener('input', (e) => {
      let digits = e.target.value.replace(/\D/g, '').slice(0, 8);
      if (digits.length > 5) {
        e.target.value = digits.replace(/^(\d{5})(\d{1,3})$/, '$1-$2');
      } else {
        e.target.value = digits;
      }
    });
  
    cepInput.addEventListener('paste', (e) => {
      e.preventDefault();
      const paste = (e.clipboardData || window.clipboardData).getData('text');
      const digits = paste.replace(/\D/g, '').slice(0, 8);
      e.target.value = digits.length > 5 ? digits.replace(/^(\d{5})(\d{1,3})$/, '$1-$2') : digits;
    });
  
    ufInput.addEventListener('input', (e) => {
      e.target.value = e.target.value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 2);
    });

    numeroInput.addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/\D/g, '');
    });
  
    form.addEventListener('submit', (e) => {
      e.preventDefault();
  
      const cep = cepInput.value.trim();
      const logradouro = logradouroInput.value.trim();
      const numero = numeroInput.value.trim();
      const uf = ufInput.value.trim();

      if (!/^\d{5}-\d{3}$/.test(cep)) {
        alert('CEP inválido. Use o formato 00000-000.');
        cepInput.focus();
        return;
      }
  
      if (logradouro.length < 5) {
        alert('Logradouro deve ter pelo menos 5 caracteres.');
        logradouroInput.focus();
        return;
      }
  
      if (!/^\d+$/.test(numero)) {
        alert('Número inválido. Use apenas dígitos.');
        numeroInput.focus();
        return;
      }
  
      if (!/^[A-Z]{2}$/.test(uf)) {
        alert('UF inválido. Digite 2 letras maiúsculas (ex: SP).');
        ufInput.focus();
        return;
      }
  
      alert("Endereço cadastrado com sucesso");
      form.reset();
    });
  });
  