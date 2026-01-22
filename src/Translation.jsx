function Translation() {
    return (
        <div className="table-container">
            <h2 className="table-title">Gherkin Termini</h2>
            <table>
                <thead>
                    <tr>
                        <th scope="col">Angļu valoda</th>
                        <th scope="col">Latviešu valoda</th>
                        
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th scope="col">Feature</th>
                        <th scope="col">Funkcionālā piezīme</th>
                        
                    </tr>
                    <tr>
                        <th scope="col">Background</th>
                        <th scope="col">Konteksts</th>
                        
                    </tr>
                    <tr>
                        <th scope="col">Rule</th>
                        <th scope="col">Noteikums</th>
                        
                    </tr>
                    <tr>
                        <th scope="col">Scenario</th>
                        <th scope="col">Scenārijs</th>
                        
                    </tr>
                    <tr>
                        <th scope="col">Scenario Outline</th>
                        <th scope="col">Scenārijs pēc parauga</th>
                        
                    </tr>
                    <tr>
                        <th scope="col">Examples</th>
                        <th scope="col">Piemēri</th>
                        
                    </tr>
                    <tr>
                        <th scope="col">Given</th>
                        <th scope="col">Kad</th>
                        
                    </tr>
                    <tr>
                        <th scope="col">When</th>
                        <th scope="col">Ja</th>
                        
                    </tr>
                    <tr>
                        <th scope="col">Then</th>
                        <th scope="col">Tad</th>
                        
                    </tr>
                    <tr>
                        <th scope="col">And</th>
                        <th scope="col">Un</th>
                        
                    </tr>
                    <tr>
                        <th scope="col">But</th>
                        <th scope="col">Bet</th>
                        
                    </tr>
                    <tr>
                        <th scope="col">Or</th>
                        <th scope="col">Vai</th>
                        
                    </tr>
                    <tr>
                        <th scope="col">User Story</th>
                        <th scope="col">Lietotājstāsts</th>
                        
                    </tr>
                    <tr>
                        <th scope="col">#</th>
                        <th scope="col"># Komentārs</th>
                        
                    </tr>
                </tbody>
                
            </table>
        </div>
    );
}

export default Translation;