import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { auth } from '../../../repositories/firebase/config'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { useNavigate } from "react-router";

const schema = yup.object({
    email: yup.string().email("Por favor ingresar formato correcto de email").required('EL email es un campo requerido'),
    password: yup.string().required('La contraseña es un campo requerido').min(8, "Minimo 8 caracteres")
})

export const Login = () => {
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors }, } = useForm({
        resolver: yupResolver(schema)
    })

    const onSubmitForm = (datos) => {
        signInWithEmailAndPassword(auth, datos.email, datos.password)
            .then((userCredential) => {
                // Signed in 
                const user = userCredential.user;
                alert("Inicio de sesion exitoso")
                navigate("/")
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                alert("Error al iniciar sesion: " + errorMessage);
            });
    }
    return (
        <div>
            <div className="d-flex align-items-center justify-content-center vh-100 bg-dark text-white">
                <div className="card bg-black text-white p-4 shadow-lg" style={{ width: "400px" }}>
                    <h2 className="text-center fw-bold text-danger mb-3">Iniciar sesión</h2>


                    <form onSubmit={handleSubmit(onSubmitForm)}>

                        <div className="mb-3">
                            <label className="form-label">Correo electrónico</label>
                            <input type="email" className="form-control bg-dark text-white border-secondary" {...register('email')} />
                            <p className='text-danger small'>{errors.email && errors.email.message}</p>

                        </div>


                        <div className="mb-3">
                            <label className="form-label">Contraseña</label>
                            <input type="password" className="form-control bg-dark text-white border-secondary" {...register('password')} />
                            <p className='text-danger small'>{errors.password && errors.password.message}</p>
                        </div>


                        <hr className="border-secondary my-4" />

                        <p className="text-center small text-muted mb-0">
                            <button className="text-danger">Iniciar sesión</button>

                        </p>
                    </form>

                </div>
            </div>
        </div>
    )
}
