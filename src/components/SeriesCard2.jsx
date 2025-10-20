import styles from "./Netflix.module.css";
import styled from "styled-components";

export const SeriesCard2 = ({ data }) => {
    const { name, rating, description, genre, cast, watch_url, img_url } = data;

    const Button = styled.button`
        padding: 1.2rem 2.4rem;
        border: none;
        font-size: 1.6rem;
        cursor: pointer;
        background-color: ${(props) =>
            props.star >= 8.5 ? "#7dcea0" : "#f7dc6f"};
        color: var(--btn-color);
        font-weight: bold;
    `;

    const Rating = styled.h3`
        font-size: 1.6rem;
        color: #7dcea0;
        text-transform: capitalize;
    `;

    const ratingClass = rating >= 8.5 ? styles["super-hit"] : styles.average;

    return (
        <li className={styles.card}>
            <div>
                <img src={img_url} alt={name} width="40%" />
            </div>
            <div className={styles["card-content"]}>
                <h2>Name: {name}</h2>
                <Rating>
                    Rating:
                    <span className={`${styles.rating} ${ratingClass}`}>
                        {rating}
                    </span>
                </Rating>
                <p>Summary: {description}</p>
                <p>Genre: {genre}</p>
                <p>Cast: {cast}</p>
                <a href={watch_url} target="_blank">
                    {/* <button style={btnStyle}>Watch Now</button> */}
                    <Button star={rating}>Watch Now</Button>
                </a>
            </div>
        </li>
    );
};
