const { application } = require("express");
const multer = require("multer");
const path = require("path");

//configuracion del guardado
const storage = multer.diskStorage({
    destination: "./public/uploads",
    filename: (req, file, callback) => {
        callback(null, Date.now() + path.extname(file.originalname))
    }
});

//configuracion del multer
const upload = multer({
    storage: storage,
    limits: {
        fileSize :(1024 * 1024)*5,
    },
    fileFilter: (req, file, callback) => {
        const mimeTypesPermitidos = ['image/jpg', 'image/png' , 'image/jpeg','application/pdf'];
        //nos consultamos si el mimetypes de la imagen que el usuario nos envia se encuentra 
        //dentro del arrey de lo permitidos
        if (mimeTypesPermitidos.includes(file.mimetype)){
            callback(null, true);//significa que el archivo se subio correctamente
        }else{
            callback("Solo se pueden subir archivos de tipo imagen o PDF")
        }
    }
});

module.exports = upload;