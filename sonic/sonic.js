let imagens = [];

export function framesPersonagem(heigth, width){

    let lista = [];

    for(let i=5;i<16;i++){

        const img = new Image();
        img.src = `./sonic/sonic${i}.png`;
        img.style.width = width;
        img.style.height = heigth;
        lista.push(img);
    }

    return lista;
}

export function parado(){
    const img = new Image();
        img.src = `./sonic/sonic${1}.png`;

        return [img];
};

export function spinFrames(){
    let lista = [];

    for(let i=1; i<3;i++){
        const img = new Image();
        img.src = `./sonic/spin${i}.png`;
        lista.push(img);
    }

    return lista;
}