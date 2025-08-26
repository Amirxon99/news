import styles from "./header.module.css";
import useFetch from "../../hooks/useFetch";

function Header() {
  const sana = new Date();
  const apiKey = "0837213505e842f3a3b0490b885afd02";
  const units = "metric";
  const {
    data: weather,
    loading,
    error,
  } = useFetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${"Tashkent"}&units=${units}&appid=${apiKey}`
  );

  return (
    <div>
      <header>
        <div className={styles.container}>
          <div className={styles.headerTop}>
            <p>
              <i class="fa-solid fa-globe"></i>
              {sana.toString().split(" ").slice(0, 4).join(" ")}
            </p>
            {weather && (
              <div className={styles.weatherBox}>
                <img
                  src={`http://openweathermap.org/img/w/${weather.weather[0].icon}.png`}
                  alt="sd"
                />
                <p>{weather.main.temp} ° C, Tashkent</p>
              </div>
            )}
          </div>
          <div className={styles.logo}>
            <img src="./logo.png" alt="" />
          </div>
          <nav>
            <ul>
              <li>
                <a href="#">All news</a>
              </li>
              <li>
                <a href="#">World News</a>
              </li>
              <li>
                <a href="#">Local News</a>
              </li>
              <li>
                <a href="#">Sport</a>
              </li>
              <li>
                <a href="#">Technology</a>
              </li>
              <li>
                <a href="#">Weather</a>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </div>
  );
}

export default Header;
