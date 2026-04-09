function confirmar() {
 
    const nome = document.getElementById('nome').value;
    const cargo = document.getElementById('cargo').value;
    const empresa = document.getElementById('empresa').value;
    const email = document.getElementById('email').value;
    const file = document.getElementById('foto').value;

     
    document.getElementById('cNome').innerText = nome;
    document.getElementById('cCargo').innerText = cargo;
    document.getElementById('cEmpresa').innerText = empresa;
    document.getElementById('cEmail').innerText = email;
    document.getElementById('cFoto').innerText = foto;

    document.getElementById('cracha').style.display = 'block'; 
    
  }