import { FadeLoader } from "react-spinners";
import Footer from "../../components/footer/Footer";
import Header from "../../components/header/Header";
import useFetch from "../../hooks/useFetch";
import styles from "./home.module.css";
import { useState } from "react";

function Home() {

  const {
    data: news,
    loading,
    error,
  } = useFetch("https://68a6a540639c6a54e99f6241.mockapi.io/news/news");
  console.log(news);
 
  return (
    <div>
      <Header></Header>
      {loading && (
        <div className={styles.loadingBox}>
          <FadeLoader color="blue"></FadeLoader>
        </div>
      )}
      {news && !loading && (
        <main>
          <section className={styles.hero}>
            <div className={styles.container}>
              <img src={news[news.length - 1].image_url} alt="" />
              <div className={styles.box}>
                <div className={styles.box0}>
                  <div>
                    <button className={styles.btn}>
                      {news[news.length - 1].category}
                    </button>
                    <button className={styles.btn}>Guy Hawkins</button>
                  </div>
                  <div>
                    <p>{news[news.length - 1].published_at}</p>
                    <p> viewers:{news[news.length - 1].views}</p>
                  </div>
                </div>
                <h1>{news[news.length - 1].title_en}</h1>
              </div>
            </div>
          </section>
          <section className={styles.news}>
            <div className={styles.container}>
              <div className={styles.top}>
                <h1>Latest News</h1>
                <h4>View All</h4>
              </div>
              <hr />
              <div className={styles.box}>
                <div className={styles.box1}>
                  <img src="./0.png" alt="" className={styles.imgg} />
                  <div>
                    <div className={styles.box2}>
                      <div>
                        <h2>
                          The effects of geopolitical shifts on <br /> global
                          security
                        </h2>
                        <p>World News -- Sep 9, 2024</p>
                      </div>
                      <img src="./1.png" alt="" className={styles.immg} />
                    </div>
                    <div className={styles.box2}>
                      <div>
                        <h2>
                          The effects of geopolitical shifts on <br /> global
                          security
                        </h2>
                        <p>World News -- Sep 9, 2024</p>
                      </div>
                      <img src="./2.png" alt="" className={styles.immg} />
                    </div>
                  </div>
                </div>
                <div className={styles.ota}>
                  <div className={styles.box3}>
                    <img src="./3.png" alt="" />
                    <h3>
                      Strategies for success in a competitive <br /> landscape
                    </h3>
                    <p>Business -- Sep 9, 2024</p>
                  </div>
                  <div className={styles.box3}>
                    <img src="./4.png" alt="" />
                    <h3>
                      Strategies for success in a competitive <br /> landscape
                    </h3>
                    <p>Business -- Sep 9, 2024</p>
                  </div>
                  <div className={styles.box3}>
                    <img src="./5.png" alt="" />
                    <h3>
                      Strategies for success in a competitive <br /> landscape
                    </h3>
                    <p>Business -- Sep 9, 2024</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className={styles.news}>
            <div className={styles.container}>
              <div className={styles.top}>
                <h1>Latest News</h1>
                <h4>View All</h4>
              </div>
              <hr />
              <div className={styles.box}>
                <div className={styles.box1}>
                  <img src="./0.png" alt="" className={styles.imgg} />
                  <div>
                    <div className={styles.box2}>
                      <div>
                        <h2>
                          The effects of geopolitical shifts on <br /> global
                          security
                        </h2>
                        <p>World News -- Sep 9, 2024</p>
                      </div>
                      <img src="./1.png" alt="" className={styles.immg} />
                    </div>
                    <div className={styles.box2}>
                      <div>
                        <h2>
                          The effects of geopolitical shifts on <br /> global
                          security
                        </h2>
                        <p>World News -- Sep 9, 2024</p>
                      </div>
                      <img src="./2.png" alt="" className={styles.immg} />
                    </div>
                  </div>
                </div>
                <div className={styles.ota}>
                  <div className={styles.box3}>
                    <img src="./3.png" alt="" />
                    <h3>
                      Strategies for success in a competitive <br /> landscape
                    </h3>
                    <p>Business -- Sep 9, 2024</p>
                  </div>
                  <div className={styles.box3}>
                    <img src="./4.png" alt="" />
                    <h3>
                      Strategies for success in a competitive <br /> landscape
                    </h3>
                    <p>Business -- Sep 9, 2024</p>
                  </div>
                  <div className={styles.box3}>
                    <img src="./5.png" alt="" />
                    <h3>
                      Strategies for success in a competitive <br /> landscape
                    </h3>
                    <p>Business -- Sep 9, 2024</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className={styles.news}>
            <div className={styles.container}>
              <div className={styles.top}>
                <h1>Latest News</h1>
                <h4>View All</h4>
              </div>
              <hr />
              <div className={styles.box}>
                <div className={styles.box1}>
                  <img src="./0.png" alt="" className={styles.imgg} />
                  <div>
                    <div className={styles.box2}>
                      <div>
                        <h2>
                          The effects of geopolitical shifts on <br /> global
                          security
                        </h2>
                        <p>World News -- Sep 9, 2024</p>
                      </div>
                      <img src="./1.png" alt="" className={styles.immg} />
                    </div>
                    <div className={styles.box2}>
                      <div>
                        <h2>
                          The effects of geopolitical shifts on <br /> global
                          security
                        </h2>
                        <p>World News -- Sep 9, 2024</p>
                      </div>
                      <img src="./2.png" alt="" className={styles.immg} />
                    </div>
                  </div>
                </div>
                <div className={styles.ota}>
                  <div className={styles.box3}>
                    <img src="./3.png" alt="" />
                    <h3>
                      Strategies for success in a competitive <br /> landscape
                    </h3>
                    <p>Business -- Sep 9, 2024</p>
                  </div>
                  <div className={styles.box3}>
                    <img src="./4.png" alt="" />
                    <h3>
                      Strategies for success in a competitive <br /> landscape
                    </h3>
                    <p>Business -- Sep 9, 2024</p>
                  </div>
                  <div className={styles.box3}>
                    <img src="./5.png" alt="" />
                    <h3>
                      Strategies for success in a competitive <br /> landscape
                    </h3>
                    <p>Business -- Sep 9, 2024</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}
      <Footer></Footer>
    </div>
  );
}

export default Home;
