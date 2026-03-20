
import './AboutMe.css'

export function AboutMe(){
    return (
        <article className='AboutMe'>
             <img src="./src/img/foto.png" alt="meself" />
            <div>
                <h1 className='aboutMe__title'>About Me</h1>
                <p className='aboutMe__paragraph'>Hi my name is lucas bruggeman</p>
            </div>
        </article>
    )
}
