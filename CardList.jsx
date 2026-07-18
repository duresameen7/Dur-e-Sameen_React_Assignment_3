
// Import React and Card component
import Card from "./Card";

function CardList() {

  const cards = [

    {
      image: "/images/web.jpg",
      title: "Web Development",
      description:
        "Learn HTML, CSS, JavaScript and modern frontend technologies."
    },

    {
      image: "/images/mobile.jpg",
      title: "Mobile Development",
      description:
        "Build Android and iOS applications using Flutter and React Native."
    },

    {
      image: "/images/UI UX.avif",
      title: "UI / UX Design",
      description:
        "Design beautiful and user-friendly interfaces using Figma."
    },

    {
      image: "/images/react.jpg",
      title: "React Development",
      description:
        "Create reusable components and build modern web applications."
    },

    {
      image: "/images/backend.jpg",
      title: "Backend Development",
      description:
        "Learn Node.js, Express and databases to build powerful APIs."
    },

    {
      image: "/images/cloud.jpg",
      title: "Cloud Computing",
      description:
        "Understand AWS, Azure and Google Cloud deployment services."
    }

  ];

  return (

    <div className="card-container">

      {cards.map((card, index) => (

        <Card
          key={index}
          image={card.image}
          title={card.title}
          description={card.description}
        />

      ))}

    </div>

  );

}

// Export the CardList component
export default CardList;