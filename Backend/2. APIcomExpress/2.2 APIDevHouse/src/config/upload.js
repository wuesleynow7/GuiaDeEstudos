import multer from 'multer';
import path from 'path';

export default{

    Storage: multer.diskStorage({ //vamos armazenara a foto da casa enviada da requisição no nosso projeto para alguma pasta que criaremos 
        // ('..','..','uploads') isso é por causa do windowsn,no windows a barra é invertida, no linux pode ser ('../../uploads')
        destination: path.resolve(__dirname, '..', '..', 'uploads'),//vamos passar o caminho onde ficara as fotos das casas, __dirname é para o node se localizar onde estao as fotos
       

        // o filename esta recebendo uma função, dentro do file teremos o (nome do arquivo, extensao, tamanho, etc) vamos poder manipulara do jeito que quisermos
        // e o callback é chamado depois de manipular a nossa imagem
        filename: (req, file, cb)=>{
            const ext = path.extname(file.originalname);
            const name = path.basename(file.originalname, ext);

            //pegamos o nome e a extensão agora só precisamos passar para esse callback
            cb(null, `${name}-${Date.now()}${ext}`);//Date.now() devolve o tempo de agora
            
        },

    })
     
};