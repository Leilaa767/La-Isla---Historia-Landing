import React from 'react';
import './MemberProfileUno.css';

export default function MemberProfile({ member, onBack }) {
    return (
        <div className="profile-container">
            <button onClick={onBack}>← Volver al Equipo</button>
            
            <h1 className="profile-name">{member.name}</h1>
            <img src={member.imgSrc} alt={member.name} className="profile-image" />
            
            <p className="profile-description">Lugar de Residencia: {member.description}</p>
        </div>
    );
}