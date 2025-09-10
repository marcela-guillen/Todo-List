    import { useContext } from 'react'
    import { AuthContext } from '../../../repositories/context/AuthContext'
    import * as yup from 'yup'
    import { useForm } from 'react-hook-form'
    import { yupResolver } from '@hookform/resolvers/yup'
    import { db } from '../../../repositories/firebase/config'
    import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
    

    const schema = yup.object({
        title: yup.string().required("El titulo es obligatorio").min(3, "Minimo 3 caracteres"),
        description: yup.string().required("La descripcion es obligatoria").min(10, "Minimo 10 caracteres")
    })

    export const FormTarea = () => {

        const { user } = useContext(AuthContext)

        const { register, reset, handleSubmit, formState: { errors } } = useForm({
            resolver: yupResolver(schema)
        })

        const onSubmitForm = async (data) => {
            try {
                await addDoc(collection(db, "Tasks"), {
                    title: data.title,
                    description: data.description,
                    completed: false,
                    createdAt: serverTimestamp(),
                    updateAt: serverTimestamp(),
                    userId: user.uid,
                });

                reset();
            } catch (error) {
                console.error("Error al guardar la tarea:", error);
                alert("Hubo un problema al guardar la tarea.");
            }
        }

        return (
            <div>
                <div className="d-flex align-items-center justify-content-center vh-100 bg-dark text-white">
                    <div className="card bg-color text-white p-4 shadow-lg" style={{ width: "400px" }}>
                        <h2 className="text-center fw-bold text-danger mb-3">Nueva Tarea</h2>


                        <form onSubmit={handleSubmit(onSubmitForm)}>

                            <div className="mb-3">
                                <label className="form-label">Titulo de la tarea.</label>
                                <input type="text" className="form-control bg-dark text-white border-secondary" {...register('title')} />
                                <p className='text-danger small'>{errors.title && errors.title.message}</p>

                            </div>


                            <div className="mb-3">
                                <label className="form-label">Descripción de la tarea</label>
                                <input type="text" className="form-control bg-dark text-white border-secondary" {...register('description')} />
                                <p className='text-danger small'>{errors.description && errors.description.message}</p>
                            </div>


                            <hr className="border-secondary my-4" />

                            <p className="text-center small text-muted mb-0">
                                <button className="text-danger">Registrar Tarea</button>

                            </p>
                        </form>

                    </div>
                </div>
            </div>

        )
    }
