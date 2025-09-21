const imageBuble = document.getElementById('imagem_expressao')

const botoesExpressao = document.querySelectorAll('.btn_expressao')

botoesExpressao.forEach(botao => {
    botao.addEventListener('click', (event) => {
        const expressao = event.target.id
        switch(expressao) {
            case 'btn_alegre':
                imageBuble.src = '../assets/Buble Alegre.png'
                break
            case 'btn_triste':
                imageBuble.src = '../assets/Buble Triste.png'
                break
            case 'btn_surpreso':
                imageBuble.src = '../assets/Buble Surpreso.png'
                break
            case 'btn_nojo':
                imageBuble.src = '../assets/Buble Nojo.png'
                break
            case 'btn_medo':
                imageBuble.src = '../assets/Buble Medo.png'
                break
        }
    })
})