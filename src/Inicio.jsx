import React from 'react';
import './Inicio.css';

const TEAM_MEMBERS = [
    { id: 1, name: "Delfi Morosini", imgSrc: "https://i.imgur.com/Iul4p1n.png", description: "La Paloma, Rocha." },
    { id: 2, name: "Megan McCuffin", imgSrc: "https://i.imgur.com/Iul4p1n.png", description: "Montevideo." },
    { id: 3, name: "Member 3", imgSrc: "https://i.imgur.com/Iul4p1n.png", description: "Description 3." },
    { id: 4, name: "Member 4", imgSrc: "https://i.imgur.com/Iul4p1n.png", description: "Description 4." },
    { id: 5, name: "Member 5", imgSrc: "https://i.imgur.com/Iul4p1n.png", description: "Description 5." },
    { id: 6, name: "Member 6", imgSrc: "https://i.imgur.com/Iul4p1n.png", description: "Description 6." },
    { id: 7, name: "Member 7", imgSrc: "https://i.imgur.com/Iul4p1n.png", description: "Description 7." },
    { id: 8, name: "Member 8", imgSrc: "https://i.imgur.com/Iul4p1n.png", description: "Description 8." },
    { id: 5, name: "Member 5", imgSrc: "https://i.imgur.com/Iul4p1n.png", description: "Description 5." },
    { id: 6, name: "Member 6", imgSrc: "https://i.imgur.com/Iul4p1n.png", description: "Description 6." },
    { id: 7, name: "Member 7", imgSrc: "https://i.imgur.com/Iul4p1n.png", description: "Description 7." },
    { id: 8, name: "Member 8", imgSrc: "https://i.imgur.com/Iul4p1n.png", description: "Description 8." },
    { id: 9, name: "Member 9", imgSrc: "https://i.imgur.com/Iul4p1n.png", description: "Description 9." },
]

export default function Inicio({ onMemberClick }) {
    return (
        <div className="inicio-content">
            <div className="inicio-overlay">
                <h1 className="inicio-titulo">TEAM</h1>
            </div>
            <div className='inicio-images'>
                {TEAM_MEMBERS.map(member => (
                    <div 
                        key={member.id} 
                        className="team-member-card" 
                        onClick={() => onMemberClick(member)} 
                        style={{cursor: 'pointer'}}
                    >
                        <img 
                            src={member.imgSrc} 
                            alt={member.name} 
                            className='member-image'
                        />
                        <h2 className='member-name'>{member.name}</h2>
                        <p className='member-description'>{member.description}</p>
            </div>
                ))}
            </div>
        </div>
    );
}