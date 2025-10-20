import seriesData from "../api/seriesData.json";
import { SeriesCard2 } from "./SeriesCard2";

const NetflixSeries = () => {
    // const name = "Queen of Tears";
    // const rating = 8.2;
    // const summary =
    //     "Queen of Tears is a Japanese light novel series written by Kanae Miyazaki.\
    // 		It is based on the manga series of the same name.";
    // let age = 18;
    // const returnGenre = () => {
    //     return "RomCom";
    // };

    // const canWatch = (age) => (age >= 18 ? "Watch Now" : "Not Available");

    return (
        <ul className="grid grid-three-cols">
            {seriesData.map((currElem) => (
                <SeriesCard2 key={currElem.id} data={currElem} />
            ))}
        </ul>
    );
};

export default NetflixSeries;
