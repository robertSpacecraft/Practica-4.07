import { useState, useEffect } from 'react';

function Cronometro() {
    const [segundos, setSegundos] = useState(0);
    const [milesimas, setMilesimas] = useState(0);

    const [iniciar, setIniciar] = useState(false);
    const [mensaje, setMensaje] = useState('');

    const reiniciarCronometro = () => {
        if (segundos !== 0 || milesimas !== 0) {
            setSegundos(0);
            setMilesimas(0);
            setMensaje('Cronómetro reiniciado');
            return;
        }
        setMensaje('El cronómetro ya está a 0');
    }

    const pausarCronometro = () => {
        setIniciar(false);
        setMensaje('Cronómetro en pausa...');
    }

    const iniciarCronometro = () => {
        setIniciar(true);
        setMensaje('Cronómetro iniciado');
    }

    useEffect(() => {
        let idInterval = null;
        if (iniciar) {
            idInterval = setInterval(() => {
                setMilesimas((prev) => {
                    if (prev >= 99) {
                        setSegundos((s) => s + 1);
                        return 0;
                    }
                    return prev + 1;
                });
            }, 10);
        }
        return () => clearInterval(idInterval);

    }, [iniciar]);

    const formatoTiempo = (segundos) => {
        return String(segundos).padStart(2, '0');
    };

    const formatoMil = (milesimas) => {
        return String(milesimas).padStart(3, '0');
    };

    return (
        <div className='cronometro-container'>

            <div className='mostrar-cronometro'>
                <span className='tiempo'>
                    {formatoTiempo(segundos)} : {formatoMil(milesimas)}
                </span>
            </div>

            <div className='botones'>
                <button onClick={iniciarCronometro}>Empezar</button>
                <button onClick={pausarCronometro}>Pausar</button>
                <button onClick={reiniciarCronometro}>Reiniciar</button>
            </div>
            <p className="mensaje">{mensaje}</p>
        </div>
    );

}

export default Cronometro;