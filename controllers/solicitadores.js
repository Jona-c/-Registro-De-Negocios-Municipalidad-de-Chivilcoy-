const SolicitadoresModel = require('../models/solicitadores');

const solicitadoresModel = new SolicitadoresModel();

class SolicitadoresController {

    async listarSolicitudes(req, res){
        try {
            const user2 = [];
            const user = await solicitadoresModel.recibe();
            
            for (let index = 0; index < user.length; index++) {

                const completado = await solicitadoresModel.listar(user[index].id);
                
                if(!completado){
                    console.log("HOLA completado era null");
                    
                }else{
                    if (completado[0].completo == 1) {
                        user2.push(user[index]);
                    }
                    
                }

                
            }
            
            
            
            res.render("solicitudes", {
                "solicitador": user2
            });

        } catch (error) {
            console.error(error);
            res.status(500).send("Error al listar documentos.");
        }
    }
}

module.exports = SolicitadoresController