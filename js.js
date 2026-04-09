function confirmar() {
 
    const nome = document.getElementById('nome').value;
    const cargo = document.getElementById('cargo').value;
    const empresa = document.getElementById('empresa').value;
    const email = document.getElementById('email').value;
    const fotoInput = document.getElementById('foto');
    const img = URL.createObjectURL(fotoInput.files[0]);
   


    document.getElementById('cNome').innerText = nome;
    document.getElementById('cCargo').innerText = cargo;
    document.getElementById('cEmpresa').innerText = empresa;
    document.getElementById('cEmail').innerText = email;
    document.getElementById('cFoto').src = img;
      
    
    document.getElementById('cracha').style.display = 'block'; 
    
  }