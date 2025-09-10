    import { useContext, useEffect, useState } from 'react'
    import { AuthContext } from '../../repositories/context/AuthContext'
    import { db } from '../../repositories/firebase/config'
    import { collection, onSnapshot, query, where } from 'firebase/firestore'
    import { ListTareas } from './components/ListTareas'
    import { FormTarea } from './components/FormTarea'

    export const HomeView = () => {
        const { user } = useContext(AuthContext); 
        const [tasks, setTasks] = useState([]);        

        useEffect(() => {

            const q = query(
                collection(db, "Tasks"),
                where("userId", "==", user.uid) 
            );

            const unsubscribe = onSnapshot(q, (snapshot) => {
                const tareas = snapshot.docs.map((doc) => ({
                    id: doc.id,
                    ...doc.data(),
                }));
                setTasks(tareas);
            });

            return () => unsubscribe(); 
        }, [user]);
    return (
        <div className="container mt-5">
                <div className=" row ">
                    <section className="col-lg-4 col-sm-12 border border-5 border-dark">
                        <FormTarea />
                    </section>
                    <section className="col-lg-8 col-sm-12 border border-5 border-dark">
                        <ListTareas tasks={tasks} />
                    </section>
                </div>

            </div>
    )
    }
