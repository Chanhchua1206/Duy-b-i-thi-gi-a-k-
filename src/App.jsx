import React, { useState } from "react";
import "./App.css";

const MOVIES = [
  {
    title: "Weather With You",
    desc: "Corrupt politicians, frenzied nationalists, and other warmongering forces constantly jeopardize the thin veneer of peace between neighboring countries Ostania and Westalis.",
    img: process.env.PUBLIC_URL + "/ảnh/7.jpg",
    episode: "",
    splitTitle: ["Weather With You"],
  },
  {
    title: "One Piece",
    desc: "Monkey D. Luffy sets off to find the legendary treasure One Piece and become King of the Pirates.",
    img: process.env.PUBLIC_URL + "/ảnh/1.jpg",
    episode: "Episode 1018",
    splitTitle: ["One Piece"],
  },
  {
    title: "Boruto Naruto Next Generations",
    desc: "Boruto, son of Naruto, faces new challenges in the ninja world.",
    img: process.env.PUBLIC_URL + "/ảnh/2.jpg",
    episode: "Episode 250",
    splitTitle: ["Boruto Naruto", "Next Generations"],
  },
  {
    title: "Spy X Family",
    desc: "A spy, an assassin, and a telepath form a fake family for a secret mission.",
    img: process.env.PUBLIC_URL + "/ảnh/3.jpg",
    episode: "Episode 07",
    splitTitle: ["Spy X Family"],
  },
  {
    title: "Shingeki no kyoujin",
    desc: "Humanity fights for survival against man-eating titans.",
    img: process.env.PUBLIC_URL + "/ảnh/4.png",
    episode: "Episode 28",
    splitTitle: ["Shingeki no", "kyoujin"],
  },
  {
    title: "Captain Tsubasa",
    desc: "A young football prodigy pursues his dream of becoming a soccer star.",
    img: process.env.PUBLIC_URL + "/ảnh/5.jpg",
    episode: "Episode 28",
    splitTitle: ["Captain", "Tsubasa"],
  },
  {
    title: "Aoashi",
    desc: "A talented youth joins a prestigious soccer club to chase his dreams.",
    img: process.env.PUBLIC_URL + "/ảnh/6.jpg",
    episode: "Episode 28",
    splitTitle: ["Aoashi"],
  },
];

function Banner({ movie }) {
  return (
    <section>
      <div className="explore-title">Explore</div>
      <div className="explore-desc">What are you gonna watch today ?</div>
      <div className="banner">
        <img src={movie.img} alt={movie.title} />
        <div className="banner-content">
          <div className="banner-title">{movie.title}</div>
          <div className="banner-desc">{movie.desc}</div>
        </div>
      </div>
    </section>
  );
}

function MovieCard({ movie, onClick }) {
  return (
    <article className="card" onClick={onClick} style={{ cursor: "pointer" }}>
      <div className="card-image-wrap">
        <img className="thumb" src={movie.img} alt={movie.title} />
        {movie.episode && <div className="sub">{movie.episode}</div>}
      </div>
      <div className="info">
        {movie.splitTitle.map((line, idx) => (
          <div className="title" key={idx}>{line}</div>
        ))}
      </div>
    </article>
  );
}

function App() {
  // 2.1 Sử dụng State lưu trữ dữ liệu
  const [selected, setSelected] = useState(MOVIES[0]);

  return (
    <div>
      <header className="header">
        <div className="header-inner container">
          <div className="brand">Anonime</div>
          <nav className="nav" aria-label="Primary">
            <a href="#" className="active">Home</a>
            <a href="#">List anime</a>
          </nav>
          <div className="search">
            <div className="search-field">
              <input placeholder="Search anime or movie" />
            </div>
          </div>
        </div>
      </header>
      <main className="container">
        {/* 2.2 Sử dụng Props để hiển thị thông tin bộ phim */}
        <Banner movie={selected} />
        <section>
          <div className="section-title">New Release</div>
          <div className="rail">
            {MOVIES.slice(1).map((movie) => (
              <MovieCard
                key={movie.title}
                movie={movie}
                onClick={() => setSelected(movie)}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;