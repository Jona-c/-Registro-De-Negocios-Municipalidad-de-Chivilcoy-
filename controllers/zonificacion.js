const RubrosModel = require('../models/rubros.js');
const modelZonificacion = require('../models/zonificacion');

const rubrosModel = new RubrosModel();
const zonificacionModel = new modelZonificacion();

class ZonificacionController {

	async verFormulario(req, res) {
		const formulario = await zonificacionModel.listarFormulario(req.params.id);
		const losrubros = await rubrosModel.listarRubros(req.params.id);
		
		res.render('usuarios/zonificacion', {
			"zonif": formulario,
			"rubros": losrubros
		});

	}

	async enviarFormulario(req, res) {
		try {
			const datosFormulario = req.body;
			console.log("datos recibidos en el servidor : " , datosFormulario)


			const formulario = await zonificacionModel.guardarFormulario(datosFormulario);
			res.json({
				success: true,
				message: "Formulario guardado correctamente",
				data: formulario
			});
			console.log("datos enviados correctamente :" , formulario)

			
		}
		catch(err) {
			console.log(err)
			res.status(500).json({ error: "Error al guardar el formulario" });		
		}
	}

	async guardarPaso(req, res) {
		try {
			const paso = req.params.paso;
			const datosFormulario = req.body;
			console.log("datos recibidos en el servidor : " , datosFormulario)

			if (paso == 1) {
				datosFormulario.id_solicitador = req.session.user.idSolicitador;

				const formulario = await zonificacionModel.guardarPasoUno(datosFormulario);
				res.json({
					success: true,
					message: "Formulario guardado correctamente",
					id_zonificacion: datosFormulario.id_zonificacion || formulario.insertId,
				});
			}else if (paso == 2) {
				datosFormulario.id_solicitador = req.session.user.idSolicitador;

				const formulario = await zonificacionModel.guardarPasoDos(datosFormulario);
				res.json({
					success: true,
					message: "Formulario paso 2 guardado correctamente",
					id_zonificacion: datosFormulario.id_zonificacion || formulario.insertId,
				});
			} else if (paso == 3) {
				datosFormulario.id_solicitador = req.session.user.idSolicitador;
				const documentos = req.files;
				let formulario;
				if (documentos.copiaDNI != null || documentos.comprobantePropiedad != null || documentos.copiaEstatuto != null || documentos.constanciaAFIP!= null) {
					formulario = await zonificacionModel.guardarPasoTres({datosFormulario,
						copiaDNI: documentos.copiaDNI ? documentos.copiaDNI[0].path: null,
						comprobantePropiedad: documentos.comprobantePropiedad ? documentos.comprobantePropiedad[0].path: null,
						copiaEstatuto: documentos.copiaEstatuto ? documentos.copiaEstatuto[0].path : null,
						constanciaAFIP: documentos.constanciaAFIP ? documentos.constanciaAFIP[0].path: null
					});
				}
			
			await zonificacionModel.completado(datosFormulario.id_solicitador);				//Para poner que se completó
			res.json({
				
				success: true,
				message: "Formulario paso 3 guardado correctamente",
				id_zonificacion: datosFormulario.id_zonificacion || formulario.insertId,
			});
			} else {
				res.status(400).json({ error: "Paso no válido" });
			}

		}
		catch(err) {
			console.log(err)
			res.status(500).json({ error: "Error al guardar el formulario" });		
		}
	}

	
	async guardarDocumentos(req, res) {
		try {
			
			const documentos = req.files;
			console.log("Documentos recibidos:", documentos);

			
			res.json({
				success: true,
				message: "Documentos guardados correctamente"
			});
		} catch (err) {
			console.error("Error al guardar documentos:", err);
			res.status(500).json({ error: "Error al guardar documentos" });
		}
	}

	async mostrarEnviarSolicitud(req, res) {
		const idSolicitador = req.session.user.idSolicitador;
	
		const nombreApellido = await zonificacionModel.buscarNombreApellido(idSolicitador);
		
		const zonificacion = await zonificacionModel.buscarEstado('zonificacion', idSolicitador);
		const solicitudes = await zonificacionModel.buscarEstado('solicitudes', idSolicitador);
		const segunRubro = await zonificacionModel.buscarEstado('segunrubro', idSolicitador);

		res.render('enviarSolicitud', {
			ultimaSolicitud: zonificacion,
			ultimaSolicitudS: solicitudes,
			ultimaSolicitudSR: segunRubro,
			estadoZonificacion: zonificacion.estado,
			estadoSolicitudes: solicitudes.estado,
			estadoSegunRubro: segunRubro.estado,
			nombre: nombreApellido.nombre,
			apellido: nombreApellido.apellido
		});
	}
	
}

module.exports = ZonificacionController;