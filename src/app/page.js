import "./HomePage.css";

export default function Page() {
  return (
    <div className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden">
      {/*bgd img */}
      <div
        className="absolute inset-0 bg-cover bg-center -z-10"
        style={{ backgroundImage: "url('/images/map.jpg')" }}
      ></div>

      {/* left-right grad */}
      <div className="absolute top-0 left-0 h-full w-20 md:w-40 bg-gradient-to-r from-white/100 to-transparent -z-5"></div>

      <div className="absolute top-0 right-0 h-full w-20 md:w-40 bg-gradient-to-l from-white/100 to-transparent -z-5"></div>

      {/* title*/}
      <h1 className="home-title">
        Welcome to (❁´◡`❁)☆🧙‍♂️🦄🐦‍🔥🧞‍♂️🧌🧜‍♂️🧚‍♀️🧙‍♂️🧝 ´◡` ☆ My Fantasy Realms Blog!
      </h1>

      {/* text-paragraph */}
      <div className="flex flex-col items-center space-y-6 px-4 md:px-0 max-w-4xl">
        <p className="home-paragraph delay-100">
          Explore magical realms and read what others have shared.
        </p>
        <p className="home-paragraph delay-300">
          Look around to see all realms.
        </p>
        <p className="home-paragraph delay-500">
          Click Posts to see all realms, or Add Post to create a new realm.
        </p>
      </div>
    </div>
  );
}
