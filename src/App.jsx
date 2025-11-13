import { useState } from 'react'
import './App.css'
import Inicio from './Inicio.jsx'
import MemberProfileUno from './MemberProfileUno.jsx'

function App() {

  const [selectedMember, setSelectedMember] = useState(null);
  const showMemberProfile = (member) => {
    setSelectedMember(member);
  };

  const goBackToTeam = () => {
    setSelectedMember(null);
  };

  return (
    <>
    <div className='main-layout-wrapper'>
      {selectedMember ? (
      <MemberProfileUno member={selectedMember} onBack={goBackToTeam} />
      ) : (
      <Inicio onMemberClick={showMemberProfile}/>
      )}
    </div>
    </>
  );
}

export default App
