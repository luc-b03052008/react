import styles from './Top10Item.module.css' 
import { Top10Item } from './Top10Item'

export function TopTen(){

    const top10 = [
        { name: "Bad Bunny", Song: "Dtmf" },
        { name: "Harry Styles", Song: "As It Was" },
        { name: "The Weeknd", Song: "Blinding Lights" },
        { name: "Coldplay", Song: "Yellow" },
        { name: "Snoop Dogg", Song: "Drop It Like It's Hot" },
        { name: "Dua Lipa", Song: "Levitating" },
        { name: "Eminem", Song: "Lose Yourself" },
        { name: "Travis Scott", Song: "Sicko Mode" },
        { name: "Billie Eilish", Song: "Bad Guy" },
        { name: "Roxy Dekker", Song: "Jouw idee" }
    ];

    return (
        <>
            <h2 className='tekst'> Top 10 songs from artists I like</h2>
            <section className={styles.top10}>
                <ol className={styles.list}>
                    {top10.map((item, index) => (
                        <Top10Item 
                            key={index} 
                            number={index + 1} 
                            name={item.name} 
                            song={item.Song} 
                        />
                    ))} 
                </ol>
            </section>
        </>
    )
}
