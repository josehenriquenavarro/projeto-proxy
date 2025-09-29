const form = document.getElementById('cpfForm');
const resultadoDiv = document.getElementById('resultado');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const cpf = form.cpf.value;

  try {
    const res = await fetch(`/proxy/score?cpf=${cpf}`);
    const data = await res.json();

    if (data.error) {
      resultadoDiv.innerHTML = `<p style="color:red">${data.error}</p>`;
    } else {
      resultadoDiv.innerHTML = `
        <p>CPF: ${data.cpf}</p>
        <p>Score: ${data.score}</p>
        <p>${data.cached ? 'Do Cache' : 'Nova Requisição'}</p>
      `;
    }
  } catch (err) {
    resultadoDiv.innerHTML = `<p style="color:red">Erro ao consultar o serviço proxy</p>`;
  }
});
