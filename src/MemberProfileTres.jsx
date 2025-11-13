import React from 'react';
import './TercerFrame.css';

export default function TercerFrame() {
    return (
        <div className="tercerframe-background">
            
            <div className="tercerframe-main-content">
                
                <div className="tercerframe-img-col">
                    <span className="tercerframe-subtitulo-vertical">SKATER</span>
                    <img src="https://i.imgur.com/d6nHpnj.png" alt="Megan McCuffin" className="tercera-foto" />
                    <h1 className="tercerframe-titulo">MEG</h1>
                </div>
                
                <div className="tercerframe-text-col">
                    <p className="tercerframe-descripcion">
                       Meghan “Meg” Mc Cubbin, apodada Megu, nació el 22 de marzo de 2000 en Montevideo y empezó a patinar a los 11 años en posición regular. Se coronó en el Sudamericano Skate Girls Invasion 2017, ganó la última etapa de la liga brasileña 2018 y sumó bronce en los Juegos Suramericanos de Playa 2019; ese mismo año fue elegida Deportista del Año por la federación de Patín y Hockey. Cuando no está en el skatepark de Buceo, cocina, escucha música y ve series; se inspira en Leticia Bufoni y Marisa del Santo, y sueña con viajar por el mundo patinando al ritmo de Queen.
                    </p>
                    <button className="tercerframe-boton">CONOCER MÁS</button>
                </div>
            </div>
        </div>
    );
}