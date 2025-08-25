import { useParams, useNavigate } from "react-router-dom";
import styles from "./City.module.css";
import { useEffect } from "react";
import { useCities } from "../contexts/CitiesContext";
import Spinner from "./Spinner";

const formatDate = (date) =>
  new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
    weekday: "long",
  }).format(new Date(date));

function City() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { getCity, currentCity, isLoading } = useCities();

  useEffect(
    function () {
      getCity(id);
    },
    [id, getCity]
  );

  if (isLoading) return <Spinner />;

  if (!currentCity || String(currentCity.id) !== id)
    return <p>Loading city details...</p>;

  //if (!currentCity) return <p>Select a city to see details</p>;

  // Find the city by ID from the already loaded cities
  //const city = cities.find((c) => String(c.id) === id);

  const { cityName, emoji, date, notes, position } = currentCity;
  const { lat, lng } = position || {};

  return (
    <div className={styles.city}>
      <div className={styles.row}>
        <h6>City name</h6>
        <p>
          Position: {lat}, {lng}
        </p>
        <h3>
          <span>{emoji}</span> {cityName}
        </h3>
      </div>

      <div className={styles.row}>
        <h6>You went to {cityName} on</h6>
        <p>{formatDate(date || null)}</p>
      </div>

      {notes && (
        <div className={styles.row}>
          <h6>Your notes</h6>
          <p>{notes}</p>
        </div>
      )}

      <div className={styles.row}>
        <h6>Learn more</h6>
        <a
          href={`https://en.wikipedia.org/wiki/${cityName}`}
          target="_blank"
          rel="noreferrer"
        >
          Check out {cityName} on Wikipedia &rarr;
        </a>
      </div>

      <div>
        {/* Go Back Button */}
        <div className={styles.row}>
          <button onClick={() => navigate(-1)}>⬅ Go Back</button>
        </div>
      </div>
    </div>
  );
}

export default City;
