
import styles from './clicker.module.css';

import {useState} from 'react';

export function CookieClicker(){
    const [score,  setScore] = useState(0);

    const onClick = () => {
        setScore(score + 1);
    };

    const [grandmas, setGrandmas] = useState(0);

    function buyGrandma(){
    if(score >= 20){
        setGrandmas(grandmas+1);
        setScore(score-20);
    }

    
}

    return (
        <section className={styles.cookieClicker}>
            <button className={styles.cookie} onClick={onClick}></button>
            <div className={styles.container}>
                <div className={styles.score}>{score} Cookies</div>
            </div>
            <label htmlFor="button">Grandmas: {grandmas} </label>
            <button className={styles.upgrade} onClick={buyGrandma}>
                Buy grandma
            </button>
        </section>

          
    )
}