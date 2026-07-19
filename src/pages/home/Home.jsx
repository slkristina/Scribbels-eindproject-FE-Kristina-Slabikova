import "./Home.css";
import {Link} from "react-router-dom";

function Home() {
    return (
        <section className="homepage-container">
            <div className="homepage-visual">
                <div
                    className="homepage-watercolor-shape"
                    aria-hidden="true"
                />

                <figure className="homepage-main-image">
                    <img
                        src="/assets/Scribbels-hero.png"
                        alt="Scribbels dierenfiguren die samen een boek lezen"
                    />
                </figure>

                <div
                    className="homepage-ground-scene"
                    aria-hidden="true"
                >
                    <div className="homepage-ground" />

                    <img
                        className="homepage-animal homepage-chameleon"
                        src="/assets/homepage_pictures/chameleon.png"
                        alt=""
                    />

                    <img
                        className="homepage-animal homepage-hedgehog"
                        src="/assets/homepage_pictures/hedgehog.png"
                        alt=""
                    />
                </div>
            </div>

            <section className="homepage-content">
                <div
                    className="homepage-bird-scene"
                    aria-hidden="true"
                >
                    <div className="homepage-cloud" />

                    <img
                        className="homepage-bird"
                        src="/assets/homepage_pictures/bird.png"
                        alt=""
                    />
                </div>

                <h1 className="homepage-title">
                    Welkom bij Scribbels Dierenverhaaltjes
                </h1>

                <h2 className="homepage-subtitle">
                    De magie van verhalen voor jonge ontdekkers
                </h2>

                <p className="homepage-description">
                    Superleuk dat je ons hebt gevonden. Stap binnen in de betoverende wereld van Scribbels
                    Dierenverhaaltjes.
                    Hier reizen kinderen mee op spannende mini-avonturen met dierenvriendjes van wie ze belangrijke
                    lessen
                    leren.
                    Sinds januari 2024 brengen we deze dierenverhaaltjes uit op YouTube en Spotify. Daar steken we met
                    veel
                    enthousiasme en plezier onze tijd en energie in.
                </p>

                <div className="homepage-actions">
                    <Link
                        to="/verhaaltjes"
                        className="homepage-button homepage-button-primary"
                    >
                        Ga direct naar de verhaaltjes
                    </Link>

                    <Link
                        to="/over-scribbels"
                        className="homepage-button homepage-button-secondary"
                    >
                        Lees meer over Scribbels
                    </Link>
                </div>

                <div
                    className="homepage-rabbit-scene"
                    aria-hidden="true"
                >
                    <div className="homepage-rabbit-ground" />

                    <img
                        className="homepage-rabbit"
                        src="/assets/homepage_pictures/rabbit.png"
                        alt=""
                    />
                </div>
            </section>
        </section>
    );
}

export default Home;