function Scenario() {
    return (
        <div style={{ background: '#e3f2fd', borderRadius: '8px', padding: '16px', margin: '16px', fontFamily: 'Arial, sans-serif' }}>
            <h2 style={{ color: '#1976d2' }}>Scenāriju veidošana</h2>
            <ul>
                <li><b>Given:</b> Sākotnējie nosacījumi.</li>
                <li><b>When:</b> Veiktā darbība.</li>
                <li><b>Then:</b> Gaidāmais rezultāts.</li>
            </ul>
            <p>Vienai iezīmei vairāki scenāriji, atkarībā no apstākļiem un izņēmumiem.</p>
        </div>
    );
}
export default Scenario;