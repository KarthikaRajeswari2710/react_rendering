const String = () => {
    const moviename = "DADA"
    const year = 2023
    const aboutmovie = "The 2023 Tamil movie Dada is about a college student who accidentally becomes a teenage parent."
    const movieabout = "The plot follows a young man who is forced to become a single father when his live-in partner leaves him after their baby is born. It focuses on his journey of embracing fatherhood while navigating his personal and professional life."
    return (
        <>
            <div className="movie">
                <div className="aboutmovie">
                    <h1>{moviename} </h1>
                    <p>{aboutmovie}</p>
                </div>
            </div>

            <div className="movie">
                <div className="aboutmovie">
                    <h1>{moviename} </h1>
                    <p>{movieabout}</p>

                </div>
            </div>
        </>
    )
}

export default String