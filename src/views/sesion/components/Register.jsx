import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { auth } from '../../../repositories/firebase/config'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { useNavigate } from "react-router";

const schema = yup.object({
    email: yup.string().email("Por favor ingresar formato correcto de email").required('EL email es un campo requerido'),
    password: yup.string().required('La contraseña es un campo requerido').min(8, "Minimo 8 caracteres")
        .matches(/[A-Z]/, 'Debe tener al menos una letra mayúscula')
        .matches(/[a-z]/, 'Debe tener al menos una letra minúscula')
        .matches(/[0-9]/, 'Debe tener al menos un número'),
    confirmPassword: yup.string().oneOf([yup.ref("password"), null], "Las contraseñas no coinciden").required("Confirma tu contraseña")

})

export const Register = () => {
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors }, } = useForm({
        resolver: yupResolver(schema)
    })



    const onSubmitForm = (datos) => {
        createUserWithEmailAndPassword(auth, datos.email, datos.password)
            .then((userCredential) => {
                // Signed up 
                const user = userCredential.user;
                alert("Usuario registrado con exito")
                navigate("/")
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                alert("Error al registrar usuario: " + errorMessage);
            });


    }
    return (
        <div>
            <div className="d-flex align-items-center justify-content-center vh-100 bg-dark text-white">
                <div className="card bg-black text-white p-4 shadow-lg" style={{ width: "400px" }}>
                    <h2 className="text-center fw-bold text-danger mb-3">Crear cuenta</h2>


                    <form onSubmit={handleSubmit(onSubmitForm)}>

                        <div className="mb-3">
                            <label className="form-label">Correo electrónico</label>
                            <input
                                type="email"
                                className="form-control bg-dark text-white border-secondary"
                                {...register('email')}

                            />
                            <p className='text-danger small'>{errors.email && errors.email.message}</p>

                        </div>


                        <div className="mb-3">
                            <label className="form-label">Contraseña</label>
                            <input
                                type="password"
                                className="form-control bg-dark text-white border-secondary"
                                {...register('password')}
                            />
                            <p className='text-danger small'>{errors.password && errors.password.message}</p>
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Confirmar Contraseña</label>
                            <input
                                type="password"
                                className="form-control bg-dark text-white border-secondary"
                                {...register('confirmPassword')}
                            />
                            <p className='text-danger small'>{errors.confirmPassword && errors.confirmPassword.message}</p>
                        </div>

                        <hr className="border-secondary my-4" />

                        <p className="text-center small text-muted mb-0">
                            <button className="text-danger">Registrate</button>

                        </p>
                    </form>

                </div>
            </div>
        </div>
    )
}
