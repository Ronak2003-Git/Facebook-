import React, { useRef } from "react";

const Stories = () => {
  const storiesRef = useRef(null);

  const stories = [
    { id: 1, name: "Create Story", image: "/Images/luffy.png", create: true },
    { id: 2, name: "Zoro", image: "/Images/zoro.png", profile: "/Images/zoro profil.jpg" },
    { id: 3, name: "Sanji", image: "/Images/sanji.png", profile: "/Images/sanji profil.jpg" },
    { id: 4, name: "Robin", image: "/Images/robin.png", profile: "/Images/robin profil.jpg" },
    { id: 5, name: "nami", image: "/Images/nami.png", profile: "/Images/nami profil.jpg" },
    { id: 6, name: "Hankook", image: "/Images/hankook.png", profile: "/Images/hankook profil.jpg" },
    
  ];

  const scrollLeft = () => {
    storiesRef.current.scrollBy({ left: -200, behavior: "smooth" });
  };

  const scrollRight = () => {
    storiesRef.current.scrollBy({ left: 200, behavior: "smooth" });
  };

  return (
    <div className="stories-wrapper">
      <button className="scroll-btn left" onClick={scrollLeft}>
        <img src="/Images/icons8-left-arrow-96.png" alt="left" />
      </button>

      <div className="stories" ref={storiesRef}>
        {stories.map((story) => (
          <div key={story.id} className="story-card">
            <img src={story.image} alt={story.name} className="story-bg" />

            {story.create ? (
              <div className="create-overlay">
                <div className="plus-btn">+</div>
                <p>Create Story</p>
              </div>
            ) : (
              <>
                <img src={story.profile} alt="profile" className="story-profile" />
                <p className="story-name">{story.name}</p>
              </>
            )}
          </div>
        ))}
      </div>

      <button className="scroll-btn right" onClick={scrollRight}>
        <img src="/Images/icons8-right-arrow-96.png" alt="right" />
      </button>
    </div>
  );
};

export default Stories;
