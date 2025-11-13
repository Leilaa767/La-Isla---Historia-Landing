import React from 'react';
import './MemberProfileUno.css';

export default function MemberProfileUno({ member, onBack }) {
        if (!member) {
                return null;
            }

        const profileTitle = member.name.split(' ')[0].toUpperCase();

    return (
        <div className="memberuno-profile-content">
                <div className="primerframe-text-col">
                    <p className="primerframe-descripcion">
                        Delfina “Delfi” Morosini es una surfista de La Paloma, Rocha, nacida el 2 de junio de 2000. Con estilo regular, se subió por primera vez a una tabla a los seis años y desde entonces ha acumulado varios títulos nacionales Sub 18 y Open (2014–2016), representó a Uruguay en campeonatos ISA y se consagró en la Rip Curl Pro 2019. Amante de un buen tubo, combina su pasión por el mar con hobbies como la lectura, la pintura y la cocina, y sueña con convertirse en surfista profesional.
                    </p>
                    <button className="primerframe-boton" onClick={onBack}>ATRÁS</button>
                </div>
            </div>
    );
}