import styles from "./Netflix.module.css";

export const SeriesCard = ({ data }) => {
    const { name, rating, description, genre, cast, watch_url, img_url } = data;

    const btnStyle = {
        padding: "1.2rem 2.4rem",
        border: "none",
        fontSize: "1.6rem",
        cursor: "pointer",
        backgroundColor: `${rating >= 8.5 ? "#7dcea0" : "#f7dc6f"}`,
        color: "var(--btn-color)",
        fontWeight: "bold",
    };

    const ratingClass = rating >= 8.5 ? styles["super-hit"] : styles.average;

    return (
        <li className={styles.card}>
            <div>
                <img src={img_url} alt={name} width="40%" />
            </div>
            <div className={styles["card-content"]}>
                <h2>Name: {name}</h2>
                {/* <h3> //* method 1
                    Rating:
                    <span
                        className={`rating ${
                            rating >= 8.5 ? "super-hit" : "average"
                        }`}
                    >
                        {rating}
                    </span>
                </h3> */}
                <h3>
                    {/* //* method 2 */}
                    <span className={`${styles.rating} ${ratingClass}`}>
                        {rating}
                    </span>
                </h3>
                <p>Summary: {description}</p>
                <p>Genre: {genre}</p>
                <p>Cast: {cast}</p>
                <a href={watch_url} target="_blank">
                    <button style={btnStyle}>Watch Now</button>
                </a>
            </div>
            {/* <button>{age >= 18 ? "Watch Now" : "Not Available"}</button> */}
            {/* <button>{canWatch(age)}</button> */}
        </li>
    );
};
